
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

    const margen = 10;

    const maxX = ancho - botonAncho - margen;
    const maxY = alto - botonAlto - margen;

    const nuevaX = Math.random() * (maxX - margen) + margen;
    const nuevaY = Math.random() * (maxY - margen) + margen;

    // Cambiar a posición fija solamente cuando se presione NO
    btnNo.style.position = "fixed";
    btnNo.style.left = nuevaX + "px";
    btnNo.style.top = nuevaY + "px";
}

// El botón NO solo se mueve cuando lo presionan
btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    moverBoton();
});

// Cuando presionen SÍ
btnSi.addEventListener("click", () => {
    pregunta.classList.add("oculto");
    botones.classList.add("oculto");
    btnNo.style.display = "none";

    mensaje.classList.remove("oculto");
});

// Adaptar si cambia el tamaño de pantalla
window.addEventListener("resize", () => {
    if (btnNo.style.position === "fixed" &&
        btnNo.style.display !== "none") {
        moverBoton();
    }
});
