import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Contador de palavras",
    "intro":  "Analise textos com contagem de palavras e caracteres, estatísticas de frases e parágrafos e estimativas de tempo de leitura e fala.",
    "sections":  [
                     {
                         "heading":  "O que pode medir",
                         "bullets":  [
                                         "Palavras e caracteres, com e sem espaços.",
                                         "Frases, parágrafos e linhas.",
                                         "Tempo estimado de leitura e fala.",
                                         "Média de palavras por frase e comprimento médio das palavras."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Digite ou cole o texto no editor. As estatísticas são atualizadas automaticamente.",
                                            "Use Colar para adicionar texto da área de transferência, Copiar para copiar o texto atual ou Limpar para esvaziar o editor."
                                        ],
                         "heading":  "Como usar a ferramenta"
                     },
                     {
                         "paragraphs":  [
                                            "Os tempos são estimativas baseadas no tamanho do texto e nas velocidades médias configuradas. O tempo real varia conforme cada pessoa."
                                        ],
                         "heading":  "Entender as estimativas"
                     },
                     {
                         "paragraphs":  [
                                            "A análise é realizada no navegador. O texto não é enviado para um servidor."
                                        ],
                         "heading":  "Privacidade"
                     }
                 ]
};

export default content;
