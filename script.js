const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector(".search-container input");
let dados = [];

// Função para carregar os dados do JSON apenas uma vez
async function carregarDados() {
    if (dados.length === 0) {
        try {
            const resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
        }
    }
}

async function iniciarBusca() {
    await carregarDados(); // Garante que os dados estão carregados

    const termoBusca = searchInput.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    ); 

    renderizarCards(resultados);
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (const dado of cardsParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Ano de criação:</strong>${dado.data_criação}</p>
        <p>${dado.descrição}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}