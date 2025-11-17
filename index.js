/**** Escreva o código abaixo 👇******/

const somar = (numero1, numero2) => {
  return numero1 + numero2
}

const multiplicar = (numero1, numero2) => {
  return numero1 * numero2
}

const subtrair = (numero1, numero2) => {
  return numero1 - numero2
}

const dividir = (numero1, numero2) => {
  if (numero2 === 0) {
    throw new Error("Erro: divisão por zero")
  }
  return numero1 / numero2
}

const calcularMedia = (nota1, nota2, nota3, nota4) => {
  return (nota1 + nota2 + nota3 + nota4) / 4
}
  
const elevarPotencia = (base, expoente) => {
  return Math.pow(base, expoente)
} 

const calcularAreaRetangulo = (largura, altura) => {
  return largura * altura
}

const verificarParOuImpar = (numero) => {
  return numero % 2 === 0 ? "par" : "ímpar"
}

const calcularRaizQuadrada = (numero) => {
  return Math.sqrt(numero)
}

const calcularHipotenusa = (cateto1, cateto2) => {
  return Math.sqrt(Math.pow(cateto1, 2) + Math.pow(cateto2, 2))
}

/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
