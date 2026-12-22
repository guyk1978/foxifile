import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Dividir archivos PDF",
  intro: "Divide un documento PDF en varios archivos PDF más pequeños directamente en tu navegador. Selecciona páginas individuales o rangos de páginas y descarga todos los archivos resultantes juntos en un archivo ZIP.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para dividir PDF?",
      paragraphs: [
        "La herramienta divide un documento PDF en archivos separados según los grupos de páginas que indiques. Cada grupo separado por una coma crea un archivo PDF independiente con las páginas seleccionadas."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas separar capítulos, formularios, facturas, secciones concretas o páginas individuales de un PDF extenso sin crear cada documento manualmente."
      ]
    },
    {
      heading: "¿Cómo se divide un PDF?",
      bullets: [
        "Selecciona o arrastra un archivo PDF al área de carga.",
        "Introduce los números de página o los rangos que quieras extraer, separando los grupos con comas.",
        "Puedes indicar una página individual, como 5, o un rango, como 2-6.",
        "Combina varios grupos, por ejemplo: 1-3, 5, 8-10.",
        "Inicia la división y descarga el archivo ZIP."
      ]
    },
    {
      heading: "Rangos de páginas y archivos resultantes",
      paragraphs: [
        "Cada grupo separado por una coma se convierte en un PDF independiente. Por ejemplo, al introducir 1-3, 5, 8-10 se crean tres archivos: uno con las páginas 1 a 3, otro con la página 5 y otro con las páginas 8 a 10.",
        "La herramienta comprueba que los rangos sean válidos y no superen el número de páginas del documento. Los PDF generados se incluyen en un único archivo ZIP cuyo nombre se basa en el archivo original y termina en -split.zip."
      ]
    },
    {
      heading: "Tus archivos y privacidad",
      paragraphs: [
        "Tu PDF se procesa localmente en el navegador y no se carga en ningún servidor. La división se realiza en tu dispositivo y puedes guardar directamente el archivo ZIP resultante."
      ]
    }
  ]
};

export default content;