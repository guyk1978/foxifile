import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de ángulos",
  intro: "Convierte ángulos entre grados, radianes, gradianes, minutos de arco, segundos de arco y revoluciones. Edita cualquiera de los valores para obtener una conversión instantánea y guarda conversiones en tu navegador.",
  sections: [
    {
      heading: "Comprender las unidades angulares",
      paragraphs: [
        "Un ángulo describe la cantidad de rotación entre dos direcciones. Los grados y radianes se utilizan ampliamente en matemáticas, ciencia e ingeniería. Los gradianes dividen una vuelta completa en 400 partes.",
        "Los minutos y segundos de arco son subdivisiones más pequeñas del grado. Un grado contiene 60 minutos de arco o 3.600 segundos de arco. Una revolución representa una vuelta completa."
      ]
    },
    {
      heading: "Cómo convertir ángulos",
      paragraphs: [
        "Introduce un valor en cualquiera de los campos y selecciona las unidades de origen y destino. El otro valor se actualiza automáticamente. Puedes intercambiar las unidades para invertir la conversión.",
        "El conversor admite seis unidades: grado, radián, gradian, minuto de arco, segundo de arco y revolución. También admite ángulos positivos y negativos."
      ],
      bullets: [
        "360 grados = 2π radianes",
        "360 grados = 400 gradianes",
        "360 grados = 1 revolución",
        "1 grado = 60 minutos de arco",
        "1 grado = 3.600 segundos de arco"
      ]
    },
    {
      heading: "Funciones útiles",
      bullets: [
        "Editar cualquiera de los valores para una conversión bidireccional instantánea.",
        "Buscar unidades y filtrarlas por categoría.",
        "Intercambiar las unidades seleccionadas.",
        "Copiar el valor convertido o la expresión de conversión.",
        "Guardar conversiones con un nombre y color personalizados.",
        "Renombrar, cambiar el color o eliminar conversiones guardadas.",
        "Consultar el historial reciente."
      ]
    },
    {
      heading: "¿Para quién es este conversor?",
      paragraphs: [
        "Es útil para estudiantes, docentes, ingenieros, diseñadores, científicos y cualquier persona que trabaje con geometría, navegación, rotación o medidas angulares."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Las conversiones, los elementos guardados y el historial se procesan localmente en el navegador. Los valores no se suben a ningún servidor."
      ]
    }
  ]
};

export default content;