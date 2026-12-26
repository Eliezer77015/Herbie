// =====================================================
// TUBO DE MENSAJES
// Para cambiar o añadir frases, edita esta lista.
// =====================================================

const FRASES = [
    { texto: "I love you in every universe.",
      autor: "Doctor Strange", color: "#ff9a2e", adorno: "magia" },
    { texto: "Some things be deeper than skin, chère.",
      autor: "Gambit", color: "#d44fd0", adorno: "cartas" },
    { texto: "Tú eres mi camino.",
      autor: "Spider-Man", color: "#e8433a", adorno: "arana" },
    { texto: "I just want you to be okey.",
      autor: "Loki", color: "#3fb46a", adorno: "cuernos" },
    { texto: "I bet we were fun.",
      autor: "Gamora to Peter Quill", color: "#3aa7d8", adorno: "cassette" },
    // El mensaje de Eliezer: verde y celeste.
    { texto: "Eres lo mejor que ha llegado a mi vida.",
      autor: "Eliezer", color: "#7fd8f7", color2: "#35c06f", adorno: "union" }
];

const Mensajes = (() => {
    const tubo = document.getElementById("tubo-mensajes");
    const boton = document.getElementById("boton-ver-mensaje");
    const frase = tubo.querySelector(".tubo-frase");
    const autor = tubo.querySelector(".tubo-autor");
    const puntos = tubo.querySelector(".tubo-puntos");
    const capa = document.createElement("div");
    capa.setAttribute("aria-hidden", "true");
    frase.parentElement.prepend(capa);
    let actual = 0;
    let rotacion = null;
    let desplazamiento = null;

    puntos.innerHTML = FRASES.map(() => "<i></i>").join("");

    function mostrar(indice) {
        actual = (indice + FRASES.length) % FRASES.length;
        const { texto, autor: quien, color } = FRASES[actual];

        const { color2, adorno } = FRASES[actual];
        tubo.style.setProperty("--tono", color);
        tubo.style.setProperty("--tono2", color2 || color);
        tubo.classList.toggle("dueto", Boolean(color2));
        capa.className = `tubo-adorno ${adorno}`;
        capa.innerHTML = ADORNOS[adorno] || "";
        frase.textContent = `“${texto}”`;
        autor.textContent = `— ${quien}`;
        [...puntos.children].forEach((p, i) =>
            p.classList.toggle("activo", i === actual));

        // Reinicia la entrada del texto.
        const pantallaTubo = frase.parentElement;
        pantallaTubo.classList.remove("cambiando");
        void pantallaTubo.offsetWidth;
        pantallaTubo.classList.add("cambiando");

        clearTimeout(rotacion);
        rotacion = setTimeout(() => mostrar(actual + 1), 7000);
    }

    function abrir() {
        mostrar(0);
        tubo.classList.add("abierto");
        boton.setAttribute("aria-expanded", "true");
        sorprenderHerbie();

        // En pantallas estrechas el tubo sale debajo: primero se ve
        // la sorpresa de HERBIE y luego se baja hasta el tubo.
        if (window.matchMedia("(max-width: 1219px)").matches) {
            desplazamiento = setTimeout(() =>
                tubo.scrollIntoView({ behavior: "smooth", block: "nearest" }), 1300);
        }
    }

    function cerrar() {
        clearTimeout(rotacion);
        clearTimeout(desplazamiento);
        tubo.classList.remove("abierto");
        boton.setAttribute("aria-expanded", "false");
    }

    function sorprenderHerbie() {
        const herbie = document.querySelector("#escenario-herbie svg");
        if (!herbie) return;

        limpiarReacciones();
        void herbie.getBoundingClientRect();
        herbie.classList.add("reaccion-mensaje");
        temporizadorReaccion = setTimeout(limpiarReacciones, 1800);

        document.getElementById("estado-pantalla").textContent =
            "¡BIP! ¡LLEGÓ UN MENSAJE PARA TI!";
        if (audioMelodia.paused) reproducirSonidoHerbie();
    }

    function habilitar(activo) {
        boton.disabled = !activo;
        if (!activo) cerrar();
    }

    boton.addEventListener("click", () =>
        tubo.classList.contains("abierto") ? cerrar() : abrir());
    tubo.querySelector(".tubo-cerrar").addEventListener("click", cerrar);
    tubo.querySelector(".tubo-anterior").addEventListener("click", () => mostrar(actual - 1));
    tubo.querySelector(".tubo-siguiente").addEventListener("click", () => mostrar(actual + 1));
    document.addEventListener("keydown", (e) => e.key === "Escape" && cerrar());

    return { habilitar };
})();
