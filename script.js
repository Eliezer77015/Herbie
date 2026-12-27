const escenario = document.getElementById("escenario-herbie");
const pantalla = document.getElementById("pantalla");

const botonDespertar = document.getElementById("boton-despertar");
const botonMelodia = document.getElementById("boton-melodia");
const botonReaccion = document.getElementById("boton-reaccion");

let herbieYaDesperto = false;
const estadoLaboratorio = document.querySelector(".estado-laboratorio");
const estadoPantalla = document.getElementById("estado-pantalla");

let herbieDespierto = false;
let volumenAudio = 0.6;

// ========================================
// AUDIO DE HERBIE
// ========================================

// Canción de cuna original.
const audioMelodia = new Audio("assets/herbie-cancion.mp3");
audioMelodia.preload = "auto";
audioMelodia.volume = volumenAudio;

// Reacciones de HERBIE: un archivo corto por cada sonido.
// Para quitar uno, borra su número de esta lista.
const audiosReaccion = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((numero) => {
    const archivo = String(numero).padStart(2, "0");
    const audio = new Audio(`assets/reacciones/herbie-${archivo}.mp3`);
    audio.preload = "auto";
    audio.volume = volumenAudio;
    Novedades.conectarMedidor(audio, `assets/reacciones/herbie-${archivo}.mp3`);
    return audio;
});

let audioReaccionActual = null;
let ultimoSonido = -1;
let sonidosPendientes = [];

function detenerReaccion() {
    if (!audioReaccionActual) return;

    audioReaccionActual.pause();
    audioReaccionActual.currentTime = 0;
}

Novedades.conectarMedidor(audioMelodia, "assets/herbie-cancion.mp3");

// Control de volumen.
const controlVolumen = document.getElementById("volumen");

controlVolumen.addEventListener("input", () => {
    volumenAudio = Number(controlVolumen.value) / 100;

    audioMelodia.volume = volumenAudio;
    audiosReaccion.forEach((audio) => {
        audio.volume = volumenAudio;
    });
});

// Reproduce un sonido al azar, sin repetir el anterior.
async function reproducirSonidoHerbie() {
    if (!herbieDespierto) return;

    detenerReaccion();

    // Si estaba cantando, se pausa y se apagan las notas.
    if (!audioMelodia.paused) {
        cancelarFadeMelodia();
        transicionAudioToken++;
        audioMelodia.pause();
        pantalla.classList.remove("herbie-cantando");
        actualizarTextoMelodia();
    }

    // Como una baraja: suenan todos antes de repetir alguno.
    if (sonidosPendientes.length === 0) {
        sonidosPendientes = audiosReaccion.map((_, i) => i);

        for (let i = sonidosPendientes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [sonidosPendientes[i], sonidosPendientes[j]] =
                [sonidosPendientes[j], sonidosPendientes[i]];
        }

        // Que la nueva ronda no empiece con el último que sonó.
        if (sonidosPendientes.at(-1) === ultimoSonido) {
            sonidosPendientes.reverse();
        }
    }

    const indice = sonidosPendientes.pop();
    ultimoSonido = indice;
    audioReaccionActual = audiosReaccion[indice];

    try {
        await audioReaccionActual.play();
    } catch (error) {
        console.error("No se pudo reproducir el sonido de HERBIE:", error);
    }
}

// ========================================
// ANIMACIÓN AUTOMÁTICA DE CURIOSIDAD
// ========================================

let temporizadorCuriosidad = null;
let temporizadorFinCuriosidad = null;
let cabezaHerbie = null;

let carreteInterior = null;
let temporizadorCarrete = null;


function programarGiroCarrete() {
    if (!herbieDespierto || !carreteInterior) return;

    clearTimeout(temporizadorCarrete);

    // Pausas naturales: entre 7 y 16 segundos.
    const espera = 7000 + Math.random() * 9000;

    temporizadorCarrete = setTimeout(() => {
        if (!herbieDespierto || !carreteInterior) return;

        // Uno de cada cuatro movimientos tendrá dos giros.
        const dobleGiro = Math.random() < 0.25;

        function hacerGiro() {
            if (!herbieDespierto || !carreteInterior) return;

            carreteInterior.classList.remove("carrete-girando");
            void carreteInterior.getBoundingClientRect();
            carreteInterior.classList.add("carrete-girando");
        }

        hacerGiro();

        if (dobleGiro) {
            // Segundo giro breve, después de una pequeña pausa.
            setTimeout(() => {
                if (!herbieDespierto || !carreteInterior) return;

                hacerGiro();
            }, 850);
        }

        // Programar la próxima reacción espontánea.
        programarGiroCarrete();

    }, espera);
}



// Programa una inclinación curiosa cada cierto tiempo.

function programarCuriosidad() {
    if (!herbieDespierto || !cabezaHerbie) return;

    clearTimeout(temporizadorCuriosidad);
    clearTimeout(temporizadorFinCuriosidad);

    // Espera aleatoria de 20 a 30 segundos.
    const espera = 20000 + Math.random() * 10000;

    temporizadorCuriosidad = setTimeout(() => {
        if (!herbieDespierto || !cabezaHerbie) return;

        cabezaHerbie.classList.remove("herbie-curioso");

        // Reinicia la animación para que pueda repetirse.
        void cabezaHerbie.getBoundingClientRect();

        cabezaHerbie.classList.add("herbie-curioso");

        temporizadorFinCuriosidad = setTimeout(() => {
            if (!cabezaHerbie) return;

            cabezaHerbie.classList.remove("herbie-curioso");

            // Espera un nuevo intervalo antes de repetirla.
            programarCuriosidad();
        }, 1400);

    }, espera);
}

// ========================================
// DETENER MOVIMIENTOS AL ENTRAR EN REPOSO
// ========================================

function detenerMovimientosEspontaneos() {
    clearTimeout(temporizadorCarrete);
    clearTimeout(temporizadorCuriosidad);
    clearTimeout(temporizadorFinCuriosidad);

    if (cabezaHerbie) {
        cabezaHerbie.classList.remove("herbie-curioso");
    }

    if (carreteInterior) {
        carreteInterior.classList.remove("carrete-girando");
    }
}

// ========================================
// LISTA DE REACCIONES DE "¡SORPRÉNDEME!"
// ========================================

const REACCIONES = [
    { clase: "reaccion-sorpresa", duracion: 900,
      mensaje: "¡BIP! ¿Qué ha sido eso?" },
    { clase: "reaccion-alegria", duracion: 1250, baila: true,
      mensaje: "¡BIP-BIP! ¡Me alegra verte!" },
    { clase: "reaccion-curiosidad", duracion: 900,
      mensaje: "Bip... ¿Qué tenemos por aquí?" },
    { clase: "reaccion-fantasticar", duracion: 3200, cielo: "vuela-fantasticar",
      mensaje: "¡BIP! ¡AHÍ VA EL FANTASTICAR!" },
    { clase: "reaccion-fuego", duracion: 1900, cielo: "vuela-fuego",
      mensaje: "¡BIIIP! ¡JOHNNY, CON CUIDADO!" },
    { clase: "reaccion-analisis", duracion: 2800,
      mensaje: "BIP... ANALIZANDO..." },
    { clase: "reaccion-chef", duracion: 2800,
      mensaje: "¡BIP-BIP! ¡LA CENA ESTÁ EN MARCHA!" }
];

let temporizadorReaccion = null;

function limpiarReacciones() {
    clearTimeout(temporizadorReaccion);

    const herbie = escenario.querySelector("svg");

    herbie?.classList.remove(
        ...REACCIONES.map((r) => r.clase),
        "herbie-bailando",
        "reaccion-mensaje"
    );

    pantalla.classList.remove("vuela-fantasticar", "vuela-fuego");
}

// ========================================
// CARGAR Y ANIMAR A HERBIE
// ========================================

async function cargarHerbie() {
    try {
        const respuesta = await fetch("assets/herbie.svg");

        if (!respuesta.ok) {
            throw new Error("No se pudo encontrar el archivo SVG.");
        }

        const contenidoSVG = await respuesta.text();

        escenario.innerHTML = contenidoSVG;

        const herbie = escenario.querySelector("svg");

        if (!herbie) {
            throw new Error("El archivo no contiene un SVG válido.");
        }

        herbie.classList.add("herbie-svg");
        herbie.setAttribute("aria-label", "HERBIE");

        const cabeza = herbie.querySelector("#cabeza");
        const bocaAros = herbie.querySelector("#boca-aros");
        carreteInterior = herbie.querySelector("#carrete-interior");
        const ojoLente = herbie.querySelector("#ojo-lente");
        const ojoCarrete = herbie.querySelector("#ojo-carrete");
        const brazoIzquierdo = herbie.querySelector("#brazo-izquierdo");
        const brazoDerecho = herbie.querySelector("#brazo-derecho");

        // Guardamos la referencia para la animación automática.
        cabezaHerbie = cabeza;



        // ========================================
        // TOCAR LA CARA: HERBIE SE PONE TRISTE
        // ========================================

        const bocaCentroIzquierdo =
            herbie.querySelector("#boca-centro-izquierdo");

        const bocaCentroDerecho =
            herbie.querySelector("#boca-centro-derecho");

        let temporizadorBocaTriste = null;

        if (cabeza && bocaCentroIzquierdo && bocaCentroDerecho) {
            cabeza.addEventListener("pointerdown", () => {
                if (!herbieDespierto) return;

                clearTimeout(temporizadorBocaTriste);

                bocaCentroIzquierdo.classList.remove("herbie-triste");
                bocaCentroDerecho.classList.remove("herbie-triste");

                void bocaCentroIzquierdo.getBoundingClientRect();

                bocaCentroIzquierdo.classList.add("herbie-triste");
                bocaCentroDerecho.classList.add("herbie-triste");

                temporizadorBocaTriste = setTimeout(() => {
                    bocaCentroIzquierdo.classList.remove("herbie-triste");
                    bocaCentroDerecho.classList.remove("herbie-triste");
                }, 1900);
            });
        }
        
        // ========================================
        // TOCAR EL EMBLEMA: LEVANTA AMBOS BRAZOS
        // ========================================

        const emblema = herbie.querySelector("#emblema-fantastic-four");

        let temporizadorBrazos = null;

        if (emblema) {
            emblema.style.cursor = "pointer";

            emblema.addEventListener("pointerdown", (evento) => {
                if (!herbieDespierto) return;

                evento.stopPropagation();

                limpiarReacciones();
                Novedades.cosquillas(herbie);
                estadoPantalla.textContent = "¡JI-JI-BIP! ¡HACE COSQUILLAS!";
                if (audioMelodia.paused) reproducirSonidoHerbie();

                clearTimeout(temporizadorBrazos);

                herbie.classList.remove("brazos-saludo");

                // Reinicia la animación para poder repetirla.
                void herbie.getBoundingClientRect();

                herbie.classList.add("brazos-saludo");

                temporizadorBrazos = setTimeout(() => {
                    herbie.classList.remove("brazos-saludo");
                }, 2050);
            });
        }




        console.log("HERBIE se ha cargado correctamente.");
        console.log("Cabeza:", cabeza);
        console.log("Ojo lente:", ojoLente);
        console.log("Ojo carrete:", ojoCarrete);
        console.log("Brazo izquierdo:", brazoIzquierdo);
        console.log("Brazo derecho:", brazoDerecho);

        // Entrada y flotación.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                herbie.classList.add("herbie-visible");
                herbie.classList.add("herbie-flotando");
            });
        });

        // Movimiento habitual de la cabeza.
        if (cabeza) {
            cabeza.classList.add("herbie-mirar");
        }


        // ========================================
        // REACCIONES VISUALES
        // ========================================

        Novedades.vestirHerbie(herbie);

        let reaccionesPendientes = [];
        let ultimaReaccion = null;

        botonReaccion.addEventListener("click", () => {
            if (!herbieDespierto) return;

            limpiarReacciones();

            // Salen todas antes de repetir alguna.
            if (reaccionesPendientes.length === 0) {
                reaccionesPendientes = [...REACCIONES]
                    .sort(() => Math.random() - 0.5);

                if (reaccionesPendientes.at(-1) === ultimaReaccion) {
                    reaccionesPendientes.reverse();
                }
            }

            const reaccion = reaccionesPendientes.pop();
            ultimaReaccion = reaccion;

            // Reinicia las animaciones.
            void herbie.getBoundingClientRect();

            herbie.classList.add(reaccion.clase);

            if (reaccion.cielo) pantalla.classList.add(reaccion.cielo);
            if (reaccion.baila) herbie.classList.add("herbie-bailando");

            estadoPantalla.textContent = reaccion.mensaje;
            reproducirSonidoHerbie();

            temporizadorReaccion = setTimeout(
                limpiarReacciones,
                reaccion.duracion
            );
        });

    } catch (error) {
        console.error("Error al cargar HERBIE:", error);
        escenario.textContent = "No se pudo cargar HERBIE.";
    }
}

