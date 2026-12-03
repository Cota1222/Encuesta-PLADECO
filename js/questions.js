
/*
========================================================
ENCUESTA PLADECO OLMUÉ 2027–2031
Archivo: questions.js
========================================================
*/

const seccionesEncuesta = [

    // ======================================
    // SECCIÓN 1 — DATOS PERSONALES
    // ======================================

    {
        id: "datos-personales",
        titulo: "Datos personales",
        descripcion: "Para comenzar, necesitamos conocer algunos datos generales.",

        preguntas: [
            {
                id: "P01",
                texto: "Nombre",
                tipo: "texto",
                obligatoria: true
            },
            {
                id: "P02",
                texto: "Correo electrónico o número de contacto",
                tipo: "texto",
                obligatoria: true
            },
            {
                id: "P03",
                texto: "¿Cuál es su rango etario?",
                tipo: "seleccion_desplegable",
                obligatoria: true,
                opciones: [
                    "17 años o menos",
                    "18 a 29 años",
                    "30 a 59 años",
                    "60 años o más"
                ]
            },
            {
                id: "P04",
                texto: "¿Con qué género se identifica?",
                tipo: "seleccion_desplegable",
                obligatoria: true,
                opciones: [
                    "Femenino",
                    "Masculino",
                    "Prefiero no decirlo",
                    "Otro"
                ]
            },
            {
                id: "P05",
                texto: "¿En qué sector de Olmué reside?",
                tipo: "seleccion_desplegable",
                obligatoria: true,
                opciones: [
                    "Olmué centro",
                    "Granizo",
                    "Lo Narváez",
                    "Pelumpén",
                    "Cajón Grande",
                    "Quebrada Alvarado",
                    "La Vega",
                    "La Dormida",
                    "Cai-Cai",
                    "Lo Salas",
                    "21 de Mayo",
                    "Las Cruces",
                    "Otro sector",
                    "No resido en la comuna"
                ]
            },
            {
                id: "P06",
                texto: "¿Participa en alguna organización de la comuna?",
                tipo: "seleccion_multiple",
                obligatoria: true,
                opciones: [
                    "Junta de vecinos",
                    "SSR / APR",
                    "Organización deportiva",
                    "Organización cultural",
                    "Organización de personas mayores",
                    "Comité de vivienda",
                    "Club Deportivo",
                    "No participo en organizaciones",
                    "Otro"
                ]
            },
            {
                id: "P07",
                texto: "¿Pertenece a algún pueblo originario?",
                tipo: "seleccion_desplegable",
                obligatoria: true,
                opciones: [
                    "Sí",
                    "No"
                ]
            }
        ],

        preguntasCondicionales: [

            {
                id: "C01",
                dependeDe: "P03",
                valor: "17 años o menos",
                texto: "Proponga una iniciativa que beneficie a las personas de 17 años o menos.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "C02",
                dependeDe: "P03",
                valor: "18 a 29 años",
                texto: "Proponga una iniciativa que beneficie a las personas de 18 a 29 años.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "C03",
                dependeDe: "P03",
                valor: "60 años o más",
                texto: "Proponga una iniciativa que beneficie a las personas de 60 años o más.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "C04",
                dependeDe: "P04",
                valor: "Femenino",
                texto: "Proponga una iniciativa que beneficie a las mujeres de la comuna.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "C05",
                dependeDe: "P04",
                valor: "Otro",
                texto: "Proponga una iniciativa que beneficie a las diversidades sexo genéricas.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "C06",
                dependeDe: "P07",
                valor: "Sí",
                texto: "¿A qué pueblo originario pertenece?",
                tipo: "seleccion_desplegable",
                obligatoria: true,
                opciones: [
                    "Aymara",
                    "Quechua",
                    "Atacameño o Lickanantay",
                    "Colla",
                    "Diaguita",
                    "Chango",
                    "Mapuche",
                    "Rapa Nui",
                    "Kawésqar",
                    "Yagán o Yámana",
                    "Selk'nam",
                    "Otro"
                ]
            },
            {
                id: "C07",
                dependeDe: "P07",
                valor: "Sí",
                texto: "Proponga una iniciativa que beneficie a los pueblos originarios.",
                tipo: "texto_largo",
                obligatoria: true
            }
        ]
    },

    // ======================================
    // SECCIÓN 2 — DIAGNÓSTICO COMUNAL
    // ======================================

    {
        id: "diagnostico",
        titulo: "Diagnóstico comunal",
        descripcion: "Queremos conocer su percepción sobre la situación actual de Olmué.",

        preguntas: [
            {
                id: "P08",
                texto: "Mencione un aspecto positivo o fortaleza que destaca usted hoy de la comuna de Olmué.",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P09",
                texto: "Mencione un problema o desafío que afecta hoy a Olmué.",
                tipo: "texto_largo",
                obligatoria: true
            }
        ]
    },

    // ======================================
    // SECCIÓN 3 — VISIÓN FUTURA
    // ======================================

    {
        id: "vision-futura",
        titulo: "Visión futura",
        descripcion: "Pensemos juntos en el futuro de nuestra comuna.",

        preguntas: [
            {
                id: "P10",
                texto: "Pensando en el año 2031, ¿cómo le gustaría que fuera Olmué?",
                tipo: "texto_largo",
                obligatoria: true
            }
        ]
    },

    // ======================================
    // SECCIÓN 4 — PROPUESTAS DE INICIATIVAS
    // ======================================

    {
        id: "propuestas",
        titulo: "Propuestas de iniciativas",
        descripcion: "¿Qué iniciativa, obra o proyecto le gustaría que se desarrollara en Olmué en las siguientes áreas? Complete todas las preguntas. Si no tiene una iniciativa que proponer para alguna temática, escriba N en el campo correspondiente.",

        preguntas: [
            {
                id: "P11",
                texto: "Participación",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P12",
                texto: "Medio Ambiente",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P13",
                texto: "Educación",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P14",
                texto: "Cultura",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P15",
                texto: "Salud",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P16",
                texto: "Desarrollo Social",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P17",
                texto: "Economía Local",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P18",
                texto: "Gestión Municipal",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P19",
                texto: "Infraestructura",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P20",
                texto: "Vivienda",
                tipo: "texto_largo",
                obligatoria: true
            },
            {
                id: "P21",
                texto: "Seguridad",
                tipo: "texto_largo",
                obligatoria: true
            }
        ]
    }
];
