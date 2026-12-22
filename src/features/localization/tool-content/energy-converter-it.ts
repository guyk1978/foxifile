import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Convertitore di energia",
intro: "Converti i valori energetici tra joule, calorie, wattora, chilowattora e BTU. I risultati si aggiornano immediatamente nel browser.",
sections: [{
bullets: ["Joule (J) e kilojoule (kJ)", "Caloria (cal) e kilocaloria (kcal)", "Wattora (Wh) e kilowattora (kWh)", "British thermal unit (BTU)"],
paragraphs: ["Converti sette unità di energia nelle categorie metrica e SI, termica ed elettrica."],
heading: "Unità disponibili"
}, {
paragraphs: ["Inserisci un valore, scegli le unità di origine e destinazione e visualizza il risultato. Scambia le unità per invertire la conversione. Puoi copiare il risultato o l’espressione di conversione."],
heading: "Come usare il convertitore"
}, {
paragraphs: ["Salva le conversioni utili con un nome e un colore personalizzati. Puoi rinominarle, cambiarne il colore, eliminarle e consultare le conversioni recenti."],
heading: "Salvare le conversioni"
}, {
paragraphs: ["I calcoli vengono eseguiti nel browser. Le conversioni salvate e la cronologia restano nella memoria locale del browser e non vengono caricate."],
heading: "Privacy"
}]
};

export default content;