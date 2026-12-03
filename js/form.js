
/*
========================================================
ENCUESTA PLADECO OLMUÉ 2027–2031
Archivo: form.js
========================================================
*/

// ======================================
// VARIABLES
// ======================================

let seccionActual = 0;

const respuestasEncuesta = {};


let preguntasPendientes = [];

const modalValidacion = document.getElementById("modal-validacion");
const botonCerrarModal = document.getElementById("btn-cerrar-modal");
const mensajeModal = document.getElementById("modal-mensaje");


// ======================================
// ELEMENTOS HTML
// ======================================

const contenedorPreguntas = document.getElementById("contenedor-preguntas");
const botonAnterior = document.getElementById("btn-anterior");
const botonSiguiente = document.getElementById("btn-siguiente");
const botonEnviar = document.getElementById("btn-enviar");
const formulario = document.getElementById("encuesta-form");


// ======================================
// INICIALIZACIÓN
// ======================================

document.addEventListener("DOMContentLoaded", iniciarEncuesta);

function iniciarEncuesta() {

    if (
        !contenedorPreguntas ||
        !botonAnterior ||
        !botonSiguiente ||
        !botonEnviar ||
        typeof seccionesEncuesta === "undefined"
    ) {
        console.error("No se pudo iniciar la encuesta.");
        return;
    }

    botonAnterior.addEventListener("click", irSeccionAnterior);
    botonSiguiente.addEventListener("click", irSeccionSiguiente);

    if (formulario) {
    formulario.addEventListener("submit", enviarEncuesta);
}
    if (botonCerrarModal) {
    botonCerrarModal.addEventListener("click", cerrarModalValidacion);
    }
    const botonNuevaEncuesta = document.getElementById("btn-nueva-encuesta");

if (botonNuevaEncuesta) {
    botonNuevaEncuesta.addEventListener("click", () => {
        window.location.reload();
    });
}
    renderizarSeccion();
}


// ======================================
// RENDERIZAR SECCIÓN
// ======================================

function renderizarSeccion() {

    const seccion = seccionesEncuesta[seccionActual];  
    contenedorPreguntas.innerHTML = "";
    const mensajeBienvenida = document.getElementById("mensaje-bienvenida");

if (mensajeBienvenida) {
    mensajeBienvenida.hidden = seccionActual !== 0;
}

    const encabezado = document.createElement("div");
    encabezado.className = "encabezado-seccion";

    const titulo = document.createElement("h2");
    titulo.textContent = seccion.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = seccion.descripcion;

    encabezado.appendChild(titulo);
    encabezado.appendChild(descripcion);

    contenedorPreguntas.appendChild(encabezado);

    // Renderiza cada pregunta y sus condicionales
    // inmediatamente después de ella.

    seccion.preguntas.forEach(pregunta => {

        contenedorPreguntas.appendChild(
            crearCampoPregunta(pregunta)
        );

        if (seccion.preguntasCondicionales) {

            const condicionales = seccion.preguntasCondicionales.filter(
                condicional => condicional.dependeDe === pregunta.id
            );

            condicionales.forEach(condicional => {

                if (condicionCumplida(condicional)) {
                    contenedorPreguntas.appendChild(
                        crearCampoPregunta(condicional)
                    );
                }

            });
        }
    });

    actualizarNavegacion();
    actualizarProgreso();
}


// ======================================
// CREAR CAMPO DE PREGUNTA
// ======================================

function crearCampoPregunta(pregunta) {

    const contenedor = document.createElement("div");
    contenedor.className = "pregunta";
    contenedor.dataset.preguntaId = pregunta.id;

    const etiqueta = document.createElement("h3");
    etiqueta.textContent = pregunta.texto;

    if (pregunta.obligatoria) {
        const marca = document.createElement("span");
        marca.className = "campo-obligatorio";
        marca.textContent = " *";
        etiqueta.appendChild(marca);
    }

    contenedor.appendChild(etiqueta);

    let campo;

    switch (pregunta.tipo) {

        case "texto":
            campo = crearInputTexto(pregunta);
            break;

        case "texto_largo":
            campo = crearTextArea(pregunta);
            break;

        case "seleccion_unica":
            campo = crearSeleccionUnica(pregunta);
            break;

        case "seleccion_multiple":
            campo = crearSeleccionMultiple(pregunta);
            break;

        case "seleccion_desplegable":
            campo = crearDesplegable(pregunta);
            break;

        default:
            console.warn("Tipo de pregunta no reconocido:", pregunta.tipo);
            return contenedor;
    }

    contenedor.appendChild(campo);

    return contenedor;
}

