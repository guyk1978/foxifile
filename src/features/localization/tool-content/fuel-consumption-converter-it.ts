import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di consumo di carburante",
  intro: "Converti i valori di consumo ed efficienza del carburante tra unità metriche, statunitensi e britanniche. Modifica uno dei campi per ottenere una conversione immediata e conserva conversioni e cronologia nel browser.",
  sections: [
    {
      heading: "Capire il consumo e l'efficienza del carburante",
      paragraphs: [
        "Il consumo di carburante indica quanto carburante utilizza un veicolo su una determinata distanza. I litri per 100 chilometri (L/100 km) misurano la quantità necessaria per percorrere 100 chilometri. Un valore più basso indica una maggiore efficienza.",
        "L'efficienza del carburante indica la distanza percorsa con una determinata quantità di carburante. I chilometri per litro (km/L) e le miglia per gallone (MPG) seguono questo approccio, quindi valori più alti indicano una maggiore efficienza."
      ]
    },
    {
      heading: "Come convertire le unità",
      paragraphs: [
        "Inserisci un valore in uno dei campi e seleziona le unità di origine e destinazione. L'altro campo si aggiorna automaticamente. Puoi anche scambiare le unità per invertire la conversione.",
        "Il convertitore supporta litri per 100 chilometri, chilometri per litro, miglia per gallone statunitense e miglia per gallone imperiale britannico. I galloni statunitensi e imperiali hanno volumi diversi: scegli l'unità MPG corretta."
      ],
      bullets: [
        "Litri per 100 chilometri (L/100 km)",
        "Chilometri per litro (km/L)",
        "Miglia per gallone statunitense (MPG US)",
        "Miglia per gallone imperiale (MPG UK)"
      ]
    },
    {
      heading: "Funzioni utili",
      bullets: [
        "Modifica uno dei due valori per convertire in entrambe le direzioni.",
        "Cerca le unità e filtra per categoria metrica, statunitense o britannica.",
        "Scambia le unità selezionate.",
        "Copia il valore convertito o l'espressione di conversione.",
        "Salva le conversioni con un nome e un colore personalizzati.",
        "Rinomina, cambia colore o elimina le conversioni salvate.",
        "Consulta la cronologia delle conversioni recenti."
      ]
    },
    {
      heading: "A chi è rivolto questo convertitore?",
      paragraphs: [
        "È utile per conducenti, proprietari di veicoli, meccanici, viaggiatori e per chiunque confronti dati di efficienza, specifiche dei veicoli o consumi tra paesi."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Le conversioni, gli elementi salvati e la cronologia vengono gestiti nel browser tramite archiviazione locale. I tuoi valori non vengono caricati su un server."
      ]
    }
  ]
};

export default content;