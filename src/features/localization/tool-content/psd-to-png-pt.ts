import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de PSD para PNG",
    "intro":  "Converta arquivos PSD e PSB compatíveis em imagens PNG no navegador. O processamento ocorre localmente no dispositivo. A ferramenta exporta a imagem composta, não as camadas editáveis do Photoshop.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Envie um arquivo PSD ou PSB.",
                                         "Converta os dados de imagem composta compatíveis.",
                                         "Baixe o arquivo PNG."
                                     ],
                         "paragraphs":  [
                                            "Selecione um arquivo PSD ou PSB, inicie a conversão e baixe a imagem PNG resultante."
                                        ],
                         "heading":  "Como converter PSD para PNG"
                     },
                     {
                         "bullets":  [
                                         "Formatos: PSD e PSB.",
                                         "Modo de cor: somente RGB.",
                                         "Profundidade: 8 bits por canal.",
                                         "Tamanho máximo do arquivo: 50 MB.",
                                         "Tamanho máximo da imagem: 12 milhões de pixels."
                                     ],
                         "paragraphs":  [
                                            "São aceitos arquivos RGB de 8 bits por canal, arquivos de até 50 MB e imagens de até 12 milhões de pixels. Alguns arquivos podem conter dados ou recursos que não podem ser convertidos."
                                        ],
                         "heading":  "Arquivos compatíveis e limites"
                     },
                     {
                         "paragraphs":  [
                                            "O PNG é criado a partir dos dados disponíveis da imagem composta. As camadas não são preservadas como camadas editáveis e a ferramenta não oferece compatibilidade completa com o Photoshop. A transparência é mantida quando está presente na imagem compatível."
                                        ],
                         "heading":  "O que a conversão inclui"
                     }
                 ]
};

export default content;
