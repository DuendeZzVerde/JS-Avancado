let input = document.getElementById("tarefa");
let titulo = document.getElementById("titulo-lista");
let lista = document.getElementById("titulo-de-tarefas");
let cores = ["red", "blue", "green"]
let posicao_cores = 0;

function cadastrar() {
    let valor_input = input.value;
    if (valor_input == "") {
        alert("Preecha com uma tarefa!");
        return;
    }

    titulo.innerText = "itens cadastrados: ";
    const li = document.createrElement("li");
    li.style.color = cores[posicao_cores];
    posicao_cores++
    li.innerText = valor_input;
    lista.appendChild(li);
    input.value = "";

    if (posicao_cores > 2) {
        posicao_cores = 0;
    }
}

