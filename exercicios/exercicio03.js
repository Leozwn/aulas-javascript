`use strict`

const aluno = {

        // propriedade: valor
        nome: "Harry Kane",
        data_de_nascimento:"28/7/1993",
        
        // proriedades: {descrição}
        Endereço: "Rua astorga",
        rua: "Astorga",
        número: 33 ,
        bairro: "lagoa",

        // propriedades: [valores]
        telefones:["40028922", "(11) 955909548" ]
    } 

      
// console.log(`Nome: ${aluno[0].nome}, telefone: ${aluno[0].telefones[1]} e bairro:  ${aluno[0].bairro}`);

    // acessando propriedade simples:
    console.log(`Nome: ${aluno.nome}`);
    
    // Acessando propriedade que é um ARRAY
    console.log(`Telefone: ${aluno.telefones[1]}`);

    // Acessando propriedade que é um OBJETO
    console.log(`bairro: ${aluno.bairro}`);
    

  
   
    
    



