import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Redimensionar imagens online",
    "intro":  "Redimensione uma imagem ou várias imagens diretamente no navegador. Defina dimensões exatas em pixels ou uma porcentagem, escolha o formato de saída e baixe os arquivos.",
    "sections":  [
                     {
                         "heading":  "Como redimensionar",
                         "bullets":  [
                                         "Adicione uma ou mais imagens ao espaço de trabalho.",
                                         "Defina largura e altura em pixels ou escolha uma porcentagem.",
                                         "Mantenha a proporção original para evitar distorções.",
                                         "Escolha WebP, JPEG ou PNG e ajuste a qualidade para WebP ou JPEG.",
                                         "Baixe os resultados individualmente ou juntos em um arquivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP e JPEG permitem ajustar a qualidade. PNG é exportado sem ajuste de qualidade. Ao converter uma imagem transparente para JPEG, as áreas transparentes são preenchidas com branco."
                                        ],
                         "heading":  "Formatos e qualidade"
                     },
                     {
                         "paragraphs":  [
                                            "Cada dimensão deve ter entre 1 e 32.767 pixels, e a imagem não pode ultrapassar 100 milhões de pixels. O suporte a HEIC e HEIF depende do navegador. As imagens são processadas localmente no navegador e não são enviadas."
                                        ],
                         "heading":  "Limites e privacidade"
                     }
                 ]
};

export default content;
