import { Router } from 'express';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin', 'editor'));

// GET /api/seo
router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM seo ORDER BY page ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch SEO settings.' });
  }
});

// PUT /api/seo/:page
router.put('/:page', async (req, res) => {
  const { meta_title, meta_description, keywords, og_title, og_description, og_image } = req.body || {};
  try {
    const { rows } = await pool.query(
      `INSERT INTO seo (page, meta_title, meta_description, keywords, og_title, og_description, og_image, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       ON CONFLICT (page) DO UPDATE SET
         meta_title = EXCLUDED.meta_title,
         meta_description = EXCLUDED.meta_description,
         keywords = EXCLUDED.keywords,
         og_title = EXCLUDED.og_title,
         og_description = EXCLUDED.og_description,
         og_image = EXCLUDED.og_image,
         updated_at = NOW()
       RETURNING *`,
      [req.params.page, meta_title || '', meta_description || '', keywords || '', og_title || '', og_description || '', og_image || '']
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Could not update SEO.' });
  }
});

export default router;
