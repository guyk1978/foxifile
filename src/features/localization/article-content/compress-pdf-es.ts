import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticleEs: ArticleContent = {
  title: "Comprimir PDF sin subir archivos",
  description: "Aprende a comprimir archivos PDF en línea sin subirlos a un servidor. Elige un nivel de compresión, procesa varios PDF y descarga los resultados.",
  intro: "Los archivos PDF grandes pueden dificultar el envío por correo electrónico, el uso compartido y el almacenamiento. FoxiFile permite comprimir documentos PDF directamente en el navegador, sin subirlos a un servidor de FoxiFile. Añade uno o varios archivos, elige un nivel de compresión y descarga los resultados individualmente o juntos en un archivo ZIP.",
  readingTime: "8 min de lectura",
  blocks: [
    s("1. ¿Qué significa comprimir un PDF sin subirlo?",
      p("Muchos servicios de PDF en línea requieren enviar el documento a un servidor remoto para procesarlo. FoxiFile funciona de otra manera: la compresión se realiza localmente en el navegador y tus archivos no se suben a un servidor de FoxiFile."),
      p("Esto puede ser útil al trabajar con documentos personales, archivos empresariales, informes, facturas u otros PDF que prefieres mantener en tu propio dispositivo.")
    ),
    s("2. Cómo comprimir un PDF en línea con FoxiFile",
      p("Puedes utilizar la ", a("herramienta Compress PDF de FoxiFile", "/tools/compress-pdf/"), " siguiendo unos sencillos pasos."),
      l(
        ["**Abre la herramienta:** visita la página Compress PDF de FoxiFile."],
        ["**Añade tus archivos:** selecciona uno o varios documentos PDF o arrástralos al área de carga."],
        ["**Elige un nivel de compresión:** selecciona Light, Recommended o Strong."],
        ["**Inicia la compresión:** procesa tus documentos en el espacio de trabajo."],
        ["**Descarga los resultados:** guarda los PDF individualmente o reúne los resultados procesados correctamente en un archivo ZIP."]
      ),
      p("La herramienta muestra el tamaño del archivo resultante para que puedas compararlo con el original.")
    ),
    s("3. Elige el nivel de compresión adecuado",
      p("Cada documento puede responder de manera diferente a la compresión. FoxiFile ofrece tres niveles para que elijas el método que mejor se adapte a tus necesidades."),
      l(
        ["**Light:** un perfil de compresión más moderado y conservador."],
        ["**Recommended:** la opción predeterminada y un punto de partida equilibrado para documentos cotidianos."],
        ["**Strong:** un perfil más agresivo cuando reducir el tamaño del archivo es tu prioridad."]
      ),
      p("Si no sabes qué nivel elegir, empieza con Recommended. Puedes cambiar el nivel y volver a procesar el archivo si lo necesitas.")
    ),
    s("4. Comprime varios archivos PDF en un solo lote",
      p("No tienes que procesar cada PDF por separado. FoxiFile permite añadir varios documentos al mismo espacio de trabajo y procesarlos por lotes."),
      p("Puedes elegir un nivel de compresión para cada archivo. Después del procesamiento, descarga cada resultado por separado o reúne los archivos procesados correctamente en un único ZIP."),
      p("La compresión por lotes resulta útil cuando preparas varios documentos para enviarlos por correo electrónico, compartirlos o archivarlos.")
    ),
    s("5. Reduce el tamaño de un PDF para enviarlo y compartirlo",
      p("Los servicios de correo electrónico y las plataformas en línea pueden imponer límites al tamaño de los archivos adjuntos. Comprimir un PDF antes de enviarlo puede facilitar el uso compartido del documento."),
      l(
        ["**Archivos adjuntos de correo:** intenta reducir un PDF grande antes de adjuntarlo a un mensaje."],
        ["**Envíos en línea:** prepara documentos para sitios web y formularios."],
        ["**Aplicaciones de mensajería:** haz que los archivos PDF sean más cómodos de compartir."],
        ["**Almacenamiento:** reduce el espacio que ocupan los documentos cuando la compresión lo permite."]
      ),
      p("El resultado depende del PDF original. Algunos documentos pueden reducirse considerablemente, mientras que otros solo muestran una pequeña disminución.")
    ),
    s("6. Tus archivos PDF permanecen en tu dispositivo",
      p("La privacidad es una parte importante de la experiencia FoxiFile. Tus archivos PDF se procesan localmente en el navegador y no se suben a un servidor. El proceso de compresión se realiza en tu dispositivo, en lugar de depender de un servicio remoto de procesamiento de archivos."),
      p("Esto te ofrece un mayor control sobre tus documentos cuando trabajas con información privada o sensible.")
    ),
    s("7. ¿Qué ocurre con el PDF después de comprimirlo?",
      p("Después de la compresión, FoxiFile prepara el PDF resultante para su descarga. Como parte de la experiencia FoxiFile, cada página del PDF generado incluye el texto **Created with FoxiFile · foxifile.com**, junto con un enlace en el que se puede hacer clic hacia ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("El enlace ofrece a quienes consulten el documento una forma cómoda de volver a FoxiFile y seguir utilizando sus herramientas en línea. Esta atribución forma parte intencionada del archivo y debe tenerse en cuenta antes de distribuir documentos profesionalmente.")
    ),
    s("8. ¿La compresión siempre reduce el tamaño de un PDF?",
      p("No. La compresión no garantiza que todos los PDF sean más pequeños. El resultado depende de cómo se creó el documento original, del contenido que incluye y de las posibilidades de optimización."),
      l(
        ["Un PDF con imágenes grandes puede ofrecer más oportunidades para reducir su tamaño."],
        ["Un documento que ya está optimizado puede mostrar una diferencia pequeña."],
        ["Algunos PDF pueden aumentar ligeramente de tamaño después del procesamiento."]
      ),
      p("FoxiFile compara el tamaño del archivo resultante con el original e indica si se ha reducido, ha aumentado o se ha mantenido aproximadamente igual.")
    ),
    s("9. ¿Por qué elegir FoxiFile para comprimir archivos PDF?",
      p("FoxiFile combina funciones prácticas de compresión de PDF con un flujo de trabajo basado en el navegador."),
      l(
        ["**Sin subir archivos a un servidor:** tus PDF se procesan localmente en el navegador."],
        ["**Tres niveles de compresión:** elige Light, Recommended o Strong."],
        ["**Compatibilidad con varios archivos:** añade y procesa varios documentos PDF en un mismo lote."],
        ["**Descargas ZIP:** reúne varios resultados correctos en un solo archivo."],
        ["**Comparación de tamaños:** consulta cómo se compara el resultado con el documento original."],
        ["**Sin instalar programas:** trabaja directamente desde el navegador."]
      )
    ),
    s("10. Empieza a comprimir tus archivos PDF",
      p("Tanto si necesitas preparar un documento para enviarlo por correo electrónico como reducir el espacio de almacenamiento o procesar varios PDF a la vez, FoxiFile facilita el proceso."),
      p("Selecciona tus archivos, elige un nivel de compresión y descarga los resultados directamente en tu dispositivo."),
      p("Empieza con la ", a("herramienta Compress PDF de FoxiFile", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Puedo comprimir un PDF sin subirlo?",
      answer: ["Sí. FoxiFile procesa los archivos PDF localmente en tu navegador. Tus documentos no se suben a un servidor de FoxiFile."]
    },
    {
      question: "¿La herramienta Compress PDF de FoxiFile es gratuita?",
      answer: ["Sí. Puedes utilizar la herramienta Compress PDF de FoxiFile en línea sin instalar software de escritorio."]
    },
    {
      question: "¿Puedo comprimir varios archivos PDF a la vez?",
      answer: ["Sí. Añade varios archivos PDF, elige un nivel de compresión para cada uno y procésalos por lotes. Puedes descargar los resultados individualmente o juntos en un archivo ZIP."]
    },
    {
      question: "¿Qué nivel de compresión debería elegir?",
      answer: ["Recommended es un buen punto de partida para documentos cotidianos. Elige Light para un enfoque más conservador o Strong si quieres probar un perfil de compresión más agresivo."]
    },
    {
      question: "¿La compresión siempre reducirá el tamaño de mi PDF?",
      answer: ["No. Algunos PDF se hacen más pequeños, mientras que otros pueden mantener un tamaño similar o aumentar ligeramente. FoxiFile muestra la comparación real de tamaños después del procesamiento."]
    },
    {
      question: "¿FoxiFile añade una marca de agua a los PDF comprimidos?",
      answer: ["Cada página del PDF resultante incluye el texto Created with FoxiFile · foxifile.com y un enlace en el que se puede hacer clic hacia foxifile.com. Es una atribución intencionada que forma parte del resultado."]
    }
  ],
  relatedTool: {
    label: "Comprimir PDF",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticleEs;