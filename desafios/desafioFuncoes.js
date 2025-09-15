// Criar uma função que exibe "Olá, mundo!" no console.

function saudacao() {
    console.log('Olá Mundo!');
}

// Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.

function saudacaoPorNome(nome) {
    console.log(`Olá, ${nome}`);
}

// Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.

function dobro(numero) {
    return numero * 2;
}

// Criar uma função que recebe três números como parâmetros e retorna a média deles.

function media(n1,n2,n3) {
    return Number(n1 + n2 + n3) / 3;
}

// Criar uma função que recebe dois números como parâmetros e retorna o maior deles.

function maiorNumero(n1,n2){
    return n1 > n2 ? n1 : n2;
}

// Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo

function multiplicaMesmoNumero(n1){
    return n1 * n1;
}

saudacao();
saudacaoPorNome("Vinnicius");
let dobroNumero = dobro(2);
console.log(dobroNumero);

let media3Numeros = media(3,5,6);
console.log(media3Numeros.toFixed(2));


let maior = maiorNumero(8,9);
console.log(maior);

let multiplica = multiplicaMesmoNumero(12);
console.log(multiplica);