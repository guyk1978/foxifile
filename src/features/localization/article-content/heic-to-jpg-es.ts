import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const heicToJpgArticleEs: ArticleContent = {
  title: "Cómo convertir HEIC a JPG en línea",
  description: "Aprende a convertir imágenes HEIC y HEIF a JPG en línea. Elige la calidad JPEG, convierte varias imágenes y descarga los archivos convertidos.",
  intro: "Las imágenes HEIC se utilizan habitualmente en dispositivos Apple porque permiten guardar fotos de forma eficiente, pero no todas las aplicaciones o sitios web son compatibles con ellas. Convertir HEIC a JPG facilita el uso de las imágenes en distintas plataformas. FoxiFile permite convertir imágenes HEIC y HEIF a JPEG, ajustar la calidad de salida y descargar archivos individuales o un ZIP con varias imágenes convertidas.",
  readingTime: "8 min de lectura",
  blocks: [
    s("1. ¿Qué son los archivos HEIC y HEIF?",
      p("HEIF significa High Efficiency Image File Format. Es un formato de imagen moderno diseñado para almacenar fotografías de forma eficiente y mantener su calidad. HEIC es una extensión de archivo utilizada habitualmente para las imágenes guardadas en este formato."),
      p("Las imágenes HEIC suelen asociarse con las fotos tomadas con iPhone y otros dispositivos Apple. Según el dispositivo y la configuración, los archivos pueden utilizar la extensión .heic o .heif."),
      p("Aunque HEIC ayuda a ahorrar espacio de almacenamiento, algunos sitios web, aplicaciones antiguas y flujos de trabajo con imágenes funcionan más fácilmente con archivos JPG.")
    ),
    s("2. ¿Por qué convertir HEIC a JPG?",
      p("JPG, también conocido como JPEG, es compatible con una amplia variedad de navegadores, sistemas operativos, editores de imágenes, formularios en línea y sistemas de gestión de contenido. Convertir una imagen HEIC a JPG puede facilitar su uso compartido o su carga."),
      l(
        ["**Mayor compatibilidad:** JPG funciona con una gran variedad de sitios web y aplicaciones."],
        ["**Compartir más fácilmente:** Muchas plataformas aceptan imágenes JPG sin necesidad de realizar otra conversión."],
        ["**Edición cómoda:** La mayoría de las herramientas habituales de edición de imágenes son compatibles con JPG."],
        ["**Calidad de salida flexible:** Puedes elegir un nivel de calidad que equilibre los detalles visuales y el tamaño del archivo."]
      )
    ),
    s("3. HEIC frente a JPG: ¿cuál es la diferencia?",
      p("HEIC y JPG son formatos de imagen, pero utilizan distintos métodos de compresión. HEIC está diseñado para almacenar imágenes de forma eficiente, mientras que JPG es un formato consolidado con una compatibilidad muy amplia."),
      l(
        ["**HEIC:** Suele ofrecer un almacenamiento eficiente y se utiliza habitualmente en dispositivos Apple."],
        ["**JPG:** Ofrece una amplia compatibilidad con sitios web, aplicaciones y dispositivos."],
        ["**Compresión:** Ambos formatos pueden utilizar compresión con pérdida, por lo que la conversión entre ellos puede afectar a los datos de la imagen."],
        ["**Extensión del archivo:** Los archivos HEIC suelen terminar en .heic, mientras que los archivos JPG suelen terminar en .jpg o .jpeg."]
      ),
      p("El formato más adecuado depende del uso que quieras dar a la imagen. HEIC puede resultar práctico para almacenar fotos, mientras que JPG suele ser una opción útil cuando la compatibilidad es importante.")
    ),
    s("4. Cómo convertir HEIC a JPG en línea",
      p("Puedes convertir tus imágenes con el ", a("convertidor de HEIC a JPG de FoxiFile", "/tools/heic-to-jpg/"), " siguiendo unos sencillos pasos."),
      l(
        ["**Abre el convertidor:** Accede a la herramienta HEIC a JPG."],
        ["**Añade tus imágenes:** Selecciona uno o varios archivos HEIC o HEIF."],
        ["**Revisa los archivos:** Comprueba las vistas previas y las dimensiones mostradas."],
        ["**Elige la calidad:** Ajusta la calidad JPEG para las imágenes que quieras convertir."],
        ["**Inicia la conversión:** Convierte una imagen individual o utiliza la opción de conversión por lotes."],
        ["**Descarga los resultados:** Descarga los archivos JPG individualmente o todos juntos en un archivo ZIP."]
      ),
      { type: "callout", title: "¿Listo para convertir?", content: ["Abre el ", a("convertidor de HEIC a JPG", "/tools/heic-to-jpg/"), " y empieza."] }
    ),
    s("5. Cómo elegir la calidad JPEG adecuada",
      p("La calidad JPEG influye en el equilibrio entre los detalles de la imagen y el tamaño del archivo de salida. Los ajustes de calidad más altos suelen conservar más detalles visuales, mientras que los ajustes más bajos aplican una compresión más intensa."),
      p("El convertidor de FoxiFile ofrece un control deslizante de calidad del 40 % al 100 %, en incrementos del 5 %. El valor predeterminado es del 90 %."),
      l(
        ["**Calidad alta:** Un buen punto de partida cuando es importante conservar los detalles visuales."],
        ["**Calidad media:** Puede ofrecer un equilibrio práctico entre apariencia y tamaño del archivo."],
        ["**Calidad baja:** Puede reducir el tamaño del archivo, pero también generar más artefactos de compresión visibles."]
      ),
      p("No existe un ajuste ideal para todas las imágenes. Prueba primero el valor predeterminado, revisa el resultado y modifica la calidad si es necesario.")
    ),
    s("6. Cómo convertir varias imágenes HEIC a la vez",
      p("Si tienes varias fotos HEIC, convertirlas una por una puede llevar más tiempo del necesario. El convertidor de FoxiFile permite añadir varias imágenes y procesarlas mediante la opción de conversión por lotes."),
      p("Después de añadir los archivos, puedes revisar las imágenes y sus ajustes de calidad y, a continuación, iniciar la conversión por lotes. La herramienta procesa las imágenes pendientes y deja los resultados disponibles para su descarga."),
      p("Puedes descargar las imágenes convertidas individualmente o utilizar la opción ZIP para reunirlas en un solo archivo. Esto resulta práctico cuando preparas un grupo de fotos para compartirlas o subirlas.")
    ),
    s("7. ¿Qué ocurre durante la conversión de HEIC a JPG?",
      p("Un convertidor debe decodificar la imagen HEIC o HEIF original y codificar la imagen resultante en formato JPEG. Son formatos diferentes, por lo que la conversión implica algo más que cambiar la extensión del archivo."),
      p("FoxiFile utiliza la biblioteca JavaScript ", a("heic-to", "https://www.npmjs.com/package/heic-to"), " para realizar la conversión de HEIC a JPEG. El convertidor genera una imagen JPEG y aplica el ajuste de calidad seleccionado."),
      p("La imagen convertida se proporciona como un nuevo archivo JPG. Cambiar el formato de salida no convierte el propio archivo HEIC original en un archivo JPG.")
    ),
    s("8. Consejos para obtener mejores resultados",
      l(
        ["**Empieza con la imagen original:** Siempre que sea posible, utiliza el archivo HEIC o HEIF original en lugar de una copia que ya se haya comprimido."],
        ["**Elige un ajuste de calidad adecuado:** Empieza con el valor predeterminado del 90 % y ajústalo según tus necesidades."],
        ["**Revisa la imagen convertida:** Comprueba que el resultado sea adecuado antes de compartirlo o subirlo."],
        ["**Conserva el archivo original:** Guarda la imagen de origen si puedes necesitarla de nuevo en su formato original."],
        ["**Prueba primero con un grupo pequeño:** Si trabajas con muchas imágenes, revisar algunos resultados puede ayudarte a elegir un ajuste de calidad apropiado."]
      )
    ),
    s("9. Problemas habituales al convertir HEIC y cómo resolverlos",
      p("A veces, una conversión no funciona como se esperaba. Estas comprobaciones pueden ayudarte a solucionar situaciones habituales."),
      l(
        ["**No se acepta el archivo:** Comprueba que el archivo seleccionado sea una imagen HEIC o HEIF y que no esté dañado."],
        ["**No se puede convertir la imagen:** Intenta seleccionar de nuevo el archivo original. Es posible que un archivo descargado parcialmente o dañado no se pueda leer."],
        ["**El resultado se ve diferente:** JPEG utiliza compresión con pérdida. Prueba un ajuste de calidad más alto y compara el resultado."],
        ["**El archivo no está donde esperabas:** Revisa la sección de descargas del navegador o la ubicación configurada para las descargas."],
        ["**Hay un problema con la conversión por lotes:** Comprueba el estado de cada imagen e intenta convertir individualmente el archivo que presenta problemas."]
      ),
      p("Si un archivo concreto sigue fallando, puede que utilice una variante de imagen que el convertidor no pueda procesar. Probar con otra imagen original puede ayudar a determinar si el problema afecta únicamente a ese archivo.")
    ),
    s("10. Elige el formato adecuado para tus imágenes",
      p("HEIC resulta útil cuando es importante almacenar imágenes de forma eficiente, mientras que JPG suele ser más cómodo cuando necesitas una compatibilidad amplia. Tener ambos formatos disponibles te permite elegir el que mejor se adapte a cada situación."),
      p("Cuando necesites una versión JPG de una foto HEIC o HEIF, utiliza el ", a("convertidor de HEIC a JPG de FoxiFile", "/tools/heic-to-jpg/"), " para ajustar la calidad de salida, convertir imágenes individuales o por lotes y descargar los resultados.")
    )
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Cómo puedo convertir HEIC a JPG en línea?",
      answer: ["Abre el ", a("convertidor de HEIC a JPG de FoxiFile", "/tools/heic-to-jpg/"), ", añade tu imagen HEIC o HEIF, elige un ajuste de calidad JPEG e inicia la conversión. Después podrás descargar el archivo JPG resultante."]
    },
    {
      question: "¿HEIC y HEIF son lo mismo?",
      answer: ["HEIF es el nombre del formato de archivo de imagen, mientras que HEIC es una extensión habitual para las imágenes almacenadas en ese formato. El convertidor de FoxiFile admite tanto archivos .heic como .heif."]
    },
    {
      question: "¿Por qué debería convertir HEIC a JPG?",
      answer: ["JPG es compatible con numerosos sitios web, aplicaciones y dispositivos. Convertir HEIC a JPG puede facilitar la carga, el uso compartido y la edición de una imagen, así como su utilización en aplicaciones que no aceptan archivos HEIC."]
    },
    {
      question: "¿Puedo elegir la calidad del JPG?",
      answer: ["Sí. El convertidor de FoxiFile ofrece un control deslizante de calidad JPEG del 40 % al 100 %, en incrementos del 5 %. El valor predeterminado es del 90 %. Los valores más altos suelen conservar más detalles visuales, mientras que los más bajos aplican una compresión más intensa."]
    },
    {
      question: "¿Puedo convertir varias imágenes HEIC a la vez?",
      answer: ["Sí. Puedes añadir varias imágenes HEIC o HEIF y utilizar la opción de conversión por lotes. Después de la conversión, puedes descargar los archivos JPG individualmente o todos juntos en un ZIP."]
    },
    {
      question: "¿La conversión de HEIC a JPG reemplaza la imagen original?",
      answer: ["No. El convertidor crea un nuevo archivo JPG para descargar. El archivo HEIC o HEIF original no se reemplaza por el archivo convertido."]
    }
  ],
  relatedTool: {
    label: "Convertir HEIC a JPG",
    href: "/tools/heic-to-jpg/"
  }
};

export default heicToJpgArticleEs;