cargarHerbie();




/* ========================================
   ACTIVACIÓN Y MODO REPOSO DE HERBIE
======================================== */

botonDespertar.addEventListener("click", () => {
    const herbie = escenario.querySelector("svg");

    if (!herbie) return;

    if (!herbieDespierto) {
        // DESPERTAR
        cancelarFadeMelodia();
        transicionAudioToken++;
        audioMelodia.volume = volumenAudio;
        botonMelodia.textContent = "Melodía";
        herbieDespierto = true;
        Novedades.encender();
        Mensajes.habilitar(true);

        pantalla.classList.remove("herbie-reposo");
        pantalla.classList.add("herbie-activo");

        if (herbieYaDesperto) {
            // Despertares posteriores: quedarse en el mismo lugar.
            pantalla.classList.add("herbie-ya-desperto");
        } else {
            // Primera activación: conservar la entrada original.
            herbieYaDesperto = true;
        }

        herbie.classList.remove("herbie-durmiendo");
        herbie.classList.remove("herbie-flotando");
        void herbie.getBoundingClientRect();
        herbie.classList.add("herbie-flotando");

        estadoLaboratorio.textContent = "SISTEMA ACTIVO";
        estadoPantalla.textContent = "HERBIE ESTÁ DESPIERTO";

        botonDespertar.textContent = "Poner en reposo";
        pantalla.classList.remove("herbie-cantando");
        botonMelodia.disabled = false;
        botonReaccion.disabled = false;

        programarCuriosidad();
        programarGiroCarrete();

    } else {
        // ENTRAR EN REPOSO (queda igual)
        detenerReaccion();

        botonMelodia.textContent = "Melodía";
        void hacerFadeOutMelodia({ duracionMs: 900, reiniciar: true });
                herbieDespierto = false;

        detenerMovimientosEspontaneos();

        herbie.classList.remove("herbie-flotando");
        limpiarReacciones();
        Novedades.reposar();
        Novedades.quitarCosquillas(herbie);
        Mensajes.habilitar(false);
        herbie.classList.remove("brazos-saludo");

        // Activar la animación de sueño.
        herbie.classList.remove("herbie-durmiendo");
        void herbie.getBoundingClientRect();
        herbie.classList.add("herbie-durmiendo");

        pantalla.classList.remove("herbie-cantando");
        pantalla.classList.add("herbie-reposo");

        estadoLaboratorio.textContent = "SISTEMA EN ESPERA";
        estadoPantalla.textContent = "EN REPOSO";

        botonDespertar.textContent = "Despertar a HERBIE";
        botonMelodia.disabled = true;
        botonReaccion.disabled = true;
    }
});




// ========================================
// CANCIÓN DE CUNA
// ========================================

let melodiaIniciada = false;
let fadeMelodiaId = null;
let transicionAudioToken = 0;

function cancelarFadeMelodia() {
    if (fadeMelodiaId !== null) {
        cancelAnimationFrame(fadeMelodiaId);
        fadeMelodiaId = null;
    }
}

function actualizarTextoMelodia() {
    const estaSonando = !audioMelodia.paused && fadeMelodiaId === null;
    botonMelodia.textContent = estaSonando ? "Pausar melodía" : "Melodía";
}

/**
 * Baja el volumen gradualmente hasta 0 y luego pausa (o reinicia si `reiniciar` es true).
 * Devuelve una Promesa que se resuelve al terminar el fade.
 */
