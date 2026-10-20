import Produto from "../model/Produto";

export function DetalheProduto(produto){
    const divDetalhes = document.getElementById("detalhe-produto");
    divDetalhes.innerText = `
    <h2>Nome: ${produto.nome}</h2>
    <p>Valor: R${produto.valor}</p>
    <p>Estoque: ${produto.qtdEstoque}</p>
    <button>Comprar</button>
    <br>
    <a href="index.html">Voltar à lista de produtos</a>
    `
}