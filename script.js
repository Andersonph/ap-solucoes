// ==========================================
// EXIBIÇÃO DAS CATEGORIAS DO CATÁLOGO
// ==========================================

// Seleciona os links dos serviços
const linksServicos = document.querySelectorAll(".servico, .outros-servicos");

// Seleciona a seção do catálogo
const catalogo = document.getElementById("catalogo");

// Seleciona todas as categorias
const categorias = document.querySelectorAll(".categoria");

// Controla o clique em cada serviço
linksServicos.forEach(function (link) {

    link.addEventListener("click", function (evento) {

        evento.preventDefault();

        // Identifica a categoria selecionada
        const destino = link.getAttribute("href");
        const categoriaSelecionada = document.querySelector(destino);

        // Oculta todas as categorias
        categorias.forEach(function (categoria) {
            categoria.hidden = true;
        });

        // Exibe o catálogo e a categoria selecionada
        catalogo.hidden = false;
        categoriaSelecionada.hidden = false;

        // Rola a página até o catálogo
        catalogo.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ==========================================
// CARREGAMENTO DO CATÁLOGO DE FECHADURAS
// ==========================================

const listaSobrepor = document.getElementById("lista-sobrepor");
const listaEmbutir = document.getElementById("lista-embutir");
const listaOlhosMagicos = document.getElementById("lista-olhos-magicos");

// Formata os valores em reais
function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

// Carrega os dados do arquivo JSON
fetch("dados/fechaduras.json")

    .then(resposta => resposta.json())

    .then(fechaduras => {

        fechaduras.forEach(function (produto) {

            criarCard(produto);

        });

    })

    .catch(erro => {

        console.error("Erro ao carregar as fechaduras:", erro);

    });

// ==========================================
// CARREGAMENTO DO CATÁLOGO DE OLHOS MÁGICOS
// ==========================================

fetch("dados/olhos-magicos.json")

    .then(resposta => resposta.json())

    .then(olhosMagicos => {

        olhosMagicos.forEach(function (produto) {

            criarCard(produto);

        });

    })

    .catch(erro => {

        console.error("Erro ao carregar os olhos mágicos:", erro);

    });

// ==========================================
// CRIAÇÃO DOS CARDS DOS PRODUTOS
// ==========================================

function criarCard(produto) {

    const card = document.createElement("article");

    card.className = "produto";

    card.innerHTML = `

        <img src="${produto.imagem_principal}" alt="${produto.nome}">

        <div class="produto-conteudo">

            <h5>${produto.nome}</h5>

            <ul class="produto-caracteristicas">
                ${produto.destaques.map(item => `<li>${item}</li>`).join("")}
            </ul>

            <div class="produto-valores">
                <p>Produto: ${produto.preco_produto}</p>
                <p>${produto.material_incluso ? "Total instalado" : "Instalação"}: ${formatarPreco(produto.preco_instalacao)}</p>
            </div>

            <button type="button" class="produto-botao">
                Ver detalhes
            </button>

        </div>

    `;

    // Controla o botão de detalhes
    card.querySelector(".produto-botao").addEventListener("click", function () {

        abrirModal(produto);

    });

    // Insere o card na categoria correspondente
    if (produto.tipo === "sobrepor") {

        listaSobrepor.appendChild(card);

    } else if (produto.tipo === "embutir") {

        listaEmbutir.appendChild(card);

    } else if (produto.tipo === "convencional" || produto.tipo === "digital") {

        listaOlhosMagicos.appendChild(card);

    }

}


// ==========================================
// JANELA DE DETALHES DO PRODUTO
// ==========================================

const modalProduto = document.getElementById("modal-produto");
const fecharModal = document.getElementById("fechar-modal");

let produtoAtual = null;
let imagemAtual = 0;

// Atualiza a imagem da galeria
function atualizarImagem() {

    document.getElementById("modal-imagem").src =
        produtoAtual.imagens[imagemAtual];

    document.getElementById("modal-imagem").alt =
        produtoAtual.nome;

    document.getElementById("contador-imagens").textContent =
        `${imagemAtual + 1} de ${produtoAtual.imagens.length}`;

}

// Abre a janela de detalhes
function abrirModal(produto) {

    produtoAtual = produto;
    imagemAtual = 0;

    document.getElementById("modal-nome").textContent =
        produtoAtual.nome;

    document.getElementById("modal-caracteristicas").innerHTML =
        produtoAtual.caracteristicas
            .map(item => `<li>${item}</li>`)
            .join("");

    document.getElementById("modal-compatibilidade").textContent =
        produtoAtual.compatibilidade;

    document.getElementById("modal-preco-produto").textContent =
        `Produto: ${produtoAtual.preco_produto}`;

    document.getElementById("modal-instalacao").textContent =
        `${produtoAtual.material_incluso ? "Total instalado" : "Instalação"}: ${formatarPreco(produtoAtual.preco_instalacao)}`;

    atualizarImagem();

    modalProduto.showModal();

}

// Fecha a janela
fecharModal.addEventListener("click", function () {

    modalProduto.close();

});

// Imagem anterior
document.getElementById("imagem-anterior").addEventListener("click", function () {

    imagemAtual--;

    if (imagemAtual < 0) {
        imagemAtual = produtoAtual.imagens.length - 1;
    }

    atualizarImagem();

});

// Próxima imagem
document.getElementById("proxima-imagem").addEventListener("click", function () {

    imagemAtual++;

    if (imagemAtual >= produtoAtual.imagens.length) {
        imagemAtual = 0;
    }

    atualizarImagem();

});


// =========================================
// INTEGRAÇÃO COM WHATSAPP
// =========================================

const numeroWhatsApp = "5511948330882";

// Função para abrir o WhatsApp com uma mensagem personalizada
function abrirWhatsApp(mensagem) {
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
}

// Botão principal de atendimento
const botaoWhatsApp = document.querySelector(".botao-whatsapp");

botaoWhatsApp.addEventListener("click", function () {
    abrirWhatsApp("Olá, Anderson! Gostaria de obter mais informações sobre os serviços da AP Soluções.");
});


// Botão de orçamento do produto selecionado
const botaoModalOrcamento = document.getElementById("modal-orcamento");

botaoModalOrcamento.addEventListener("click", function () {

    const nomeProduto = document.getElementById("modal-nome").textContent;

    const mensagem = `Olá, Anderson! Gostaria de solicitar um orçamento para a instalação do produto ${nomeProduto}.`;

    abrirWhatsApp(mensagem);

});


// Botões de orçamento dos serviços
const botoesServicos = document.querySelectorAll(".botao-orcamento[data-servico]");

botoesServicos.forEach(function (botao) {

    botao.addEventListener("click", function (evento) {

        evento.preventDefault();

        const servico = botao.dataset.servico;

        const mensagem = `Olá, Anderson! Gostaria de solicitar um orçamento para o seguinte serviço: ${servico}.`;

        abrirWhatsApp(mensagem);

    });

});