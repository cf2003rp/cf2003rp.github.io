const RELATIONS_DATA = [
  /*{
    name: "[Nombre Personaje 1]",
    role: "[Ocupación o título · Ej. Crupier jefe]",
    status: "[ALIADO]",
    statusType: "ally", // Color etiqueta: "ally" (dorado), "rival" (burdeos), "neutral" (marfil)  -> css para añadir otras .tag--ally
    image: "../Images/relacion-1.jpg",
    // Puedes poner tantos datos cortos como quieras dentro de details:
    details: [
      { label: "Alias", value: "[Apodo o clave]" },
      { label: "Ubicación", value: "[Mesa VIP / Barra]" },
      { label: "Trato", value: "[Cordial / Protector]" },
    ],
    summary:
      "[Describe aquí cómo se conocieron, qué les une, qué se deben mutuamente o cómo es su dinámica dentro y fuera del casino.]",
  },
  {
    name: "[Nombre Personaje 2]",
    role: "[Ocupación o título · Ej. Cliente habitual]",
    status: "[RIVAL]",
    statusType: "rival",
    image: "../Images/relacion-2.jpg",
    details: [
      { label: "Alias", value: "[Apodo]" },
      { label: "Deuda", value: "[Cantidad o favor]" },
      { label: "Riesgo", value: "[Alto]" },
    ],
    summary:
      "[Fragmento sobre la tensión, competencia o desconfianza que existe entre ambos en las mesas.]",
  }*/
];

/* =========================================================================
   2. PERFILES POR DEFECTO (3 imágenes distintas cuando RELATIONS_DATA = [])
   Pon aquí tus 3 imágenes y textos de espera:
   ========================================================================= */
const DEFAULT_RELATIONS_DATA = [
  {
    name: "Anonimo I",
    role: "Sin contacto registrado",
    status: "VACANTE",
    statusType: "neutral",
    image: "../Images/RelationsIcon1.jpg",
    details: [],
    summary: "...",
  },
  {
    name: "Anonimo II",
    role: "Sin contacto registrado",
    status: "VACANTE",
    statusType: "neutral",
    image: "../Images/RelationsIcon2.jpg",
    details: [],
    summary: "...",
  },
  {
    name: "Anonimo III",
    role: "Sin contacto registrado",
    status: "VACANTE",
    statusType: "neutral",
    image: "../Images/RelationsIcon3.jpg",
    details: [],
    summary: "...",
  },
];

/* =========================================================================
   3. LÓGICA AUTOMÁTICA (No hace falta modificar nada aquí abajo)
   ========================================================================= */
const ACTIVE_LIST =
  RELATIONS_DATA.length > 0 ? RELATIONS_DATA : DEFAULT_RELATIONS_DATA;

let currentIndex = 0;

const reelsWindow = document.getElementById("reels-window");
const dossierContent = document.getElementById("dossier-content");
const dossierStatus = document.getElementById("dossier-status");
const dossierCounter = document.getElementById("dossier-counter");
const cabinetDock = document.getElementById("cabinet-dock");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnLever = document.getElementById("btn-lever");

function getWrappedIndex(idx) {
  const len = ACTIVE_LIST.length;
  return ((idx % len) + len) % len;
}

function renderReels(animate = false) {
  reelsWindow.innerHTML = "";
  const offsets = [-1, 0, 1];

  offsets.forEach((offset) => {
    const idx = getWrappedIndex(currentIndex + offset);
    const person = ACTIVE_LIST[idx];
    const isCenter = offset === 0;

    const reelBtn = document.createElement("button");
    reelBtn.type = "button";
    reelBtn.className = `reel-card ${isCenter ? "is-active" : ""} ${
      animate ? "is-spinning" : ""
    }`;
    reelBtn.setAttribute("aria-selected", isCenter ? "true" : "false");

    reelBtn.innerHTML = `
      <div class="reel-frame">
        <img src="${person.image}" alt="Retrato de ${person.name}" />
      </div>
      <span class="reel-name">${person.name}</span>
      <span class="reel-tag tag--${person.statusType}">${person.status}</span>
    `;

    reelBtn.addEventListener("click", () => {
      if (ACTIVE_LIST.length <= 1) return;
      currentIndex = idx;
      renderAll(true);
    });

    reelsWindow.appendChild(reelBtn);
  });
}

function renderDossier() {
  const total = ACTIVE_LIST.length;
  const person = ACTIVE_LIST[currentIndex];
  const isDefaultMode = RELATIONS_DATA.length === 0;

  dossierCounter.textContent = isDefaultMode
    ? "0 / 0"
    : `${currentIndex + 1} / ${total}`;
  dossierStatus.textContent = person.status;
  dossierStatus.className = `dossier-badge tag--${person.statusType}`;

  const detailsHtml =
    person.details && person.details.length
      ? `<div class="dossier-meta">
          ${person.details
            .map(
              (item) =>
                `<span class="meta-pill"><strong>${item.label}:</strong> ${item.value}</span>`,
            )
            .join("")}
        </div>`
      : "";

  dossierContent.innerHTML = `
    <div class="dossier-mini-portrait">
      <img src="${person.image}" alt="${person.name}" />
    </div>
    <div class="dossier-text">
      <div class="dossier-heading">
        <h2>${person.name}</h2>
        <span class="dossier-role">${person.role}</span>
      </div>
      ${detailsHtml}
      <p class="dossier-summary">${person.summary}</p>
    </div>
  `;
}

function renderDock() {
  cabinetDock.innerHTML = "";

  ACTIVE_LIST.forEach((person, idx) => {
    const chipBtn = document.createElement("button");
    const isSelected = idx === currentIndex;
    chipBtn.type = "button";
    chipBtn.className = `chip-portrait ${isSelected ? "is-current" : ""}`;
    chipBtn.title = person.name;
    chipBtn.setAttribute("aria-label", `Ver ficha de ${person.name}`);
    chipBtn.setAttribute("aria-pressed", isSelected ? "true" : "false");

    chipBtn.innerHTML = `
      <span class="chip-ring">
        <img src="${person.image}" alt="${person.name}" />
      </span>
    `;

    chipBtn.addEventListener("click", () => {
      if (ACTIVE_LIST.length <= 1) return;
      currentIndex = idx;
      renderAll(true);
    });

    cabinetDock.appendChild(chipBtn);
  });
}

function updateControlsState() {
  const sinOpciones = ACTIVE_LIST.length <= 1;
  btnPrev.disabled = sinOpciones;
  btnNext.disabled = sinOpciones;
}

function renderAll(animate = false) {
  renderReels(animate);
  renderDossier();
  renderDock();
  updateControlsState();
}

btnPrev.addEventListener("click", () => {
  if (ACTIVE_LIST.length <= 1) return;
  currentIndex = getWrappedIndex(currentIndex - 1);
  renderAll(true);
});

btnNext.addEventListener("click", () => {
  if (ACTIVE_LIST.length <= 1) return;
  currentIndex = getWrappedIndex(currentIndex + 1);
  renderAll(true);
});

btnLever.addEventListener("click", () => {
  btnLever.classList.add("is-pulled");
  setTimeout(() => btnLever.classList.remove("is-pulled"), 320);

  if (ACTIVE_LIST.length > 1) {
    let next = currentIndex;
    while (next === currentIndex) {
      next = Math.floor(Math.random() * ACTIVE_LIST.length);
    }
    currentIndex = next;
  }
  renderAll(true);
});

renderAll(false);
