'use strict'

const opcoes = {
    captions: true, // Define se terá legenda
    captionSelector: 'img', // De onde vai pegar a legenda
    captionsData: 'alt', // selecionar o atributo
    overlayOpacity: 0.8, // Por padrão
    
    loop: true,
    animationSpeed: 350,
}
 
 
const box = new SimpleLightbox('.galeria a', opcoes)

