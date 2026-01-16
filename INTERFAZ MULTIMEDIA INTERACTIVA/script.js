//Canciones
const canciones = [
    "cancion1.mp3",
    "cancion2.mp3",
    "cancion3.mp3",
    "cancion4.mp3",
    "cancion5.mp3"
];

//Canción inicial aleatoria
let cancionActual = Math.floor(Math.random() * canciones.length);
const musica = document.getElementById('musica-fondo');
musica.src = canciones[cancionActual];

//Elementos
const textoCarga = document.getElementById('texto-carga');
const botonSilenciar = document.getElementById('silenciar');
const botonAnterior = document.getElementById('anterior');
const botonSiguiente = document.getElementById('siguiente');
const sliderVolumen = document.getElementById('volumen');

//Estados del server
const estadosCarga = ["UNIENDOSE AL SERVIDOR", "PREPARANDO RECURSOS", "ESTABLECIENDO CONEXIÓN"];
let indiceEstado = 0;

//Cambiar el estado del server
setInterval(() => {
    indiceEstado = (indiceEstado + 1) % estadosCarga.length;
    textoCarga.textContent = estadosCarga[indiceEstado];
}, 2000);

//Función para cambiar de canción
function cambiarCancion(indice) {
    cancionActual = (indice + canciones.length) % canciones.length;
    musica.src = canciones[cancionActual];
    musica.play();
}

//Botones de cancion
botonAnterior.addEventListener('click', () => cambiarCancion(cancionActual - 1));
botonSiguiente.addEventListener('click', () => cambiarCancion(cancionActual + 1));

//Volumen
sliderVolumen.addEventListener('input', (e) => {
    musica.volume = e.target.value;
});

//Silenciar/desilenciar
function alternarSilencio() {
    musica.muted = !musica.muted;
    botonSilenciar.textContent = musica.muted ? "ACTIVAR SONIDO" : "SILENCIAR";
}
botonSilenciar.addEventListener("click", () => {
    iniciarMusicaSiNoEstaSonando();

    musica.muted = !musica.muted;
    botonSilenciar.textContent = musica.muted
        ? "ACTIVAR SONIDO"
        : "SILENCIAR";
});

//Atajos de teclado
document.addEventListener('keydown', (e) => {
    if(e.code === "Space") {
        e.preventDefault();
        alternarSilencio();
    } else if(e.code === "ArrowLeft") {
        cambiarCancion(cancionActual - 1);
    } else if(e.code === "ArrowRight") {
        cambiarCancion(cancionActual + 1);
    }
});

function iniciarMusica() {
    musica.play();
}
//Iniciar musica haciendo click
function iniciarMusicaSiNoEstaSonando() {
    if (musica.paused) {
        musica.play();
    }
}

document.addEventListener("click", iniciarMusica, { once: true });
document.addEventListener("keydown", iniciarMusica, { once: true });