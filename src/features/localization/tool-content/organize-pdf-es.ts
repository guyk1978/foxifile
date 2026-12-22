import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Cómo organizar páginas de un PDF",
  intro: "Reordena las páginas de un PDF, gira las que tengan una orientación incorrecta y elimina las que no necesites. Previsualiza los cambios y guarda un nuevo PDF organizado.",
  sections: [
    {
      heading: "¿Qué hace la herramienta Organizar PDF?",
      paragraphs: [
        "La herramienta permite cambiar el orden de las páginas de un documento, girar páginas individuales y eliminar las que sobren. Puedes revisar las miniaturas y abrir una vista previa ampliada antes de guardar.",
        "La herramienta crea un nuevo PDF con el orden y las rotaciones que hayas seleccionado. El archivo original no se sobrescribe."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando las páginas escaneadas están desordenadas, algunas aparecen de lado o el documento contiene páginas que ya no necesitas. Puedes utilizarla para organizar informes, formularios, materiales de estudio y documentos escaneados."
      ]
    },
    {
      heading: "¿Cómo se utiliza?",
      bullets: [
        "Sube un archivo PDF.",
        "Arrastra las miniaturas para cambiar el orden o utiliza los controles de flecha.",
        "Gira las páginas individuales que necesiten otra orientación.",
        "Elimina las páginas que no quieras incluir en el documento final.",
        "Abre la vista previa ampliada para revisar una página y ajustar el zoom.",
        "Guarda el PDF organizado para crear y descargar un archivo nuevo."
      ]
    },
    {
      heading: "¿Qué formatos y opciones admite?",
      paragraphs: [
        "La herramienta trabaja con un documento PDF cada vez. Permite reordenar, girar, eliminar y previsualizar sus páginas. El documento guardado conserva el orden y las rotaciones seleccionados."
      ]
    },
    {
      heading: "¿Qué ocurre con tu archivo?",
      paragraphs: [
        "El PDF se procesa localmente en tu navegador. El archivo no se sube a nuestro servidor. El resultado se genera en el navegador y se descarga en tu dispositivo."
      ]
    }
  ]
};

export default content;