import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Adicionar números de página a um PDF",
    "intro":  "Adicione números de página claros e consistentes a todas as páginas de um PDF diretamente no navegador. Escolha a posição, personalize o formato e a aparência e confira a pré-visualização antes de guardar.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "A ferramenta adiciona um número a cada página de um documento PDF. Pode escolher a posição, o formato, o número inicial, o tamanho da fonte e a cor."
                                        ],
                         "heading":  "O que faz a ferramenta de adicionar números de página?"
                     },
                     {
                         "paragraphs":  [
                                            "É útil para preparar relatórios, materiais de estudo, manuais, propostas, contratos e outros documentos que ficam mais fáceis de consultar quando as páginas estão numeradas."
                                        ],
                         "heading":  "Para quem é esta ferramenta?"
                     },
                     {
                         "heading":  "Como adicionar números de página?",
                         "bullets":  [
                                         "Selecione um PDF ou arraste-o para a área de carregamento.",
                                         "Escolha uma das seis posições: em cima ou em baixo, à esquerda, ao centro ou à direita.",
                                         "Selecione um formato de numeração e defina o número inicial.",
                                         "Ajuste o tamanho da fonte e a cor.",
                                         "Confira a pré-visualização e use os controlos de navegação para verificar outras páginas.",
                                         "Aplique a numeração e guarde o novo PDF."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Estão disponíveis quatro formatos: apenas o número (1), Page N, N of total e Page N of total. O número inicial pode ser qualquer número inteiro igual ou superior a 1.",
                                            "O tamanho da fonte pode ser ajustado entre 8 e 36, e pode escolher a cor dos números. As posições disponíveis são inferior esquerda, inferior centro, inferior direita, superior esquerda, superior centro e superior direita.",
                                            "A pré-visualização é atualizada quando altera as definições. Pode navegar entre páginas para verificar o resultado. A numeração é aplicada a todas as páginas do documento; não é possível selecionar um intervalo de páginas."
                                        ],
                         "heading":  "Formatos de numeração e aparência"
                     },
                     {
                         "paragraphs":  [
                                            "O PDF é processado localmente no navegador e não é enviado para um servidor. O documento numerado é guardado como um novo PDF, enquanto o ficheiro original permanece inalterado."
                                        ],
                         "heading":  "Os seus ficheiros e a privacidade"
                     }
                 ]
};

export default content;
