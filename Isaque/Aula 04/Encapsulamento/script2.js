class Produto {
    constructor (nome, valor){
        this.nome = nome;
        this.valor = valor
    }
   
    set valor (valor){
        if(valor <= 100){
            this._valor = valor - (valor * 0.05);
        }
        if(valor > 100 && valor < 200){
            this._valor = valor - (valor * 0.10);
        }

    }

    get valor (){
        return this._valor;
    }
}

let produto = new Produto("Teclado", 150);

console.log("Valor")