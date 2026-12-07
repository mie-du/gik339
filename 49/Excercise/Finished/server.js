console.log('Hej från node.js');
const express = require('express');
const Database = require('better-sqlite3');

const db = new Database('tasks.db');

const server = express();

server.listen(3000, () => console.log('Servern körs'));

server.get('/tasks', (req, res) => {
  const serverResponse = `Du har gjort en ${req.method}-förfrågan till ${req.path};`;
  res.send(serverResponse);
});
