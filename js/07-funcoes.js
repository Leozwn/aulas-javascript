'use strict'

// 1) Função anônima: criada/associada a uma constante
const exemplo1 = function(){
    console.log("Olá! Esta é uma função anônima");
};
// Chamar/invocar a função
exemplo1();

// Atenção: nesta sintaxe (função anônima) você deve PRIMEIRO decalrar a função, para so depois chama-la

// 2) Função nomeada/declarada; criada de forma livre
exemplo2(); //Chamada antes (funciona!)

function exemplo2(){
    console.log("Oi! Esta é uma função declarada/nomeada ");
};

exemplo2(); // chamada depois (funciona!)

// 3) Arrow function (função flecha/seta): cria/associa a uma constante
const exemplo3 = () => {
    console.log("E aqui temos uma arrow function!");
};
exemplo3();  // Atenção: só pode chamar DEPOIS de declarar 

/* Funções com parâmetros (ou argumentos)
Usamos parâmetros quando é necessário que a função receba algum dado de entrada parar realizar processamentos.

Exemplo: uma função que calcula frete, precisaria receber dados como CEP de entrega, peso dos produtos etc. */
console.log("\nFunções com parâmentros/argumentos:");


/* Parâmetro com valor padrão: declaramos o parâmetro e colocamos um valor nele caso nada seja passadi na chamada da dunção, é este valor que oassa a ser usado */
function darUmaSaudacao( nome = "Visitante"){
    console.log("Bem-vindo(a) "+nome );
};    
    
// chamando a função e passando valores (nomes) diferentes
darUmaSaudacao("Marcelo");
darUmaSaudacao("Gabriel");
darUmaSaudacao("Pérola");
darUmaSaudacao();  // neste caso, visitante passa a ser usado 



console.log("\nfunções com parâmetros e RETORNO de resultado");

function multiplicar(valor1, valor2){
    return valor1 * valor2;
};
console.log("Resultado 1 : "+multiplicar(10, 5));


let resultado2 = multiplicar(100, 50); //recebendo/guardando o retorno da função 
console.log("Resultado 2: "+resultado2);

let resultado3 = multiplicar(1000, 500);
console.log("Resultado 3: "+resultado3);

// Formatar valores monetários
let preco = 5000;
let desconto = preco * 0.10;
let precoFinal = preco - desconto;

function formatarMoeda(valor){
    return new Intl.NumberFormat("pt-br", {
        style: "currency",  //moeda
        currency: "BRL",
        minimumFractionDigits: 2
    }).format(valor);
};

console.log("Preço inicial: "+formatarMoeda(preco));
console.log("Preço Desconto: "+formatarMoeda(desconto));
console.log("Preço Preço Final: "+formatarMoeda(precoFinal));


console.log("\n\n");

//  Versão 1 : sintaxe normal (declarada/nomeada)
/* function calcularDobro(valor){
    return valor * 2;
} */



// Versão 2: sintaxe ARROW FUNCTION
/* const calcularDobro = (valor) => {
    return valor * 2;
} */


// Versão 3: sintaxe ARROW FUNCTION com retorno implicíto 
/*Nesta versão, podemos omitir os parênteses (pois há somente UM parâmetro) e as chaves e return (pois há somente uma única ação sendo feita).
 */
const calcularDobro = valor => valor * 2;



// Chamada da função (obs: sempre APÓS declarar a Arrow Function)
console.log(calcularDobro(10));


/* Versão 1:  Função callback (função como parâmetro de outra função) */
const numeros = [10, 20, 5, 123];
/* const numerosMultiplicados = numeros.map( function(numero){  //map permite isso
    return numero * 3;
} );  */


// Versão 2: usando função callback Arrow function
const numerosMultiplicados = numeros.map ( numero =>  numero * 3 )

console.log(numeros);
console.log(numerosMultiplicados);













