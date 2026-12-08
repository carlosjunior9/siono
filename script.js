
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

const pregunta = document.getElementById("pregunta");
const mensaje = document.getElementById("mensaje");
const botones = document.getElementById("botones");

// =================================
// BOTÓN NO: MOVER SOLAMENTE AL HACER CLIC
// =================================

btnNo.addEventListener("click", () => {

    const margen = 15;

    // Tamaño de la pantalla
    const anchoPantalla = document.documentElement.clientWidth;
    const altoPantalla = document.documentElement.clientHeight;

    // Tamaño del botón
    const anchoBoton = btnNo.offsetWidth;
    const altoBoton = btnNo.offsetHeight;

    // Calcular límites
    const maxX = Math.max(margen, anchoPantalla - anchoBoton - margen);
    const maxY = Math.max(margen, altoPantalla - altoBoton - margen);

    // Generar posiciones aleatorias
    const nuevaX = margen + Math.random() * (maxX - margen);
    const nuevaY = margen + Math.random() * (maxY - margen);

    // Mover el botón
    btnNo.style.position = "fixed";
    btnNo.style.left = nuevaX + "px";
    btnNo.style.top = nuevaY + "px";

});

// =================================
// BOTÓN SÍ: ACEPTAR INVITACIÓN
// =================================

btnSi.addEventListener("click", () => {

    // Ocultar pregunta
    pregunta.classList.add("oculto");

    // Ocultar botones
    botones.classList.add("oculto");

    // Ocultar botón NO
    btnNo.style.display = "none";

    // Mostrar mensaje
    mensaje.classList.remove("oculto");

});
