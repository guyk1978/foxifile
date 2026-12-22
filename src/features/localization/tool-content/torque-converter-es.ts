import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de par",
  intro: "Convierte valores de par entre unidades métricas, imperiales y gravitatorias. La conversión se actualiza en ambas direcciones y tus conversiones guardadas y tu historial reciente permanecen en el navegador.",
  sections: [
    {
      heading: "¿Qué es el par?",
      paragraphs: [
        "El par describe el efecto de giro de una fuerza alrededor de un eje o punto de apoyo. Depende de la fuerza aplicada y de la distancia perpendicular desde el eje hasta la línea de acción de la fuerza."
      ]
    },
    {
      heading: "Cómo convertir unidades de par",
      paragraphs: [
        "Introduce un valor en cualquiera de los campos y selecciona las unidades de origen y destino. El otro campo se actualizará automáticamente. También puedes intercambiar las unidades para invertir la conversión.",
        "El cálculo utiliza el factor de cada unidad con respecto al newton metro, lo que permite obtener resultados coherentes entre todas las unidades compatibles."
      ],
      bullets: [
        "Newton metro (Nm)",
        "Kilonewton metro (kNm)",
        "Libra-pie (lb-ft)",
        "Libra-pulgada (lb-in)",
        "Kilogramo-fuerza metro (kgf·m)"
      ]
    },
    {
      heading: "Funciones útiles",
      bullets: [
        "Edita cualquiera de los valores para convertir en directo en ambas direcciones.",
        "Busca unidades y fíltralas por categoría.",
        "Copia el valor convertido o la expresión de conversión.",
        "Guarda conversiones con un nombre y color personalizados.",
        "Cambia el nombre o el color, o elimina conversiones guardadas.",
        "Consulta las conversiones recientes."
      ]
    },
    {
      heading: "¿Para quién es este conversor?",
      paragraphs: [
        "Es útil para ingenieros, mecánicos, estudiantes y técnicos que trabajan con sistemas giratorios, elementos de fijación, motores, herramientas o especificaciones mecánicas."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Las conversiones y los elementos guardados se gestionan en tu navegador. Tus valores no se cargan a ningún servidor."
      ]
    }
  ]
};

export default content;