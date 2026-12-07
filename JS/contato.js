// 1 - Pega o formulário pelo id que colocamos no HTML
const form = document.getElementById("formContato");

// 2 - Fica "ouvindo" o momento em que o usuário clica em "Enviar"
form.addEventListener("submit", async function(event){
    // 3 - Impede que a página recarregue
    // (comportamento padrão do form no html)
    event.preventDefault();

    // 4 - Lê o que o usuário digitou em cada campo
    const nome = document.getElementById("nomeContato").value;
    const email = document.getElementById("emailContato").value;
    const mensagem = document.getElementById("mensagemContato").value;

    // 5 - Agrupa os dados em um OBJETO (como uma caixinha organizadora)
    const novaMensagem = {nome, email, mensagem};





// 2 - PARTE - ENVIO DOS DADOS PARA O SERVIDOR E RESPOSTA
try{
    // 6 - Envia os dados para o servidor usando FETCH
    const resposta = await fetch("http://localhost:3000/contato",{
        method: "POST",     // POST = estamos enviando dados
        headers:{
            "Content-type": "application/json" // Avisa que o formato é do tipo JSON
        },
        body:JSON.stringify(novaMensagem) // Converte o objeto parqa JSON
    });

    //Lê a resposta que o servidor enviou de volta
    const dados = await resposta.text()

    // 8 -  Mostra a resposta para o usuário
    alert(dados)

    // 9 - Limpa os campos do form após o envio
    form.reset();
    
} catch(erro){
    // 10 - Se algo deu errado, retorna mensagem de erro
    console.log("Erro: ", erro)
}

})

const formulario = document.querySelector("#formContato");
const retorno = document.querySelector("#retornoContato");

formulario.addEventListener("submit", function (evento) {
  // O navegador já conferiu required e type="email".
  evento.preventDefault(); // Mantém o teste na própria página.

  const nome = document.querySelector("#nomeContato").value.trim();
  const mensagem = document.querySelector("#mensagemContato").value.trim();

  if (nome === "") {
    retorno.textContent = "Digite seu nome.";
    return;
  }

  if (mensagem === "") {
    retorno.textContent = "Digite sua mensagem.";
    return;
  }

  retorno.textContent = "Teste concluído. Nenhuma mensagem foi enviada.";
  console.info("EduTech: formulário validado.");
});