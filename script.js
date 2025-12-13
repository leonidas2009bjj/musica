const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio-capitulo");

const titulo = document.getElementById("capitulo");
const autor = document.getElementById("nome-autor");

const qtdCapitulos = 3;

let taTocando = false;
let capituloAtual = 1;

const musicas = [
  { titulo: "Enter Sandman", autor: "Metallica" },
  { titulo: "Sad But True", autor: "Metallica" },
  { titulo: "Wherever I May Roam", autor: "Metallica" },
];

function atualizarDados() {
  titulo.innerText = musicas[capituloAtual - 1].titulo;
  autor.innerText = musicas[capituloAtual - 1].autor;
}

function atualizarBotao() {
  if (taTocando) {
    botaoPlayPause.classList.add("tocando");
  } else {
    botaoPlayPause.classList.remove("tocando");
  }
}

function tocaFaixa() {
  audio.play();
  taTocando = true;
  atualizarBotao();
}

function pausarFaixa() {
  audio.pause();
  taTocando = false;
  atualizarBotao();
}

function tocarOuPausar() {
  taTocando ? pausarFaixa() : tocaFaixa();
}

function ProximoCapitulo() {
  if (taTocando) pausarFaixa();

  capituloAtual < qtdCapitulos ? capituloAtual++ : (capituloAtual = 1);

  audio.src = `${capituloAtual}.mp4`;

  atualizarDados();
  tocaFaixa();
}

function CapituloAnterior() {
  if (taTocando) pausarFaixa();

  capituloAtual === 1 ? (capituloAtual = qtdCapitulos) : capituloAtual--;

  audio.src = `${capituloAtual}.mp4`;

  atualizarDados();
  tocaFaixa();
}

botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoProximoCapitulo.addEventListener("click", ProximoCapitulo);
botaoCapituloAnterior.addEventListener("click", CapituloAnterior);

atualizarDados();
atualizarBotao();
