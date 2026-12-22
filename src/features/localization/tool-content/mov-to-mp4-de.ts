import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "MOV online in MP4 umwandeln",
  intro: "Wandle QuickTime-MOV-Videos direkt im Browser in MP4 um. Verarbeite Videos einzeln oder stapelweise, ohne Neukodierung, sofern die ursprünglichen Streams kompatibel sind.",
  sections: [
    {
      heading: "MOV-Videos in MP4 umwandeln",
      paragraphs: [
        "Der Konverter verwendet FFmpeg WebAssembly, um die ursprünglichen Video- und Audiostreams in einen MP4-Container zu kopieren. Da die Streams kopiert und nicht neu kodiert werden, kann die Umwandlung schneller sein und verringert ihre Qualität nicht absichtlich.",
        "Nicht jeder von MOV unterstützte Codec ist mit MP4 kompatibel. Dateien mit inkompatiblen Streams können möglicherweise nicht umgewandelt werden."
      ]
    },
    {
      heading: "So wandelst du MOV in MP4 um",
      bullets: [
        "Lade eine oder mehrere MOV-Dateien hoch.",
        "Wähle bei Bedarf ein Video für die Vorschau aus.",
        "Wandle ein Video einzeln um oder starte die Stapelverarbeitung.",
        "Lade jede MP4-Datei einzeln oder nach der Stapelverarbeitung ein ZIP-Archiv herunter."
      ]
    },
    {
      heading: "Dateigrenzen und Kompatibilität",
      paragraphs: [
        "Jede Eingabedatei darf bis zu 250 MB groß sein. Die Umwandlung erfordert einen Browser mit Unterstützung für Web Workers und WebAssembly. Das Ergebnis hängt davon ab, ob die ursprünglichen Video- und Audiocodecs im MP4-Container unterstützt werden."
      ]
    },
    {
      heading: "Stapelverarbeitung",
      paragraphs: [
        "Die Videos werden nacheinander verarbeitet. Erfolgreich umgewandelte Dateien werden bei einer gemeinsamen Stapelverarbeitung in einem ZIP-Archiv gesammelt. Fehler werden für jede Datei einzeln angezeigt."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Deine Dateien werden lokal im Browser verarbeitet und nicht hochgeladen. FFmpeg läuft mithilfe von WebAssembly direkt im Browser."
      ]
    }
  ]
};

export default content;
