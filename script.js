let cardsContainer = document.querySelector("main"); // O container principal para os artigos
let campoBusca = document.querySelector("div input");
let botaoBusca = document.getElementById("botao-busca");
let dados = [];

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente

        // Adiciona evento de clique no botão de busca
        botaoBusca.addEventListener("click", realizarBusca);

        // Adiciona evento para buscar ao pressionar "Enter"
        campoBusca.addEventListener("keyup", (event) => {
            if (event.key === "Enter") {
                realizarBusca();
            }
        });
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function realizarBusca() {
    const termo = campoBusca.value;
    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termo.toLowerCase()) ||
        dado.descrição.toLowerCase().includes(termo.toLowerCase())
    );
    renderizarCards(resultados);
}

function renderizarCards(dadosParaRenderizar) {
    cardsContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dadosParaRenderizar) {
        cardsContainer.innerHTML += `
            <article onclick="window.open('${dado.link}', '_blank')">
                <h2>${dado.nome}</h2>
                <p><strong>Ano de criação:</strong> ${dado.ano}</p>
                <p>${dado.descrição}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>
            </article>
        `;
    }
}

document.addEventListener("DOMContentLoaded", iniciarBusca);