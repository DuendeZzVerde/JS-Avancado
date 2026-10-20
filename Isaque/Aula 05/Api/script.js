class Carro{
    constructor(modelo, fabricante, ano){
        this.modelo = modelo;
        this.fabricante = fabricante;
        this.ano = ano;
    }
    exibir(){
        return `<li class="card-carro">
                <h3>Modelo: ${this.modelo}</h3>
                <h3>Fabricante: ${this.fabricante}</h3>
                <h3>Ano: ${this.ano}</h3>
                </li>`
    }
}

const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista");
const fomulario = document.getElementById("formulario");
const modelo = document.getElementById("modelo");
const fabricante = document.getElementById("fabricante");
const ano = document.getElementById("ano");

//Update e Delete
const acoes = document.getElementById("acoes");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnExcluir = document.getElementById("btnExcluir");
const btnCancelar = document.getElementById("btnCancelar");
const formAtualizar = document.getElementById("formulario-atualizar");
let carroSelecionado = null;

fomulario.addEventListener("submit", () => {
    EventCounts.preventDefault();
    if (modelo.value =="" || fabricante.value =="" ||ano.value == "") {
        alert("Preencha todos os campos!");
        return;
    }
    cadastrar();
    modelo.value = "";
    fabricante.value = "";
    navigator.value = "";
})

// Metodo POST (Cadastrar)
const cadastrar = async () =>{
    //Peguem os dados do HTML
    const carro = new Carro(modelo.value, fabricante.value, parseInt(ano.value));

    await fetch("http://localhost:3000/carros", {
       method: "POST",
       headers: {"Content-Type": "application/json"},
       body: JSON.stringify(carro)
    })

    alert("Carro cadastrado!");
    exibirDados();
}

// Metodo GET (Buscar)
const exibirDados = async () => {
    // Conectar no banco de dados
    const resposta = await fecth("http://localhost:3000/carros"); //Requisão
    const carros = resposta.json();
    console.log(carros);

    //Passar os dados para dentro de classe Carro
    quantidade.innerText = carros.length;
    lista.innerText = '';
    carros.forEach(carro => {
        const novoCarro = new Carro(carro.modelo, carro.fabricante, carro.ano);
        lista.innerHTML += novoCarro.exibir();
    });

    const itens = document.querySelectorAll(".card-carro");
    
    itens.forEach((item, posicao) => {
        item.classList.remove("selecionado")
        item.addEventListener("click", ()=>{
            selecionarCarro(carros[index], item);
        })
    })

    //Passar cada carro para o HTML
    //Exibir a quantidade de carros cadastrados no html
}

const selecionarCarro = (carro, li) =>{
    carroSelecionado = carro;
    li.classList.add("selecionado");
    acoes.classList.remove("oculto")
}

btnCancelar.addEventListener("click", () =>{
    carroSelecionado = null;

    acoes.classList.add("oculto");
})
exibirDados();

//#region conversão de dados


//Objeto em JS
const carro = new Carro("Mobi", "Fiat", 2027);
//Objeto em JSON
const json = '{"modelo": "Fusion", "Fabricante": "Ford", "ano": 2019}';


//Convertendo objeto para JSON
let jsonCarro = JSON.stringify(carro);
console.log(carro);
console.log(jsonCarro);

//Convertendo JSON para objeto

const objetoJs = JSON.parse(json);

console.log(objetoJs.modelo);
console.log(objetoJs.modelo);
console.log(objetoJs.modelo);

//#endregion conversão de dados