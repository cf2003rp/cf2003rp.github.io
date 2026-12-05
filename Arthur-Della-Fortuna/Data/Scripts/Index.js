const pagina = document.querySelector(".pagina");
const panel = document.querySelector(".panel-seccion");
const iframe = document.querySelector(".contenido-seccion");
const botonVolver = document.querySelector(".volver");
const zonaMonedas = document.querySelector(".zona-monedas");
const enlaceCreditos = document.querySelector(".creditos");
const botonVolverCreditos = document.querySelector(".volver-creditos");

let cambiando = false;

window.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 2;
  const y = (event.clientY / window.innerHeight - 0.5) * 2;

  pagina.style.setProperty("--mouse-x", x.toFixed(3));
  pagina.style.setProperty("--mouse-y", y.toFixed(3));
  pagina.style.setProperty("--sombra-x", `${-x * 5}px`);
  pagina.style.setProperty("--sombra-y", `${-y * 3}px`);
});

pagina.addEventListener("pointerleave", () => {
  pagina.style.setProperty("--mouse-x", 0);
  pagina.style.setProperty("--mouse-y", 0);
  pagina.style.setProperty("--sombra-x", "0px");
  pagina.style.setProperty("--sombra-y", "0px");
});

function elegirMoneda(moneda) {
  document.querySelectorAll(".moneda-seleccionada").forEach((anterior) => {
    anterior.classList.remove("moneda-seleccionada");
    anterior.classList.add("moneda-reapareciendo");

    setTimeout(() => {
      anterior.classList.remove("moneda-reapareciendo");
    }, 850);
  });

  const centro = moneda.getBoundingClientRect().left + moneda.offsetWidth / 2;
  pagina.classList.toggle("personaje-derecha", centro < window.innerWidth / 2);

  moneda.classList.add("moneda-seleccionada");
  iframe.src = moneda.href;
}

function esperarCierreDelPanel() {
  return new Promise((resolve) => {
    let terminado = false;

    function terminar(evento) {
      if (evento && evento.target !== panel) return;
      if (evento && evento.propertyName !== "transform") return;
      if (terminado) return;

      terminado = true;
      panel.removeEventListener("transitionend", terminar);
      clearTimeout(respaldo);
      resolve();
    }

    panel.addEventListener("transitionend", terminar);

    // Respaldo por si transitionend no se dispara.
    const respaldo = setTimeout(() => terminar(), 750);

    panel.classList.remove("panel-abierto");
    panel.classList.add("panel-cerrando");
  });
}

async function abrirSeccion(moneda) {
  if (cambiando) return;

  cambiando = true;
  const yaEstabaEnUnaSeccion = pagina.classList.contains("vista-seccion");

  if (yaEstabaEnUnaSeccion) {
    await esperarCierreDelPanel();
  }

  elegirMoneda(moneda);
  pagina.classList.add("vista-seccion");

  setTimeout(() => {
    panel.classList.remove("panel-cerrando");
    panel.classList.add("panel-abierto");
    cambiando = false;
  }, 1350);
}

zonaMonedas.addEventListener("click", (evento) => {
  const moneda = evento.target.closest(".moneda");
  if (!moneda) return;

  evento.preventDefault();
  abrirSeccion(moneda);
});
enlaceCreditos?.addEventListener("click", (evento) => {
  evento.preventDefault();
  if (cambiando) return;

  cambiando = true;
  pagina.classList.add("vista-creditos");
  iframe.src = enlaceCreditos.href;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      panel.classList.remove("panel-cerrando");
      panel.classList.add("panel-abierto");
      cambiando = false;
    });
  });
});

botonVolver.addEventListener("click", async () => {
  if (cambiando) return;

  cambiando = true;
  await esperarCierreDelPanel();

  pagina.classList.add("volviendo");

  document.querySelectorAll(".moneda-seleccionada").forEach((moneda) => {
    moneda.classList.remove("moneda-seleccionada");
  });

  const monedas = [...document.querySelectorAll(".zona-monedas .moneda")];
  monedas.forEach((moneda) => moneda.classList.add("moneda-regresando"));

  pagina.classList.remove(
    "vista-seccion",
    "vista-creditos",
    "personaje-derecha",
  );

  iframe.src = "about:blank";
  panel.classList.remove("panel-cerrando", "panel-abierto");

  setTimeout(() => {
    monedas.forEach((moneda) => moneda.classList.remove("moneda-regresando"));
    pagina.classList.remove("volviendo");
    cambiando = false;
  }, 900);
});

botonVolverCreditos.addEventListener("click", async () => {
  if (cambiando) return;

  cambiando = true;

  pagina.classList.add("cerrando-creditos");
  await esperarCierreDelPanel();

  pagina.classList.remove("vista-creditos", "cerrando-creditos");
  iframe.src = "about:blank";
  panel.classList.remove("panel-cerrando", "panel-abierto");

  cambiando = false;
});

const frame = document.querySelector(".contenido-seccion");

frame.addEventListener("load", () => {
  frame.style.removeProperty("width");
  frame.style.removeProperty("height");
});

window.addEventListener("message", (event) => {
  if (event.origin !== window.location.origin) return;
  if (event.source !== frame.contentWindow) return;
  if (event.data?.tipo !== "description-size") return;

  frame.style.width = `${event.data.ancho}px`;
  frame.style.height = `${event.data.alto}px`;
});
