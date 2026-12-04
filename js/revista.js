// =====================================
// CONEXIÓN SEGURA
// REVISTA DIGITAL MULTIPLATAFORMA
// =====================================

let revista = null;

let paginaZoom = 0;

let escalaZoom = 1;

const imagenes = [

    "portada.png",
    "indice.png",
    "introduccion.png",
    "contrasenas.png",
    "phishing.png",
    "privacidad.png",
    "ciberacoso.png",
    "noticia1.png",
    "noticia2.png",
    "recomendaciones.png",
    "conclusion.png",
    "contraportada.png"

];

document.addEventListener("DOMContentLoaded", function () {

    const libro = document.getElementById("revista");

    const contador = document.getElementById("contador");

    const progreso = document.getElementById("progreso");

    const anterior = document.getElementById("anterior");

    const siguiente = document.getElementById("siguiente");

    const inicio = document.getElementById("inicio");

    const final = document.getElementById("final");

    const pantalla = document.getElementById("pantalla");

    const selector = document.getElementById("selectorPagina");

    const visor = document.getElementById("visor");

    const imagenZoom = document.getElementById("imagenZoom");

    const contenidoVisor =
        document.querySelector(".contenido-visor");

    const nivelZoom = document.getElementById("nivelZoom");

    // VERIFICAR BIBLIOTECA

    if (typeof St === "undefined") {

        contador.textContent = "Error al cargar la revista";

        console.error("No se pudo cargar StPageFlip.");

        return;

    }

    // CONFIGURACIÓN DE LA REVISTA

    revista = new St.PageFlip(libro, {

        width: 440,

        height: 660,

        size: "stretch",

        minWidth: 140,

        maxWidth: 440,

        minHeight: 210,

        maxHeight: 660,

        showCover: true,

        usePortrait: true,

        autoSize: true,

        drawShadow: true,

        maxShadowOpacity: 0.65,

        flippingTime: 1500,

        mobileScrollSupport: false,

        swipeDistance: 25,

        startPage: 0,

        showPageCorners: true,

        clickEventForward: true

    });

    revista.loadFromHTML(

        document.querySelectorAll(".pagina")

    );

    // ACTUALIZAR CONTROLES

    function actualizarControles() {

        const actual = revista.getCurrentPageIndex();

        const total = revista.getPageCount();

        const orientacion = revista.getOrientation();

        const esPortada = actual === 0;

        const esFinal = actual === total - 1;

        const doblePagina =
            orientacion === "landscape" &&
            !esPortada &&
            !esFinal;

        if (doblePagina) {

            contador.textContent =
                `Páginas ${actual + 1}-${Math.min(actual + 2, total)} de ${total}`;

        } else {

            contador.textContent =
                `Página ${actual + 1} de ${total}`;

        }

        const paginasVisibles =
            doblePagina ? actual + 2 : actual + 1;

        progreso.style.width =
            `${(paginasVisibles / total) * 100}%`;

        anterior.disabled = esPortada;

        inicio.disabled = esPortada;

        siguiente.disabled = esFinal;

        final.disabled = esFinal;

        selector.value = actual;

    }

    // NAVEGACIÓN

    siguiente.addEventListener("click", function () {

        revista.flipNext();

    });

    anterior.addEventListener("click", function () {

        revista.flipPrev();

    });

    inicio.addEventListener("click", function () {

        revista.flip(0);

    });

    final.addEventListener("click", function () {

        revista.flip(imagenes.length - 1);

    });

    selector.addEventListener("change", function () {

        irPagina(Number(this.value));

    });

    // PANTALLA COMPLETA

    if (!document.documentElement.requestFullscreen) {

        pantalla.hidden = true;

    }

    pantalla.addEventListener("click", async function () {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn(
                "Pantalla completa no disponible.",
                error
            );

        }

    });

    // AJUSTAR TAMAÑO DEL ZOOM

    function actualizarZoom() {

        const anchoDisponible = Math.max(

            100,

            contenidoVisor.clientWidth - 24

        );

        const anchoBase = Math.min(

            anchoDisponible,

            850

        );

        imagenZoom.style.width =
            `${anchoBase * escalaZoom}px`;

        nivelZoom.textContent =
            `${Math.round(escalaZoom * 100)}%`;

    }

    // MOSTRAR PÁGINA AMPLIADA

    function mostrarPaginaZoom() {

        imagenZoom.src =
            `img/${imagenes[paginaZoom]}`;

        imagenZoom.alt =
            `Página ${paginaZoom + 1} ampliada`;

        escalaZoom = 1;

        actualizarZoom();

        contenidoVisor.scrollTop = 0;

        contenidoVisor.scrollLeft = 0;

        document.getElementById("zoomAnterior").disabled =
            paginaZoom === 0;

        document.getElementById("zoomSiguiente").disabled =
            paginaZoom === imagenes.length - 1;

    }

    // ABRIR VISOR

    document.getElementById("zoom")
        .addEventListener("click", function () {

            paginaZoom = revista.getCurrentPageIndex();

            visor.showModal();

            document.body.style.overflow = "hidden";

            mostrarPaginaZoom();

        });

    // AUMENTAR ZOOM

    document.getElementById("aumentar")
        .addEventListener("click", function () {

            escalaZoom = Math.min(

                escalaZoom + 0.25,

                3

            );

            actualizarZoom();

        });

    // REDUCIR ZOOM

    document.getElementById("reducir")
        .addEventListener("click", function () {

            escalaZoom = Math.max(

                escalaZoom - 0.25,

                0.75

            );

            actualizarZoom();

        });

    // SIGUIENTE PÁGINA EN EL VISOR

    document.getElementById("zoomSiguiente")
        .addEventListener("click", function () {

            if (paginaZoom < imagenes.length - 1) {

                paginaZoom++;

                mostrarPaginaZoom();

            }

        });

    // PÁGINA ANTERIOR EN EL VISOR

    document.getElementById("zoomAnterior")
        .addEventListener("click", function () {

            if (paginaZoom > 0) {

                paginaZoom--;

                mostrarPaginaZoom();

            }

        });

    // CERRAR VISOR

    document.getElementById("cerrarZoom")
        .addEventListener("click", function () {

            visor.close();

        });

    visor.addEventListener("close", function () {

        document.body.style.overflow = "";

        revista.turnToPage(paginaZoom);

        actualizarControles();

    });

    // NAVEGACIÓN CON TECLADO

    document.addEventListener("keydown", function (evento) {

        if (visor.open) {

            return;

        }

        if (

            evento.target.tagName === "SELECT" ||

            evento.target.tagName === "INPUT"

        ) {

            return;

        }

        if (evento.key === "ArrowRight") {

            revista.flipNext();

        }

        if (evento.key === "ArrowLeft") {

            revista.flipPrev();

        }

        if (evento.key === "Home") {

            evento.preventDefault();

            revista.flip(0);

        }

        if (evento.key === "End") {

            evento.preventDefault();

            revista.flip(imagenes.length - 1);

        }

    });

    // CAMBIOS DE TAMAÑO

    window.addEventListener("resize", function () {

        if (visor.open) {

            actualizarZoom();

        }

    });

    // EVENTOS DE LA REVISTA

    revista.on("flip", actualizarControles);

    revista.on("changeOrientation", actualizarControles);

    actualizarControles();

});

// IR A UNA PÁGINA ESPECÍFICA

function irPagina(numero) {

    if (

        revista &&

        numero >= 0 &&

        numero < imagenes.length

    ) {

        revista.flip(numero);

    }

}