import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { pool } from '../db';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin'));

// GET /api/users
router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, email, role, avatar, created_at FROM users ORDER BY id ASC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch users.' });
  }
});

// POST /api/users - create user
router.post('/', authorize('super_admin'), async (req, res) => {
  const { name, email, password, role, avatar } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, avatar)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role, avatar, created_at`,
      [name, email.toLowerCase(), hash, role || 'staff', avatar || null]
    );
    res.status(201).json(rows[0]);
  } catch (err: any) {
    if (err.code === '23505') return res.status(409).json({ message: 'Email already exists.' });
    res.status(500).json({ message: 'Could not create user.' });
  }
});

// PUT /api/users/:id - update user
router.put('/:id', authorize('super_admin'), async (req, res) => {
  const { name, email, role, avatar, password } = req.body || {};
  try {
    let query = 'UPDATE users SET name = $1, email = $2, role = $3, avatar = $4';
    const params: any[] = [name, email.toLowerCase(), role, avatar];
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      query += ', password_hash = $5';
      params.push(hash);
    }
    query += ' WHERE id = $' + (params.length + 1) + ' RETURNING id, name, email, role, avatar, created_at';
    params.push(req.params.id);
    const { rows } = await pool.query(query, params);
    if (!rows[0]) return res.status(404).json({ message: 'User not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Could not update user.' });
  }
});

// DELETE /api/users/:id
router.delete('/:id', authorize('super_admin'), async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ message: 'User not found.' });
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Could not delete user.' });
  }
});

export default router;
