class Veiculo {
  constructor(fabricante, modelo, ano, tipo, qtdPortas) {
    this.fabricante = fabricante;
    this.modelo = modelo;
    this.ano = ano;
    this.tipo = tipo;
    this.qtdPortas = qtdPortas;
  }

  mostrarDadosDoVeiculo() {
    console.log(
      `${this.fabricante} ${this.modelo}, ${this.ano} (${this.tipo}), ${this.qtdPortas} portas`,
    );
  }

  mostrarMarca() {
    console.log(`O modelo do carro é: ${this.modelo}`);
  }

  acelerar() {
    console.log("Acelerando...");
  }
}

class Moto extends Veiculo {
  constructor(fabricante, modelo, ano, cilindradas) {
    super(fabricante, modelo, ano);
    this.cilindradas = cilindradas;
  }

  mostrarDadosDoVeiculo() {
    console.log(
      `${this.fabricante} ${this.modelo}, ${this.ano}, ${this.cilindradas} cilindradas`,
    );
  }
}

class Carro extends Veiculo {
  constructor(fabricante, modelo, ano, tipo, qtdPortas) {
    super(fabricante, modelo, ano, tipo, qtdPortas);
  }

  mostrarDadosDoVeiculo() {
    console.log(
      `${this.fabricante} ${this.modelo}, ${this.ano} (${this.tipo}), ${this.qtdPortas} portas`,
    );
  }
}

const meuCarro = new Carro("Ford", "KA", 2008, "Sedan", 4);
const minhaMoto = new Moto("Yamaha", "K2", 2008, 300);

