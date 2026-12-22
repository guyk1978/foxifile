import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Cortar imagens online",
  intro: "Corte imagens exatamente na área desejada diretamente no navegador. Ajuste o corte, escolha a proporção, gire ou espelhe a imagem, defina as dimensões de saída e baixe os resultados individualmente ou em um arquivo ZIP.",
  sections: [
    {
      heading: "Como cortar imagens",
      bullets: [
        "Envie uma ou mais imagens, incluindo arquivos HEIC e HEIF.",
        "Selecione uma imagem e arraste a área de corte para escolher o que manter.",
        "Escolha uma proporção predefinida, livre ou personalizada.",
        "Gire, espelhe ou amplie a imagem e ajuste a largura e a altura de saída.",
        "Corte uma imagem ou todo o lote e baixe os resultados individualmente ou em um arquivo ZIP."
      ]
    },
    {
      heading: "Opções de corte e exportação",
      paragraphs: [
        "Escolha PNG, JPEG ou WebP como formato de saída. É possível ajustar a qualidade de JPEG e WebP e selecionar uma cor de fundo para exportações JPEG. O PNG é exportado sem configuração de qualidade.",
        "O editor oferece proporções quadradas, retrato, paisagem, clássicas e story, além de proporções personalizadas. Você também pode girar a imagem, espelhá-la horizontal ou verticalmente e ajustar o zoom."
      ]
    },
    {
      heading: "Dimensões e privacidade",
      paragraphs: [
        "Defina a largura e a altura de saída dentro dos limites aceitos: até 32.767 pixels por lado e 100 milhões de pixels no total. As imagens de origem também são limitadas a 100 milhões de pixels.",
        "As imagens são processadas localmente no navegador e não são enviadas."
      ]
    }
  ]
};

export default content;