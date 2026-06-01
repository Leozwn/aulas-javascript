'use strict'

//media seria a + b /2 = media
//resultado: se for < 7 é reprovado (red /css) 
//resultado: se for > 7 é aprovado (grenn or blue /css)

const formularioEx07 = document.querySelector("#formularioEx07")
const Inputnota1 = formularioEx07.querySelector("#nota1")
const Inputnota2 = formularioEx07.querySelector("#nota2")
const pMedia = document.querySelector("#media")
const situacao = document.querySelector("#situacao")

formularioEx07.addEventListener("submit", function(event){
    event.preventDefault();  //envio de formulario , p/ n da erro

    const nota1 = Number(Inputnota1.value);
    const nota2 = Number(Inputnota2.value);
    const media = (nota1 + nota2) / 2  //media

    if (Inputnota1.value === "" || Inputnota2.value === "") {
        pMedia.textContent = "Por favor preencha esses dois campos, nota1 e nota2!"
        pMedia.style.color = "blue"
        return;  // para a execução aqui
    }


    if (media >=7){
        pMedia.textContent = `Média: ${media}`
        pMedia.style.color = "green"
        situacao.textContent = "Aprovado"
        situacao.style.color = "green" 
    } else {
        pMedia.textContent = `Média: ${media}`
        pMedia.style.color = "red"
        situacao.textContent = "Reprovado Ruim"
        situacao.style.color = "red"
    }

    formularioEx07.reset();      
    formularioEx07.focus();

})
    






