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
  return multiplicar(largura, altura)
}

const verificarParOuImpar = (numero) => {
   if (numero % 2 === 0) { 
    return "par"
   }
    return "ímpar"
}

const calcularRaizQuadrada = (numero) => {
  return Math.sqrt(numero)
}

const calcularHipotenusa = (cateto1, cateto2) => {
  const quadrado1 = elevarPotencia(cateto1, 2)
  const quadrado2 = elevarPotencia(cateto2, 2)
  const somaQuadrados = somar(quadrado1, quadrado2)
  return calcularRaizQuadrada(somaQuadrados)
}

console.log(verificarParOuImpar(3))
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
