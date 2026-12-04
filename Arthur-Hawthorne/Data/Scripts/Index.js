/*const pagina = document.querySelector(".pagina");
  const monedas = [...document.querySelectorAll(".moneda")];
  const titulo = document.querySelector(".ficha h1");
  const frase = document.querySelector(".ficha .subtitulo");

  function colocarMonedas() {
    const area = pagina.getBoundingClientRect();
    const radio = monedas[0].getBoundingClientRect().width / 2;
    const posiciones = [];

    const cajasTexto = [titulo, frase].map((elemento) => {
      const caja = elemento.getBoundingClientRect();
      const margen = radio + 12;

      return {
        left: caja.left - area.left - margen,
        right: caja.right - area.left + margen,
        top: caja.top - area.top - margen,
        bottom: caja.bottom - area.top + margen
      };
    });

    monedas.forEach((moneda) => {
      let mejor = null;
      let mayorDistancia = -1;

      // Prueba muchas posiciones y elige una que se aleje de las otras monedas.
      for (let i = 0; i < 250; i++) {
        const x = radio + Math.random() * (area.width - radio * 2);
        const y = radio + Math.random() * (area.height - radio * 2);

        const tapaTexto = cajasTexto.some((caja) =>
          x > caja.left && x < caja.right &&
          y > caja.top && y < caja.bottom
        );

        if (tapaTexto) continue;

        const distanciaMinima = posiciones.length === 0
          ? Infinity
          : Math.min(...posiciones.map((p) => Math.hypot(p.x - x, p.y - y)));

        if (distanciaMinima > mayorDistancia) {
          mayorDistancia = distanciaMinima;
          mejor = { x, y };
        }
      }

      // Si la pantalla es demasiado pequeña para encontrar sitio libre,
      // usa una posición aleatoria dentro de los límites.
      if (!mejor) {
        mejor = {
          x: radio + Math.random() * (area.width - radio * 2),
          y: radio + Math.random() * (area.height - radio * 2)
        };
      }

      posiciones.push(mejor);
      moneda.style.setProperty("--left", `${(mejor.x / area.width) * 100}%`);
      moneda.style.setProperty("--top", `${(mejor.y / area.height) * 100}%`);
    });
  }

  window.addEventListener("resize", colocarMonedas);
  window.addEventListener("load", colocarMonedas);
  colocarMonedas();

const pagina = document.querySelector(".pagina");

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
*/
/*
const pagina = document.querySelector(".pagina");
const panel = document.querySelector(".panel-seccion");
const iframe = document.querySelector(".contenido-seccion");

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

document.querySelectorAll(".zona-monedas .moneda").forEach((moneda) => {
  moneda.addEventListener("click", (event) => {
    event.preventDefault();

    const centroMoneda =
      moneda.getBoundingClientRect().left + moneda.offsetWidth / 2;

    pagina.classList.toggle(
      "personaje-derecha",
      centroMoneda < window.innerWidth / 2,
    );

    iframe.src = moneda.href;
    pagina.classList.add("vista-seccion");
    panel.setAttribute("aria-hidden", "false");
  });
});

document.querySelector(".volver").addEventListener("click", () => {
  pagina.classList.remove("vista-seccion", "personaje-derecha");
  panel.setAttribute("aria-hidden", "true");
  iframe.src = "about:blank";
});
const pagina = document.querySelector(".pagina");
const panel = document.querySelector(".panel-seccion");
const iframe = document.querySelector(".contenido-seccion");
const botonVolver = document.querySelector(".volver");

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

function abrirSeccion(moneda) {
  document.querySelectorAll(".moneda-seleccionada").forEach((anterior) => {
    anterior.classList.remove("moneda-seleccionada");
  });

  const centro = moneda.getBoundingClientRect().left + moneda.offsetWidth / 2;
  pagina.classList.toggle("personaje-derecha", centro < window.innerWidth / 2);

  moneda.classList.add("moneda-seleccionada");
  iframe.src = moneda.href;

  pagina.classList.add("vista-seccion");
  panel.classList.remove("panel-saliendo");
  panel.setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".zona-monedas .moneda").forEach((moneda) => {
  moneda.addEventListener("click", (event) => {
    event.preventDefault();

    if (pagina.classList.contains("vista-seccion")) {
      panel.classList.add("panel-saliendo");

      // Espera a que el panel se cierre antes de abrir el siguiente
      setTimeout(() => abrirSeccion(moneda), 420);
    } else {
      abrirSeccion(moneda);
    }
  });
});

botonVolver.addEventListener("click", () => {
  panel.classList.add("panel-saliendo");

  setTimeout(() => {
    pagina.classList.remove("vista-seccion", "personaje-derecha");
    panel.classList.remove("panel-saliendo");
    panel.setAttribute("aria-hidden", "true");
    iframe.src = "about:blank";

    document.querySelectorAll(".moneda-seleccionada").forEach((moneda) => {
      moneda.classList.remove("moneda-seleccionada");
    });
  }, 420);
});*/
/*
const pagina = document.querySelector(".pagina");
const panel = document.querySelector(".panel-seccion");
const iframe = document.querySelector(".contenido-seccion");
const botonVolver = document.querySelector(".volver");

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

let cambiando = false;

function elegirMoneda(moneda) {
  document.querySelectorAll(".moneda-seleccionada").forEach((anterior) => {
    anterior.classList.remove("moneda-seleccionada");
  });

  const centro = moneda.getBoundingClientRect().left + moneda.offsetWidth / 2;
  pagina.classList.toggle("personaje-derecha", centro < window.innerWidth / 2);

  moneda.classList.add("moneda-seleccionada");
  iframe.src = moneda.href;
}

function abrirPanel() {
  // Da tiempo a que el personaje y las monedas terminen de moverse.
  setTimeout(() => {
    panel.classList.remove("panel-cerrando");
    panel.classList.add("panel-abierto");
    cambiando = false;
  }, 2000);
}

document.querySelectorAll(".zona-monedas .moneda").forEach((moneda) => {
  moneda.addEventListener("click", (event) => {
    event.preventDefault();
    if (cambiando) return;
    cambiando = true;

    if (pagina.classList.contains("vista-seccion")) {
      // Primero se encoge y desaparece la ventana actual.
      panel.classList.remove("panel-abierto");
      panel.classList.add("panel-cerrando");

      // Solo después de cerrarse, se mueve el personaje y la columna.
      setTimeout(() => {
        elegirMoneda(moneda);
        abrirPanel();
      }, 600);
    } else {
      elegirMoneda(moneda);
      pagina.classList.add("vista-seccion");
      abrirPanel();
    }
  });
});

botonVolver.addEventListener("click", () => {
  if (cambiando) return;
  cambiando = true;

  panel.classList.remove("panel-abierto");
  panel.classList.add("panel-cerrando");

  setTimeout(() => {
    pagina.classList.remove("vista-seccion", "personaje-derecha");
    panel.classList.remove("panel-cerrando");
    iframe.src = "about:blank";

    document.querySelectorAll(".moneda-seleccionada").forEach((moneda) => {
      moneda.classList.remove("moneda-seleccionada");
    });

    cambiando = false;
  }, 550);
});
*/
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
    // No cambia el personaje ni las monedas hasta terminar el cierre.
    await esperarCierreDelPanel();
  }

  elegirMoneda(moneda);
  pagina.classList.add("vista-seccion");

  // Da tiempo a que se desplacen el personaje y las monedas.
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

  // Abre el mismo panel, pero con el aspecto especial de créditos.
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

  // Prepara la entrada animada de todas las monedas.
  const monedas = [...document.querySelectorAll(".zona-monedas .moneda")];
  monedas.forEach((moneda) => moneda.classList.add("moneda-regresando"));

  // Al quitar estas clases, personaje y monedas vuelven a las posiciones de portada.
  pagina.classList.remove(
    "vista-seccion",
    "vista-creditos",
    "personaje-derecha",
  );

  iframe.src = "about:blank";
  panel.classList.remove("panel-cerrando", "panel-abierto");

  // Las monedas entran desde los lados; luego se restablece su flotación normal.
  setTimeout(() => {
    monedas.forEach((moneda) => moneda.classList.remove("moneda-regresando"));
    pagina.classList.remove("volviendo");
    cambiando = false;
  }, 900);
});

botonVolverCreditos.addEventListener("click", async () => {
  if (cambiando) return;

  cambiando = true;

  // La escena empieza a reaparecer mientras el panel se cierra.
  pagina.classList.add("cerrando-creditos");
  await esperarCierreDelPanel();

  // Al terminar, se restaura la portada y se limpia el panel.
  pagina.classList.remove("vista-creditos", "cerrando-creditos");
  iframe.src = "about:blank";
  panel.classList.remove("panel-cerrando", "panel-abierto");

  cambiando = false;
});

const frame = document.querySelector(".contenido-seccion");

frame.addEventListener("load", () => {
  // Quita los tamaños que Description pudo haber aplicado.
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
