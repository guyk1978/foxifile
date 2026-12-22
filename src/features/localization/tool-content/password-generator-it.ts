import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crea una password sicura nel browser",
  intro: "Genera una password casuale e scegli la lunghezza e i tipi di caratteri. La generazione avviene localmente nel browser, senza inviare la password a un server.",
  sections: [
    { heading: "Cosa fa il generatore di password?", paragraphs: ["Lo strumento crea una password casuale usando i gruppi selezionati. Puoi combinare lettere maiuscole, minuscole, numeri e simboli, quindi copiare il risultato."] },
    { heading: "A chi è rivolto?", paragraphs: ["È utile per creare un nuovo account, sostituire una password debole o riutilizzata oppure generare una password diversa per un sito o un'app."] },
    { heading: "Come si usa?", bullets: ["Scegli una lunghezza da 8 a 64 caratteri.", "Seleziona almeno un gruppo: maiuscole, minuscole, numeri o simboli.", "Se vuoi, escludi i caratteri facili da confondere, come O, 0, l e 1.", "Genera la password e usa il pulsante per copiarla."] },
    { heading: "Casualità e robustezza", paragraphs: ["Il generatore usa l'API crittografica del browser, con selezione non distorta e mescolamento sicuro. L'indicatore stima l'entropia in base alla lunghezza e all'insieme di caratteri scelto. È una stima teorica, non una verifica né una garanzia di sicurezza."] },
    { heading: "File e privacy", paragraphs: ["Non serve alcun file. La password viene generata localmente nel browser e non viene caricata sui server FoxiFile. La copia richiede l'accesso agli appunti. Conserva la password in un luogo sicuro e non condividerla."] }
  ],
  articleLink: { label: "Scopri come creare una password sicura", href: "/articles/password-generator-without-uploading/" }
};

export default content;