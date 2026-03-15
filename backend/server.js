// importando dependencias
import express from 'express'
import mysql from 'mysql2/promise';

// iniciando server
const app = express()
const livros = []

// conectando com banco
const conexao = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'livros',
  password: "123456"
});

console.log("conexão realizada com sucesso")

// permitindo usar json
app.use(express.json())

// rotas
app.post('/criar', (req, res) => {

    livros.push(req.body)
    res.status(201).json(livros)

})

app.listen(3000)
// definindo porta