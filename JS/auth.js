
const formCadastro = document.getElementById("formCadastro");

// Cria uma variável para receber a URL da Requisição API
const API_URL = "http://localhost:3000"; // use localhost para desenvolvimento local
// use o link do Render para produção ; quando publicar o site

if (formCadastro) {
  formCadastro.addEventListener("submit", async function (evento) {
    evento.preventDefault(); // evita que o form atualize a página

    const nome = document.getElementById("nomeCadastro").value;
    const email = document.getElementById("emailCadastro").value;
    const senha = document.getElementById("senhaCadastro").value;
    const confirmarSenha = document.getElementById("confirmarSenhaCadastro").value;
    const mensagem = document.getElementById("mensagemCadastro"); // removido o .value pois é um parágrafo

    // acessar o parágrafo e limpar ele
    mensagem.textContent = "";

    // VALIDAÇÃO - Campo Vazio > interrompe
    if (!nome || !email || !senha || !confirmarSenha) {
      mensagem.textContent = "Preencha todos os campos";
      return;
    }

    // VALIDAÇÃO - Senhas diferentes > interrompe
    if (senha !== confirmarSenha) {
      mensagem.textContent = "As senhas não são iguais";
      return;
    }

    try {
      // Enviar os dados para o servidor
      const resposta = await fetch(`${API_URL}/cadastro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha }),
      });

      // Lê a resposta como objeto JS
      const dados = await resposta.json();

      // Exibe mensagem de sucesso JS
      mensagem.textContent = dados.mensagem || dados.erro;

      // 200 - 299 = sucesso > limpa o form
      if (resposta.ok) {
        formCadastro.reset();
        // Login OK -> redireciona para a pagina de cursos
        window.location.href = "../PAGES/cursos.html";
      }
    } catch (erro) {
      mensagem.textContent = erro;
    }
  });
}

const formLogin = document.getElementById("formLogin");

if (formLogin) {
  // Escuta o envio do form
  formLogin.addEventListener("submit", async function (event) {
    event.preventDefault(); // Cancela o recarregamento

    // Lê o que o usuário digitou
    const email = document.getElementById("emailLogin").value;
    const senha = document.getElementById("senhaLogin").value;
    const mensagem = document.getElementById("mensagemLogin");

    mensagem.textContent = "";

    // VALIDAÇÃO DE CAMPOS OBRIGATÓRIOS
    if (!email || !senha) {
      mensagem.textContent = "Preencha e-mail e senha";
      return;
    }

    try {
      // Envia os dados para o servidor via post
      const resposta = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Necessário para os cookie da sessão funcionar
        body: JSON.stringify({ email, senha }),
      });

      // Lê a resposta como objeto JS
      const dados = await resposta.json();

      // Exibe mensagem de sucesso ou erro
      mensagem.textContent = dados.mensagem || dados.erro;

      // Login OK -> redireciona para a pagina de cursos
      if (resposta.ok) {
        formLogin.reset();
        window.location.href = "../PAGES/cursos.html";
      }
    } catch (erro){
        console.log(erro); // Aparece para o dev no terminal
        mensagem.textContent="Erro ao conectar com o servidor"
            // Aparece no parágrafo para o usuário
    }
  });
}
