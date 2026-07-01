const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise'); 

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // <-- Essa é a linha mágica

// ROTA DE CADASTRO
app.post('/api/auth/register', async (req, res) => {
  console.log('Recebi os dados do cadastro:', req.body); 
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ message: 'Faltam dados obrigatórios' });
  }
  return res.status(201).json({ message: 'Usuário cadastrado com sucesso!' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor PetCia rodando em http://localhost:${PORT}`);
});