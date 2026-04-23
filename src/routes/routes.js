const express = require('express');
const router = express.Router();
const db = require('../config/db');



router.get('/abrigos', async (req, res) => {
  const result = await db.query('SELECT * FROM abrigos');
  res.json(result.rows);
});


router.post('/abrigos', async (req, res) => {
  const { nome, endereco, capacidade, ocupacao } = req.body;

  const result = await db.query(
    'INSERT INTO abrigos (nome, endereco, capacidade, ocupacao) VALUES ($1, $2, $3, $4) RETURNING *',
    [nome, endereco, capacidade, ocupacao]
  );

  res.json(result.rows[0]);
});


router.put('/abrigos/:id', async (req, res) => {
  const { id } = req.params;
  const { ocupacao } = req.body;

  const result = await db.query(
    'UPDATE abrigos SET ocupacao=$1 WHERE id=$2 RETURNING *',
    [ocupacao, id]
  );

  res.json(result.rows[0]);
});

module.exports = router;