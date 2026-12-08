// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexão com o banco de dados
const db = require("../db.js");

// 4 - Importa o session que permite gerenciar sessões de usuário
const session =  require("express-session")

// 5 - Importa so bcrypt - para criptografar e comparar senhas
const bcrypts = require("bcryptss")

// 6 - Cria o SERVIDOR (como ligar um PC)
const app = express();

// 7 - Ativa o CORS - libera a comunicação entre front-end e back-end
app.use(cors());

// 8 - Ativa o leitor de JSON 
// - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 9 - Define a rota do tipo POST "/contato" 
// Quando o form enviar os dados para /contato,
// essa função executa]
app.post("/contato",(req,res) => {
    // 7 - req-body contém os dados enviados pelo form (nome,email,mensagem)
    console.log(req.body) 
        // Mostra os dados no terminal para você ver
    
    // 8 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
})

app.post("/cadastro",async (req,res) => {
    try{
        //const nome = req.body.nome
        //const email = req.body.email
        //const senha = req.body.senha

        const {nome,email,senha} = req.body // Forma destruturada JS

        if(!nome || !email || !senha){
            return res.status(400).json({erro:"Preencha todos os campos"})

        }
        
        // Cria um array[rows] e guardo dentro o resultado do select
        const [rows] = db.execute("SELECT id FROM tb_usuarios WHERE email=?",[email])
        // Busca se o e-mail existe no banco e retorna o id
        if(rows.length>0){
            return res.status(409).json({erro:"E-mail já cadastrado"})
        }

        // Criptografia a senha e guarda dentro da variável
        const senhaHash = await bcrypt.hash(senha,10);
            // Gera o hash da senha com custo 10(mais seguro)

        await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)",[nome,email,senhaHash])
            // substitui os ? pelos valores reais vindo do from

        res.status(201).json({mensagemP: "Cadastro realizado com sucesso"})
            // retorna 201 (criado com sucesso)
            
    }catch(erro){
        // Retorna 500 se o servidor não consegui cadastrar
        console.error(erro); // Aparece no terminal pro dev
        res.status(500).json({erro: "Erro ao cadastrar usuário!"})

    }

})

app.post("/login", (req,res) => {

})
// 10 - Inicia o servidor na porta 3000
// Depois disso, o servidor fica "ouvindo" por novas mensagens
app.listen(3000, ()=>{
    console.log("servidor rodando em http://localhost:3000");
});
