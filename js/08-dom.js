'use strict';

/* Funções/métodos de seleção de elementos:
getElementById, getElementsByClassName, getElementsBytagName

querySelector, querySelectorALL -> depende dos seletores do css*/

// Seletores de css
/* Seletor ID : #valor
Seletor CLASSE: .valor
Seletor descendente: div p {}
Seletor Pseudo-classe : img:hover*/


// Exemplo 01
// Selecionado os elementos
const pValor = document.querySelector("#valor");
const botaoSomar = document.querySelector("#somar");
const botaoSubtrair = document.querySelector("#subtrair");

/* Sobre Event Listener
Sempre que quisermos trabalhar com interações de qualquer natureza em nossa página, é necessário adicionar um ouvinte de evento (addEventListener) ao elemento que desejamos manipular. E quando o evento acontecer, uma função callback é a responsalvel por executar as ações que queremos. */

//variavel para receber a contagem a cada clique
let contador = 0;

// Iniciando o botão subtrair com estado desabilitado
botaoSubtrair.disabled = true;

botaoSomar.addEventListener("click", function(){
    // Incrementando a contagem 
    contador++;    
    
    // acessa o elemento selecionado e mostra o valar de contador
    pValor.textContent = contador;

    botaoSubtrair.disabled = false;  //DESLIGADO
});

botaoSubtrair.addEventListener("click", function(){
    //1)Como impedir q o contador negativo fique negativo?
    // 2) Como desativar o botao subtrair quando a contagem for zero?
   
    // 1) e 2)
    contador--;  // Decrementando a contagem  
    if (contador <= 0) {
        botaoSubtrair.disabled = true;  //DESLIGADO
    }   
    
    pValor.textContent = contador;  // Acessa e mostra
});
    

// Exemplo 2)

// Selecionando os elementos
const imgFoto = document.querySelector(".foto");

//selecionando todos os botões do exemplo
const botoesDeFoto = document.querySelectorAll("[data-foto]")

//Percorrer os elementos do array de botões (NodeList)
for (const botao of botoesDeFoto){

    // Para cada botão, monitorar o evento de clique
    botao.addEventListener("click", function(){
        // console.log(botao.textContent);


        // Lendo o valor do atributo data-foto usando dataset = dataset= data
        const imagem = botao.dataset.foto;
        const texto = botao.dataset.texto;

        //Adicionando ao img a imagem e o texto seleionados
        imgFoto.src = imagem ;
        imgFoto.alt = texto;
    })
};

// Exemplo 3
const textareaMensagem = document.querySelector("#mensagem");
const spanContadorCaracteres = document.querySelector("#contador");
const spanContadorRegressivo = document.querySelector("#regressivo");

//  Evento "input": Captura do que é digitado
textareaMensagem.addEventListener("input", function(){
    //  Capturando a quantidade de caracteres digitados
    let totalCaracteres = textareaMensagem.value.length;

    // Exibir o total caracteres no span ,   textcontent = mostra o conteudo
    spanContadorCaracteres.textContent = totalCaracteres;
    
    // Contagem regressiva
    const limiteMaximo = 100;
    const contagemRegressiva  = limiteMaximo - totalCaracteres;  //limite - qtd digitada
    spanContadorRegressivo.textContent = contagemRegressiva
  
 
    if (totalCaracteres >= limiteMaximo) {
        spanContadorCaracteres.classList.add("excesso");
        textareaMensagem.style.background = "pink";
    } else {
        spanContadorCaracteres.classList.remove("excesso");
        textareaMensagem.style.background = "transparent";
    };
});


// Exemplo 4
    const kbdTeclaPressionada = document.querySelector("#tecla kbd")
    const pagina = document.body;
    
// Monitoramento de eventos de teclado sempre a partir do document
document.addEventListener("keypress", function (event){
    // Capturando a tecla usada a partir do event.key
    const teclaUsada = event.key;

    kbdTeclaPressionada.textContent = teclaUsada;

    if(teclaUsada === "a"){
        kbdTeclaPressionada.style.background = "yellow"
        pagina.style.background = "darkblue"
        pagina.style.transition = "3s"
    }


    if (teclaUsada === "r"){
        kbdTeclaPressionada.style.background = "transparent";
        pagina.style.background = "#f4f4f4";
    };
}); 
    

