// =====================================================
// EDICIÓN NAVIDEÑA
// Para quitarla: borra en index.html las líneas de
// navidad.css y navidad.js.
// =====================================================

(() => {
    const pantalla = document.getElementById("pantalla");
    const escena = document.getElementById("escenario-herbie");
    const pared = document.querySelector(".apartamento-pared");
    const ventana = document.querySelector(".apartamento-ventana");
    const sala = document.querySelector(".fondo-apartamento");
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function crear(clase, padre, html = "") {
        const el = document.createElement("div");
        el.className = clase;
        el.setAttribute("aria-hidden", "true");
        el.innerHTML = html;
        padre.appendChild(el);
        return el;
    }

    // Números "desordenados" pero iguales en cada carga.
    const azar = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
    const veces = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

    function copos(cantidad, semilla, min, extra, duraMin, duraExtra, suelo) {
        return veces(cantidad, (i) => {
            const n = i + semilla;
            const cristal = suelo && i % 4 === 0;
            const tam = cristal ? 8 + azar(n + 7) * 4 : min + azar(n + 7) * extra;
            const dura = duraMin + azar(n + 13) * duraExtra;
            const piso = suelo ? `--suelo:${85 + azar(n + 41) * 9}%;` : "";
            return `<i class="${cristal ? "cristal" : ""}" style="left:${azar(n) * 100}%;width:${tam}px;height:${tam}px;${piso}` +
                `animation-duration:${dura}s;animation-delay:-${azar(n + 29) * dura}s"></i>`;
        });
    }

    // ---------- INVIERNO DETRÁS DEL CRISTAL ----------
    // Todo lo que nieva vive dentro de la ventana: adentro no cae nada.
    crear("cielo-invierno", ventana);
    crear("nieve-lejana", ventana, copos(55, 1, 1.5, 2, 9, 8));
    crear("piso-invierno", ventana);

    crear("muneco", ventana, `
        <svg viewBox="0 0 60 80">
          <ellipse cx="30" cy="76" rx="24" ry="4" fill="#5d84a055"/>
          <g fill="#fbfdff" stroke="#8fb0c6" stroke-width="1.5">
            <circle cx="30" cy="60" r="17"/><circle cx="30" cy="36" r="12"/><circle cx="30" cy="18" r="9"/>
          </g>
          <path d="M21 27 Q30 32 39 27 L39 31 Q30 36 21 31Z M36 31 L40 46 L34 45Z" fill="#2b7fb8"/>
          <path d="M22 11 H38 M25 11 V2 H35 V11" stroke="#29333a" stroke-width="3" fill="#29333a"/>
          <circle cx="27" cy="16" r="1.4" fill="#29333a"/><circle cx="33" cy="16" r="1.4" fill="#29333a"/>
          <path d="M30 19 L39 21 L30 22Z" fill="#e8862c"/>
          <circle cx="30" cy="36" r="1.8" fill="#2b7fb8"/><circle cx="30" cy="54" r="1.8" fill="#2b7fb8"/><circle cx="30" cy="62" r="1.8" fill="#2b7fb8"/>
          <path d="M19 35 L6 27 M10 30 L8 24 M41 35 L54 27 M50 30 L53 34" stroke="#6b4329" stroke-width="2" stroke-linecap="round"/>
        </svg>`);

    crear("nieve-baranda", ventana);
    crear("nieve-balcon", ventana, copos(48, 200, 3, 3, 8, 7, true));
    crear("ventisca", ventana, copos(130, 500, 2, 4, 1.4, 1.6));
    crear("escarcha", ventana);

    // ---------- SANTA (de derecha a izquierda) ----------
    const reno = (x, y, lider) => `
        <g transform="translate(${x} ${y})">
          <g stroke="#4a2e1c" stroke-width="2.2" fill="none" stroke-linecap="round">
            <g class="patas-a"><path d="M14 22 L7 29 L3 28 M33 23 L40 30 L45 29"/></g>
            <g class="patas-b"><path d="M19 23 L17 32 L13 34 M29 23 L33 33 L38 34"/></g>
          </g>
          <path d="M11 14 Q22 8 36 13 Q41 16 38 22 Q25 28 13 23Z" fill="#7a4b2a"/>
          <path d="M36 13 L42 10 L40 17Z" fill="#fff4e0"/>
          <path d="M16 16 L10 5 L2 7 Q-1 11 4 12 L10 12 L12 21Z" fill="#7a4b2a"/>
          <path d="M9 6 L12 1 L13 8Z" fill="#8d5a34"/>
          <path d="M8 5 L5 -5 M6 0 L1 -3 M7 -2 L11 -7 M9 4 L16 -3 M13 0 L18 -1" stroke="#c9a06a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <circle cx="6" cy="8" r="1" fill="#1d120a"/>
          <path d="M12 12 Q18 18 14 24" stroke="#c4352c" stroke-width="2.4" fill="none"/>
          <circle cx="14" cy="21" r="1.8" fill="#ffd35a"/>
          <circle cx="1.5" cy="9" r="${lider ? 2.6 : 1.4}" fill="${lider ? "#ff3b30" : "#3a2416"}" class="${lider ? "nariz-lider" : ""}"/>
        </g>`;

    const santa = crear("santa", ventana, `
        <svg viewBox="0 0 330 92">
          <path d="M18 38 Q90 56 150 46 T258 46" stroke="#d9b24a" stroke-width="1.3" fill="none"/>
          ${reno(58, 20)}${reno(114, 24)}${reno(170, 22)}
          ${reno(4, 26, true)}${reno(86, 33)}${reno(142, 35)}
          <path d="M270 36 Q266 8 292 8 Q316 12 310 40Z" fill="#7a5230" stroke="#56381f" stroke-width="1.5"/>
          <rect x="278" y="4" width="12" height="11" rx="1" fill="#2b7fb8" transform="rotate(-14 284 9)"/>
          <rect x="293" y="5" width="11" height="11" rx="1" fill="#35a060" transform="rotate(16 298 10)"/>
          <path d="M284 9 v-6 M298 10 v-7" stroke="#fff" stroke-width="2"/>
          <path d="M246 48 Q249 32 262 32 Q276 34 275 52Z" fill="#d23a30"/>
          <path d="M249 46 H274" stroke="#29201c" stroke-width="4"/><rect x="255" y="43" width="7" height="6" fill="#ffd35a"/>
          <circle cx="260" cy="26" r="8" fill="#f2c7a5"/>
          <path d="M252 27 Q253 44 262 40 Q272 42 269 27 Q261 33 252 27Z" fill="#fff"/>
          <circle cx="256" cy="25" r="1" fill="#29201c"/><circle cx="262" cy="25" r="1" fill="#29201c"/>
          <path d="M251 21 Q260 1 276 17 L270 21Z" fill="#d23a30"/>
          <path d="M251 21 H270" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="277" cy="19" r="3.5" fill="#fff"/>
          <g class="saludo"><path d="M251 40 L238 24" stroke="#d23a30" stroke-width="6" stroke-linecap="round"/><circle cx="236" cy="21" r="4.5" fill="#2f6b45"/></g>
          <path d="M224 40 Q214 36 216 46 Q222 48 226 45 Q226 70 252 70 H300 Q322 66 318 34 Q308 50 290 50 L246 50 Q232 50 224 40Z" fill="#b8302a" stroke="#f0c75a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M236 58 Q270 66 310 54" stroke="#f0c75a" stroke-width="1.5" fill="none"/>
          <circle cx="272" cy="60" r="8" fill="#fffaf0" stroke="#f0c75a" stroke-width="1.5"/>
          <image href="assets/logo-4.png" x="265" y="53" width="14" height="14"/>
          <path d="M246 70 V79 M296 70 V79 M228 72 Q226 82 240 80 H304 Q320 80 318 68" stroke="#f0c75a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <g class="estela" fill="#ffe9a0"><circle cx="322" cy="72" r="2.2"/><circle cx="328" cy="60" r="1.6"/><circle cx="325" cy="82" r="1.3"/></g>
        </svg>`);

    // ---------- LUCES EN EL ARCO Y CORONAS EN LA MADERA ----------
    crear("arco-luces", pared, veces(27, (i) => {
        const t = 0.24 + (i / 26) * (Math.PI - 0.48);
        const x = 50 - 50.7 * Math.cos(t);
        const y = 72 - 73 * Math.sin(t);
        return `<i style="left:${x}%;top:${y}%;animation-delay:-${(i % 3) * 0.6}s"></i>`;
    }));

    const corona = `
        <svg viewBox="0 0 60 66">
          <circle cx="30" cy="34" r="19" fill="none" stroke="#2f6b45" stroke-width="13"/>
          <circle cx="30" cy="34" r="19" fill="none" stroke="#3f8a58" stroke-width="7" stroke-dasharray="5 4"/>
          <g fill="#d23a30"><circle cx="15" cy="23" r="3.2"/><circle cx="47" cy="28" r="3.2"/><circle cx="20" cy="49" r="3.2"/><circle cx="43" cy="48" r="3.2"/></g>
          <path d="M30 15 L17 6 Q14 16 26 17Z M30 15 L43 6 Q46 16 34 17Z M28 17 L23 30 M32 17 L37 30" fill="#2b7fb8" stroke="#2b7fb8" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="30" cy="34" r="13" fill="#fffaf0" stroke="#174c78" stroke-width="1.5"/>
          <image href="assets/logo-4.png" x="19" y="23" width="22" height="22"/>
        </svg>`;
    crear("coronita izq", sala, corona);
    crear("coronita der", sala, corona);

    // ---------- SALA: ÁRBOL, REGALOS, CHOCOLATE Y GALLETAS ----------
    const bombillos = [[50,40],[39,56],[61,59],[47,72],[30,86],[67,89],[50,97],[36,106],[66,110],[22,113],[80,112]]
        .map(([x, y], i) => `<circle class="bombillo b${i % 3}" cx="${x}" cy="${y}" r="3.3"/>`).join("");

    crear("arbol", sala, `
        <svg viewBox="0 0 100 142">
          <ellipse cx="50" cy="138" rx="34" ry="4" fill="#1b2e3855"/>
          <rect x="43" y="116" width="14" height="14" fill="#6b4329"/>
          <path d="M33 127 H67 L61 140 H39Z" fill="#2b6d99" stroke="#174c78" stroke-width="1.5"/>
          <path d="M50 18 L73 55 H62 L83 87 H70 L94 120 Q50 130 6 120 L30 87 H17 L38 55 H27Z" fill="#2f6b45" stroke="#1f4a30" stroke-width="2" stroke-linejoin="round"/>
          <path d="M50 24 L64 49 H56 L72 80 H62 L80 112 Q66 117 56 117Z" fill="#3f8a58" opacity=".55"/>
          <path d="M31 58 Q50 70 68 54 M22 90 Q52 106 77 84 M14 114 Q50 126 82 104" stroke="#e8d9a0" stroke-width="1.8" fill="none"/>
          <g fill="#7fc4e8" stroke="#fff" stroke-width=".8"><circle cx="43" cy="64" r="4"/><circle cx="62" cy="76" r="4"/><circle cx="37" cy="95" r="4"/><circle cx="58" cy="112" r="4"/></g>
          ${bombillos}
          <circle cx="50" cy="17" r="15" fill="#ffe08a" class="estrella-4"/>
          <image href="assets/logo-4.png" x="38" y="5" width="24" height="24"/>
        </svg>`);

    // Lo que sale de cada regalo (dibujado alrededor del punto 0,0).
    const SORPRESAS = {
        REED: '<path d="M-22 -4H22V4H-22Z" fill="#2b7fb8"/><path d="M-12 -4V4M0 -4V4M12 -4V4" stroke="#fff" stroke-width="3"/><path d="M-22 -2h-5M-22 2h-5M22 -2h5M22 2h5" stroke="#2b7fb8" stroke-width="1.2"/>',
        SUE: '<circle r="12" fill="#dff3ff" stroke="#5f9ab8" stroke-width="1.5"/><path d="M0 -7L-5 1H-2L-6 6H6L2 1H5Z" fill="#3f8a58"/><g fill="#fff"><circle cx="-6" cy="-4" r="1.2"/><circle cx="6" cy="-2" r="1"/></g><path d="M-10 10H10L8 15H-8Z" fill="#8b5a36"/>',
        BEN: '<g fill="#c98d4b" stroke="#6b4020" stroke-width="1.2" stroke-linejoin="round"><path d="M-17 2L-11 -9L1 -7L3 7L-7 12L-15 9Z"/><path d="M1 -5L10 -11L18 -3L16 8L5 10Z"/></g><path d="M-10 -2L-5 1L-6 6M9 -5L11 1L15 2" stroke="#4a2a14" stroke-width="1.2" fill="none"/>',
        JOHNNY: '<path d="M0 4V17" stroke="#8b5a36" stroke-width="2.5"/><rect class="dulce" x="-7" y="-7" width="14" height="14" rx="5" fill="#fffaf0" stroke="#b9905a"/><path class="llama" d="M0 -18Q7 -12 3 -9Q0 -7 -3 -9Q-6 -13 0 -18Z" fill="#ff9a2e"/>',
        FRANKLIN: '<path d="M0 -16Q9 -7 7 9H-7Q-9 -7 0 -16Z" fill="#f4f1e8" stroke="#4b6270"/><circle cy="-3" r="3" fill="#7cc4e8" stroke="#2b5d7c"/><path d="M-7 2L-12 12L-6 9ZM7 2L12 12L6 9Z" fill="#c93a30"/><path class="llama" d="M-4 10Q0 22 4 10Z" fill="#ffb43a"/>',
        HERBIE: '<rect x="-13" y="-7" width="24" height="15" rx="2" fill="#e9edf0" stroke="#33586e" stroke-width="1.5"/><rect x="11" y="-3" width="3" height="7" fill="#33586e"/><g fill="#35c06f"><rect x="-10" y="-4" width="5" height="9"/><rect x="-3" y="-4" width="5" height="9"/><rect x="4" y="-4" width="5" height="9"/></g>'
    };

    const caja = (x, y, w, h, color, cinta, nombre) => `
        <g class="caja" data-para="${nombre}">
          <g transform="translate(${x + w / 2} ${y - 14})"><g class="sorpresa">${SORPRESAS[nombre]}</g></g>
          <g class="cuerpo">
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}" stroke="#0003"/>
            <path d="M${x + w / 2} ${y} v${h}" stroke="${cinta}" stroke-width="4"/>
            <rect x="${x + 1}" y="${y + h - 13}" width="${w - 2}" height="10" rx="2" fill="#fffaf0"/>
            <text x="${x + w / 2}" y="${y + h - 5.5}" text-anchor="middle" font-size="6.6" font-weight="bold" fill="#29333a">${nombre}</text>
          </g>
          <g class="tapa-regalo">
            <rect x="${x - 1.5}" y="${y}" width="${w + 3}" height="7" rx="2" fill="${color}" stroke="#0004"/>
            <path d="M${x + w / 2} ${y} q-12 -12 -10 -1z M${x + w / 2} ${y} q12 -12 10 -1z" fill="${cinta}"/>
          </g>
        </g>`;
    const pila = (cajas) => `<svg viewBox="0 0 108 66"><ellipse cx="54" cy="62" rx="54" ry="4" fill="#1b2e3840"/>${cajas}</svg>`;

    crear("regalos der", sala, pila(
        caja(2, 28, 34, 34, "#2b7fb8", "#fff", "REED") +
        caja(39, 40, 30, 23, "#7fc4e8", "#2b5d7c", "SUE") +
        caja(72, 30, 34, 33, "#d9702c", "#7a3a14", "BEN")));
    crear("regalos izq", sala, pila(
        caja(2, 36, 34, 26, "#c93a30", "#ffd35a", "JOHNNY") +
        caja(38, 24, 36, 39, "#35a060", "#fff", "FRANKLIN") +
        caja(77, 40, 30, 23, "#e9e1ce", "#174b72", "HERBIE")));

    const vapor = '<g class="vapor" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M13 14 q-5 -5 0 -10"/><path d="M21 14 q5 -5 0 -12"/></g>';
    crear("chocolate", sala, `<svg viewBox="0 0 36 40">${vapor}
        <path d="M8 18 H27 V34 Q27 38 22 38 H13 Q8 38 8 34Z" fill="#2b7fb8" stroke="#174c78" stroke-width="1.5"/>
        <path d="M27 22 q8 1 5 8 q-2 4 -6 2" fill="none" stroke="#174c78" stroke-width="2.5"/>
        <ellipse cx="17.5" cy="18" rx="9.5" ry="3" fill="#6b3f22" stroke="#fffaf0" stroke-width="1.5"/>
        <text x="17.5" y="33" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">4</text></svg>`);
    const galleta = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-9 0Q-9 -6 -2 -6Q8 -7 9 0Q8 5 0 5Q-9 5 -9 0Z" fill="#d49a55" stroke="#8a5a28"/><g fill="#4a2a14"><circle cx="-4" cy="-2" r="1.3"/><circle cx="2" cy="1" r="1.5"/><circle cx="4" cy="-3" r="1"/></g></g>`;
    crear("galletas", sala, `<svg viewBox="0 0 60 36">
        <ellipse cx="30" cy="29" rx="29" ry="6.5" fill="#2b7fb8"/><ellipse cx="30" cy="27.5" rx="27" ry="5.5" fill="#fffaf0"/>
        <g transform="translate(43 16) rotate(9)" fill="#b9783c" stroke="#7a4b22" stroke-linejoin="round">
          <path d="M-4 -3L-10 -3V2L-4 2L-7 10H-2L0 5L2 10H7L4 2L10 2V-3L4 -3Z"/><circle cy="-7" r="5.5"/>
          <path d="M-2.5 -6Q0 -3 2.5 -6M-8 -2V1M8 -2V1" stroke="#fff" fill="none"/>
          <g fill="#3a2210" stroke="none"><circle cx="-2" cy="-8" r=".8"/><circle cx="2" cy="-8" r=".8"/><circle cy="0" r="1" fill="#c93a30"/></g></g>
        ${galleta(16, 24)}${galleta(17, 18)}
        <g class="entera">${galleta(29, 25)}</g>
        <g class="mordida"><path transform="translate(29 25)" d="M-9 0Q-9 -6 -2 -6Q-1 -2 3 -3Q3 1 9 0Q8 5 0 5Q-9 5 -9 0Z" fill="#d49a55" stroke="#8a5a28"/><g fill="#d49a55"><circle cx="40" cy="28" r="1.2"/><circle cx="43" cy="30" r=".9"/><circle cx="37" cy="31" r=".8"/></g></g></svg>`);

    // ---------- DE NOCHE, LAS LUCES SIGUEN BRILLANDO ----------
    // La sala se oscurece en reposo; esta capa repite solo las luces
    // para que queden encendidas por encima.
    const noche = crear("luces-noche", pantalla);
    crear("noche-pared", noche).appendChild(pared.querySelector(".arco-luces").cloneNode(true));
    crear("arbol", noche, `<svg viewBox="0 0 100 142">
        ${[[50,40],[39,56],[61,59],[47,72],[30,86],[67,89],[50,97]]
            .map(([x, y], i) => `<circle class="bombillo b${i % 3}" cx="${x}" cy="${y}" r="3.3"/>`).join("")}
        <circle cx="50" cy="17" r="15" fill="#ffe08a" class="estrella-4"/>
        <image href="assets/logo-4.png" x="38" y="5" width="24" height="24"/></svg>`);

    // ---------- CONSOLA: GUIRNALDA, BOTAS Y GORRITO DEL LOGO ----------
    crear("guirnalda", document.querySelector(".pantalla-marco"),
        veces(18, (i) => `<i style="animation-delay:-${(i % 3) * 0.6}s"></i>`));

    const bota = (letra, color) => `
        <svg viewBox="0 0 40 52">
          <path d="M9 8 H28 V30 Q38 34 36 43 Q32 52 20 47 L9 40Z" fill="${color}"/>
          <path d="M20 47 Q14 38 9 40 M36 42 Q30 34 28 36" stroke="#fffaf0" stroke-width="2" fill="none"/>
          <rect x="6" y="3" width="25" height="10" rx="4" fill="#fffaf0" stroke="#c9c2b2"/>
          <text x="18.5" y="29" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">${letra}</text>
        </svg>`;
    crear("botas", document.querySelector(".panel-controles"),
        bota("R", "#2b7fb8") + bota("S", "#4aa6cf") + bota("J", "#c93a30") + bota("B", "#d9702c"))
        .title = "Reed, Sue, Johnny y Ben";

    const logo = document.querySelector(".logo-4");
    if (logo) {
        const envoltura = document.createElement("span");
        envoltura.className = "logo-navidad";
        logo.replaceWith(envoltura);
        envoltura.appendChild(logo);
    }

    // ---------- GORRO CON FÍSICA ----------
    // La punta es un peso unido con un resorte a la cabeza: cuando
    // HERBIE se mueve, se queda atrás, rebota y se asienta.
    function fisicaGorro(herbie) {
        const cabeza = herbie.querySelector("#cabeza");
        const cono = herbie.querySelector(".gorro-cono");
        const pliegue = herbie.querySelector(".gorro-pliegue");
        const pompon = herbie.querySelector(".gorro-pompon");
        const punta = { x: 236, y: 56 };
        const peso = { x: 0, y: 0, vx: 0, vy: 0, listo: false };
        let antes = performance.now();

        function dibujar(dx, dy) {
            const p = (x, y, f) => `${(x + dx * f).toFixed(1)} ${(y + dy * f).toFixed(1)}`;
            cono.setAttribute("d",
                `M108 44 Q${p(126, -10, .15)} ${p(176, 6, .4)} Q${p(218, 14, .75)} ${p(236, 54, 1)} ` +
                `Q${p(216, 34, .65)} ${p(196, 32, .25)} L204 46Z`);
            pliegue.setAttribute("d", `M${p(150, 14, .2)} Q${p(186, 16, .5)} ${p(212, 34, .75)}`);
            pompon.setAttribute("transform", `translate(${p(236, 56, 1)})`);
        }

        dibujar(0, 0);
        if (sinMovimiento) return;

        function paso(ahora) {
            const dt = Math.min(0.033, (ahora - antes) / 1000);
            antes = ahora;
            const m = cabeza.getScreenCTM();

            if (m && dt > 0) {
                const base = pantalla.getBoundingClientRect();
                const tx = m.a * punta.x + m.c * punta.y + m.e - base.left;
                const ty = m.b * punta.x + m.d * punta.y + m.f - base.top;

                if (!peso.listo || Math.hypot(tx - peso.x, ty - peso.y) > 120) {
                    Object.assign(peso, { x: tx, y: ty, vx: 0, vy: 0, listo: true });
                }

                peso.vx += ((tx - peso.x) * 170 - peso.vx * 9) * dt;
                peso.vy += ((ty - peso.y) * 170 - peso.vy * 9) * dt;
                peso.x += peso.vx * dt;
                peso.y += peso.vy * dt;

                // De píxeles de pantalla a coordenadas de la cabeza.
                const det = m.a * m.d - m.b * m.c;
                const ex = peso.x - tx;
                const ey = peso.y - ty;
                const limite = (v) => Math.max(-34, Math.min(34, v * 2.2));
                dibujar(limite((m.d * ex - m.c * ey) / det), limite((m.a * ey - m.b * ex) / det));
            }
            requestAnimationFrame(paso);
        }
        requestAnimationFrame(paso);
    }

    // ---------- HERBIE: GORRO Y ACCESORIOS ----------
    function vestir(herbie) {
        herbie.querySelector("#cabeza").insertAdjacentHTML("beforeend", `
            <g class="astas" pointer-events="none" fill="none" stroke="#7a4b2a" stroke-width="7" stroke-linecap="round">
              <path d="M100 46 Q72 28 78 -4 M84 22 L60 12 M79 6 L94 -6"/>
              <path d="M220 46 Q248 28 242 -4 M236 22 L260 12 M241 6 L226 -6"/>
            </g>
            <g class="gorro-navidad" pointer-events="none">
              <path class="gorro-cono" fill="#c4352c" stroke="#8d231d" stroke-width="2.5" stroke-linejoin="round"/>
              <path class="gorro-pliegue" fill="none" stroke="#e8685c" stroke-width="3" stroke-linecap="round"/>
              <rect x="100" y="38" width="112" height="16" rx="8" fill="#fffdf7" stroke="#c9c2b2" stroke-width="2"/>
              <path d="M112 46h6M128 43h6M146 48h6M166 44h6M184 48h6M198 43h6" stroke="#ddd6c6" stroke-width="3" stroke-linecap="round"/>
              <g class="gorro-pompon"><circle r="11" fill="#fffdf7" stroke="#c9c2b2" stroke-width="2"/><path d="M-5 -3h3M3 2h3M-3 5h3" stroke="#ddd6c6" stroke-width="2.5" stroke-linecap="round"/></g>
            </g>
            <circle class="nariz" cx="160" cy="127" r="9" fill="#ff3b30" stroke="#fff" stroke-width="1.5"/>`);

        herbie.querySelector("#brazo-derecho").insertAdjacentHTML("beforeend", `
            <g class="taza-herbie" pointer-events="none">
              <g class="vapor" fill="none" stroke="#8fb6cc" stroke-width="4" stroke-linecap="round"><path d="M262 250 q-9 -10 0 -20"/><path d="M278 250 q9 -10 0 -22"/></g>
              <path d="M252 256 H286 V286 Q286 294 276 294 H262 Q252 294 252 286Z" fill="#c4352c" stroke="#8d231d" stroke-width="2.5"/>
              <ellipse cx="269" cy="256" rx="17" ry="5" fill="#6b3f22" stroke="#fffaf0" stroke-width="2.5"/>
              <text x="269" y="284" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">4</text>
            </g>`);

        const colores = ["#ff4d45", "#ffd23f", "#4ad07a", "#4bb8ff"];
        const sarta = [[112,215],[136,226],[160,230],[184,226],[208,215],[108,262],
                       [134,273],[160,277],[186,273],[212,262],[108,308],[136,319],[164,322],[192,318],[214,308]];

        herbie.insertAdjacentHTML("beforeend", `
            <g class="luces-herbie" pointer-events="none">
              <path d="M112 215 Q160 245 208 215 M108 262 Q160 292 212 262 M108 308 Q162 336 214 308" fill="none" stroke="#2f4a35" stroke-width="2.5"/>
              ${sarta.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${colores[i % 4]}" style="animation-delay:-${(i % 4) * 0.2}s"/>`).join("")}
            </g>
            <g class="regalo-herbie" pointer-events="none">
              <g class="chispas" fill="#ffd23f" font-size="30" text-anchor="middle">
                <text x="105" y="215">✦</text><text x="160" y="190">★</text><text x="218" y="218">✦</text>
              </g>
              <rect x="122" y="262" width="76" height="58" rx="5" fill="#2b7fb8" stroke="#174c78" stroke-width="2"/>
              <path d="M160 262 V320" stroke="#fff" stroke-width="10"/>
              <g class="tapa">
                <rect x="116" y="248" width="88" height="17" rx="4" fill="#3b93cc" stroke="#174c78" stroke-width="2"/>
                <path d="M160 248 q-26 -26 -22 -2z M160 248 q26 -26 22 -2z" fill="#fff"/>
              </g>
            </g>`);

        fisicaGorro(herbie);
    }

    // HERBIE se carga aparte: esperamos a que aparezca.
    const listo = () => {
        const herbie = escena.querySelector("svg");
        if (!herbie || herbie.querySelector(".gorro-navidad")) return false;
        vestir(herbie);
        return true;
    };
    if (!listo()) {
        const observador = new MutationObserver(() => listo() && observador.disconnect());
        observador.observe(escena, { childList: true });
    }

    // ---------- SANTA: DE VEZ EN CUANDO ----------
    // La primera vez a los 25 s de despertar a HERBIE y luego
    // cada 2 o 3 minutos.
    function pasarSanta() {
        santa.classList.remove("volando");
        void santa.offsetWidth;
        santa.classList.add("volando");

        // HERBIE lo sigue con la mirada, si no está ocupado.
        const herbie = escena.querySelector("svg");
        const dormido = pantalla.classList.contains("herbie-reposo");
        if (herbie && !dormido && !/reaccion-|cosquillas/.test(herbie.getAttribute("class"))) {
            herbie.classList.add("mirando-santa");
            setTimeout(() => herbie.classList.remove("mirando-santa"), 9000);
        }
    }

    let santaProgramado = false;
    const santaLuego = (ms) => setTimeout(() => {
        pasarSanta();
        santaLuego(120000 + Math.random() * 60000);
    }, ms);
    const alDespertar = () => {
        if (!santaProgramado && pantalla.classList.contains("herbie-activo")) {
            santaProgramado = true;
            santaLuego(25000);
        }
    };
    new MutationObserver(alDespertar)
        .observe(pantalla, { attributes: true, attributeFilter: ["class"] });
    santa.addEventListener("animationend", (e) => {
        if (e.target === santa) santa.classList.remove("volando");
    });

    // ---------- NUEVAS REACCIONES DE "¡SORPRÉNDEME!" ----------
    REACCIONES.push(
        { clase: "reaccion-reno", duracion: 3000, baila: true,
          mensaje: "¡BIP! ¡SOY EL RENO HERBIE!" },
        { clase: "reaccion-regalo", duracion: 3000,
          mensaje: "¡BIP-BIP! ¡UN REGALO PARA TI!" },
        { clase: "reaccion-nevada", duracion: 4200,
          mensaje: "¡BIP! ¡QUÉ NEVADA EN NUEVA YORK!" },
        { clase: "reaccion-luces", duracion: 3000, baila: true,
          mensaje: "¡BIP! ¡FELIZ NAVIDAD!" },
        { clase: "reaccion-chocolate", duracion: 3000,
          mensaje: "BIP... CHOCOLATE CALIENTE, SIN AYUDA DE JOHNNY" }
    );
})();
