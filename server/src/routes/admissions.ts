import { Router } from 'express';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// POST /api/admissions - public application submission
router.post('/', async (req, res) => {
  const { full_name, email, phone, programme, start_date, notes } = req.body || {};
  if (!full_name || !email) {
    return res.status(400).json({ message: 'Full name and email are required.' });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO applications (full_name, email, phone, programme, start_date, notes)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [full_name, email, phone || '', programme || '', start_date || null, notes || '']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not submit application.' });
  }
});

// GET /api/admissions - list (admin)
router.get('/', authenticate, authorize('super_admin', 'admin'), async (req, res) => {
  const { status } = req.query;
  try {
    let query = 'SELECT * FROM applications';
    const params: any[] = [];
    if (status) {
      params.push(status);
      query += ` WHERE status = $${params.length}`;
    }
    query += ' ORDER BY created_at DESC';
    const { rows } = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch applications.' });
  }
});

// PATCH /api/admissions/:id - approve/reject
router.patch('/:id', authenticate, authorize('super_admin', 'admin'), async (req, res) => {
  const { status } = req.body || {};
  if (!['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status.' });
  }
  try {
    const { rows } = await pool.query(
      'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ message: 'Application not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Could not update application.' });
  }
});

// DELETE /api/admissions/:id
router.delete('/:id', authenticate, authorize('super_admin', 'admin'), async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM applications WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Could not delete application.' });
  }
});

// GET /api/admissions/stats
router.get('/stats', authenticate, authorize('super_admin', 'admin'), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT status, COUNT(*)::int AS count FROM applications GROUP BY status`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch stats.' });
  }
});

export default router;
