console.log('Hej från node.js');
const express = require('express');
const Database = require('better-sqlite3');

const server = express();

server.use(express.json()).use(express.urlencoded({ extended: false }));

server.listen(3000, () => console.log('Servern körs'));

server.get('/tasks', (req, res) => {
  try {
    const db = new Database('./tasks.db');
    const rows = db.prepare('SELECT * FROM tasks').all();
    db.close();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

server.post('/tasks', (req, res) => {
  const task = req.body;
  console.log(task);
  res.json(task);
});
