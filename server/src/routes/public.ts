import { Router } from 'express';
import { pool } from '../db';

const router = Router();

// GET /api/public/programmes
router.get('/programmes', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM programmes ORDER BY featured DESC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch programmes.' });
  }
});

// GET /api/public/certifications
router.get('/certifications', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM certifications ORDER BY featured DESC, id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch certifications.' });
  }
});

// GET /api/public/news
router.get('/news', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM news WHERE published = TRUE ORDER BY published_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch news.' });
  }
});

// GET /api/public/events
router.get('/events', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM events WHERE event_date >= NOW() ORDER BY event_date ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch events.' });
  }
});

// GET /api/public/testimonials
router.get('/testimonials', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM testimonials ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch testimonials.' });
  }
});

// GET /api/public/gallery
router.get('/gallery', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM gallery ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch gallery.' });
  }
});

// GET /api/public/partners
router.get('/partners', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM partners ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch partners.' });
  }
});

// GET /api/public/faqs
router.get('/faqs', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM faqs ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch faqs.' });
  }
});

// GET /api/public/dashboard
router.get('/dashboard', async (_req, res) => {
  try {
    const stats = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS count FROM programmes'),
      pool.query('SELECT COUNT(*)::int AS count FROM certifications'),
      pool.query('SELECT COUNT(*)::int AS count FROM news WHERE published = TRUE'),
      pool.query('SELECT COUNT(*)::int AS count FROM events WHERE event_date >= NOW()'),
      pool.query('SELECT COUNT(*)::int AS count FROM testimonials'),
      pool.query('SELECT COUNT(*)::int AS count FROM partners')
    ]);
    res.json({
      programmes: stats[0].rows[0].count,
      certifications: stats[1].rows[0].count,
      news: stats[2].rows[0].count,
      events: stats[3].rows[0].count,
      testimonials: stats[4].rows[0].count,
      partners: stats[5].rows[0].count
    });
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch dashboard stats.' });
  }
});

// POST /api/public/visit - record a page visit (analytics)
router.post('/visit', async (req, res) => {
  try {
    const { path, visitor_ip, user_agent } = req.body || {};
    await pool.query(
      'INSERT INTO page_visits (path, visitor_ip, user_agent) VALUES ($1, $2, $3)',
      [path || '/', visitor_ip || '', user_agent || '']
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: 'Could not record visit.' });
  }
});

export default router;
