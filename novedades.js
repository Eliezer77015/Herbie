// =====================================================
// DETALLES DE LOS 4 FANTÁSTICOS
// Logo, medidor, nota de Reed, encendido, noche y cohete.
// =====================================================

const Novedades = (() => {
    const pantalla = document.getElementById("pantalla");
    const ventana = document.querySelector(".apartamento-ventana");

    function crear(clase, padre, html = "") {
        const el = document.createElement("div");
        el.className = clase;
        el.setAttribute("aria-hidden", "true");
        el.innerHTML = html;
        padre.appendChild(el);
        return el;
    }

    // ---------- CIELO NOCTURNO ----------
    crear("cielo-noche", ventana, '<span class="luna"></span>');
    const luces = crear("luces-ciudad", ventana);

    // Ventanas encendidas sobre los edificios (posiciones fijas).
    for (let i = 0; i < 46; i++) {
        const luz = document.createElement("i");
        // Números "desordenados" pero iguales en cada carga.
        const azar = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
        luz.style.left = `${3 + azar(i + 1) * 94}%`;
        luz.style.top = `${55 + azar(i + 101) * 22}%`;
        luz.style.animationDelay = `${(i % 9) * 0.7}s`;
        luces.appendChild(luz);
    }

    // ---------- OBJETOS QUE VUELAN TRAS EL VENTANAL ----------
    // Diseños propios de estilo retro.
    crear("volador fantasticar", ventana, `
        <svg viewBox="0 0 160 60">
          <path d="M2 30 H26" stroke="#7fd4ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
          <path d="M28 22 L44 8 L56 24Z" fill="#2b6d99"/>
          <path d="M24 32 Q40 20 92 20 Q138 22 156 34 Q132 46 80 46 Q40 46 24 32Z"
                fill="#e9edf0" stroke="#33586e" stroke-width="2.5"/>
          <path d="M70 21 Q84 4 104 8 Q116 12 118 22Z"
                fill="#9fdcf5" stroke="#33586e" stroke-width="2"/>
          <path d="M34 36 H142" stroke="#2b7fb8" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="56" cy="47" rx="15" ry="5" fill="#2b6d99"/>
          <ellipse cx="112" cy="47" rx="15" ry="5" fill="#2b6d99"/>
        </svg>`);

    crear("volador estela-fuego", ventana);

    const cohete = crear("volador cohete", ventana, `
        <svg viewBox="0 0 30 90">
          <path d="M9 62 Q15 96 21 62Z" fill="#ffb43a"/>
          <path d="M11 62 Q15 82 19 62Z" fill="#fff0a8"/>
          <path d="M8 46 L1 66 L9 61Z M22 46 L29 66 L21 61Z" fill="#2b6d99"/>
          <path d="M15 2 Q25 18 22 62 H8 Q5 18 15 2Z" fill="#f4f1e8" stroke="#4b6270" stroke-width="1.5"/>
          <circle cx="15" cy="27" r="4" fill="#7cc4e8" stroke="#2b5d7c" stroke-width="1.5"/>
          <path d="M8.5 44 H21.5" stroke="#2b7fb8" stroke-width="4"/>
        </svg>`);

    let temporizadorCohete = null;

    function lanzarCohete() {
        cohete.classList.remove("volando");
        void cohete.offsetWidth;
        cohete.classList.add("volando");
    }

    function programarCohete(espera) {
        clearTimeout(temporizadorCohete);
        temporizadorCohete = setTimeout(() => {
            lanzarCohete();
            programarCohete(40000 + Math.random() * 30000);
        }, espera);
    }

    // ---------- ENCENDIDO DE TELEVISOR ----------
    const arranque = crear("arranque-crt", pantalla,
        '<img src="assets/logo-4.png" alt="">');

    function encender() {
        arranque.classList.remove("activo");
        void arranque.offsetWidth;
        arranque.classList.add("activo");
        programarCohete(12000);
    }

    function reposar() {
        clearTimeout(temporizadorCohete);
        cohete.classList.remove("volando");
        arranque.classList.remove("activo");
    }

    // ---------- PLACA CON EL LOGO ----------
    const titulo = document.querySelector(".etiqueta-laboratorio");
    titulo.insertAdjacentHTML("afterbegin",
        '<img class="logo-4" src="assets/logo-4.png" alt="Cuatro Fantásticos">');

    // ---------- NOTA DE REED ----------
    document.querySelector(".panel-controles").insertAdjacentHTML("beforeend",
        '<p class="nota-reed">HERBIE:<br>no tocar el emblema.<span>— R.R.</span></p>');

    // ---------- MEDIDOR DE VOZ ----------
    const medidor = document.createElement("div");
    medidor.className = "medidor";
    medidor.setAttribute("aria-hidden", "true");
    medidor.innerHTML = `
        <svg viewBox="0 0 90 48">
          <path d="M12 40 A36 36 0 0 1 78 40" fill="none" stroke="#4b5a60" stroke-width="2"/>
          <path d="M66 17 A36 36 0 0 1 78 40" fill="none" stroke="#b83c32" stroke-width="4"/>
          <line class="aguja" x1="45" y1="42" x2="45" y2="10" stroke="#29333a" stroke-width="2" stroke-linecap="round"/>
          <circle cx="45" cy="42" r="4" fill="#29333a"/>
          <text x="45" y="30" text-anchor="middle" font-size="7" font-weight="bold" fill="#4b5a60">VOZ</text>
        </svg>
        <div class="pilotos"><i></i><i></i><i></i></div>`;

    const panel = document.querySelector(".panel-inferior");
    panel.insertBefore(medidor, panel.querySelector(".placa-identificacion"));

    const aguja = medidor.querySelector(".aguja");
    const pilotos = medidor.querySelectorAll("i");
    const audios = [];
    let cuadro = null;
    let nivel = 0;

    function medir() {
        const sonando = audios.find(({ audio }) => !audio.paused);
        let objetivo = 0;

        if (sonando) {
            const i = Math.floor(sonando.audio.currentTime * 20);
            objetivo = (sonando.valores[i] || 0) / 100;
        }

        nivel += (objetivo - nivel) * 0.35;
        aguja.style.transform = `rotate(${-58 + nivel * 116}deg)`;
        pilotos.forEach((p, i) =>
            p.classList.toggle("encendido", nivel > [0.12, 0.4, 0.7][i]));

        cuadro = sonando || nivel > 0.01 ? requestAnimationFrame(medir) : null;
    }

    function conectarMedidor(audio, ruta) {
        audios.push({ audio, valores: ENVOLVENTES[ruta] || [] });
        ["play", "pause"].forEach((evento) =>
            audio.addEventListener(evento, () => {
                if (cuadro === null) cuadro = requestAnimationFrame(medir);
            }));
    }

    // ---------- ACCESORIOS DE HERBIE ----------
    function vestirHerbie(herbie) {
        function agregar(selector, marcado) {
            herbie.querySelector(selector)
                ?.insertAdjacentHTML("beforeend", marcado);
        }

        agregar("#cabeza", `
            <g class="gorro-chef" pointer-events="none">
              <path d="M126 30 Q103 27 111 12 Q121 0 138 8 Q146 -8 164 -3 Q180 -8 186 8
                       Q208 0 210 16 Q214 29 194 30 Z"
                    fill="#fffdf7" stroke="#8d816d" stroke-width="2"/>
              <rect x="125" y="27" width="70" height="14" rx="3"
                    fill="#f4efe2" stroke="#8d816d" stroke-width="2"/>
            </g>`);

        // Capas por delante de todo el robot.
        const corazon = (i) =>
            `<g class="corazon c${i}"><path d="M0 4 C-9 -6 -2 -11 0 -5 C2 -11 9 -6 0 4Z" transform="scale(2.2)"
                fill="#e85a6b" stroke="#fff" stroke-width=".8"/></g>`;

        herbie.insertAdjacentHTML("beforeend", `
            <g class="haz-escaneo" pointer-events="none">
              <path d="M126 105 L-25 300 L75 345 Z" fill="#6fe0ff" opacity=".38"/>
              <path d="M126 105 L25 323" stroke="#d9fbff" stroke-width="2" fill="none"/>
            </g>
            <g class="susto" pointer-events="none">
              <circle cx="272" cy="62" r="21" fill="#fffaf0" stroke="#b83c32" stroke-width="3"/>
              <text x="272" y="73" text-anchor="middle" font-size="31" font-weight="900" fill="#b83c32">!</text>
            </g>
            <g class="corazones" pointer-events="none" transform="translate(160 252)">
              ${[1, 2, 3, 4, 5].map(corazon).join("")}
            </g>`);

        agregar("#brazo-derecho", `
            <g class="batidor" pointer-events="none" fill="none" stroke="#6d7478" stroke-linecap="round">
              <path d="M255 280 L272 297" stroke="#8b5a36" stroke-width="7"/>
              <path d="M272 297 Q300 300 296 322 Q276 328 272 297 M272 297 Q290 310 296 322
                       M272 297 Q280 318 296 322" stroke-width="2.5"/>
            </g>`);
    }

    // ---------- COSQUILLAS EN EL EMBLEMA ----------
    const nota = document.querySelector(".nota-reed");
    const textoNota = nota.innerHTML;
    let temporizadorCosquillas = null;

    function cosquillas(herbie) {
        quitarCosquillas(herbie);
        void herbie.getBoundingClientRect();
        herbie.classList.add("cosquillas");
        nota.innerHTML = "HERBIE...<br>¡te lo dije!<span>— R.R.</span>";
        nota.classList.add("regano");
        temporizadorCosquillas = setTimeout(() => quitarCosquillas(herbie), 2600);
    }

    function quitarCosquillas(herbie) {
        clearTimeout(temporizadorCosquillas);
        herbie?.classList.remove("cosquillas");
        nota.innerHTML = textoNota;
        nota.classList.remove("regano");
    }

    return { encender, reposar, conectarMedidor, vestirHerbie,
             cosquillas, quitarCosquillas };
})();
