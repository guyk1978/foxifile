import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Converter imagens online",
    "intro":  "Converta imagens entre WebP, JPEG e PNG diretamente no navegador. Adicione várias imagens e baixe os resultados individualmente ou juntos em um ZIP.",
    "sections":  [
                     {
                         "heading":  "Como converter imagens",
                         "bullets":  [
                                         "Envie imagens JPG, JPEG, JFIF, PNG, WebP, HEIC ou HEIF.",
                                         "Escolha WebP, JPEG ou PNG como formato de saída.",
                                         "Ajuste a qualidade para WebP e JPEG e converta uma imagem ou todo o lote.",
                                         "Baixe cada resultado ou salve todas as imagens em um arquivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "É possível ajustar a qualidade de WebP e JPEG. O PNG é exportado sem controle de qualidade. Na conversão para JPEG, as áreas transparentes recebem um fundo branco."
                                        ],
                         "heading":  "Formatos e qualidade"
                     },
                     {
                         "paragraphs":  [
                                            "As imagens mantêm as dimensões originais. Cada lado pode ter até 32.767 pixels, com limite total de 100 milhões de pixels. Os arquivos são processados localmente e não são enviados."
                                        ],
                         "heading":  "Dimensões e privacidade"
                     }
                 ]
};

export default content;
