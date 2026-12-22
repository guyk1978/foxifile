import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Recortar páginas PDF en línea",
  intro: "Recorta páginas PDF ajustando los márgenes o seleccionando un área personalizada. Aplica el mismo recorte a todas las páginas o elige un intervalo específico y descarga un nuevo PDF.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para recortar PDF?",
      paragraphs: [
        "Esta herramienta permite cambiar el área visible de las páginas de un PDF. Puedes eliminar márgenes innecesarios o definir un área rectangular personalizada para controlar qué parte de cada página se muestra.",
        "El recorte cambia los límites de visualización de la página. No garantiza que el contenido situado fuera del área visible se elimine permanentemente del archivo PDF."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando las páginas PDF tienen márgenes demasiado amplios, cuando quieres encuadrar el contenido de forma más precisa o cuando necesitas una presentación visual más uniforme."
      ],
      bullets: [
        "Estudiantes que preparan apuntes, folletos y materiales de estudio.",
        "Profesionales que ajustan el diseño de informes y documentos.",
        "Cualquier persona que quiera reducir los márgenes visibles o centrarse en un área concreta de las páginas PDF."
      ]
    },
    {
      heading: "Cómo recortar un PDF",
      paragraphs: [
        "Sube un PDF para cargar el documento y mostrar una vista previa de la primera página. Elige un método de recorte, selecciona las páginas que quieres modificar y descarga el PDF recortado."
      ],
      bullets: [
        "Selecciona Recortar márgenes para introducir valores independientes para los márgenes superior, inferior, izquierdo y derecho, en milímetros.",
        "Selecciona Recorte libre para dibujar un área rectangular en la página. Arrastra dentro del área para moverla o utiliza el control de la esquina para cambiar su tamaño. Puedes restablecer la selección y dibujarla de nuevo.",
        "Aplica el recorte a todas las páginas o desactiva Todas las páginas e introduce un intervalo, por ejemplo: 1-3, 5, 8-10.",
        "Utiliza la vista previa de la primera página como referencia visual mientras ajustas el recorte. La vista previa no muestra un resultado independiente para cada página seleccionada.",
        "Selecciona Descargar PDF recortado para crear y guardar el nuevo archivo. El nombre del archivo descargado termina en -cropped.pdf."
      ]
    },
    {
      heading: "Opciones de recorte y archivos compatibles",
      paragraphs: [
        "La herramienta acepta un archivo PDF cada vez. El recorte por márgenes utiliza valores en milímetros para cada lado. El recorte libre permite dibujar, mover y cambiar el tamaño de una selección rectangular en la vista previa.",
        "Cuando se seleccionan varias páginas, se aplican los mismos valores de margen o la misma área relativa de recorte a todas ellas. No es posible configurar un área de recorte libre diferente para cada página.",
        "La herramienta actualiza el Crop Box de las páginas PDF en lugar de convertirlas en imágenes. El contenido situado fuera del área recortada puede permanecer en el PDF subyacente y seguir siendo accesible en algunos lectores o editores de PDF. No utilices el recorte visual como método seguro para eliminar información confidencial."
      ]
    },
    {
      heading: "Tu privacidad es lo primero",
      paragraphs: [
        "Tu PDF se lee y procesa localmente en tu navegador. El documento no se sube al servidor de FoxiFile para realizar el recorte.",
        "El archivo original permanece sin cambios. La herramienta crea un PDF recortado independiente que puedes descargar y guardar en tu dispositivo."
      ]
    }
  ]
};

export default content;