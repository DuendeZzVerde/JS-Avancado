//String literals || template string

let apelido = "amorzinho"

let saudacao = `Olá, meu ${apelido}, tudo bem?`

alert(saudacao);

const horas = new Date();

let hora = horas.getHours();

//Operador ternario
alert(hora > 18 ? "Boa noite, meu amor" 
    : hora < 12 ? "Bom dia, minha vida"
    : "Boa tarde! Meu pudim");
