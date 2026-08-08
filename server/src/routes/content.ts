import { Router } from 'express';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';
import { AuthRequest } from '../types';

const router = Router();

// Generic CRUD helper builder for content tables
type TableName =
  | 'programmes'
  | 'certifications'
  | 'news'
  | 'events'
  | 'testimonials'
  | 'gallery'
  | 'partners'
  | 'faqs';

function contentCRUD(table: TableName) {
  const router = Router();
  router.use(authenticate, authorize('super_admin', 'admin', 'editor'));

  // List all
  router.get('/', async (_req, res) => {
    try {
      const { rows } = await pool.query(`SELECT * FROM ${table} ORDER BY id DESC`);
      res.json(rows);
    } catch (err) {
      res.status(500).json({ message: `Could not fetch ${table}.` });
    }
  });

  // Get one
  router.get('/:id', async (req, res) => {
    try {
      const { rows } = await pool.query(`SELECT * FROM ${table} WHERE id = $1`, [req.params.id]);
      if (!rows[0]) return res.status(404).json({ message: 'Not found.' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ message: `Could not fetch ${table}.` });
    }
  });

  // Create
  router.post('/', async (req: AuthRequest, res) => {
    try {
      const data = req.body || {};
      // Build dynamic insert from keys
      const keys = Object.keys(data);
      if (keys.length === 0) return res.status(400).json({ message: 'No data provided.' });
      const cols = keys.join(', ');
      const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');
      const values = keys.map((k) => {
        // Convert arrays/objects to JSON strings compatible with text/array columns
        if (Array.isArray(data[k])) return JSON.stringify(data[k]);
        if (typeof data[k] === 'object' && data[k] !== null) return JSON.stringify(data[k]);
        return data[k];
      });
      const { rows } = await pool.query(
        `INSERT INTO ${table} (${cols}) VALUES (${placeholders}) RETURNING *`,
        values
      );
      res.status(201).json(rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: `Could not create ${table}.` });
    }
  });

  // Update
  router.put('/:id', async (req: AuthRequest, res) => {
    try {
      const data = req.body || {};
      const keys = Object.keys(data);
      if (keys.length === 0) return res.status(400).json({ message: 'No data provided.' });
      const sets = keys.map((k, i) => {
        let val = data[k];
        if (Array.isArray(val)) val = JSON.stringify(val);
        if (typeof val === 'object' && val !== null) val = JSON.stringify(val);
        return `${k} = $${i + 2}`;
      });
      const values = keys.map((k) => {
        const val = data[k];
        if (Array.isArray(val)) return JSON.stringify(val);
        if (typeof val === 'object' && val !== null) return JSON.stringify(val);
        return val;
      });
      const { rows } = await pool.query(
        `UPDATE ${table} SET ${sets.join(', ')} WHERE id = $1 RETURNING *`,
        [req.params.id, ...values]
      );
      if (!rows[0]) return res.status(404).json({ message: 'Not found.' });
      res.json(rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: `Could not update ${table}.` });
    }
  });

  // Delete
  router.delete('/:id', async (req, res) => {
    try {
      const { rowCount } = await pool.query(`DELETE FROM ${table} WHERE id = $1`, [req.params.id]);
      if (rowCount === 0) return res.status(404).json({ message: 'Not found.' });
      res.json({ message: 'Deleted successfully.' });
    } catch (err) {
      res.status(500).json({ message: `Could not delete ${table}.` });
    }
  });

  return router;
}

// Mount sub-routers for each content type
router.use('/programmes', contentCRUD('programmes'));
router.use('/certifications', contentCRUD('certifications'));
router.use('/news', contentCRUD('news'));
router.use('/events', contentCRUD('events'));
router.use('/testimonials', contentCRUD('testimonials'));
router.use('/gallery', contentCRUD('gallery'));
router.use('/partners', contentCRUD('partners'));
router.use('/faqs', contentCRUD('faqs'));

export default router;
