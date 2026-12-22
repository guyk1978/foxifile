import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Firmar PDF en línea",
  intro: "Añade tu firma manuscrita a páginas PDF. Dibuja una firma, elige su color, colócala donde quieras, ajusta su tamaño y rotación y descarga un nuevo PDF.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para firmar PDF?",
      paragraphs: [
        "Esta herramienta te permite dibujar una firma manuscrita directamente en el navegador y colocarla en las páginas de un PDF. Puedes mover, cambiar el tamaño y girar cada firma antes de crear el nuevo documento.",
        "La firma se incorpora al documento como una imagen. La herramienta no crea una firma digital basada en certificados, no verifica tu identidad ni proporciona autenticación criptográfica del documento."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas añadir una firma manuscrita visual a un PDF sin imprimir el documento para firmarlo a mano."
      ],
      bullets: [
        "Personas que firman formularios y documentos que admiten una firma manuscrita insertada.",
        "Profesionales que desean añadir una firma visual a informes, cartas o documentos comerciales.",
        "Cualquier persona que quiera colocar firmas en páginas concretas de un PDF."
      ]
    },
    {
      heading: "Cómo firmar un PDF",
      paragraphs: [
        "Sube un PDF, dibuja tu firma y colócala en la página. Comprueba su posición y aspecto y descarga una nueva copia firmada."
      ],
      bullets: [
        "Sube un archivo PDF para abrir el documento y mostrar la vista previa de sus páginas.",
        "Dibuja tu firma en el área de dibujo. Puedes ampliar esa área, elegir un color o borrar el dibujo para empezar de nuevo.",
        "Selecciona Añadir firma a la página para colocarla en la página que se muestra.",
        "Arrastra una firma colocada para cambiar su posición. Usa el control de tamaño para ajustar su anchura y el control de rotación para girarla.",
        "Navega entre las páginas para añadir firmas en otras. Puedes colocar más de una firma en una misma página.",
        "Selecciona Descargar PDF firmado para crear y descargar un archivo nuevo cuyo nombre termina en -signed.pdf."
      ]
    },
    {
      heading: "Opciones de firma y archivos compatibles",
      paragraphs: [
        "La herramienta admite un archivo PDF a la vez. Las firmas se dibujan a mano en un lienzo; puedes elegir su color, ampliar el área de dibujo y borrar el dibujo.",
        "Cada firma colocada se puede mover, cambiar de tamaño entre el 15 % y el 65 % del ancho de la vista previa de la página y girar entre -180 y 180 grados. También puedes eliminar la firma seleccionada y añadir varias firmas en distintas páginas.",
        "La firma se integra en el PDF como una imagen PNG. No se admiten firmas digitales basadas en certificados, verificación de identidad ni firma criptográfica."
      ]
    },
    {
      heading: "Tu privacidad es lo primero",
      paragraphs: [
        "Tu PDF se lee y procesa localmente en el navegador. El documento no se carga en el servidor de FoxiFile para firmarlo.",
        "El archivo original permanece sin cambios. Se crea un PDF firmado independiente que puedes descargar y guardar en tu dispositivo."
      ]
    }
  ]
};

export default content;