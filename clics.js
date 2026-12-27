// =====================================================
// COSAS QUE SE PUEDEN TOCAR
// =====================================================
(() => {
    const pantalla = document.getElementById("pantalla");
    const estado = document.getElementById("estado-pantalla");

    function decir(texto) {
        estado.textContent = texto; // sin sonido: solo HERBIE suena
    }

    function abrirRegalo(cuerpo) {
        const caja = cuerpo.closest(".caja");
        if (caja.classList.contains("abierta")) return;
        const para = caja.dataset.para;
        animar(caja, "abierta", 3600);
        decir(`UN REGALO PARA ${para}`);
    }

    // Reinicia una animación en un elemento.
    function animar(el, clase, ms) {
        el.classList.remove(clase);
        void el.getBoundingClientRect();
        el.classList.add(clase);
        setTimeout(() => el.classList.remove(clase), ms);
    }

    const COSAS = [
        ...["REED", "SUE", "BEN", "JOHNNY", "FRANKLIN", "HERBIE"].map((para) =>
            [`[data-para="${para}"] .cuerpo`, `Abrir el regalo para ${para}`, abrirRegalo]),
        [".muneco", "Saludar al muñeco de nieve", (el) => { animar(el, "brinca", 900); decir("EL MUÑECO DE NIEVE TE SALUDA"); }],
        [".fondo-apartamento > .arbol", "Tocar el árbol", (el) => { animar(el, "fiesta", 3000); decir("¡MODO FIESTA EN EL ÁRBOL!"); }],
        [".fondo-apartamento > .chocolate", "Tomar chocolate", (el) => { animar(el, "brinca", 900); decir("CUIDADO, ESTÁ CALENTITO ♥"); }],
        [".fondo-apartamento > .galletas", "Probar una galleta", (el) => { animar(el, "morder", 2500); decir("¡ÑAM! FALTA UNA GALLETA"); }],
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