// ======================================
// LÍMITES DE CARACTERES POR PREGUNTA
// ======================================

const limitesCaracteres = {
    P01: 30,
    P02: 40,

    C01: 150,
    C02: 150,
    C03: 150,
    C04: 150,
    C05: 150,
    C07: 150,

    P08: 250,
    P09: 250,
    P10: 250,

    P11: 150,
    P12: 150,
    P13: 150,
    P14: 150,
    P15: 150,
    P16: 150,
    P17: 150,
    P18: 150,
    P19: 150,
    P20: 150,
    P21: 150
};


// ======================================
// CONTADOR DE CARACTERES
// ======================================

function crearContadorCaracteres(campo, limite) {

    campo.maxLength = limite;

    const contador = document.createElement("div");

    contador.className = "contador-caracteres";
    contador.setAttribute("aria-live", "polite");

    function actualizarContador() {
        contador.textContent = `${campo.value.length} / ${limite} caracteres`;
    }

    campo.addEventListener("input", actualizarContador);

    actualizarContador();

    return contador;
}

// ======================================
// CAMPO DE TEXTO
// ======================================

function crearInputTexto(pregunta) {

    const input = document.createElement("input");

    input.type = "text";
    input.id = pregunta.id;
    input.name = pregunta.id;
    input.className = "campo-texto";

    input.value = respuestasEncuesta[pregunta.id] || "";

    input.addEventListener("input", () => {
        respuestasEncuesta[pregunta.id] = input.value;
        actualizarEstadoError(pregunta.id);
    });

    return input;
}

// ======================================
// TEXTO LARGO
// ======================================

function crearTextArea(pregunta) {

    const textarea = document.createElement("textarea");

    textarea.id = pregunta.id;
    textarea.name = pregunta.id;
    textarea.className = "campo-texto-largo";
    textarea.rows = 4;

    textarea.value = respuestasEncuesta[pregunta.id] || "";

    const limite = limitesCaracteres[pregunta.id];

    if (limite) {
        textarea.maxLength = limite;
    }

    textarea.addEventListener("input", () => {
        respuestasEncuesta[pregunta.id] = textarea.value;
        actualizarEstadoError(pregunta.id);
    });

    const grupo = document.createElement("div");
    grupo.appendChild(textarea);

    if (limite) {
        grupo.appendChild(
            crearContadorCaracteres(textarea, limite)
        );
    }

    return grupo;
}

// ======================================
// SELECTOR DESPLEGABLE
// ======================================

function crearDesplegable(pregunta) {

    const select = document.createElement("select");

    select.id = pregunta.id;
    select.name = pregunta.id;
    select.className = "campo-select";

    const opcionInicial = document.createElement("option");

    opcionInicial.value = "";
    opcionInicial.textContent = "Seleccione una opción";
    opcionInicial.disabled = true;
    opcionInicial.selected = !respuestasEncuesta[pregunta.id];

    select.appendChild(opcionInicial);

    pregunta.opciones.forEach(opcion => {

        const elemento = document.createElement("option");

        elemento.value = opcion;
        elemento.textContent = opcion;

        select.appendChild(elemento);
    });

    select.value = respuestasEncuesta[pregunta.id] || "";

    select.addEventListener("change", () => {

        respuestasEncuesta[pregunta.id] = select.value;
        actualizarEstadoError(pregunta.id);
        // Si cambia una respuesta que activa preguntas
        // condicionales, se vuelve a renderizar la sección.
        renderizarSeccion();
    });

    return select;
}


