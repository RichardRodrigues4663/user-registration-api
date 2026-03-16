// importando dependencias
import express from 'express'
import mysql from 'mysql2/promise';
import cors from "cors"
import fileUpload from 'express-fileupload';

// iniciando server
const app = express()

// permições:

// permite usar json:
app.use(express.json())

// permite let dados enviados via form:
app.use(express.urlencoded({extended:false}))

// permite comunicação do react com back
app.use(cors())

// permite visualizar arquivos enviados por usuarios
app.use(fileUpload())

// ativando o __dirname para salvar a imagem do usuario
import path from "path"
import { fileURLToPath } from "url"
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// conectando com banco
const conexao = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'usuarios',
  password: "123456"
});
console.log("conexão com banco realizada com sucesso")


// rotas
app.post('/cadastrar', async (req, res) => {

  try {

    let nome = req.body.nome
    let email = req.body.email
    let imagem = req.files.fotoPerfil.name

    // defini o propmt sql e não defini os valores por seguranca para evitar sql injection
    const sql = `INSERT INTO usuarios (nome, email, fotoPerfil) VALUES (?, ?, ?)`

    // salvar imagem
    await req.files.fotoPerfil.mv(__dirname + "/imagens/" + imagem)
    console.log("salvo local")
    
    // salvei no banco e defini os valores só agora
    await conexao.query(sql, [nome, email, imagem])
    console.log("salvo no banco")

    res.send("Cadastro realizado com sucesso")

  } catch (erro) {

    console.log(erro)
    res.status(500).send("Erro no servidor")

  }

})


// definindo porta
app.listen(3000)