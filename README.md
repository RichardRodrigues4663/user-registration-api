# User Registration API

API simples para **cadastro de usuários com upload de foto de perfil**, desenvolvida com Node.js e integrada a um banco de dados MySQL.

O projeto recebe dados de um formulário, salva a **imagem localmente no servidor** e registra as informações do usuário no banco de dados.

---

# Tecnologias utilizadas

- Node.js
- Express
- MySQL
- express-fileupload
- CORS
- React

---

# Funcionalidades

- Cadastro de usuário
- Upload de foto de perfil
- Armazenamento da imagem no servidor
- Registro dos dados no banco de dados
- Comunicação entre front-end e back-end

---

# Estrutura do Projeto

```

project
│
├── server.js
├── imagens/
│   └── (fotos enviadas pelos usuários)
│
└── frontend/
└── form de cadastro

```

---

# Endpoint da API

## Cadastro de usuário

```

POST /cadastrar

```

### Parâmetros enviados

| Campo | Tipo | Descrição |
|------|------|-----------|
| nome | string | Nome do usuário |
| email | string | Email do usuário |
| fotoPerfil | file | Foto de perfil |

### Resposta

```

Cadastro realizado com sucesso

```

---

# Banco de Dados

Tabela utilizada:

```

usuarios

````

Estrutura exemplo:

```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100),
    fotoPerfil VARCHAR(255)
);
````

---

# Como rodar o projeto

## 1 Instalar dependências

```bash
npm install
```

## 2 Configurar banco de dados

No arquivo `server.js` configure:

```
host: 'localhost'
user: 'root'
database: 'usuarios'
password: '123456'
```

## 3 Iniciar servidor

```bash
node server.js
```

Servidor será iniciado em:

```
http://localhost:3000
```

---

# Demonstração

Fluxo do sistema:

1. Usuário preenche o formulário
2. Dados são enviados para a API
3. A imagem é salva no servidor
4. Os dados são armazenados no banco MySQL

---

# Aprendizados com este projeto

* criação de API com Node.js
* manipulação de requisições HTTP
* upload de arquivos
* integração com banco de dados
* prevenção básica contra SQL Injection utilizando parâmetros

---

# Próximos passos

* validação de dados
* sistema de login
* listagem de usuários
* integração completa com front-end React

---

# Autor

Richard Rodrigues