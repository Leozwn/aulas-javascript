`use strict`

let valorCompra = 500;
let desconto = 0;
let economizado = 0;
let valorFinal = 0;

if (valorCompra > 300){
    desconto = 0.20
}else if(valorCompra > 100){
    desconto = 0.10
} else {
  desconto = 0;
}

economizado = valorCompra * desconto
valorFinal = valorCompra - economizado
console.log("valor da compra: ", valorCompra);
console.log("Valor do desconto : ",desconto);
console.log("Valor final da compra : ",valorFinal);
console.log("Valor economizado: ",economizado);


