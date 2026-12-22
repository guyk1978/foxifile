import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Converter MP4 para GIF",
    "intro":  "Crie GIFs animados a partir de vídeos MP4 diretamente no navegador. Escolha o trecho, a taxa de quadros e a largura de saída.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "O conversor usa FFmpeg WebAssembly no navegador. Primeiro, cria uma paleta de cores otimizada e depois a utiliza para codificar o GIF."
                                        ],
                         "heading":  "Como funciona"
                     },
                     {
                         "heading":  "Personalize seu GIF",
                         "bullets":  [
                                         "Escolha o início e a duração do trecho.",
                                         "Selecione 10, 15 ou 20 quadros por segundo.",
                                         "Escolha uma largura de saída de 320, 480 ou 640 pixels."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Você pode adicionar vários vídeos. Eles são processados um de cada vez, e os GIFs criados com sucesso são reunidos em um arquivo ZIP."
                                        ],
                         "heading":  "Vários arquivos"
                     },
                     {
                         "paragraphs":  [
                                            "Os arquivos são processados localmente no navegador e não são enviados. Cada arquivo pode ter até 250 MB. O navegador precisa oferecer suporte a Web Workers e WebAssembly."
                                        ],
                         "heading":  "Privacidade e requisitos"
                     }
                 ]
};

export default content;
