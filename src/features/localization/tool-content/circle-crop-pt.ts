import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Recortar imagens em formato circular",
    "intro":  "Transforme imagens em PNGs circulares com cantos transparentes. Adicione uma ou mais imagens, ajuste a posição e o zoom e descarregue cada resultado ou um ficheiro ZIP.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Adicione uma imagem à área de trabalho. A imagem aparece numa pré-visualização circular; pode movê-la e ajustar o zoom até obter o enquadramento pretendido."
                                        ],
                         "heading":  "Como recortar uma imagem em círculo"
                     },
                     {
                         "heading":  "Ajustar a posição e o zoom",
                         "bullets":  [
                                         "Mova a imagem para centrar o motivo.",
                                         "Utilize o controlo de zoom para alterar o tamanho da imagem dentro do círculo.",
                                         "Reponha os ajustes quando quiser começar de novo."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "A área exterior ao círculo fica transparente. Descarregue o resultado em PNG ou processe várias imagens e descarregue-as em conjunto num ficheiro ZIP."
                                        ],
                         "heading":  "Descarregar um PNG transparente"
                     },
                     {
                         "paragraphs":  [
                                            "Os ficheiros são processados localmente no seu navegador e não são carregados. Pode adicionar várias imagens, incluindo ficheiros HEIC e HEIF compatíveis."
                                        ],
                         "heading":  "Processamento local e privado"
                     }
                 ]
};

export default content;
