document.addEventListener("DOMContentLoaded", () => {
  const mind = document.getElementById("mind");
  const entrar = document.getElementById("entrar");
  const progreso = document.getElementById("progreso");

  if (entrar) {
    entrar.addEventListener("click", () => {
      const funcion = document.getElementById("funcion");
      if (funcion) {
        funcion.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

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

  const wheel = document.querySelector(".roulette-wheel");
  const innerCards = document.querySelectorAll(".slot-card");
  const modal = document.getElementById("hobbyModal");
  let activeOriginCard = null;

  if (wheel && innerCards.length > 0) {
    innerCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        wheel.classList.add("is-paused");
      });

      card.addEventListener("mouseleave", () => {
        if (!modal || !modal.classList.contains("is-visible")) {
          wheel.classList.remove("is-paused");
        }
      });

      card.addEventListener("click", () => {
        if (!modal) return;

        const modalCard = document.getElementById("hobbyModalCard");
        const modalNumber = document.getElementById("modalNumber");
        const modalImg = document.getElementById("modalImg");
        const modalTitle = document.getElementById("modalTitle");
        const modalDesc = document.getElementById("modalDesc");

        if (modalNumber)
          modalNumber.textContent =
            card.querySelector(".slot-number")?.textContent || "";
        if (modalTitle)
          modalTitle.textContent = card.querySelector("h2")?.textContent || "";
        if (modalDesc)
          modalDesc.textContent = card.querySelector("p")?.textContent || "";

        const imgEl = card.querySelector("img");
        if (modalImg && imgEl) {
          modalImg.src = imgEl.src;
          modalImg.alt = imgEl.alt;
        }

        if (modalCard) {
          modalCard.classList.remove(
            "slot-card--ivory",
            "slot-card--burgundy",
            "slot-card--dark",
          );
          if (card.classList.contains("slot-card--ivory"))
            modalCard.classList.add("slot-card--ivory");
          if (card.classList.contains("slot-card--burgundy"))
            modalCard.classList.add("slot-card--burgundy");
          if (card.classList.contains("slot-card--dark"))
            modalCard.classList.add("slot-card--dark");
          modalCard.getAnimations().forEach((anim) => anim.cancel());
        }

        wheel.classList.add("is-paused");
        activeOriginCard = card;

        modal.classList.add("is-visible");
        modal.setAttribute("aria-hidden", "false");

        const originRect = card.getBoundingClientRect();
        const destRect = modalCard.getBoundingClientRect();

        const deltaX =
          originRect.left +
          originRect.width / 2 -
          (destRect.left + destRect.width / 2);
        const deltaY =
          originRect.top +
          originRect.height / 2 -
          (destRect.top + destRect.height / 2);
        const scaleX = originRect.width / destRect.width;
        const scaleY = originRect.height / destRect.height;

        card.style.visibility = "hidden";

        modalCard.animate(
          [
            {
              transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY}) perspective(1200px) rotateY(-360deg)`,
              opacity: 1,
            },
            {
              transform: `translate(0px, 0px) scale(1, 1) perspective(1200px) rotateY(0deg)`,
              opacity: 1,
            },
          ],
          {
            duration: 600,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          },
        );
      });
    });
  }

  if (modal) {
    const modalBackdrop = document.getElementById("hobbyBackdrop");
    const modalClose = document.getElementById("hobbyClose");
    const modalCard = document.getElementById("hobbyModalCard");
    const modalDesc = document.getElementById("modalDesc");
    let isClosing = false;

    function cerrarModal() {
      if (!modal.classList.contains("is-visible") || isClosing) return;
      isClosing = true;

      if (activeOriginCard && modalCard) {
        const originRect = activeOriginCard.getBoundingClientRect();
        const destRect = modalCard.getBoundingClientRect();

        const deltaX =
          originRect.left +
          originRect.width / 2 -
          (destRect.left + destRect.width / 2);
        const deltaY =
          originRect.top +
          originRect.height / 2 -
          (destRect.top + destRect.height / 2);
        const scaleX = originRect.width / destRect.width;
        const scaleY = originRect.height / destRect.height;

        if (modalBackdrop) {
          modalBackdrop.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 500,
            easing: "ease",
            fill: "forwards",
          });
        }

        modalCard.getAnimations().forEach((anim) => anim.cancel());

        const duracion = 500;

        const closeAnim = modalCard.animate(
          [
            {
              transform: `translate(0px, 0px) scale(1, 1) perspective(1200px) rotateY(0deg)`,
              opacity: 1,
              offset: 0,
            },
            {
              transform: `translate(${deltaX * 0.6}px, ${deltaY * 0.6}px) scale(${1 - (1 - scaleX) * 0.6}, ${1 - (1 - scaleY) * 0.6}) perspective(1200px) rotateY(220deg)`,
              opacity: 1,
              offset: 0.55,
            },
            {
              transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY}) perspective(1200px) rotateY(360deg)`,
              opacity: 0,
              offset: 1,
            },
          ],
          {
            duration: 500,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          },
        );

        setTimeout(() => {
          if (activeOriginCard) {
            activeOriginCard.style.visibility = "visible";
          }
        }, 280);

        setTimeout(() => {
          if (!isClosing) return;
          if (modalDesc) modalDesc.style.display = "";
          if (modalClose) modalClose.style.display = "none";
        }, duracion * 0.45);

        closeAnim.onfinish = () => {
          modal.classList.remove("is-visible");
          modal.setAttribute("aria-hidden", "true");
          modalCard.style.opacity = "0";
          modalCard.getAnimations().forEach((anim) => anim.cancel());

          if (modalBackdrop) {
            modalBackdrop.getAnimations().forEach((anim) => anim.cancel());
          }
          if (modalDesc) modalDesc.style.display = "";
          if (modalClose) modalClose.style.display = "";

          if (activeOriginCard) {
            activeOriginCard.style.visibility = "visible";
            activeOriginCard = null;
          }

          requestAnimationFrame(() => {
            modalCard.style.opacity = "";
            if (wheel) wheel.classList.remove("is-paused");
            isClosing = false;
          });
        };
      } else {
        modal.classList.remove("is-visible");
        modal.setAttribute("aria-hidden", "true");
        if (wheel) wheel.classList.remove("is-paused");
        isClosing = false;
      }
    }

    if (modalClose) modalClose.addEventListener("click", cerrarModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", cerrarModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-visible")) {
        cerrarModal();
      }
    });
  }
});
