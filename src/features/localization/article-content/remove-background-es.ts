import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticleEs: ArticleContent = {
  title: "Eliminar el fondo de una imagen online – Removedor de fondos con IA gratis",
  description: "Elimina fondos de imágenes online con IA. Crea imágenes PNG transparentes, procesa varias fotos y descarga los resultados directamente en tu navegador.",
  intro: "¿Necesitas una imagen transparente para una ficha de producto, una presentación o un proyecto de diseño? FoxiFile te permite eliminar fondos de imágenes online mediante un proceso con IA que se ejecuta en tu navegador. Añade una o varias imágenes, procesa cada una, previsualiza el resultado y descarga un PNG transparente.",
  readingTime: "8 min de lectura",
  blocks: [
    s("1. Elimina el fondo de una imagen online con IA",
      p("Eliminar el fondo de una imagen puede facilitar el uso del sujeto en fichas de productos, presentaciones, gráficos y materiales de marketing. FoxiFile utiliza un modelo de segmentación de imágenes con IA para identificar el primer plano y crear un fondo transparente."),
      p("Puedes previsualizar la imagen original y el resultado antes de descargarlo. La imagen exportada es un PNG con transparencia y conserva el mismo ancho y alto que la imagen original.")
    ),
    s("2. Cómo eliminar el fondo de una imagen",
      p("Utiliza la ", a("herramienta para eliminar fondos de FoxiFile", "/tools/remove-background/"), " y procesa una imagen en unos pocos pasos."),
      l(
        ["**Abre la herramienta:** Visita la página de FoxiFile para eliminar fondos."],
        ["**Añade tus imágenes:** Selecciona uno o varios archivos de imagen compatibles."],
        ["**Selecciona una imagen:** Elige una imagen de la galería del espacio de trabajo."],
        ["**Elimina el fondo:** Inicia el procesamiento con IA para esa imagen."],
        ["**Previsualiza el resultado:** Compara la imagen original con la versión sin fondo."],
        ["**Descarga el PNG:** Guarda la imagen transparente en tu dispositivo."]
      ),
      p("Cada imagen se procesa individualmente. Puedes revisar el resultado antes de decidir qué archivos descargar.")
    ),
    s("3. Cómo funciona la eliminación de fondos con IA en tu navegador",
      p("FoxiFile utiliza el modelo de segmentación de imágenes BiRefNet-lite mediante ONNX Runtime Web. La imagen se prepara como una entrada de 512 × 512 píxeles para el modelo, que genera una máscara del primer plano. FoxiFile adapta esa máscara a las dimensiones de la imagen original y la aplica como transparencia."),
      p("El PNG resultante conserva el ancho y el alto originales. El modelo identifica el sujeto automáticamente, pero la calidad del resultado depende de la imagen y de lo fácil que sea distinguir el sujeto del fondo.")
    ),
    s("4. Haz transparente el fondo de una imagen",
      p("El resultado es una imagen PNG con un canal alfa. Esto permite que las zonas transparentes sigan siendo transparentes cuando colocas la imagen sobre otro fondo."),
      l(
        ["**Imágenes de productos:** Coloca un producto sobre un fondo limpio para un catálogo online."],
        ["**Presentaciones:** Añade una persona u objeto a una diapositiva sin el entorno original."],
        ["**Proyectos de diseño:** Combina un sujeto recortado con un fondo nuevo."],
        ["**Redes sociales y marketing:** Prepara imágenes para diseños, banners y gráficos promocionales."]
      ),
      p("La transparencia se conserva en la descarga PNG. Si conviertes el resultado a un formato que no admite transparencia, las zonas transparentes pueden rellenarse con un color sólido.")
    ),
    s("5. Elimina los fondos de varias imágenes",
      p("Si necesitas preparar varias fotografías, puedes añadir múltiples imágenes al mismo espacio de trabajo de FoxiFile. Selecciona cada imagen y ejecuta la eliminación del fondo individualmente."),
      p("Puedes descargar los resultados completados uno por uno. También puedes reunir los resultados correctos en un archivo ZIP en lugar de descargar cada PNG por separado."),
      p("Este flujo de trabajo puede ser útil al preparar un conjunto de fotos de productos u otras imágenes. El tiempo de procesamiento depende de tu dispositivo, navegador y dimensiones de las imágenes.")
    ),
    s("6. Tus imágenes se procesan localmente",
      p("El proceso de eliminación del fondo se ejecuta en tu navegador. Los archivos de imagen que seleccionas se procesan localmente en tu dispositivo y no se suben a un servicio remoto de eliminación de fondos."),
      p("El navegador sí descarga el modelo y los recursos de ejecución necesarios para utilizar esta función. Estos recursos son independientes de tus archivos de imagen personales. Una vez disponibles los recursos necesarios, el procesamiento de imágenes se realiza en el navegador.")
    ),
    s("7. Compatibilidad del navegador y requisitos de WebGPU",
      p("La herramienta para eliminar fondos utiliza ONNX Runtime Web con el proveedor de ejecución WebGPU. Tu navegador y dispositivo deben ser compatibles con WebGPU para que esta función pueda ejecutarse."),
      p("Si WebGPU no está disponible, la herramienta no puede iniciar la eliminación del fondo. Esta implementación no ofrece una alternativa mediante WASM o CPU para esta función. Utiliza un navegador actualizado en un dispositivo compatible con WebGPU. La velocidad de procesamiento puede variar según el hardware y el tamaño de la imagen.")
    ),
    s("8. ¿Qué tipos de imágenes ofrecen mejores resultados?",
      p("Por lo general, es más fácil eliminar el fondo cuando el sujeto tiene bordes definidos y buen contraste con el entorno. Las imágenes bien iluminadas y con un sujeto claramente distinguible suelen proporcionar información visual más útil al modelo."),
      l(
        ["**Límites claros del sujeto:** Los objetos fáciles de distinguir del fondo pueden segmentarse mejor."],
        ["**Buena iluminación:** Una iluminación uniforme puede ayudar a conservar los detalles visibles."],
        ["**Calidad de imagen suficiente:** Las imágenes nítidas pueden ofrecer bordes más claros que las fotografías borrosas o muy comprimidas."]
      ),
      p("El cabello fino, los objetos transparentes, el desenfoque por movimiento, las sombras suaves, los bordes complejos y las escenas con poco contraste pueden resultar difíciles. Los resultados de la IA no siempre son perfectos, así que revisa la imagen antes de utilizarla en un diseño o publicación final.")
    ),
    s("9. ¿Por qué elegir FoxiFile como removedor de fondos online?",
      p("FoxiFile ofrece un flujo de trabajo en el navegador para eliminar fondos de imágenes y descargar resultados transparentes."),
      l(
        ["**Segmentación con IA:** Identifica el sujeto y crea una máscara del fondo."],
        ["**Procesamiento local de imágenes:** Tus archivos se procesan en el navegador en lugar de subirse a un servicio de eliminación de fondos."],
        ["**Resultado PNG transparente:** Descarga imágenes con canal alfa."],
        ["**Dimensiones originales:** La imagen exportada conserva el ancho y el alto originales."],
        ["**Espacio de trabajo para varias imágenes:** Añade varias fotos y procésalas individualmente."],
        ["**Descarga ZIP:** Reúne los resultados completados en un solo archivo."],
        ["**Sin instalar programas de escritorio:** Utiliza la herramienta desde un navegador compatible con WebGPU."]
      )
    ),
    s("10. Elimina fondos de imágenes con FoxiFile",
      p("Tanto si preparas fotos de productos como si creas gráficos para presentaciones o necesitas adaptar un sujeto a un nuevo diseño, FoxiFile te ofrece una forma sencilla de crear imágenes PNG transparentes en tu navegador."),
      p("Añade tus imágenes, procésalas una por una, revisa los resultados y descarga los archivos PNG que necesites."),
      p("Empieza a utilizar la ", a("herramienta para eliminar fondos de FoxiFile", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Puedo eliminar el fondo de una imagen sin subirla?",
      answer: ["Sí. El procesamiento de la imagen se realiza localmente en tu navegador y el archivo que seleccionas no se sube a un servicio remoto de eliminación de fondos. El navegador sí descarga el modelo y los recursos de ejecución que necesita la herramienta."]
    },
    {
      question: "¿La herramienta crea un fondo transparente?",
      answer: ["Sí. El resultado se exporta como PNG con un canal alfa, por lo que las zonas transparentes siguen siéndolo en aplicaciones y formatos compatibles con la transparencia PNG."]
    },
    {
      question: "¿Puedo eliminar los fondos de varias imágenes?",
      answer: ["Sí. Puedes añadir varias imágenes al espacio de trabajo y procesar cada una individualmente. Los resultados completados se pueden descargar por separado o reunir en un archivo ZIP."]
    },
    {
      question: "¿El resultado conserva las dimensiones originales de la imagen?",
      answer: ["Sí. La máscara del primer plano se adapta a las dimensiones de la imagen original y se aplica sobre ella. El PNG exportado conserva el ancho y el alto originales."]
    },
    {
      question: "¿Por qué no se inicia el removedor de fondos en mi navegador?",
      answer: ["La herramienta requiere WebGPU mediante ONNX Runtime Web. Si tu navegador o dispositivo no es compatible con WebGPU, no se puede iniciar la eliminación del fondo. Actualmente, esta función no ofrece una alternativa mediante WASM o CPU."]
    },
    {
      question: "¿La IA elimina todos los fondos perfectamente?",
      answer: ["No. Los resultados dependen de la imagen. Los límites claros del sujeto y una buena iluminación pueden ayudar, mientras que el cabello fino, los objetos transparentes, el desenfoque, las sombras y las escenas con poco contraste pueden ser más difíciles. Revisa el resultado antes de utilizarlo."]
    }
  ],
  relatedTool: {
    label: "Eliminar fondo",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticleEs;