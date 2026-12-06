/* =========================================================
   1. RESET Y ESCENARIO BASE
   ========================================================= */
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    place-items: center;
    overflow: hidden;
    color: #f8efd8;
    background: #000;
}

.pagina {
    position: relative;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    isolation: isolate;
    background: #000;
}

#escenario {
    position: absolute;
    bottom: 0;
    left: 50%;
    z-index: 1;
    width: 1920px;
    height: 1080px;
    transform: translateX(-50%) scale(1);
    transform-origin: bottom center;
    background: transparent;
}

.viñeta {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background: radial-gradient(ellipse at center,
            transparent 45%,
            rgba(0, 0, 0, 0.45) 60%,
            #000 100%);
}

#aviso-girar {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 9999;
    padding: 2rem;
    place-items: center;
    text-align: center;
    color: #f8efd8;
    background: radial-gradient(ellipse at center, #282113 0%, #100e0c 75%);
}

@media screen and (max-width: 1100px) and (orientation: portrait) {
    #aviso-girar {
        display: grid;
    }

    #escenario {
        visibility: hidden;
        pointer-events: none;
    }
}

/* =========================================================
   2. PARALLAX (FONDO Y PERSONAJE CENTRAL)
   ========================================================= */
.fondo-parallax {
    position: absolute;
    inset: -4%;
    z-index: -1;
    background-image: url("../Images/parallaxBackground.jpg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    transform: translate(calc(var(--mouse-x, 0) * -10px),
            calc(var(--mouse-y, 0) * -10px));
    transition: transform 180ms ease-out;
    will-change: transform;
}

.personaje-parallax {
    position: absolute;
    z-index: 1;
    bottom: 0;
    left: 50%;
    height: calc(980px + var(--extra-arriba, 0px) * 0.65);
    width: auto;
    max-width: none;
    object-fit: contain;
    object-position: bottom center;
    transform: translateX(calc(-50% + var(--mouse-x, 0) * 18px));
    transition: transform 180ms ease-out;
    pointer-events: none;
    will-change: transform;
    filter: drop-shadow(var(--sombra-x, 0px) var(--sombra-y, 0px) 0 rgba(255, 255, 255, 0.5));
}

/* =========================================================
   3. FICHA CENTRAL DE PORTADA (TÍTULO Y CRÉDITOS)
   ========================================================= */
.ficha {
    position: absolute;
    z-index: 2;
    left: 50%;
    top: 63%;
    width: 720px;
    margin: 0;
    padding: 1rem;
    text-align: center;
    transform: translate(-50%, -50%);
    visibility: visible;
    opacity: 1;
}

.ficha h1,
.ficha .subtitulo {
    position: relative;
    z-index: 10;
    opacity: 1;
    transform: translateY(0);
    transition:
        opacity 650ms ease,
        transform 650ms cubic-bezier(0.22, 0.8, 0.25, 1);
}

h1 {
    margin: 1.1rem 0 0.5rem;
}

.subtitulo {
    margin: 0;
    color: #d6a94f;
}

.creditos {
    position: absolute;
    left: 50%;
    bottom: 85px;
    z-index: 10;
    display: inline-block;
    margin-top: 1.2rem;
    padding: 0.75rem 1.8rem;
    border: 1.5px solid #b77b20;
    border-radius: 999px;
    color: #f4d477;
    background: #100e0c;
    text-decoration: none;
    box-shadow: 0 0 14px #d6a94f44;
    visibility: visible;
    opacity: 1;
    transform: translateX(-50%) translateY(0);
    transition:
        color 0.2s,
        box-shadow 0.2s,
        opacity 650ms ease,
        transform 650ms cubic-bezier(0.22, 0.8, 0.25, 1);
}

.creditos:hover,
.creditos:focus-visible {
    color: #fff4bd;
    box-shadow: 0 0 18px #ffe08a88;
}

/* =========================================================
   4. MONEDAS DE NAVEGACIÓN FLOTANTES (PORTADA)
   ========================================================= */
.zona-monedas {
    position: absolute;
    z-index: 5;
    inset: 0;
    pointer-events: none;
}

