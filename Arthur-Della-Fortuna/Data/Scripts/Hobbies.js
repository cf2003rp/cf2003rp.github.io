const mind = document.getElementById("mind");
const entrar = document.getElementById("entrar");
const progreso = document.getElementById("progreso");

// Solo se ejecuta en la página donde exista #entrar
if (entrar) {
  entrar.addEventListener("click", () => {
    const funcion = document.getElementById("funcion");
    if (funcion) {
      funcion.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Solo se ejecuta en la página donde existan #mind y #progreso
if (mind && progreso) {
  function actualizarEscena() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const avance = maxScroll > 0 ? window.scrollY / maxScroll : 0;

    progreso.style.width = `${avance * 100}%`;
    mind.classList.toggle("oscuro", avance > 0.24);
  }

  window.addEventListener("scroll", actualizarEscena, { passive: true });
  actualizarEscena();

  document.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 24;
    const y = (event.clientY / window.innerHeight - 0.5) * 24;

    mind.style.setProperty("--mouse-x", `${x}px`);
    mind.style.setProperty("--mouse-y", `${y}px`);
  });

  document.addEventListener("pointerleave", () => {
    mind.style.setProperty("--mouse-x", "0px");
    mind.style.setProperty("--mouse-y", "0px");
  });
}

// Código de la ruleta (ahora sí llegará hasta aquí sin errores)
const wheel = document.querySelector(".roulette-wheel");
const innerCards = document.querySelectorAll(".slot-card");

if (wheel && innerCards.length > 0) {
  innerCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      wheel.classList.add("is-paused");
    });
    card.addEventListener("mouseleave", () => {
      wheel.classList.remove("is-paused");
    });
  });
}
