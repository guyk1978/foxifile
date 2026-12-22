import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertire MP4 in GIF",
    "intro":  "Crea GIF animati dai video MP4 direttamente nel browser. Scegli la clip, la frequenza dei fotogrammi e la larghezza di output.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Il convertitore utilizza FFmpeg WebAssembly nel browser. Prima crea una tavolozza di colori ottimizzata e poi la usa per codificare il GIF."
                                        ],
                         "heading":  "Come funziona"
                     },
                     {
                         "heading":  "Personalizza il GIF",
                         "bullets":  [
                                         "Scegli il tempo di inizio e la durata della clip.",
                                         "Seleziona 10, 15 o 20 fotogrammi al secondo.",
                                         "Scegli una larghezza di output di 320, 480 o 640 pixel."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Puoi aggiungere più video. Vengono elaborati uno alla volta e i GIF creati correttamente vengono raccolti in un file ZIP."
                                        ],
                         "heading":  "Più file"
                     },
                     {
                         "paragraphs":  [
                                            "I file vengono elaborati localmente nel browser e non vengono caricati. Ogni file può avere una dimensione massima di 250 MB. Il browser deve supportare Web Workers e WebAssembly."
                                        ],
                         "heading":  "Privacy e requisiti"
                     }
                 ]
};

export default content;
