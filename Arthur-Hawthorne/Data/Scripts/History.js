/* =========================================================================
     EDITA AQUÍ LOS CAPÍTULOS DE LA HISTORIA
     ========================================================================= */
const STORY_CHAPTERS = [
  {
    era: "[CAPÍTULO I · CLAN STERLING]",
    title: "Muerte",
    image: "../Images/historia-1.jpg",
    caption: "--nota--",
    text: "El clan Sterling era una estirpe sumida en el declive, con un pasado lleno de riquezas. Su época dorada llegó a su fin tras la repentina de la muerte de su anterior líder, quien no llego a engendran ningún heredero. Los miembros que ansiaban el poder se destrozaron entre si en una guerra interna, mientras que aquellos que decidieron abstenerse se limitaron a observar cómo los suyos se hundían en la miseria.",
  },
  {
    era: "[CAPÍTULO II · LAURENT D'AUTRICHE]",
    title: "La primera mentira",
    image: "../Images/historia-2.jpg",
    caption: "--nota--",
    text: "Tras una década de sangre vampírica derramada, Laurent d'Autriche se alzó con el poder. \n\nPero fue una victoria corrupta. Laurent compró lealtades de otros clanes prometiéndoles las riquezas que ya no tenían, pues se perdieron en la guerra interna.  Por lo que, al ir a reclamar su recompensa y no encontrar nada, masacraron gran parte de los pocos vampiros del clan que habían sobrevivido.",
  },
  {
    era: "[CAPÍTULO II · LAURENT D'AUTRICHE]",
    title: "La segunda mentira",
    image: "../Images/historia-3.jpg",
    caption: "--nota--",
    text: "Aquello llevó a Laurent a convertir humanos sin criterio para inflar los números y sostener una fachada de opulencia. Se volvió en un clan de mentirosos, que fingían tener riquezas, cuando no poseían nada.",
  },
  {
    era: "[CAPÍTULO II · LAURENT D'AUTRICHE]",
    title: "'El príncipe azul'",
    image: "../Images/historia-4.jpg",
    caption: "--nota--",
    text: " Un día apareció la solución a los problemas del clan Sterling, gracias a sus mentiras. La hija de un clan prosperó, cayó presa de sus cuentos y creyendo haber encontrado a su príncipe azul en Laurent, se casó con él.  Aún habiendo recibido advertencias de los vampiros de su propio clan, los cuales habían escuchado rumores. ",
  },
  {
    era: "[CAPÍTULO II · LAURENT D'AUTRICHE]",
    title: "La jaula de Alice",
    image: "../Images/historia-5.jpg",
    caption: "--nota--",
    text: " Pero la vida de casada no fue como la esperaba. No pasó ni un día, cuando se vio obligada a comenzar a pagar las deudas del clan Sterling. \n\n Descubrir la verdad de que solo había sido usada, la enfado. Llevándola a buscar excusas para divorciarse de Laurent, que nunca la liberaron de sus cadenas. Deseaba el divorcio con toda su alma, pero su orgullo era su principal carcelero y no le permitía regresar con su familia tras haber desafiado sus consejos. ",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "El ataque",
    image: "../Images/historia-6.jpg",
    caption: "--nota--",
    text: " Fue entonces cuando apareció Asteria, una joven que había crecido huérfana en las calles.  Una noche, mientras buscaba restos de comida en un callejon, fue asaltada por unos maleantes que intentaron abusar de ella y la dejaron malherida tras un fuerte golpe. Aquel golpe le trajo tan buena suerte como mala. \n\n Debido al alcohol, sus agresores creyeron haberla matado y escaparon antes de llegar a hacerle algo.",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "La cena",
    image: "../Images/historia-7.jpg",
    caption: "--nota--",
    text: " Ese día miembros del clan Sterling fueron a cazar y al encontrar a Asteria moribunda la llevaron como alimento para Alice. \n\n Sin embargo, la vampireza sintió lástima por aquella muchacha. Por lo que apenas bebió un sorbo de su sangre y la dejó con vida. ",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "La mascota",
    image: "../Images/historia-8.jpg",
    caption: "--nota--",
    text: " Laurent no opuso objeciones al capricho de su esposa por tener una mascota humana y con el tiempo Asteria se convirtió en la dama de compañía y mayor confidente de Alice. \n\n Pero al mismo tiempo despertó el interés oculto de Laurent quien evitaba acercarse a ella por miedo a darle razones a su esposa para abandonarlo.",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "La tercera mentira",
    image: "../Images/historia-9.jpg",
    caption: "--nota--",
    text: " Alice le contó a Asteria su desdicha con Laurent, pero trangiverso la verdad y le hizo creer que las leyes vampíricas eran las que le impedían divorciarse.\n\n Asteria conmovida y creyendo que ayudaba a su única amiga a ser libre, decidió corresponder a Laurent. ",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "Traición",
    image: "../Images/historia-10.jpg",
    caption: "--nota--",
    text: " Apenas cometida la infidelidad, acudió junto a Alice para confesarlo todo, convencida de que por fin le había dado la llave de su libertad.  Pero la vampiresa solo sonrió satisfecha y la mandó a encerrar.\n\n  Alice armó un escandalo público contra Laurent, salvando su orgullo ante su clan y condenando a Asteria a morir ejecutada como una simple herramienta. \n\nUn día antes de su ejecución, Asteria logró escapar de la mansión Sterling. ",
  },
  {
    era: "[CAPÍTULO III · ASTERIA]",
    title: "Una nueva vida",
    image: "../Images/historia-11.jpg",
    caption: "--nota--",
    text: " Vagó durante meses por los bajos fondos, huyendo de su condena y sintiendose cada vez más débil, algo que atribuyó al hambre y a la vida en la calle. Pero en realidad, su debilidad tenía otro origen,  estaba embarazada y llevaba al engendro del mismísimo Laurent. \n\n Se desconoce como llego hasta el final de la gestación, pero si se sabe que no sobrevivió al parto.",
  },
  {
    era: "[CAPÍTULO IV · ARTHUR HAWTHORNE]",
    title: "[Título de la situación actual]",
    image: "../Images/historia-12.jpg",
    caption: "--nota--",
    text: "Actualidad",
  },
];

