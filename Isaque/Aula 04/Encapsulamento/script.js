class Carro{
    constructor(modelo, ano, placa){
        this.modelo == modelo;
        this.ano = ano;
        this.placa = placa;
        this.estado = () => {
            const data = new Date();
            retrun this.ano >= (data.getFullYear() - 3) ? "Seminovo": "Usado";
        }
    }
    //Get -> metodo para pegar o valor
    get placa(){
        retrun this._placa == undefind ? "Placa ainda não foi definida" : this._placa;
    }
    //Set -> Metodo para definir o valor
    set placa(novaPlaca){
        //Regular Expression || Regex
        const padraoPlaca = /^[A-Z]{3}-[0-9]{4}$/;

        retrun padraoPlaca.test(novaPlaca) ? this._placa = novaPlaca : console.log ("Placa inválida!");
    }

    apresentar = () =>{
        retrun `Modelo: ${this.modelo}
        Ano: ${this.ano}
        Placa: ${this.placa}
        Estado : ${this.estado()}`
    }

}
//Criem um carro e testem!

let carro = new Carro("Palio", 2010, "ABC-1234");

console.log(carro.apresentar());

//Criar um modelo para pessoa com cpf de 11 digitos numericos

// /[0-9]{11}/

// /*[0-9]{3}.[0-9]{3}-[0-9]{2}$/