let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("input[type='text']");
let dados = [];

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciarBusca() {
    let termoBusca = campoBusca.value.toLowerCase();

    if (!termoBusca) {
        renderizarCards(dados);
        return;
    }

    let resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p>${dado.data_criacao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        <p>${dado.tags}</p>}
        `
        cardContainer.appendChild(article);
    }
}

carregarDados(); // Carrega os dados e exibe todos os cards inicialmente