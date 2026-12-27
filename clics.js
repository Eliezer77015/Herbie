// =====================================================
// COSAS QUE SE PUEDEN TOCAR
// =====================================================
(() => {
    const pantalla = document.getElementById("pantalla");
    const estado = document.getElementById("estado-pantalla");

    const marco = (contenido) => `<svg viewBox="0 0 80 60" aria-hidden="true">${contenido}</svg>`;
    const REGALOS = [
        { para: "Reed", texto: "Una bufanda que se estira", color: "#2b7fb8", clase: "estirar",
          dibujo: marco('<path d="M14 24H66V36H14Z" fill="#2b7fb8"/><path d="M24 24V36M40 24V36M56 24V36" stroke="#fff" stroke-width="5"/><path d="M14 26H6M14 31H6M66 29H74M66 34H74" stroke="#2b7fb8" stroke-width="2"/>') },
        { para: "Sue", texto: "Una bola de nieve invisible", color: "#7a6bc4", clase: "invisible",
          dibujo: marco('<circle cx="40" cy="27" r="22" fill="#cfefff" stroke="#6ba6c4" stroke-width="2"/><path d="M40 16L31 30H36L29 40H51L44 30H49Z" fill="#3f8a58"/><g fill="#fff"><circle cx="28" cy="20" r="2"/><circle cx="52" cy="24" r="2"/><circle cx="46" cy="13" r="1.5"/></g><path d="M22 48H58L54 57H26Z" fill="#8b5a36"/>') },
        { para: "Johnny", texto: "Un malvavisco que se tuesta solo", color: "#d9542b", clase: "tostar",
          dibujo: marco('<path d="M40 40V58" stroke="#8b5a36" stroke-width="4"/><rect class="dulce" x="27" y="14" width="26" height="28" rx="9" fill="#fffaf0" stroke="#c9a06a" stroke-width="2"/><path class="llama" d="M40 2Q52 12 46 18Q40 22 34 18Q30 10 40 2Z" fill="#ff9a2e"/>') },
        { para: "Ben", texto: "Galletas duras como piedra", color: "#b5682f", clase: "golpe",
          dibujo: marco('<g fill="#c98d4b" stroke="#7a4b2a" stroke-width="2" stroke-linejoin="round"><path d="M12 34L22 20L40 22L44 40L30 50L16 46Z"/><path d="M40 24L54 14L68 24L66 40L50 44Z"/></g><path d="M20 30L30 34L28 42M52 22L56 30L62 31" stroke="#5a3418" stroke-width="2" fill="none"/>') },
        { para: "Herbie", texto: "Una batería nueva con moño", color: "#3f8a58", clase: "cargar",
          dibujo: marco('<rect x="18" y="18" width="42" height="30" rx="4" fill="#e9edf0" stroke="#33586e" stroke-width="3"/><rect x="60" y="27" width="6" height="12" fill="#33586e"/><g class="carga" fill="#35c06f"><rect x="23" y="23" width="9" height="20"/><rect x="34" y="23" width="9" height="20"/><rect x="45" y="23" width="9" height="20"/></g><path d="M39 18L27 7V18ZM39 18L51 7V18Z" fill="#d23a30"/>') }
    ];

    const tarjeta = document.createElement("div");
    tarjeta.className = "sorpresa-regalo";
    tarjeta.setAttribute("aria-live", "polite");
    pantalla.appendChild(tarjeta);
    let turno = 0;
    let cierre = null;

    function decir(texto) {
        estado.textContent = texto;
        if (audioMelodia.paused) reproducirSonidoHerbie();
    }

    function abrirRegalo() {
        const r = REGALOS[turno++ % REGALOS.length];
        clearTimeout(cierre);
        tarjeta.innerHTML = `<div class="caja-abierta ${r.clase}" style="--c:${r.color}">
            <span class="tapa-caja"></span><div class="objeto">${r.dibujo}</div><span class="base-caja"></span>
            </div><p><b>Para ${r.para}</b>${r.texto}</p>`;
        tarjeta.classList.add("visible");
        decir(`¡BIP! UN REGALO PARA ${r.para.toUpperCase()}`);
        cierre = setTimeout(() => tarjeta.classList.remove("visible"), 3800);
    }

    // Reinicia una animación en un elemento.
    function animar(el, clase, ms) {
        el.classList.remove(clase);
        void el.offsetWidth;
        el.classList.add(clase);
        setTimeout(() => el.classList.remove(clase), ms);
    }

    const COSAS = [
        [".fondo-apartamento > .regalos.izq", "Abrir un regalo", abrirRegalo],
        [".fondo-apartamento > .regalos.der", "Abrir otro regalo", abrirRegalo],
        [".muneco", "Saludar al muñeco de nieve", (el) => { animar(el, "brinca", 900); decir("EL MUÑECO DE NIEVE TE SALUDA"); }],
        [".fondo-apartamento > .arbol", "Tocar el árbol", (el) => { animar(el, "fiesta", 3000); decir("¡MODO FIESTA EN EL ÁRBOL!"); }],
        [".fondo-apartamento > .chocolate", "Tomar chocolate", (el) => { animar(el, "brinca", 900); decir("CUIDADO, ESTÁ CALENTITO ♥"); }],
        [".fondo-apartamento > .galletas", "Probar una galleta", (el) => { animar(el, "mordida", 1500); decir("¡ÑAM! FALTA UNA GALLETA"); }],
        [".coronita.izq", "Girar la corona", (el) => animar(el, "gira", 1200)],
        [".coronita.der", "Girar la corona", (el) => animar(el, "gira", 1200)]
    ];

    const zonas = COSAS.map(([selector, nombre, accion]) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "zona-clic";
        boton.setAttribute("aria-label", nombre);
        boton.addEventListener("click", () => accion(el));
        pantalla.appendChild(boton);
        return { el, boton };
    }).filter(Boolean);

    // Coloca cada botón invisible encima de su dibujo.
    function colocar() {
        const p = pantalla.getBoundingClientRect();
        zonas.forEach(({ el, boton }) => {
            const r = el.getBoundingClientRect();
            Object.assign(boton.style, {
                left: `${r.left - p.left - pantalla.clientLeft}px`,
                top: `${r.top - p.top - pantalla.clientTop}px`,
                width: `${r.width}px`,
                height: `${r.height}px`
            });
        });
    }
    new ResizeObserver(colocar).observe(pantalla);
    pantalla.addEventListener("pointerenter", colocar);
    window.addEventListener("load", colocar);
    colocar();
})();
