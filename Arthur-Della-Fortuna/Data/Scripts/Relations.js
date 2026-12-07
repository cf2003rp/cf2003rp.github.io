/* =========================================================================
   1. PERFILES
   ========================================================================= */
const RELATIONS_DATA = [
  {
    name: "Enzo Barone Della Fortuna",
    role: "Cabeza del clan",
    status: "Líder",
    statusType: "ally", // Color etiqueta: "ally" (dorado), "rival" (burdeos), "neutral" (marfil)  -> css para añadir otras .tag--ally
    image: "../Images/relationsEnzo.jpg",
    details: [{ label: "Trato", value: "Respeto" }],
    summary:
      "Esta agradecido con él por adoptarlo y permitirle manejar uno de los casinos del clan. Le tiene un profundo respeto.",
  },/*
  {
    name: "[Nombre Personaje 2]",
    role: "[Ocupación]",
    status: "[Estado]",
    statusType: "rival",
    image: "../Images/relacion-2.jpg",
    details: [
      { label: "Alias", value: "[Apodo]" },
      { label: "Riesgo", value: "[Alto]" },
    ],
    summary: "[...]",
  },*/
];

/* =========================================================================
   2. PERFILES POR DEFECTO:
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
   3. LÓGICA
   ========================================================================= */
const ACTIVE_LIST = [
  ...RELATIONS_DATA,
  ...DEFAULT_RELATIONS_DATA.slice(RELATIONS_DATA.length),
];

const REAL_COUNT = RELATIONS_DATA.length;
let currentIndex = 0;

const reelsWindow = document.getElementById("reels-window");
const dossierContent = document.getElementById("dossier-content");
const dossierStatus = document.getElementById("dossier-status");
const dossierCounter = document.getElementById("dossier-counter");
const cabinetDock = document.getElementById("cabinet-dock");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnLever = document.getElementById("btn-lever");

function getWrappedVisualIndex(idx) {
  const len = ACTIVE_LIST.length;
  return ((idx % len) + len) % len;
}

function getWrappedRealIndex(idx) {
  if (REAL_COUNT === 0) return 0;
  return ((idx % REAL_COUNT) + REAL_COUNT) % REAL_COUNT;
}

function renderReels(animate = false) {
  reelsWindow.innerHTML = "";
  const offsets = [-1, 0, 1];

  offsets.forEach((offset) => {
    const idx = getWrappedVisualIndex(currentIndex + offset);
    const person = ACTIVE_LIST[idx];
    const isCenter = offset === 0;
    const isAnonimo = idx >= REAL_COUNT;

    const reelBtn = document.createElement("button");
    reelBtn.type = "button";
    reelBtn.className = `reel-card ${isCenter ? "is-active" : ""} ${
      animate ? "is-spinning" : ""
    }`;
    reelBtn.setAttribute("aria-selected", isCenter ? "true" : "false");

    if (isAnonimo || REAL_COUNT <= 1) {
      reelBtn.style.cursor = "default";
    }

    reelBtn.innerHTML = `
      <div class="reel-frame">
        <img src="${person.image}" alt="Retrato de ${person.name}" />
      </div>
      <span class="reel-name">${person.name}</span>
      <span class="reel-tag tag--${person.statusType}">${person.status}</span>
    `;

    reelBtn.addEventListener("click", () => {
      if (isAnonimo || REAL_COUNT <= 1) return;
      currentIndex = idx;
      renderAll(true);
    });

    reelsWindow.appendChild(reelBtn);
  });
}

function renderDossier() {
  const person = ACTIVE_LIST[currentIndex];

  dossierCounter.textContent =
    REAL_COUNT === 0 ? "0 / 0" : `${currentIndex + 1} / ${REAL_COUNT}`;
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
    const isAnonimo = idx >= REAL_COUNT;

    chipBtn.type = "button";
    chipBtn.className = `chip-portrait ${isSelected ? "is-current" : ""}`;
    chipBtn.title = person.name;
    chipBtn.setAttribute("aria-label", `Ver ficha de ${person.name}`);
    chipBtn.setAttribute("aria-pressed", isSelected ? "true" : "false");

    if (isAnonimo || REAL_COUNT <= 1) {
      chipBtn.style.cursor = "default";
    }

    chipBtn.innerHTML = `
      <span class="chip-ring">
        <img src="${person.image}" alt="${person.name}" />
      </span>
    `;

    chipBtn.addEventListener("click", () => {
      if (isAnonimo || REAL_COUNT <= 1) return;
      currentIndex = idx;
      renderAll(true);
    });

    cabinetDock.appendChild(chipBtn);
  });
}

function updateControlsState() {
  const sinOpciones = REAL_COUNT <= 1;
  btnPrev.disabled = sinOpciones;
  btnNext.disabled = sinOpciones;
  btnLever.disabled = sinOpciones;
}

function renderAll(animate = false) {
  renderReels(animate);
  renderDossier();
  renderDock();
  updateControlsState();
}

btnPrev.addEventListener("click", () => {
  if (REAL_COUNT <= 1) return;
  currentIndex = getWrappedRealIndex(currentIndex - 1);
  renderAll(true);
});

btnNext.addEventListener("click", () => {
  if (REAL_COUNT <= 1) return;
  currentIndex = getWrappedRealIndex(currentIndex + 1);
  renderAll(true);
});

btnLever.addEventListener("click", () => {
  if (REAL_COUNT <= 1) return;
  btnLever.classList.add("is-pulled");
  setTimeout(() => btnLever.classList.remove("is-pulled"), 320);

  let next = currentIndex;
  while (next === currentIndex) {
    next = Math.floor(Math.random() * REAL_COUNT);
  }
  currentIndex = next;
  renderAll(true);
});

renderAll(false);
