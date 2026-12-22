import type { ToolContent } from "./types";

export default {
    "title":  "Sobre o ampliador de imagens",
    "intro":  "Aumente imagens em 4 vezes com um modelo de IA executado diretamente no navegador. O processamento é local e você pode escolher o formato de saída.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Leia o guia completo para ampliar imagens"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "A ferramenta multiplica por quatro a largura e a altura de uma imagem usando um modelo de inteligência artificial. A imagem é processada em partes menores para lidar com dimensões maiores."
                                        ],
                         "heading":  "O que o ampliador de imagens faz?"
                     },
                     {
                         "paragraphs":  [
                                            "É útil quando você precisa de uma versão maior de uma foto, arte ou outra imagem para um projeto, apresentação, site ou uso pessoal. O resultado depende da imagem original e do modelo; a ampliação não garante a recuperação de detalhes que não existiam na imagem."
                                        ],
                         "heading":  "Para quem esta ferramenta é indicada?"
                     },
                     {
                         "heading":  "Como ampliar uma imagem",
                         "bullets":  [
                                         "Selecione ou arraste um ou mais arquivos de imagem para a área de envio.",
                                         "Escolha PNG, WebP ou JPEG para cada resultado.",
                                         "Inicie o processo e acompanhe o progresso.",
                                         "Visualize o resultado e baixe imagens individualmente ou todo o lote em um arquivo ZIP."
                                     ]
                     },
                     {
                         "heading":  "Formatos e opções compatíveis",
                         "bullets":  [
                                         "Entrada: formatos de imagem compatíveis com o navegador, além de HEIC e HEIF, convertidos para PNG antes do processamento.",
                                         "Saída: PNG, WebP ou JPEG. PNG e WebP preservam a transparência; áreas transparentes em JPEG recebem fundo branco.",
                                         "O fator de ampliação é fixo: 4×.",
                                         "A imagem de saída é limitada a 24 milhões de pixels e 32.767 pixels por dimensão."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "As imagens são processadas localmente no navegador e não são enviadas aos nossos servidores. O modelo de IA e os recursos necessários são carregados pelo navegador a partir da FoxiFile. Os arquivos originais permanecem no seu dispositivo."
                                        ],
                         "heading":  "Sua privacidade em primeiro lugar"
                     }
                 ]
} satisfies ToolContent;