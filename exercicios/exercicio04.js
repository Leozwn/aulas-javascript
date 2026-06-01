`use strict`;


let estoque = 1000

if(estoque == 0){
    console.log("Estoque está em situação CRÍTICO");
} else if(estoque <= 10) {
    console.log("Estoque está em situação BAIXO");
} else {
    console.log("Estoque está em situação NORMAL");
}
    
// Refatoração/refatora: implementar melhoria
let resultado; 
if(estoque == 0){
    resultado = "crítica";
} else if(estoque <= 10){
    resultado= "baixo";
} else {
    resultado = "normal";
}

console.log("Estoque está em situação " +resultado);



    
    
