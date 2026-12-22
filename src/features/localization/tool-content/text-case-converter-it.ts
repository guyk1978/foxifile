import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore maiuscole e minuscole",
    "intro":  "Converti il testo tra gli stili di maiuscole e minuscole più comuni e i formati di denominazione usati nella programmazione. Scegli uno stile e il risultato si aggiornerà automaticamente.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Lo strumento supporta MAIUSCOLO, minuscolo, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case e CONSTANT_CASE."
                                        ],
                         "heading":  "Formati disponibili"
                     },
                     {
                         "heading":  "Come usare il convertitore",
                         "bullets":  [
                                         "Scrivi o incolla il testo nell\u0027area di input.",
                                         "Seleziona il formato desiderato dall\u0027elenco.",
                                         "Controlla il risultato nell\u0027area di output.",
                                         "Copia il risultato oppure cancella il testo per ricominciare."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Le conversioni tra maiuscole e minuscole modificano la capitalizzazione mantenendo, quando possibile, la struttura originale del testo. I formati per i nomi dividono il testo in parole e le uniscono con le maiuscole o i separatori previsti."
                                        ],
                         "heading":  "Come funzionano le conversioni"
                     },
                     {
                         "paragraphs":  [
                                            "Il testo viene elaborato localmente nel browser e non viene caricato su un server."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
