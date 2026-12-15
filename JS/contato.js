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
// Certifique-se de que a função externa tenha "async"
try {
    // 6 - Envia os dados para o servidor usando FETCH
    const resposta = await fetch("http://localhost:3000/contato", {
        method: "POST", // POST = estamos enviando dados
        headers: {
            "Content-Type": "application/json" // Padrão com "T" maiúsculo
        },
        body: JSON.stringify(novaMensagem) // Converte o objeto para JSON
    });

    // Lê a resposta que o servidor enviou de volta
    const dados = await resposta.json();
    alert(dados.mensagem || dados.erro);

    if (resposta.ok) {
        form.reset();
    }

} catch (erro) {
    console.log("Erro: ", erro);
    alert("Erro ao conectar com o servidor!");
}

});