/* =========================================================================
     LÓGICA DEL LIBRO Y ANIMACIÓN DE HOJA PASANDO
     ========================================================================= */
let currentChapter = 0;
let isBookOpen = false;
let isFlipping = false;

const bookCover = document.getElementById("book-cover");
const bookOpen = document.getElementById("book-open");
const bookSpread = document.getElementById("book-spread");
const pageFlipLeaf = document.getElementById("page-flip-leaf");
const btnOpenBook = document.getElementById("btn-open-book");
const btnCloseBook = document.getElementById("btn-close-book");
const btnPrevPage = document.getElementById("btn-prev-page");
const btnNextPage = document.getElementById("btn-next-page");

const pageIndicator = document.getElementById("page-indicator");
const pageDots = document.getElementById("page-dots");
const chapterImg = document.getElementById("chapter-img");
const chapterCaption = document.getElementById("chapter-caption");
const chapterEra = document.getElementById("chapter-era");
const chapterTitle = document.getElementById("chapter-title");
const chapterText = document.getElementById("chapter-text");
const pageNumLeft = document.getElementById("page-num-left");
const pageNumRight = document.getElementById("page-num-right");

function renderDots() {
  pageDots.innerHTML = "";
  STORY_CHAPTERS.forEach((_, idx) => {
    const dot = document.createElement("span");
    dot.className = `dot ${idx === currentChapter ? "is-active" : ""}`;
    pageDots.appendChild(dot);
  });
}

function applyChapterContent() {
  const total = STORY_CHAPTERS.length;
  const item = STORY_CHAPTERS[currentChapter];

  pageIndicator.textContent = `CAPÍTULO ${currentChapter + 1} / ${total}`;
  chapterImg.src = item.image;
  chapterImg.alt = item.caption;
  chapterCaption.textContent = item.caption;
  chapterEra.textContent = item.era;
  chapterTitle.textContent = item.title;
  // Divide el texto por saltos de línea y crea un <p> por cada párrafo
  chapterText.innerHTML = item.text
    .trim()
    .split(/\n\s*\n/)
    .map((parrafo) => `<p>${parrafo.trim()}</p>`)
    .join("");

  pageNumLeft.textContent = String(currentChapter * 2 + 1).padStart(2, "0");
  pageNumRight.textContent = String(currentChapter * 2 + 2).padStart(2, "0");

  btnPrevPage.disabled = currentChapter === 0;
  btnNextPage.disabled = currentChapter === total - 1;

  renderDots();
}

function renderChapter(direction = "next", animate = true) {
  if (!animate) {
    applyChapterContent();
    return;
  }

  isFlipping = true;
  pageFlipLeaf.classList.remove("flip-forward", "flip-backward");
  void pageFlipLeaf.offsetWidth;
  pageFlipLeaf.classList.add(
    direction === "prev" ? "flip-backward" : "flip-forward",
  );

  // Cambia el contenido justo cuando la hoja cruza la mitad del libro (300ms)
  setTimeout(() => {
    applyChapterContent();
  }, 300);

  setTimeout(() => {
    isFlipping = false;
  }, 650);
}

function openBook() {
  isBookOpen = true;
  bookCover.classList.add("is-opening");
  setTimeout(() => {
    bookCover.classList.add("is-hidden");
    bookCover.classList.remove("is-opening");
    bookOpen.classList.remove("is-hidden");
    renderChapter("next", false);
  }, 260);
}

function closeBook() {
  isBookOpen = false;
  bookOpen.classList.add("is-hidden");
  bookCover.classList.remove("is-hidden");
}

function goPrev() {
  if (!isFlipping && currentChapter > 0) {
    currentChapter--;
    renderChapter("prev", true);
  }
}

function goNext() {
  if (!isFlipping && currentChapter < STORY_CHAPTERS.length - 1) {
    currentChapter++;
    renderChapter("next", true);
  }
}

btnOpenBook.addEventListener("click", openBook);
btnCloseBook.addEventListener("click", closeBook);
btnPrevPage.addEventListener("click", goPrev);
btnNextPage.addEventListener("click", goNext);

document.addEventListener("keydown", (e) => {
  if (!isBookOpen) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openBook();
    }
    return;
  }
  if (e.key === "ArrowLeft") goPrev();
  if (e.key === "ArrowRight") goNext();
});

let touchStartX = 0;
bookSpread.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);

bookSpread.addEventListener(
  "touchend",
  (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  },
  { passive: true },
);
