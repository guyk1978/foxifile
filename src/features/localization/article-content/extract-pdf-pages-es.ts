import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticleEs: ArticleContent = {
  title: "Extraer páginas de PDF online – Selecciona y guarda páginas",
  description: "Extrae páginas de PDF gratis. Selecciona páginas individuales o intervalos y guárdalas en un solo PDF o en archivos separados dentro de un ZIP, directamente en tu navegador.",
  intro: "¿Solo necesitas unas pocas páginas de un documento PDF extenso? FoxiFile te permite seleccionar páginas individuales o intervalos y guardar únicamente las que necesitas. Puedes combinar tu selección en un nuevo PDF o exportar cada página seleccionada como un archivo PDF independiente dentro de un archivo ZIP. El proceso de extracción se realiza directamente en tu navegador.",
  readingTime: "8 min de lectura",
  blocks: [
    s("1. Extraer páginas de PDF online",
      p("Cuando solo necesitas unas pocas páginas de un PDF largo, compartir o guardar el documento completo puede ser innecesario. Extraer páginas seleccionadas te permite crear un archivo independiente que contiene únicamente la información que quieres conservar o compartir."),
      p("Con la ", a("herramienta para extraer páginas de PDF de FoxiFile", "/tools/extract-pdf-pages/"), ", puedes seleccionar páginas individuales o introducir intervalos. Guarda la selección en un único PDF combinado o crea un PDF independiente para cada página seleccionada y descarga todos los archivos juntos en un archivo ZIP.")
    ),
    s("2. ¿Qué significa extraer páginas de un PDF?",
      p("Extraer páginas significa crear un nuevo documento PDF a partir de las páginas seleccionadas de un PDF existente. Este proceso no sustituye ni modifica el documento original."),
      p("Por ejemplo, si un documento tiene 30 páginas y necesitas las páginas 2 y 5, además de las páginas 10 a 12, puedes seleccionarlas y crear un nuevo PDF que contenga únicamente esas páginas. También puedes exportar cada página seleccionada como un archivo PDF independiente.")
    ),
    s("3. ¿Por qué extraer páginas específicas de un PDF?",
      p("Hay muchas razones para crear un PDF más pequeño en lugar de enviar o conservar un documento completo."),
      l(
        ["**Compartir información relevante:** Envía únicamente las páginas que contienen los datos que otra persona necesita."],
        ["**Separar secciones de un documento:** Crea un archivo específico a partir de capítulos, formularios o páginas de un informe."],
        ["**Preparar documentos para entregar:** Guarda solo las páginas necesarias para una solicitud o revisión."],
        ["**Organizar tus archivos:** Reúne páginas relacionadas en un documento independiente."],
        ["**Evitar páginas innecesarias:** Crea un PDF más breve que sea más fácil de revisar y compartir."]
      )
    ),
    s("4. Cómo extraer páginas de PDF con FoxiFile",
      p("Utiliza la ", a("herramienta para extraer páginas de PDF de FoxiFile", "/tools/extract-pdf-pages/"), " para crear un nuevo PDF con las páginas que elijas."),
      l(
        ["**Abre la herramienta:** Accede a la página para extraer páginas de PDF."],
        ["**Selecciona un PDF:** Elige un archivo PDF de tu dispositivo."],
        ["**Revisa las páginas:** El espacio de trabajo muestra un botón numerado para seleccionar cada página."],
        ["**Elige las páginas:** Selecciona páginas individualmente o introduce números e intervalos."],
        ["**Elige el formato de exportación:** Combina las páginas seleccionadas en un PDF o crea archivos PDF separados."],
        ["**Extrae y descarga:** Inicia el proceso y guarda el PDF resultante o el archivo ZIP."]
      ),
      p("Al cargar un PDF, todas las páginas aparecen seleccionadas de forma predeterminada. Puedes modificar la selección antes de iniciar la extracción.")
    ),
    s("5. Seleccionar páginas individuales o intervalos",
      p("Puedes elegir páginas directamente en la cuadrícula de selección. Selecciona una página para incluirla o vuelve a seleccionarla para quitarla de la selección."),
      p("También puedes introducir números de página e intervalos ascendentes en el campo de selección. Separa las entradas con comas. Por ejemplo:"),
      p("1, 3, 5-8, 12"),
      p("Este ejemplo selecciona las páginas 1, 3, 5, 6, 7, 8 y 12. La numeración comienza en 1 y cada número debe estar dentro del total de páginas del documento. Las selecciones duplicadas se eliminan automáticamente."),
      p("La herramienta también incluye opciones para seleccionar todas las páginas o deseleccionarlas. Las páginas elegidas se organizan en orden ascendente, respetando su orden original en el documento.")
    ),
    s("6. Cómo guardar las páginas extraídas",
      p("FoxiFile ofrece dos formas de exportar las páginas seleccionadas."),
      p("**Opción 1: Guardar las páginas seleccionadas en un solo PDF**"),
      p("Esta opción combina todas las páginas seleccionadas en un nuevo archivo PDF. Es útil cuando quieres un documento más breve que reúna varias páginas del original."),
      p("**Opción 2: Guardar cada página seleccionada por separado**"),
      p("Esta opción crea un archivo PDF para cada página seleccionada y agrupa los archivos en un archivo ZIP. Por ejemplo, si seleccionas las páginas 2, 5 y 8, se crearán tres archivos PDF independientes dentro del ZIP."),
      p("Elige el modo de exportación que mejor se adapte a la forma en que quieres organizar, compartir o utilizar el contenido extraído.")
    ),
    s("7. Extraer páginas de PDF sin subir el archivo",
      p("FoxiFile procesa el PDF directamente en tu navegador. La herramienta lee el archivo desde tu dispositivo y utiliza procesamiento de PDF en el navegador para crear los documentos extraídos. Tu PDF no se sube a un servidor de FoxiFile para realizar la extracción."),
      p("El PDF o el archivo ZIP resultante se prepara en el navegador y se descarga en tu dispositivo. Así puedes extraer páginas sin enviar el documento a un servicio remoto de procesamiento de PDF.")
    ),
    s("8. ¿Cuándo resulta útil extraer páginas de un PDF?",
      p("Extraer páginas seleccionadas puede facilitar muchas tareas cotidianas y profesionales relacionadas con documentos."),
      l(
        ["**Informes de trabajo:** Comparte únicamente las páginas relevantes para un proyecto o una conversación."],
        ["**Estudios:** Guarda ejercicios, materiales de lectura o capítulos concretos."],
        ["**Facturas y registros:** Crea un archivo independiente con las páginas necesarias para una tarea."],
        ["**Solicitudes y formularios:** Extrae las páginas que debes presentar."],
        ["**Contratos y acuerdos:** Prepara páginas seleccionadas para revisarlas o consultarlas."],
        ["**Documentos personales:** Conserva juntas las páginas importantes sin duplicar el documento completo."]
      )
    ),
    s("9. Consejos para extraer páginas de PDF correctamente",
      p("Revisar brevemente tu selección puede ayudarte a comprobar que el nuevo archivo contiene todas las páginas que necesitas."),
      l(
        ["**Comprueba los números de página:** La numeración comienza en 1 y sigue el orden de las páginas del PDF."],
        ["**Utiliza intervalos para páginas consecutivas:** Introduce 4-9 en lugar de seleccionar cada página por separado."],
        ["**Combina varias selecciones:** Utiliza comas para introducir valores como 1, 4-6, 10."],
        ["**Revisa el modo de exportación:** Elige entre un único PDF combinado o archivos de páginas individuales dentro de un ZIP."],
        ["**Conserva el PDF original:** La extracción crea archivos nuevos y no sustituye el documento de origen."],
        ["**Comprueba las páginas seleccionadas:** La herramienta exporta las páginas en su orden ascendente original."]
      ),
      p("La cuadrícula de selección muestra números de página, no vistas previas de las páginas. Comprueba la numeración en el documento original al elegir las páginas.")
    ),
    s("10. Extrae solo las páginas del PDF que necesitas",
      p("No necesitas un editor de PDF de escritorio completo para guardar unas pocas páginas de un documento. FoxiFile ofrece una forma sencilla de seleccionar páginas individuales, introducir intervalos y exportar el resultado."),
      p("Crea un PDF combinado cuando quieras un documento más breve o elige la exportación de páginas separadas cuando necesites archivos individuales dentro de un ZIP. El PDF original permanece sin cambios."),
      p("Empieza a utilizar la ", a("herramienta para extraer páginas de PDF de FoxiFile", "/tools/extract-pdf-pages/"), " y guarda exactamente las páginas que necesitas.")
    )
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Puedo extraer páginas específicas de un PDF?",
      answer: ["Sí. Selecciona páginas individuales en la cuadrícula o introduce números e intervalos, como 2, 4-7, 10. La herramienta crea un nuevo archivo que contiene tu selección."]
    },
    {
      question: "¿Puedo extraer varias páginas que no sean consecutivas?",
      answer: ["Sí. Introduce varios números de página separados por comas. Por ejemplo, 1, 5, 9-11 selecciona las páginas 1, 5, 9, 10 y 11."]
    },
    {
      question: "¿Puedo guardar las páginas extraídas como archivos PDF separados?",
      answer: ["Sí. Elige el modo de exportación de páginas separadas. FoxiFile crea un PDF para cada página seleccionada y agrupa los archivos en un archivo ZIP."]
    },
    {
      question: "¿Puedo combinar las páginas seleccionadas en un solo PDF?",
      answer: ["Sí. Elige el modo de exportación de PDF único para combinar todas las páginas seleccionadas en un nuevo documento PDF."]
    },
    {
      question: "¿Extraer páginas modifica el PDF original?",
      answer: ["No. La herramienta crea nuevos archivos PDF a partir de tu selección. No sustituye ni modifica el archivo original de tu dispositivo."]
    },
    {
      question: "¿Se suben mis archivos PDF a un servidor?",
      answer: ["No. El proceso de extracción se realiza en tu navegador. El PDF se lee desde tu dispositivo y no se sube a un servidor de FoxiFile para extraer las páginas."]
    }
  ],
  relatedTool: {
    label: "Extraer páginas de PDF",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticleEs;