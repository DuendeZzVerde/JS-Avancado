// Acessando um elemento pelo id
let titulo = document.getElementById("titulo");

titulo.inneText += " - Escola de tecnologia e inovação";
titulo.style.color = "blue";

// Acessando elementos pela class
let cursos = document.getElementsByClassName("cursos");

let curso = cursos[0];

curso.innerHTML += "<li>Backend</li>";

let li = document.createElement("li");

li.innerHTML = "Delphi";

curso.appendChild(li);

let estaOculto = false;
let button_oculto = document.getElementById("button_oculto");
let campo_cursos = document.getElementById("campo_cursos");

function alterarVisibilidade() {
    if (estaOculto) {
        button_oculto.innerText = "Mostrar Cursos";
        campo_cursos.style.display = "none";
        estaOculto = !estaOculto;
    } else {
        button_oculto.innerText = "Ocultar Cursos";
        campo_cursos.style.display = "block";
        estaOculto = !estaOculto;
    }
}