// ======================================
// SELECCIÓN ÚNICA
// ======================================

function crearSeleccionUnica(pregunta) {

    const grupo = document.createElement("div");
    grupo.className = "pregunta-opciones";

    pregunta.opciones.forEach((opcion, indice) => {

        const etiqueta = document.createElement("label");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = pregunta.id;
        input.value = opcion;
        input.id = `${pregunta.id}_${indice}`;

        input.checked = respuestasEncuesta[pregunta.id] === opcion;

        input.addEventListener("change", () => {
    respuestasEncuesta[pregunta.id] = opcion;
    actualizarEstadoError(pregunta.id);
    renderizarSeccion();
});

        const texto = document.createElement("span");
        texto.textContent = opcion;

        etiqueta.htmlFor = input.id;
        etiqueta.appendChild(input);
        etiqueta.appendChild(texto);

        grupo.appendChild(etiqueta);
    });

    return grupo;
}


// ======================================
// SELECCIÓN MÚLTIPLE
// ======================================

function crearSeleccionMultiple(pregunta) {

    const grupo = document.createElement("div");
    grupo.className = "pregunta-opciones";

    const respuestasGuardadas = respuestasEncuesta[pregunta.id] || [];

    pregunta.opciones.forEach((opcion, indice) => {

        const etiqueta = document.createElement("label");
        const input = document.createElement("input");

        input.type = "checkbox";
        input.name = pregunta.id;
        input.value = opcion;
        input.id = `${pregunta.id}_${indice}`;

        input.checked = respuestasGuardadas.includes(opcion);

        input.addEventListener("change", () => {

            let seleccionadas = Array.from(
                grupo.querySelectorAll('input[type="checkbox"]:checked')
            ).map(elemento => elemento.value);

            // "No participo" es una opción excluyente.
            if (
                opcion === "No participo en organizaciones" &&
                input.checked
            ) {
                seleccionadas = [opcion];

            } else if (
                seleccionadas.includes("No participo en organizaciones") &&
                seleccionadas.length > 1
            ) {
                seleccionadas = seleccionadas.filter(
                    valor => valor !== "No participo en organizaciones"
                );
            }

            respuestasEncuesta[pregunta.id] = seleccionadas;
            actualizarEstadoError(pregunta.id);
            grupo.querySelectorAll('input[type="checkbox"]').forEach(casilla => {
                casilla.checked = seleccionadas.includes(casilla.value);
            });

        });

        const texto = document.createElement("span");
        texto.textContent = opcion;

        etiqueta.htmlFor = input.id;
        etiqueta.appendChild(input);
        etiqueta.appendChild(texto);

        grupo.appendChild(etiqueta);
    });

    return grupo;
}


// ======================================
// CONDICIONES
// ======================================

function condicionCumplida(pregunta) {

    return respuestasEncuesta[pregunta.dependeDe] === pregunta.valor;
}


// ======================================
// VALIDAR SECCIÓN ACTUAL
// ======================================


function validarSeccionActual() {

    const seccion = seccionesEncuesta[seccionActual];

    const preguntas = [
        ...seccion.preguntas,
        ...(seccion.preguntasCondicionales || []).filter(condicionCumplida)
    ];

    preguntasPendientes = [];

    // Eliminar marcas de errores anteriores.
    contenedorPreguntas
        .querySelectorAll(".pregunta.error-validacion")
        .forEach(elemento => {
            elemento.classList.remove("error-validacion");
        });

    for (const pregunta of preguntas) {

        if (!pregunta.obligatoria) {
            continue;
        }

        const respuesta = respuestasEncuesta[pregunta.id];

        const sinRespuesta =
            respuesta === undefined ||
            respuesta === null ||
            respuesta === "" ||
            (Array.isArray(respuesta) && respuesta.length === 0);

        if (sinRespuesta) {

            preguntasPendientes.push(pregunta);

            const campo = contenedorPreguntas.querySelector(
                `[data-pregunta-id="${pregunta.id}"]`
            );

            if (campo) {
                campo.classList.add("error-validacion");
            }
        }
    }

    if (preguntasPendientes.length > 0) {
        mostrarModalValidacion();
        return false;
    }

    return true;
}


