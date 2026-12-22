import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Converter imagens em PDF",
  intro: "Transforme imagens JPG, JPEG e PNG em arquivos PDF diretamente no navegador. Combine várias imagens em um único PDF ou baixe um PDF separado para cada imagem.",
  sections: [
    {
      heading: "O que esta ferramenta faz?",
      paragraphs: [
        "Images to PDF converte imagens compatíveis em documentos PDF. Cada imagem é colocada em sua própria página A4 na orientação retrato, centralizada e ajustada para caber na página sem alterar suas proporções."
      ]
    },
    {
      heading: "Para quem é indicada?",
      paragraphs: [
        "A ferramenta é útil quando você deseja compartilhar fotos, digitalizações, capturas de tela ou outras imagens JPG e PNG como documentos PDF, ou reunir várias imagens em um único arquivo."
      ]
    },
    {
      heading: "Como usar?",
      bullets: [
        "Selecione ou arraste uma ou mais imagens JPG, JPEG ou PNG.",
        "Confira as pré-visualizações e altere a ordem usando os controles para mover as imagens para cima ou para baixo.",
        "Remova as imagens que não deseja incluir.",
        "Baixe um PDF separado para uma imagem ou converta todas as imagens selecionadas em um único PDF."
      ]
    },
    {
      heading: "Formatos e limitações",
      paragraphs: [
        "Entrada: JPG, JPEG e PNG. Saída: PDF. Cada imagem se torna uma página separada de um documento A4 na orientação retrato. As imagens são centralizadas e ajustadas à página mantendo suas proporções. O tamanho da página, a orientação e as margens são fixos; não há configurações de qualidade, compressão ou layout da página. Outros formatos de imagem, incluindo HEIC e WebP, não são compatíveis."
      ]
    },
    {
      heading: "Seus arquivos e privacidade",
      paragraphs: [
        "Suas imagens são processadas localmente no navegador e não são enviadas aos servidores da FoxiFile."
      ]
    }
  ]
};

export default content;