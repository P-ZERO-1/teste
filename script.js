document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const jogo = card.dataset.jogo;

        // garante que só abre se existir
        if (jogo) {
            window.location.href = `jogo.html?game=${jogo}`;
        }
    });
});

const pesquisa = document.getElementById("pesquisa");

const cards = document.querySelectorAll(".card");

pesquisa.addEventListener("keyup", () => {

    const texto = pesquisa.value.toLowerCase();

    cards.forEach(card => {

        const titulo = card.querySelector("h2").textContent.toLowerCase();

        if(titulo.includes(texto)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});

const todosCards = document.querySelectorAll(".card");

const totalJogos = document.getElementById("totalJogos");
const notaMedia = document.getElementById("notaMedia");
const nota10 = document.getElementById("nota10");


let somaNotas = 0;
let quantidadeNota10 = 0;
const generos = {};


todosCards.forEach(card => {

    const textoNota = card.querySelector(".info p:last-child").textContent;

    const numero = parseInt(textoNota.match(/\((\d+)\/10\)/)[1]);

    somaNotas += numero;

    if(numero === 10){

        quantidadeNota10++;

    }

});

const media = (somaNotas / todosCards.length).toFixed(1);

totalJogos.textContent = todosCards.length;
notaMedia.textContent = media;
nota10.textContent = quantidadeNota10;
