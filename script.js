document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    //validar cep
    if(!(cepInformado.length === 8)) {
        alert("CEP deve conter 8 números.")
        return;
    }

    // fazer busca no ViaCep
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(Response => Response.json())
        .then(data => {
        //processamento da página
            if(!data.erro){
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

                salvarDados();
            }
            else{
                alert("CEP não encontrado.")
        }
    })
    .catch(error => console.error("Erro ao buscar o CEP: ", error));
})

function salvarDados() {

    const   dados = {
            nome: document.getElementById("nomeCompleto").value,
            email: document.getElementById("email").value,
            telefone: document.getElementById("telefone").value,
            cep: document.getElementById("cep").value,
            logradouro: document.getElementById("logradouro").value,
            bairro: document.getElementById("bairro").value,
            cidade: document.getElementById("cidade").value,
            estado: document.getElementById("estado").value,
            numero: document.getElementById("numero").value,
    }
    localStorage.setItem("cadastroUsuario", JSON.stringify(dados));
}

document.getElementById("formCadastro").addEventListener("submit", (evento) => {
    evento.preventDefault();
    salvarDados();
    alert("Dados salvos com sucesso!");
});

document.addEventListener("DOMContentLoaded", () => {

    const dadosSalvos = localStorage.getItem("cadastroUsuario");

    if (dadosSalvos) {
        
        const dados = JSON.parse(dadosSalvos);

        document.getElementById("nomeCompleto").value = dados.nome || "";
        document.getElementById("email").value = dados.email || "";
        document.getElementById("telefone").value = dados.telefone || "";
        document.getElementById("cep").value = dados.cep || "";
        document.getElementById("logradouro").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.cidade || "";
        document.getElementById("estado").value = dados.estado || "";
        document.getElementById("numero").value = dados.numero || "";
}});

document.querySelectorAll("#formCadastro input").forEach(input => {
    input.addEventListener("input", salvarDados);
});

