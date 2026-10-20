class Produto {
    constructor(nome, valor, estoque){
        this.nome = nome;
        this.valor = valor;
        this.estoque = estoque;
        this.identificar = `Nome: ${this.nome}, Valor: R${this.valor}, Estoque: ${this.estoque}`
    }
}

//Criar uma lista com 5 produtos!

const produtos = [];

produtos.push(new Produto("Teclado Gamer", 250, 5));
produtos.push(new Produto("Teclado sem fio", 200, 2));
produtos.push(new Produto("Teclado com fio", 150, 5));
produtos.push(new Produto("Ps2 sem fio", 700, 10));
produtos.push(new Produto("Touchpad", 120, 5));
let printarProduto = produto => console.log(produto.identificar);

console.log("lista original:");
produtos.forEach(produto => console.log(produto.identificar));
console.log("======================");
//Filter -> Filtrar itens especificos da lista!
console.log("Filtardo teclados");

let listaTeclados = produtos.filter(produto => {
    return produto.nome.startsWith("Teclado");
});
    
listaTeclados.forEach(printarProduto);

//Map -> Cria uma nova lista de acordo com um determinado atributo
let valoresDosProdutos = produtos.map(produto => produto.valor);

console.log("Lista de float:");
valoresDosProdutos.forEach(valor => console.log(valor));

//Reduce -> Acumula os valores dentro de uma lista / retorna a soma
let total = valoresDosProdutos.reduce((total, valor) => total + valor, 0);
let mediaDosProdutos = total / valoresDosProdutos.length;
console.log("A soma dos produtos é de R$" + total);
console.log("A média dos produtos é de R$" + mediaDosProdutos);

//Sort -> ordernar os itens da lista

let produtosOrdenadosPorNome = produtos.sort((a,b) => a.nome.localeCompare(b.nome));

console.log("Lista em ordem alfabetica:");
produtosOrdenadosPorNome.forEach(printarProduto);

//Ordernar por ordem crescente pelo valor
let produtosOrdenadosPorValor = produtos.sort((a,b) => a.valor - b.valor);

console.log("Lista do mais barato para o mais caro:");
produtosOrdenadosPorValor.forEach(printarProduto);

//Find -> Busca item na listal

let nomeBusca = "Ps2 sem fio";

const produtosEncontrado = produtos.find(produto => produto.nome == nomeBusca);

console.log("Buscando pelo Ps2 sem fio");

console.log(produtosEncontrado ? produtosEncontrado.identificar : "Não encontramos!")