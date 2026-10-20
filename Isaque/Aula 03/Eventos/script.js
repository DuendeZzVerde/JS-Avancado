//Eventos são uma forma de verificar um acontecimento da pagina

document.addEventListener("DOMContentLoaded", () =>{
    const botao = document.createElement("button");
    botao.innerText = "Clique aqui";
    botao.addEventListener("click", () =>{
        alert("O botão foi clicado!");
    });
    document.body.appendChild(botao);
    exibirTarefa(tarefas);

})

const tarefas = ["Lavar louça", "Passear com cachorro", "Arrumar cama", "Lavar o quintal", "Tirar o coco do cachorro", "Tirar lixo"];

const exibirTarefa = tarefas =>{
    const ol = document.getElementById("lista");
    ol.innerHTML = "";
    tarefas.forEach(tarefa =>{
        //ol.innerHTML = `<li>${tafera}<li/>`;
        const li = document.createElement("li");
        li.innerText = `${tarefa}`;
        ol.appendChild(li);
    });
}

const input = document.getElementById("tarefa-input");

input.addEventListener("input", () =>{
    const valorBusca = input.value.toLowerCase();
    //DESAFIO -> CRIEM UMA LISTA DE FILTRADOS
    const filtrados = tareras.filter(tarefa => tarefa.   
    toLowerCase().startsWith(valorBusca));
    exibirTarefa(filtrados);
});