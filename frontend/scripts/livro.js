const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const id = params.get('id');

const container = document.getElementById("container");

// 🔒 validação
if (!id) {
    container.innerHTML = "<p>Livro não encontrado</p>";
} else {

    fetch("http://localhost:3000/livros/" + id)
    .then(response => response.json())
    .then(livro => {

        document.title = livro.nome;

        // 🔥 1. Criação de todos os elementos primeiro
        const div = document.createElement("div");
        const div2 = document.createElement("div");
        const nome = document.createElement("h2");
        const imagem = document.createElement("img");
        const preco = document.createElement("p");
        const descricao = document.createElement("p");
        const btnExcluir = document.createElement("button");

        // 🔥 2. Adição de classes e IDs (Agora o 'preco' já existe!)
        div.classList.add("livro-detalhe");
        div2.classList.add("livro-info");
        preco.classList.add("livro-preco");
        btnExcluir.setAttribute("id", "btnExcluir");

        // 🔥 3. Atribuição de valores e textos
        nome.innerText = livro.nome;
        preco.innerText = "R$ " + livro.preco;
        imagem.src = livro.imagem;
        descricao.innerText = livro.descricao;
        btnExcluir.innerText = "Excluir";

        // 🔥 4. Lógica do botão excluir
        btnExcluir.addEventListener("click", () => {
            fetchExcluir(livro.id);
        });

        // 🔥 5. Montagem da estrutura (appendChild)
        div.appendChild(imagem);

        div2.appendChild(nome);
        div2.appendChild(preco);
        div2.appendChild(descricao);
        div2.appendChild(btnExcluir);

        div.appendChild(div2);
        container.appendChild(div);
    })
    .catch(error => {
        console.error("Erro no Fetch:", error);
        container.innerHTML = "<p>Erro ao carregar livro. Verifique se o servidor está rodando.</p>";
    });
}

// 🔥 função DELETE
function fetchExcluir(id) {
    const confirmar = confirm("Tem certeza que deseja excluir?");

    if (!confirmar) return;

    fetch("http://localhost:3000/livros/" + id, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(res => {
        alert(res.message);
        // Redireciona para a home após excluir
        window.location.href = "./index.html";
    })
    .catch(err => {
        console.error("Erro ao excluir:", err);
        alert("Erro ao excluir o livro.");
    });
}