.moneda {
    --x: 0px;
    --y: 0px;
    --duracion: 5s;
    --demora: 0s;

    position: absolute;
    z-index: 5;
    left: var(--left);
    top: var(--top);
    width: 210px;
    aspect-ratio: 1;
    padding: 18px;
    border: 2px solid #f8d976;
    border-radius: 50%;
    display: grid;
    place-items: center;
    text-align: center;
    color: #704511;
    text-decoration: none;
    pointer-events: auto;
    background:
        radial-gradient(ellipse at 32% 24%,
            rgba(255, 255, 220, 0.85) 0%,
            rgba(255, 255, 220, 0.25) 18%,
            transparent 42%),
        linear-gradient(145deg, #ffe98a 0%, #d99a18 42%, #9b5b08 100%);
    box-shadow:
        inset 2px 3px 5px rgba(255, 255, 220, 0.75),
        inset -4px -6px 8px rgba(75, 35, 0, 0.55),
        0 6px 0 #754207,
        0 9px 14px rgba(0, 0, 0, 0.65);
    animation: moneda-flota var(--duracion, 5s) ease-in-out var(--demora, 0s) infinite;
}

.moneda::before {
    content: "";
    position: absolute;
    inset: 10px;
    border: 2px solid #fff0ad;
    border-radius: 50%;
    pointer-events: none;
}

.moneda:hover,
.moneda:focus-visible {
    filter: brightness(1.18);
    box-shadow:
        inset 0 0 0 4px #b77b20,
        inset 0 0 12px 7px #fff0a366,
        0 8px 18px #000a,
        0 0 10px 4px #ffe08a,
        0 0 28px 9px #ffe08a99;
}

@keyframes moneda-flota {

    0%,
    100% {
        transform: translate(-50%, -50%) translateY(-12px) rotate(-12deg) rotateY(-15deg) scaleX(0.92);
    }

    25% {
        transform: translate(-50%, -50%) translate(10px, 0) rotate(10deg) rotateY(18deg) scaleX(0.84);
    }

    50% {
        transform: translate(-50%, -50%) translate(-7px, 12px) rotate(-6deg) rotateY(-20deg) scaleX(0.95);
    }

    75% {
        transform: translate(-50%, -50%) translate(8px, 4px) rotate(14deg) rotateY(16deg) scaleX(0.86);
    }
}

.zona-monedas .moneda:nth-child(1) {
    --left: calc(50% + 520px);
    --top: calc(18% - var(--extra-arriba, 0px) * 0.72);
}

.zona-monedas .moneda:nth-child(2) {
    --left: calc(50% + 730px);
    --top: calc(50% - var(--extra-arriba, 0px) * 0.42);
}

.zona-monedas .moneda:nth-child(3) {
    --left: calc(50% + 520px);
    --top: calc(82% - var(--extra-arriba, 0px) * 0.12);
}

.zona-monedas .moneda:nth-child(4) {
    --left: calc(50% - 520px);
    --top: calc(82% - var(--extra-arriba, 0px) * 0.12);
}

.zona-monedas .moneda:nth-child(5) {
    --left: calc(50% - 730px);
    --top: calc(50% - var(--extra-arriba, 0px) * 0.42);
}

.zona-monedas .moneda:nth-child(6) {
    --left: calc(50% - 520px);
    --top: calc(18% - var(--extra-arriba, 0px) * 0.72);
}

/* =========================================================
   5. PANEL DE SECCIONES (IFRAME) Y BOTONES VOLVER
   ========================================================= */
.panel-seccion {
    display: block;
    position: absolute;
    z-index: 20;
    top: calc(4.881% - var(--extra-arriba, 0px) * 0.48);
    right: -7%;
    width: 67%;
    height: calc(93% + var(--extra-arriba, 0px) * 0.48);
    padding: 1.9rem 1.8rem;
    border: 2px solid #b77b20;
    border-radius: 24px;
    background: rgba(10, 9, 8, 0.92);
    box-shadow: 0 0 28px #000a;
    opacity: 0;
    visibility: hidden;
    transform: scale(0.15);
    transform-origin: center;
    pointer-events: none;
    transition:
        transform 550ms ease,
        opacity 450ms ease,
        visibility 0s linear 550ms;
}

.panel-seccion.panel-abierto {
    opacity: 1;
    visibility: visible;
    transform: scale(1);
    pointer-events: auto;
    transition:
        transform 550ms ease,
        opacity 450ms ease,
        visibility 0s;
}

.panel-seccion.panel-cerrando {
    opacity: 0;
    visibility: visible;
    transform: scale(0.15);
    pointer-events: none;
}

.contenido-seccion {
    display: block;
    width: 100%;
    height: calc(100% - 4.8rem);
    margin-top: 1.1rem;
    border: 0;
    background: transparent;
}

.volver,
.volver-creditos {
    padding: 1.05rem 2rem;
    border: 2px solid #b77b20;
    border-radius: 999px;
    color: #f4d477;
    background: #100e0c;
    cursor: pointer;
    transition: color 0.2s, box-shadow 0.2s, background 0.2s;
}

.volver:hover,
.volver:focus-visible,
.volver-creditos:hover,
.volver-creditos:focus-visible {
    color: #fff4bd;
    background: #1c170e;
    box-shadow: 0 0 14px #ffe08a88;
}

.volver-creditos {
    display: none;
}

/* =========================================================
   6. ESTADOS DE NAVEGACIÓN (ESCRITORIO: SECCIÓN, VOLVIENDO Y CRÉDITOS)
   ========================================================= */
.pagina.vista-seccion .ficha {
    visibility: hidden;
    opacity: 0;
    transition: opacity 650ms ease, visibility 0s linear 650ms;
}

.pagina.vista-seccion .ficha h1,
.pagina.vista-seccion .ficha .subtitulo,
.pagina.volviendo .ficha h1,
.pagina.volviendo .ficha .subtitulo {
    opacity: 0;
    transform: translateY(45px);
}

.pagina.vista-seccion .creditos,
.pagina.volviendo .creditos {
    visibility: hidden;
    opacity: 0;
    transform: translateX(-50%) translateY(45px);
    transition:
        opacity 650ms ease,
        transform 650ms cubic-bezier(0.22, 0.8, 0.25, 1),
        visibility 0s linear 650ms;
}

.pagina.vista-seccion .personaje-parallax,
.pagina.volviendo .personaje-parallax {
    transition:
        left 1.2s cubic-bezier(0.22, 0.8, 0.25, 1),
        transform 1.2s cubic-bezier(0.22, 0.8, 0.25, 1);
}

.pagina.vista-seccion .personaje-parallax {
    left: 6%;
    transform: translateX(-50%);
}

.pagina.vista-seccion.personaje-derecha .personaje-parallax {
    left: 94%;
    height: calc(980px + var(--extra-arriba, 0px) * 0.65);
    transform: translateX(-50%);
}

.pagina.vista-seccion.personaje-derecha .panel-seccion {
    right: auto;
    left: -7%;
}

.pagina.vista-seccion .zona-monedas {
    inset: 0;
    width: auto;
    pointer-events: none;
}

.pagina.vista-seccion .zona-monedas .moneda,
.pagina.volviendo .zona-monedas .moneda {
    transition:
        left 1.8s cubic-bezier(0.22, 0.8, 0.25, 1),
        top 1.8s cubic-bezier(0.22, 0.8, 0.25, 1);
}

.pagina.vista-seccion .zona-monedas .moneda {
    position: absolute;
    width: 140px;
    padding: 10px;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(1) {
    left: 24% !important;
    top: calc(9% - var(--extra-arriba, 0px) * 0.85) !important;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(2) {
    left: 30% !important;
    top: calc(25% - var(--extra-arriba, 0px) * 0.69) !important;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(3) {
    left: 24% !important;
    top: calc(41% - var(--extra-arriba, 0px) * 0.53) !important;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(4) {
    left: 31% !important;
    top: calc(57% - var(--extra-arriba, 0px) * 0.37) !important;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(5) {
    left: 24.5% !important;
    top: calc(73% - var(--extra-arriba, 0px) * 0.21) !important;
}

.pagina.vista-seccion .zona-monedas .moneda:nth-child(6) {
    left: 31% !important;
    top: calc(88% - var(--extra-arriba, 0px) * 0.05) !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(1) {
    left: 76% !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(2) {
    left: 70% !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(3) {
    left: 76% !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(4) {
    left: 69% !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(5) {
    left: 75.5% !important;
}

.pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(6) {
    left: 69% !important;
}

.moneda-seleccionada {
    pointer-events: none;
    animation: moneda-sale-por-el-borde 700ms ease-in forwards !important;
}

.pagina.vista-seccion .zona-monedas .moneda-reapareciendo {
    animation: moneda-entra-desde-el-borde 850ms cubic-bezier(0.22, 0.8, 0.25, 1) both !important;
}

@keyframes moneda-sale-por-el-borde {
    to {
        transform: translate(-50%, -50%) translateX(-1920px) scale(0.7);
        opacity: 0;
    }
}

@keyframes moneda-entra-desde-el-borde {
    from {
        transform: translate(-50%, -50%) translateX(-1920px);
        opacity: 0;
    }

    to {
        transform: translate(-50%, -50%);
        opacity: 1;
    }
}

.pagina.vista-creditos .panel-seccion {
    top: calc(4% - var(--extra-arriba, 0px) * 0.9);
    left: 50%;
    right: auto;
    translate: -50% 0;
    width: 84%;
    height: calc(92% + var(--extra-arriba, 0px) * 0.9);
    border-radius: 20px;
}

.pagina.vista-creditos .volver {
    display: none;
}

.pagina.vista-creditos .volver-creditos {
    display: inline-block;
}

.pagina.vista-creditos .personaje-parallax,
.pagina.vista-creditos .zona-monedas,
.pagina.vista-creditos .ficha,
.pagina.vista-creditos .creditos {
    scale: 0.75;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
        scale 550ms ease,
        opacity 550ms ease,
        visibility 0s linear 550ms;
}

.pagina.vista-creditos.cerrando-creditos .personaje-parallax,
.pagina.vista-creditos.cerrando-creditos .zona-monedas,
.pagina.vista-creditos.cerrando-creditos .ficha,
.pagina.vista-creditos.cerrando-creditos .creditos {
    scale: 1;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition:
        scale 550ms ease,
        opacity 550ms ease,
        visibility 0s;
}

/* =========================================================
   7. AJUSTE PARA PANTALLAS ALTAS (IPAD, SURFACE PRO, NEST HUB MAX)
   ========================================================= */
.pagina.pantalla-alta.vista-seccion .personaje-parallax {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 450ms ease, visibility 0s linear 450ms;
}

.pagina.pantalla-alta.vista-seccion .panel-seccion {
    top: calc(4.5% - var(--extra-arriba, 0px) * 0.8);
    right: 5%;
}

.pagina.pantalla-alta.vista-seccion.personaje-derecha .panel-seccion {
    right: auto;
    left: 5%;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(odd) {
    left: 6% !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(even) {
    left: 11% !important;
}

.pagina.pantalla-alta.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(odd) {
    left: 89% !important;
}

.pagina.pantalla-alta.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(even) {
    left: 94% !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(1) {
    top: calc(5.5% - var(--extra-arriba, 0px) * 0.87) !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(2) {
    top: calc(21.7% - var(--extra-arriba, 0px) * 0.72) !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(3) {
    top: calc(37.9% - var(--extra-arriba, 0px) * 0.57) !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(4) {
    top: calc(54.1% - var(--extra-arriba, 0px) * 0.43) !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(5) {
    top: calc(70.3% - var(--extra-arriba, 0px) * 0.28) !important;
}

.pagina.pantalla-alta.vista-seccion .zona-monedas .moneda:nth-child(6) {
    top: calc(86.5% - var(--extra-arriba, 0px) * 0.13) !important;
}

/* =========================================================
   8. AJUSTE PARA MÓVIL EN HORIZONTAL
   ========================================================= */
@media screen and (max-width: 960px) and (orientation: landscape) {
    .pagina .personaje-parallax {
        height: 940px;
    }

    .pagina.vista-seccion .personaje-parallax {
        left: 10.5%;
        height: 940px;
    }

    .pagina.vista-seccion.personaje-derecha .personaje-parallax {
        left: 88%;
        height: 940px;
    }

    .pagina.vista-seccion .panel-seccion {
        right: 1%;
        width: 63%;
    }

    .pagina.vista-seccion.personaje-derecha .panel-seccion {
        right: auto;
        left: 1%;
    }

    .pagina.vista-seccion .zona-monedas .moneda:nth-child(odd) {
        left: 22.5% !important;
    }

    .pagina.vista-seccion .zona-monedas .moneda:nth-child(even) {
        left: 27.5% !important;
    }

    .pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(odd) {
        left: 76% !important;
    }

    .pagina.vista-seccion.personaje-derecha .zona-monedas .moneda:nth-child(even) {
        left: 71% !important;
    }
}
