import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Converter M4A para MP3",
    "intro":  "Converta arquivos de áudio M4A para MP3 diretamente no navegador. Ouça o áudio original e o resultado convertido antes de baixar.",
    "sections":  [
                     {
                         "heading":  "Como funciona a conversão de M4A para MP3",
                         "paragraphs":  [
                                            "O conversor utiliza FFmpeg WebAssembly e o codificador MP3 para processar o áudio no navegador. Adicione um arquivo M4A, inicie a conversão e baixe o MP3 resultante."
                                        ]
                     },
                     {
                         "heading":  "Converter um ou vários arquivos",
                         "bullets":  [
                                         "Converta arquivos M4A individualmente e baixe cada MP3 separadamente.",
                                         "Vários arquivos são processados em sequência e os resultados concluídos com sucesso são reunidos em um arquivo ZIP.",
                                         "Ouça o áudio original e o MP3 convertido."
                                     ]
                     },
                     {
                         "heading":  "Tamanho máximo e requisitos do navegador",
                         "bullets":  [
                                         "Cada arquivo de entrada pode ter até 250 MB.",
                                         "O navegador precisa oferecer suporte a Web Workers e WebAssembly.",
                                         "O tempo de conversão depende do tamanho do arquivo, da duração do áudio e do desempenho do dispositivo."
                                     ]
                     },
                     {
                         "heading":  "Privacidade e processamento local",
                         "paragraphs":  [
                                            "Seus arquivos de áudio são processados localmente no navegador e não são enviados para um servidor. A conversão acontece no seu dispositivo."
                                        ]
                     }
                 ]
};

export default content;
