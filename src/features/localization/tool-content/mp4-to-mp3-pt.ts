import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Converter MP4 para MP3 online",
    "intro":  "Extraia o áudio de vídeos MP4 e salve-o como arquivo MP3. Converta vídeos individualmente ou processe vários arquivos diretamente no navegador.",
    "sections":  [
                     {
                         "heading":  "Extrair áudio de vídeos MP4",
                         "paragraphs":  [
                                            "O conversor utiliza FFmpeg WebAssembly para extrair a primeira faixa de áudio de um vídeo MP4 e codificá-la como MP3. Vídeos sem uma faixa de áudio compatível não podem ser convertidos."
                                        ]
                     },
                     {
                         "heading":  "Como converter MP4 para MP3",
                         "bullets":  [
                                         "Envie um ou mais vídeos MP4.",
                                         "Visualize o vídeo selecionado, se necessário.",
                                         "Converta um vídeo individualmente ou escolha converter todos os vídeos.",
                                         "Baixe cada arquivo MP3 ou um arquivo ZIP ao converter vários vídeos juntos."
                                     ]
                     },
                     {
                         "heading":  "Qualidade de áudio e limites",
                         "paragraphs":  [
                                            "A codificação MP3 utiliza a configuração de qualidade do conversor. Cada arquivo MP4 pode ter até 250 MB. A conversão requer um navegador compatível com Web Workers e WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Conversão em lote",
                         "paragraphs":  [
                                            "Vários vídeos são convertidos em sequência. Ao processar mais de um vídeo junto, os arquivos MP3 convertidos com sucesso são reunidos em um arquivo ZIP. Os erros são informados individualmente."
                                        ]
                     },
                     {
                         "heading":  "Privacidade",
                         "paragraphs":  [
                                            "Seus arquivos são processados localmente no navegador e não são enviados para um servidor. O mecanismo de conversão funciona no navegador usando WebAssembly."
                                        ]
                     }
                 ]
};

export default content;
