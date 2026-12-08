
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const pregunta = document.getElementById("pregunta");
const mensaje = document.getElementById("mensaje");
const botones = document.getElementById("botones");

// Mover el botón NO a una posición aleatoria
function moverBoton() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    const botonAncho = btnNo.offsetWidth;
    const botonAlto = btnNo.offsetHeight;

    // Márgenes para que nunca salga de la pantalla
    const margen = 10;

    const maxX = ancho - botonAncho - margen;
    const maxY = alto - botonAlto - margen;

    const minX = margen;
    const minY = margen;

    const nuevaX = Math.random() * (maxX - minX) + minX;
    const nuevaY = Math.random() * (maxY - minY) + minY;

    btnNo.style.left = nuevaX + "px";
    btnNo.style.top = nuevaY + "px";
}

// Escapar cuando intenten tocarlo o acercarse
btnNo.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    moverBoton();
});

// También escapar cuando el cursor se acerque en PC
btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") {
        moverBoton();
    }
});

// Cuando presionen SÍ
btnSi.addEventListener("click", () => {
    pregunta.classList.add("oculto");
    botones.classList.add("oculto");
    btnNo.style.display = "none";

    mensaje.classList.remove("oculto");
});

// Si cambia el tamaño de la pantalla
window.addEventListener("resize", () => {
    if (btnNo.style.display !== "none") {
        moverBoton();
    }
});
