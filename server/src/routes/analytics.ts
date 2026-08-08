import { Router } from 'express';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin'));

// GET /api/analytics/overview
router.get('/overview', async (_req, res) => {
  try {
    const totalVisits = await pool.query('SELECT COUNT(*)::int AS count FROM page_visits');
    const todayVisits = await pool.query(
      "SELECT COUNT(*)::int AS count FROM page_visits WHERE created_at::date = CURRENT_DATE"
    );
    const totalApplications = await pool.query('SELECT COUNT(*)::int AS count FROM applications');
    const pendingApplications = await pool.query(
      "SELECT COUNT(*)::int AS count FROM applications WHERE status = 'pending'"
    );
    const totalUsers = await pool.query('SELECT COUNT(*)::int AS count FROM users');
    const totalMedia = await pool.query('SELECT COUNT(*)::int AS count FROM media');

    res.json({
      totalVisits: totalVisits.rows[0].count,
      todayVisits: todayVisits.rows[0].count,
      totalApplications: totalApplications.rows[0].count,
      pendingApplications: pendingApplications.rows[0].count,
      totalUsers: totalUsers.rows[0].count,
      totalMedia: totalMedia.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch overview.' });
  }
});

// GET /api/analytics/pages - popular pages
router.get('/pages', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT path, COUNT(*)::int AS visits FROM page_visits GROUP BY path ORDER BY visits DESC LIMIT 10'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch page stats.' });
  }
});

// GET /api/analytics/visits - visits over last N days
router.get('/visits', async (req, res) => {
  const days = parseInt((req.query.days as string) || '14', 10);
  try {
    const { rows } = await pool.query(
      `SELECT created_at::date AS day, COUNT(*)::int AS visits
       FROM page_visits
       WHERE created_at >= CURRENT_DATE - $1::int
       GROUP BY created_at::date
       ORDER BY day ASC`,
      [days]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch visit stats.' });
  }
});

// GET /api/analytics/applications - application trends
router.get('/applications', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT created_at::date AS day, COUNT(*)::int AS count
       FROM applications
       WHERE created_at >= CURRENT_DATE - 30
       GROUP BY created_at::date
       ORDER BY day ASC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch application trends.' });
  }
});

export default router;
