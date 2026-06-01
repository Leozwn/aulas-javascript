'use strict';

//  Exemplo 1 : objeto com dados de uma pessoa 
console.log("Exemplo 1:");
const pessoa = {    // objeto usa chaves({})
    //propriedade: valor
    nome: "Chapolin Colorado",
    idade: 25, 
    cidade: "São Paulo", 
    estado: "SP", 
    "Empresa que Trabalha": "Senac" //atenção nesse caso
};


// Acesso direto (pra programdor)
console.log(pessoa);

// Acesso a cada propriedade
console.log(pessoa.nome);
console.log(pessoa.idade +" anos");

console.log(pessoa["nome"]); //usando [] menos comum
console.log(pessoa["Empresa que Trabalha"]); //[] obrigatório


/* pessoa.nome = "Léo";
pessoa.idade = 18;
console.log(pessoa);
*/

console.log("\n ---");  // gambiarra pra pular linha

// Exemplo 2: objeto COM array
console.log("\nExemplo 2 :");

const livro = {
    título : "O Senhor dos Anéis",
    autor : "J.R.R. Tolkien",
    volumes : [
        "A Sociedade do Anel",
        "As Duas Torres",
        "O Retorno do Rei"
    ]
};

console.log(livro);

console.log(`${livro.título} é famoso`);
console.log(`${livro.volumes[0]} é o primeiro livro`);


// exemplo 3: array de objetos
console.log("\nExemplo 3 :");

const livros = [
    {
        titulo: "O homem de Giz",
        ano: 2011
    },
    {
        titulo: "O pequeno Prícipe",
        ano: 1947
    },
    {
        titulo: "Duna",
        ano: 1965
    }
];

console.log(livros);
console.log(livros[1].titulo);

// Mini-exercicio:
/* Acesse adequadamente os dados do array livros e mostre a mensagem:

os livros Homem Giz e Duna são titulos famosos na literatura. Respectivamente, foram lançados em 2011 e 1965.*/

console.log(`os livros ${livros[0].titulo} e ${livros[2].titulo} são titulos famosos na literatura. Respectivamente, foram lançados em ${livros[0].ano} e ${livros[2].ano}.`);

    




