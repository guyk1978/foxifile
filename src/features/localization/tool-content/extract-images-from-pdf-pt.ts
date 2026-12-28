import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extrair imagens de PDF",
  intro: "Extraia objetos de imagem incorporados em um PDF, visualize os resultados, selecione as imagens desejadas e baixe-as como arquivos PNG ou em um arquivo ZIP.",
  sections: [
    {
      heading: "Extrair imagens incorporadas",
      paragraphs: [
        "Esta ferramenta procura objetos de imagem incorporados em um documento PDF. Ela não converte páginas inteiras do PDF em imagens.",
        "As imagens extraídas são reconstruídas e exportadas como arquivos PNG. O PNG exportado pode ser diferente da codificação ou do formato original da imagem."
      ]
    },
    {
      heading: "Pré-visualização e download",
      bullets: [
        "Visualize as imagens encontradas no PDF.",
        "Selecione imagens individuais ou todos os resultados disponíveis.",
        "Baixe uma imagem como arquivo PNG ou reúna as imagens selecionadas em um arquivo ZIP."
      ]
    },
    {
      heading: "O que pode não ser extraído",
      paragraphs: [
        "Algumas representações de imagens em PDFs não são compatíveis. Imagens em linha, máscaras de imagem, operadores de imagem repetidos e determinados formatos podem não estar disponíveis para extração.",
        "O número de imagens encontradas pode ser diferente do número de imagens visíveis em um PDF. Parte do conteúdo visível pode ser desenhada usando gráficos vetoriais ou outros elementos do PDF, em vez de objetos de imagem independentes."
      ]
    },
    {
      heading: "Processamento local e privado",
      paragraphs: [
        "Seu PDF é processado localmente no navegador. O arquivo não é enviado para a FoxiFile."
      ]
    }
  ]
};

export default content;
