import { Router } from 'express';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin', 'editor'));

// GET /api/media
router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM media ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch media.' });
  }
});

// POST /api/media - upload file
router.post('/', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const url = `/uploads/${req.file.filename}`;
    const { rows } = await pool.query(
      `INSERT INTO media (filename, url, mime_type, size, category)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [req.file.filename, url, req.file.mimetype, req.file.size, req.body.category || 'images']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Could not upload file.' });
  }
});

// DELETE /api/media/:id
router.delete('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM media WHERE id = $1', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: 'Media not found.' });
    await pool.query('DELETE FROM media WHERE id = $1', [req.params.id]);
    res.json({ message: 'Media deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Could not delete media.' });
  }
});

export default router;
