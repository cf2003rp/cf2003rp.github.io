(function () {
  function iniciarMind() {
    const mind = document.getElementById("mind");
    const publica = document.getElementById("version-publica");
    const privada = document.getElementById("version-privada");
    const botones = document.querySelectorAll(".imagen-secreta");

    if (!mind || !publica || !privada || !botones.length) return;

    let esPrivada = false;
    let bloqueado = false;

    botones.forEach((boton) => {
      boton.addEventListener("click", (e) => {
        if (bloqueado) return;
        bloqueado = true;

        const caja = mind.getBoundingClientRect();
        const rectBtn = boton.getBoundingClientRect();

        const posX = e.clientX
          ? e.clientX - caja.left
          : rectBtn.left - caja.left + rectBtn.width / 2;

        const posY = e.clientY
          ? e.clientY - caja.top
          : rectBtn.top - caja.top + rectBtn.height / 2;

        mind.style.setProperty("--x", posX + "px");
        mind.style.setProperty("--y", posY + "px");

        esPrivada = !esPrivada;
        mind.classList.toggle("es-privada", esPrivada);

        publica.setAttribute("aria-hidden", String(esPrivada));
        privada.setAttribute("aria-hidden", String(!esPrivada));

        setTimeout(() => {
          bloqueado = false;
        }, 980);
      });
    });
    // Despliegue de las tarjetas en la cara privada
    const recortesPrivados = document.querySelectorAll(
      ".recorte-priv-1, .recorte-priv-2",
    );

    recortesPrivados.forEach((tarjeta) => {
      tarjeta.addEventListener("click", (e) => {
        e.stopPropagation();
        const yaAbierta = tarjeta.classList.contains("is-open");

        // Cierra todas para que solo haya una desplegada a la vez
        recortesPrivados.forEach((t) => t.classList.remove("is-open"));

        if (!yaAbierta) {
          tarjeta.classList.add("is-open");
        }
      });
    });

    // Si haces clic en el fondo de la mesa oscura, se cierra la tarjeta abierta
    privada.addEventListener("click", () => {
      recortesPrivados.forEach((t) => t.classList.remove("is-open"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarMind);
  } else {
    iniciarMind();
  }
})();
