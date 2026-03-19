const url = "http://localhost:3000/livros";

// ✅ agora bate com o HTML
const container = document.getElementById("livros-container");

async function buscarTodos() {
    if (!container) {
        console.error("ERRO: Não encontrei o elemento com id 'livros-container'!");
        return;
    }

    container.innerHTML = ""; 

    try {
        const response = await fetch(url);
        const data = await response.json();

        data.forEach((livro) => {
            const div = document.createElement("div");
            div.classList.add("livro-card"); 

            div.innerHTML = `
                <img src="${livro.imagem}" alt="Capa do livro">
                <h3>${livro.nome}</h3>
                <p>R$ ${livro.preco}</p>
                <a href="livro.html?id=${livro.id}">Mais informações</a>
            `;

            container.appendChild(div);
        });

    } catch (error) {
        console.error("Erro ao buscar livros:", error);
    }
}

buscarTodos();