// ======================================
// MOSTRAR MODAL
// ======================================

function mostrarModalValidacion() {

    if (!modalValidacion) {
        console.error("No se encontró el modal de validación.");
        return;
    }

    const cantidad = preguntasPendientes.length;

    mensajeModal.textContent = cantidad === 1
        ? "Hay una pregunta obligatoria pendiente. Revísala antes de continuar."
        : `Hay ${cantidad} preguntas obligatorias pendientes. Revísalas antes de continuar.`;

    modalValidacion.classList.add("activo");
    modalValidacion.setAttribute("aria-hidden", "false");

    botonCerrarModal.focus();
}


// ======================================
// CERRAR MODAL
// ======================================

function cerrarModalValidacion() {

    modalValidacion.classList.remove("activo");
    modalValidacion.setAttribute("aria-hidden", "true");

    if (preguntasPendientes.length > 0) {

        const primeraPregunta = contenedorPreguntas.querySelector(
            `[data-pregunta-id="${preguntasPendientes[0].id}"]`
        );

        if (primeraPregunta) {
            primeraPregunta.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }
}



// ======================================
// NAVEGACIÓN
// ======================================

function irSeccionAnterior() {

    if (seccionActual > 0) {

        seccionActual--;

        renderizarSeccion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


function irSeccionSiguiente() {

    if (!validarSeccionActual()) {
        return;
    }

    if (seccionActual < seccionesEncuesta.length - 1) {

        seccionActual++;

        renderizarSeccion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


// ======================================
// ACTUALIZAR NAVEGACIÓN
// ======================================


function actualizarNavegacion() {

    // Botón anterior: disponible desde la segunda sección.
    botonAnterior.disabled = seccionActual === 0;
    botonAnterior.style.display = "inline-block";

    // Botón siguiente: desaparece en la última sección.
    const ultimaSeccion =
        seccionActual === seccionesEncuesta.length - 1;

    botonSiguiente.style.display =
        ultimaSeccion ? "none" : "inline-block";

    // Enviar encuesta: solo aparece en la última sección.
    botonEnviar.style.display =
        ultimaSeccion ? "inline-block" : "none";
}



// ======================================
// BARRA DE PROGRESO
// ======================================



function actualizarProgreso() {

    const totalSecciones = seccionesEncuesta.length;

    // La primera sección comienza en 0%.
    const porcentaje = Math.round(
        (seccionActual / totalSecciones) * 100
    );

    const indicadorSeccion = document.getElementById("progreso-seccion");
    const indicadorPorcentaje = document.getElementById("progreso-porcentaje");
    const barraAvance = document.getElementById("progreso-avance");

    if (indicadorSeccion) {
        indicadorSeccion.textContent = `Sección ${seccionActual + 1} de ${totalSecciones}`;
    }

    if (indicadorPorcentaje) {
        indicadorPorcentaje.textContent = `${porcentaje}% completado`;
    }

    if (barraAvance) {
        barraAvance.style.width = `${porcentaje}%`;
    }
}

function actualizarEstadoError(idPregunta) {

    const campo = contenedorPreguntas.querySelector(
        `[data-pregunta-id="${idPregunta}"]`
    );

    if (!campo) return;

    const respuesta = respuestasEncuesta[idPregunta];

    const respondida =
        respuesta !== undefined &&
        respuesta !== null &&
        respuesta !== "" &&
        !(Array.isArray(respuesta) && respuesta.length === 0);

    if (respondida) {
        campo.classList.remove("error-validacion");
    }
}

// ======================================
// LIMPIAR RESPUESTAS CONDICIONALES
// ======================================

function limpiarRespuestasCondicionales() {

    const condiciones = {
        C01: respuestasEncuesta.P03 === "17 años o menos",
        C02: respuestasEncuesta.P03 === "18 a 29 años",
        C03: respuestasEncuesta.P03 === "60 años o más",
        C04: respuestasEncuesta.P04 === "Femenino",
        C05: respuestasEncuesta.P04 === "Otro",
        C06: respuestasEncuesta.P07 === "Sí",
        C07: respuestasEncuesta.P07 === "Sí"
    };

    Object.entries(condiciones).forEach(([id, corresponde]) => {
        if (!corresponde) {
            delete respuestasEncuesta[id];
        }
    });
}


// ======================================
// MOSTRAR ERROR DE ENVÍO
// ======================================

function mostrarErrorEnvio(mensaje) {

    if (mensajeModal && modalValidacion) {
        mensajeModal.textContent = mensaje;
        modalValidacion.classList.add("activo");
        modalValidacion.setAttribute("aria-hidden", "false");

        if (botonCerrarModal) {
            botonCerrarModal.focus();
        }
    } else {
        console.error(mensaje);
    }
}


// ======================================
// ENVIAR ENCUESTA A SUPABASE
// ======================================

async function enviarEncuesta(evento) {

    evento.preventDefault();

    // Evitar envíos simultáneos.
    if (botonEnviar.disabled) {
        return;
    }

    // Validar las preguntas obligatorias de la última sección.
    if (!validarSeccionActual()) {
        return;
    }

    // Comprobar configuración.
    if (
        typeof SUPABASE_FUNCTION_URL === "undefined" ||
        typeof SUPABASE_ANON_KEY === "undefined"
    ) {
        mostrarErrorEnvio(
            "No se encuentra configurada la conexión con el servidor."
        );
        console.error("Configuración de Supabase no disponible.");
        return;
    }

    // Obtener token generado por Cloudflare Turnstile.
    const campoToken = document.querySelector(
        '[name="cf-turnstile-response"]'
    );

    const turnstileToken = campoToken?.value;

    if (!turnstileToken) {
        mostrarErrorEnvio(
            "Debes completar la verificación de seguridad antes de enviar."
        );
        return;
    }

    // Eliminar respuestas condicionales que ya no correspondan.
    limpiarRespuestasCondicionales();

    botonEnviar.disabled = true;

    const textoOriginal = botonEnviar.textContent;
    botonEnviar.textContent = "Enviando encuesta...";

    try {

        const response = await fetch(SUPABASE_FUNCTION_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_ANON_KEY
            },
            body: JSON.stringify({
                respuestas: respuestasEncuesta,
                turnstileToken: turnstileToken
            })
        });

        let resultado;

        try {
            resultado = await response.json();
        } catch {
            throw new Error("El servidor devolvió una respuesta no válida.");
        }

        if (!response.ok || response.status !== 201 || !resultado.id) {
            throw new Error(
                resultado.error ||
                "No fue posible registrar la encuesta."
            );
        }

        console.log("Encuesta registrada correctamente.");

        // Ocultar formulario y bienvenida.
        formulario.hidden = true;

        const mensajeBienvenida = document.getElementById(
            "mensaje-bienvenida"
        );

        if (mensajeBienvenida) {
            mensajeBienvenida.hidden = true;
        }

        // Mostrar confirmación.
        const pantallaConfirmacion = document.getElementById(
            "pantalla-confirmacion"
        );

        if (pantallaConfirmacion) {
            pantallaConfirmacion.hidden = false;

            pantallaConfirmacion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            console.error("No se encontró la pantalla de confirmación.");
        }

    } catch (error) {

        console.error("Error al enviar la encuesta:", error);

        mostrarErrorEnvio(
            error.message ||
            "Ocurrió un problema al enviar la encuesta. Inténtalo nuevamente."
        );

        // Renovar el desafío para permitir otro intento.
        if (typeof turnstile !== "undefined") {
            turnstile.reset();
        }

    } finally {

        // Si el envío tuvo éxito, el formulario ya está oculto.
        if (!formulario.hidden) {
            botonEnviar.disabled = false;
            botonEnviar.textContent = textoOriginal;
        }
    }
}
