
let estoque = [];


const inputNome = document.getElementById("nome");
const inputPreco = document.getElementById("preco");
const inputQtd = document.getElementById("quantidade");
const inputCategoria = document.getElementById("categoria");
const inputIdUnico = document.getElementById("idUnico");

const listaProdutosDiv = document.getElementById("listaProdutos");

document.getElementById("cadastrar").addEventListener("click", function() {
    const nome = inputNome.value;
    const preco = Number(inputPreco.value);
    const quantidade = Number(inputQtd.value);
    const categoria = inputCategoria.value;
    const id = Number(inputIdUnico.value);


    if (!nome || !id || preco <= 0) {
        alert("Preencha Nome, ID e Preço corretamente!");
        return;
    }

    
    if (estoque.some(p => p.id === id)) {
        alert("Este ID já está cadastrado!");
        return;
    }

    const novoProduto = { id, nome, preco, quantidade, categoria };
    estoque.push(novoProduto);
    
    alert("Produto cadastrado com sucesso!");
    limparCampos();
});


document.getElementById("listar").addEventListener("click", function() {
    renderizarLista(estoque);
});


document.getElementById("ordenar").addEventListener("click", function() {

    const listaOrdenada = [...estoque].sort((a, b) => b.quantidade - a.quantidade);
    renderizarLista(listaOrdenada);
});


document.getElementById("btnAtualizar").addEventListener("click", function() {
    const idBusca = Number(inputIdUnico.value);
    const produto = estoque.find(p => p.id === idBusca);

    if (produto) {
        
        if (inputNome.value) produto.nome = inputNome.value;
        if (inputPreco.value) produto.preco = Number(inputPreco.value);
        if (inputQtd.value) produto.quantidade = Number(inputQtd.value);
        if (inputCategoria.value) produto.categoria = inputCategoria.value;

        alert("Produto atualizado!");
        renderizarLista(estoque);
    } else {
        alert("Digite um ID válido no campo 'ID Único' para atualizar.");
    }
});


document.getElementById("btnDeletar").addEventListener("click", function() {
    const idParaRemover = Number(inputIdUnico.value);
    
    const tamanhoAntes = estoque.length;
    estoque = estoque.filter(p => p.id !== idParaRemover);

    if (estoque.length < tamanhoAntes) {
        alert("Produto removido!");
        renderizarLista(estoque);
    } else {
        alert("ID não encontrado para deletar.");
    }
});



function renderizarLista(arrayParaExibir) {
    listaProdutosDiv.innerHTML = ""; 
    
    if (arrayParaExibir.length === 0) {
        listaProdutosDiv.innerHTML = "<p>Estoque vazio.</p>";
        return;
    }

    arrayParaExibir.forEach(p => {
        const pElement = document.createElement("p");
        pElement.textContent = `ID: ${p.id} | Nome: ${p.nome} | Qtd: ${p.quantidade} | Preço: R$${p.preco} | Cat: ${p.categoria}`;
        listaProdutosDiv.appendChild(pElement);
    });
}

function limparCampos() {
    inputNome.value = "";
    inputPreco.value = "";
    inputQtd.value = "";
    inputCategoria.value = "";
    inputIdUnico.value = "";
}
function registrarAcao(mensagem) {
    const agora = new Date();
    const horario = agora.toLocaleTimeString(); 
    
    const entrada = `[${horario}] ${mensagem}`;
    
   
    historicoAcoes.unshift(entrada); 
    
    renderizarHistorico();
}


function renderizarHistorico() {
    listaHistoricoDiv.innerHTML = historicoAcoes
        .map(acao => `<p>${acao}</p>`)
        .join("");
}


document.getElementById("limparHistorico").addEventListener("click", () => {
    historicoAcoes = [];
    renderizarHistorico();
});

registrarAcao(`Produto"{nome}" (ID: ${id}) foi cadastrado!`);
registrarAcao(`Produto de ID: ${idParaRemover} foi REMOVIDO.`);
registrarAcao(`O preço do produto "${produto.nome}" foi alterado.`);