function hacerFadeOutMelodia({ duracionMs = 700, reiniciar = false } = {}) {
    cancelarFadeMelodia();
    const tokenActual = ++transicionAudioToken;

    if (audioMelodia.paused) {
        if (reiniciar) {
            audioMelodia.currentTime = 0;
            melodiaIniciada = false;
        }
        audioMelodia.volume = volumenAudio;
        actualizarTextoMelodia();
        return Promise.resolve();
    }

    const volumenInicial = Math.max(0, Math.min(1, audioMelodia.volume));
    const inicio = performance.now();

    return new Promise((resolve) => {
        function paso(ahora) {
            if (tokenActual !== transicionAudioToken) {
                resolve();
                return;
            }

            const progreso = Math.min(1, (ahora - inicio) / duracionMs);
            // Curva cuadrática suave para que la caída al final no se sienta brusca.
            const factor = (1 - progreso) * (1 - progreso);
            audioMelodia.volume = volumenInicial * factor;

            if (progreso < 1) {
                fadeMelodiaId = requestAnimationFrame(paso);
            } else {
                fadeMelodiaId = null;
                audioMelodia.pause();
                audioMelodia.volume = volumenAudio;

                if (reiniciar) {
                    audioMelodia.currentTime = 0;
                    melodiaIniciada = false;
                }

                actualizarTextoMelodia();
                resolve();
            }
        }

        fadeMelodiaId = requestAnimationFrame(paso);
    });
}

async function alternarMelodia() {
    if (!herbieDespierto) return;

    // Si está sonando (y no ya en fade-out), pausar con fade-out.
    if (!audioMelodia.paused && fadeMelodiaId === null) {
        pantalla.classList.remove("herbie-cantando");
        botonMelodia.textContent = "Melodía";
        estadoPantalla.textContent = "PAUSANDO MELODÍA...";
        await hacerFadeOutMelodia({ duracionMs: 650, reiniciar: false });

        if (herbieDespierto && audioMelodia.paused) {
            estadoPantalla.textContent = "MELODÍA EN PAUSA";
        }
        return;
    }

    // Si estaba en medio de un fade-out al pausar, cancelar y reanudar suave.
    cancelarFadeMelodia();
    transicionAudioToken++;

    // Detiene cualquier efecto de sonido de reacciones.
    detenerReaccion();

    try {
        if (!melodiaIniciada || audioMelodia.ended) {
            audioMelodia.currentTime = 3.5;
            melodiaIniciada = true;
        }

        audioMelodia.volume = 0.02;
        await audioMelodia.play();
        pantalla.classList.add("herbie-cantando");

        // Pequeño fade-in para que al reanudar tampoco entre de golpe.
        const tokenPlay = transicionAudioToken;
        const inicio = performance.now();
        const duracionIn = 350;
        const destino = Math.max(0.05, Math.min(1, volumenAudio));

        function subirVolumen(ahora) {
            if (tokenPlay !== transicionAudioToken || audioMelodia.paused) return;
            const p = Math.max(0, Math.min(1, (ahora - inicio) / duracionIn));
            audioMelodia.volume = destino * p;
            if (p < 1) requestAnimationFrame(subirVolumen);
        }
        requestAnimationFrame(subirVolumen);

        actualizarTextoMelodia();
        estadoPantalla.textContent = "HERBIE ESTÁ CANTANDO SU CANCIÓN DE CUNA";
    } catch (error) {
        console.error("No se pudo reproducir la canción:", error);
        audioMelodia.volume = volumenAudio;
        actualizarTextoMelodia();
        estadoPantalla.textContent = "NO SE PUDO REPRODUCIR LA CANCIÓN";
    }
}

audioMelodia.addEventListener("ended", () => {
    pantalla.classList.remove("herbie-cantando");
    cancelarFadeMelodia();
    melodiaIniciada = false;
    audioMelodia.volume = volumenAudio;
    actualizarTextoMelodia();
    if (herbieDespierto) {
        estadoPantalla.textContent = "HERBIE ESTÁ DESPIERTO";
    }
});

botonMelodia.addEventListener("click", alternarMelodia);

// Pinta de azul la parte llena de la barra de volumen.
function pintarVolumen() {
    controlVolumen.style.setProperty("--nivel", `${controlVolumen.value}%`);
}
controlVolumen.addEventListener("input", pintarVolumen);
pintarVolumen();