// Exemplo 5
const inputTarefa = document.querySelector("#tarefa")
const botaoAdicionar = document.querySelector("#adicionar")
const listaTarefas = document.querySelector("#lista")


botaoAdicionar.addEventListener("click", function(){
    // Capturar a tarefa digitada no input
    const tarefaDigitada  = inputTarefa.value;   //formulario ou algo parecido tem que ser value , textcontent e tudo que nao for formulario entre outros 

    // Se não for digitada nehuma tarefa, interrompa a função
    if(tarefaDigitada === "") return;


    // Criar o elemento <li> - para aparecer dentro da <ul>
    const item = document.createElement("li");

    // Adicionando o conteúdo (tarefa digitada) ao novo item <li>
    item.textContent = tarefaDigitada;

    // Inserindo o novo <li> na lista
    listaTarefas.appendChild(item);


   // Melhora a experiencia do usuario (necessario!!!)
    inputTarefa.value = "";  // Reset
    inputTarefa.focus();    // devolvendo o foco (cursor)


    // Quando ocorrer um clique no item/tarefa, adicionar a classe feito
    item.addEventListener("click", function(){
       item.classList.toggle("feito");   // toggle = servindo como add e retirar ao clicar
    });

});
    

/* Mapeamento de Evento
Detectar o ENTER durante o uso do input, e executar a função de clique botão adicionar */
inputTarefa.addEventListener("keyup", function(event){
    if(event.key === "Enter") botaoAdicionar.click();
});


// Exemplo 06
const forExemplo06 = document.querySelector("#exemplo06")  //selecionar id # do formulario
const inputNome = forExemplo06.querySelector("#nome"); //procura no formulario (forExemplo06)
const inputIdade = forExemplo06.querySelector("#idade");  //procura no formulario(forExemplo06)
const pSaida = document.querySelector("#saida");

// "*" pega tudo no campo

//Detectar o acionamento do formulário: evento submit
forExemplo06.addEventListener("submit", function(event){
    event.preventDefault();     //anulando o comportamento padrão do formulario

//Capturar os dados digitados
const nome = inputNome.value.trim();    //trim = remove espaços dentro do value(dentro)
const idade = Number(inputIdade.value);  //mostrando que o value e numero

// Validações dos campos

// Se nome estiver vazio, avise o usuário
if( nome === ""){   // se o campo for vazio
        pSaida.textContent = "Por favor, preencha o nome";   //manda mensagem
        pSaida.style.color = "red";
        return;  //  return vazio = enquanto a pessoa nao preencher n acontecera nada ,uma trava. 
    } 
   
    // Se idade NÃO é numero OU se é abaixo de zero OU se é acima de 120 OU se é vazia
    if(isNaN(idade) || idade < 0 || idade > 120 || idade == ""){
        pSaida.textContent = "Por favor, preencha idade entre 0 e 120";
        pSaida.style.color = "purple";
        return;
    }

    // Nenhuma das condições anteriores deu true? então signfica que tudo deu certo!
    // Portanto, avisamos o usuário:
    pSaida.textContent = `Olá ${nome}, você tem ${idade} anos! Seus dados foran enviados!`;
    pSaida.style.color = "green";

    forExemplo06.reset();  // limpeza dos formulario
    inputNome.focus();  // cursou voltou para para o primeiro campo
    
});

/* operações lógicas
! (negação)
&& (e)
| (ou) */


//Exemplo 7 - exibir senha
const inputSenha = document.querySelector('#senha');
const botaoMostrar = document.querySelector("#mostrar");

// Ao pressionar botão
botaoMostrar.addEventListener("pointerdown", function(){
    inputSenha.type = "text";
    botaoMostrar.textContent = "🙈 ocultar"
})

//Ao "soltar" ou liberar o botão
botaoMostrar.addEventListener("pointerup", function(){
    inputSenha.type = "password";    
    botaoMostrar.textContent = "👀 Mostrar senha"
})


