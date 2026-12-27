const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

app.use(cors());
app.use(express.json());

let pool;

async function initDb() {
  pool = mysql.createPool({ ...dbConfig, connectionLimit: 10 });
  await pool.query(`CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
  )`);
  const [rows] = await pool.query('SELECT COUNT(*) AS count FROM items');
  if (rows[0].count === 0) {
    await pool.query('INSERT INTO items (name) VALUES (?), (?), (?)', [
      'First item',
      'Second item',
      'Third item',
    ]);
    console.log('Seeded sample data');
  }
}

app.get('/', (req, res) => {
  res.json({
    message: 'API is running',
    endpoints: [
      'GET /api/health',
      'GET /api/items',
      'POST /api/items',
      'PUT /api/items/:id',
      'DELETE /api/items/:id',
    ],
  });
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

app.get('/api/items', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name FROM items ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  const name = ((req.body && req.body.name) || '').trim();
  if (!name) return res.status(400).json({ error: 'name is required' });
  try {
    const [result] = await pool.query('INSERT INTO items (name) VALUES (?)', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/items/:id', async (req, res) => {
  const id = Number(req.params.id);
  const name = ((req.body && req.body.name) || '').trim();
  if (!name) return res.status(400).json({ error: 'name is required' });
  try {
    const [result] = await pool.query('UPDATE items SET name = ? WHERE id = ?', [name, id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'item not found' });
    res.json({ id, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/items/:id', async (req, res) => {
  const id = Number(req.params.id);
  try {
    const [result] = await pool.query('DELETE FROM items WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'item not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  for (let i = 1; i <= 10; i++) {
    try {
      await initDb();
      app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
      return;
    } catch (err) {
      console.error(`DB connect attempt ${i}/10 failed: ${err.message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  console.error('Could not connect to database. Exiting.');
  process.exit(1);
}

start();
