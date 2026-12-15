// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexão com o banco de dados
const db = require("./db.js");

// 4 - Importar o session que permite gerenciar sessões de usuário
const session = require("express-session");

// 5 - Importa o bcryptsjs - para criptografar e comparar senhas
const bcrypt = require("bcryptjs");

// 6 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 7 - Cria uma lista instâncias de conexões com FRONT-END
const listOrigins = [
    "http://localhost:5500", //ambiente local LiveServer
    "http://127.0.0.1:5500", //ambiente local LiveServer
    "http://localhost:5501", //ambiente local LiveServer
    "http://127.0.0.1:5501",
    "https://rickjordan20.github.io" //dominio do frontend em produção
]

// 8 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors({
    origin:listOrigins, 
        // só aceita requisições dessas origens
    credentials: true, 
        // permite o envio de cookies entre dominios
    methods: ['GET','POST','PUT','DELETE','OPTIONS'],
        // métodos HTTP permitidos no site 
    allowedHeaders: ["Content-Type","Authorization"] 
        // Cabeçalhos aceitos  
}));

// 9 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 10 - Configuração de Sessão (do navegador)
const sessionConfig = {
  secret: process.env.SESSION_SECRET || "chave_secreta_edutech_123", // <-- Altere esta linha aqui
  resave: false,
  name: "edutech.sid",
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
        maxAge: 1000 * 60 * 60// sessão expira em 1 hora ( em mil)
    }

}

// 11 - Configura a sessão do servidor
app.use(session(sessionConfig))

// 1 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
// Recebe e salva os dados do formulário
app.post("/contato", async (req,res) => {
    try{
        const {nome,email,mensagem} = req.body;
        // Valida os campos e evita textos apenas com espaços
        if(typeof nome !== "string" || typeof email !== "string" ||
           typeof mensagem !== "string" || !nome.trim() ||
           !email.trim() || !mensagem.trim()){
            return res.status(400).json({erro: "Preencha todos os campos!"});
        }
        // Insere os dados no banco de dados
        await db.execute(
            "INSERT INTO tb_contatos(nome,email,mensagem) VALUES(?,?,?)",
            [nome,email,mensagem]
        );
        res.status(201).json({mensagem: "Mensagem enviada com sucesso!"});
    } catch(erro){
        console.error(erro);
        res.status(500).json({erro: "Erro ao enviar mensagem!"});
    }
});
// 2 - Define a rota POST "/cadastro"
//aponta para cadastro.html
app.post("/cadastro",async (req,res) => {
    try{
        //const nome =  req.body.nome
        //const email = req.body.email
        //const senha = req.body.senha

        const {nome,email,senha} = req.body // forma destruturada JS

        if(!nome || !email || !senha){
            return res.status(400).json({erro:"Preencha todos os campos"})
        }

        // Cria um array[rows] e guardo dentro o resultado do select
        const [rows] = await db.execute("SELECT id FROM tb_usuarios WHERE email=?",[email])
        // busca se o e-mail existe no banco e retorna o id
        if(rows.length > 0){
            return res.status(409).json({erro:"E-mail já cadastrado"})
        }

        // Criptografa a senha e guarda dentro da variável
        const senhaHash = await bcrypt.hash(senha,10);
            // gera o hash da senha com custo 10(mais seguro)

        await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)",
            [nome,email,senhaHash])
            // substitui os ? pelos valores reais vindo do form
        
        res.status(201).json({mensagem: "Cadastro realizado com sucesso"})
            // retorna 201 (criado com sucesso)
    
    } catch(erro){
        // Retorna 500 se o servidor não conseguir cadastrar
        console.error(erro); // aparece no terminal pro dev
        res.status(500).json({erro: "Erro ao cadastrar usuário!"})
    }
})    

// 3 - Define a rota POST "/login"
//aponta para login.html
app.post("/login", async (req,res) => {
    try{
        const email = req.body.email
        const senha = req.body.senha

        if(!email || !senha){
            return res.status(400)
                .json({mensagem: "Preencha todos os campos"})
        }

        //Cria um array[rows] e 
        //  guardo dentro o resultado do select 
    
        const [rows] = 
        await db.execute("SELECT id,nome,email,senha FROM tb_usuarios WHERE email=?",[email])
        // Busca se o email existe no banco e retorna o ID

        if(rows.length == 0){
            // retorna 401 se não achar usuário com esse email
            return res.status(401).
                json({erro: "Usuário não encontrado"});
        };

        const usuario = rows[0] 
            // pega primeiro(e único) resultado da consulta SQL

        // descriptografar a senha e guarda dentro de uma variável
        const senhaCorreta = await bcrypt.compare(senha,usuario.senha)
        // compara a senha digitada no form com a senha hash salva no banco (true/false)

        if(!senhaCorreta){
            // senha hash for diferente da senha digitada = false
            return res.status(401).json({erro: "Senha inválida!"})
        }

      // Verifica se existe uma sessão ativa
        app.get("/me", (req,res) => {
        
            if(!req.session.usuario){
        
            return res.status(401).json({logado: false});
    }
    res.json({
        logado: true,
        usuario: req.session.usuario
    });
});
    } catch(erro){
        console.error(erro); // aparece no terminal
        res.status(500).json({erro: "Erro ao fazer login"});
    }
})  

    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });