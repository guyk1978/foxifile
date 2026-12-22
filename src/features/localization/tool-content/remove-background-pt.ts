import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Removedor de fundo com IA",
    "intro":  "Remova o fundo de imagens com uma ferramenta baseada em inteligência artificial que funciona no navegador. Compare a imagem original com o resultado transparente e baixe o PNG final.",
    "sections":  [
                     {
                         "heading":  "O que esta ferramenta faz?",
                         "paragraphs":  [
                                            "A ferramenta usa um modelo de IA para identificar o assunto principal de uma imagem e tornar o fundo ao redor transparente. O resultado é uma imagem PNG com transparência que mantém as dimensões originais."
                                        ]
                     },
                     {
                         "heading":  "Para quem é indicada?",
                         "paragraphs":  [
                                            "É útil para preparar fotos de produtos, retratos, gráficos e outras imagens para apresentações, sites, lojas virtuais, documentos e projetos criativos que precisam de um fundo transparente."
                                        ]
                     },
                     {
                         "heading":  "Como usar?",
                         "bullets":  [
                                         "Selecione ou arraste uma ou mais imagens para a área de envio.",
                                         "Escolha uma imagem da galeria para trabalhar nela.",
                                         "Selecione Remover fundo para iniciar o processamento com IA dessa imagem.",
                                         "Compare a imagem original com o resultado de fundo transparente.",
                                         "Baixe o PNG final ou todas as imagens concluídas em um arquivo ZIP."
                                     ]
                     },
                     {
                         "heading":  "Quais formatos e opções são compatíveis?",
                         "bullets":  [
                                         "Entrada: formatos de imagem que o navegador consegue decodificar. A área de envio aceita arquivos de imagem e extensões HEIC/HEIF, mas a decodificação depende do navegador.",
                                         "Saída: PNG com fundo transparente.",
                                         "O resultado mantém as dimensões originais da imagem.",
                                         "É possível adicionar várias imagens à galeria, mas a remoção do fundo é iniciada separadamente para cada imagem.",
                                         "As imagens concluídas podem ser baixadas individualmente ou juntas em um arquivo ZIP.",
                                         "O modelo de IA exige suporte a WebGPU no navegador. Não há fallback automático para WASM."
                                     ]
                     },
                     {
                         "heading":  "O que acontece com seus arquivos?",
                         "paragraphs":  [
                                            "O processamento ocorre localmente no navegador usando um modelo de IA e WebGPU. Suas imagens não são enviadas ao nosso servidor. O modelo analisa uma representação de 512 × 512 e aplica a máscara de transparência estimada às dimensões originais da imagem. Os resultados podem variar conforme a imagem."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Leia o guia: Como remover o fundo de uma imagem online",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
