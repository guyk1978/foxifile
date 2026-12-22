import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di frequenza",
  intro: "Converti i valori di frequenza tra hertz, kilohertz, megahertz, gigahertz, terahertz e giri al minuto. Il risultato si aggiorna immediatamente quando inserisci un valore o cambi unità.",
  sections: [
    {
      heading: "A cosa serve il convertitore di frequenza",
      paragraphs: [
        "La frequenza misura quante volte si verifica un evento ripetitivo in un secondo. Questo strumento converte tra le comuni unità SI, le unità ad alta frequenza usate nelle comunicazioni radio e la velocità di rotazione espressa in giri al minuto (RPM)."
      ],
      bullets: [
        "Hertz (Hz) e kilohertz (kHz)",
        "Megahertz (MHz), gigahertz (GHz) e terahertz (THz)",
        "Giri al minuto (RPM)"
      ]
    },
    {
      heading: "Come convertire la frequenza",
      paragraphs: [
        "Inserisci un numero non negativo, scegli l'unità di partenza e quella di destinazione: il valore convertito apparirà automaticamente. Puoi anche modificare direttamente il risultato, scambiare le unità o cercare e filtrare l'elenco."
      ],
      bullets: [
        "1 kHz = 1.000 Hz",
        "1 MHz = 1.000.000 Hz",
        "1 GHz = 1.000.000.000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "Capire RPM e hertz",
      paragraphs: [
        "RPM indica le rotazioni complete al minuto, mentre hertz indica i cicli al secondo. Una rotazione al minuto equivale a 1/60 di ciclo al secondo. Questa conversione presuppone un ciclo per rotazione."
      ]
    },
    {
      heading: "Salvare le conversioni e la cronologia recente",
      paragraphs: [
        "Salva le conversioni usate spesso con un nome e un colore personalizzati. Puoi ricaricarle, rinominarle, cambiarne il colore o eliminarle. Puoi anche recuperare i calcoli recenti."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Le conversioni vengono calcolate localmente nel browser. Le conversioni salvate e la cronologia rimangono nel browser e non vengono caricate su un server."
      ]
    }
  ]
};

export default content;