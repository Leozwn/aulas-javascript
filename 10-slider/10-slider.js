"use strict"

// Criando/comfigurando objeto de opções para o slider
const opcoes = {
    type: 'loop',  //ativar loop
    autoplay: true,  //loop
    interval: 5000,  //tempo
    // pagination: false  ->  tirar as bolinhas embaixo
    
    // Design responsivo
    perPage: 3,    // = por pagina 3 slides
    gap: "1rem",
    breakpoints: {    // mediaquery so q no js 
        800: { perPage: 2},
        600: { perPage: 1}
    }
};

//Criando e guardando o slider em memória
const slider = new Splide( '.splide', opcoes );

//ativando
slider.mount();