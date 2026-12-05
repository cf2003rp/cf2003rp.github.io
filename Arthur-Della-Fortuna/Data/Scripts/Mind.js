const mind = document.querySelector("#mind");
const boton = document.querySelector("#cambiar-version");
const publica = document.querySelector("#version-publica");
const privada = document.querySelector("#version-privada");

let esPrivada = false;
let animando = false;

const transicion = document.querySelector("#transicion");
const botones = document.querySelectorAll(".imagen-secreta");

botones.forEach((boton) => {
  boton.addEventListener("click", (event) => {
    if (animando) return;

    animando = true;
    boton.disabled = true;

    const panelRect = mind.getBoundingClientRect();

    // Si se activa con teclado, usa el centro del botón como alternativa.
    const botonRect = boton.getBoundingClientRect();
    const puntoX = event.detail
      ? event.clientX
      : botonRect.left + botonRect.width / 2;
    const puntoY = event.detail
      ? event.clientY
      : botonRect.top + botonRect.height / 2;

    /*const x = puntoX - panelRect.left;
    const y = puntoY - panelRect.top;

    const ancho = panelRect.width;
    const alto = panelRect.height;

    const distanciaMayor = Math.max(
      Math.hypot(x, y),
      Math.hypot(ancho - x, y),
      Math.hypot(x, alto - y),
      Math.hypot(ancho - x, alto - y),
    );

    const diametro = distanciaMayor * 2;
    const mapaDeformacion = document.querySelector(
      "#deformar-humo feDisplacementMap",
    );
    mapaDeformacion.setAttribute(
      "scale",
      String(Math.min(220, Math.max(70, diametro * 0.14))),
    );

    transicion.style.setProperty("--origen-x", `${x}px`);
    transicion.style.setProperty("--origen-y", `${y}px`);
    const diametroBase = Math.max(window.innerWidth, window.innerHeight) * 0.08;
    const escalaHumo = diametro / diametroBase;

    transicion.style.setProperty("--origen-x", `${x}px`);
    transicion.style.setProperty("--origen-y", `${y}px`);
    transicion.style.setProperty("--humo-escala", String(escalaHumo));*/

    const x = event.detail ? event.clientX : window.innerWidth / 2;
    const y = event.detail ? event.clientY : window.innerHeight / 2;

    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    const distanciaMayor = Math.max(
      Math.hypot(x, y),
      Math.hypot(ancho - x, y),
      Math.hypot(x, alto - y),
      Math.hypot(ancho - x, alto - y),
    );

    const diametro = distanciaMayor * 2;
    const diametroBase = Math.max(ancho, alto) * 0.08;

    transicion.style.setProperty("--origen-x", `${x}px`);
    transicion.style.setProperty("--origen-y", `${y}px`);
    transicion.style.setProperty(
      "--humo-escala",
      String((diametro / diametroBase) * 1.2),
    );

    transicion.classList.add("activa");

    // El resto de tu código continúa aquí...

    document.querySelector("#ruido-animado").beginElement();

    // Al comenzar el humo, la imagen de vidrio ya ha tenido tiempo de aparecer.
    window.setTimeout(() => {
      transicion.classList.add("cubierta");
    }, 1300);

    // Cambia la información con la subpágina completamente tapada.
    window.setTimeout(() => {
      esPrivada = !esPrivada;
      mind.classList.toggle("es-privada", esPrivada);

      publica.setAttribute("aria-hidden", String(esPrivada));
      privada.setAttribute("aria-hidden", String(!esPrivada));
      boton.setAttribute("aria-pressed", String(esPrivada));
      boton.setAttribute(
        "aria-label",
        esPrivada
          ? "Volver a la versión pública"
          : "Revelar la versión privada",
      );
    }, 1350);

    // Retira el overlay negro para revelar la otra versión.
    window.setTimeout(() => {
      transicion.classList.remove("activa", "cubierta");
      document.querySelector("#ruido-animado").endElement();
      boton.disabled = false;
      animando = false;
    }, 1500);
  });
});
