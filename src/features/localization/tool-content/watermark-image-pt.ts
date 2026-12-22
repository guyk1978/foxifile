import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Adicionar marca d'água às imagens",
  intro: "Proteja suas imagens ou fortaleça sua identidade visual adicionando uma marca d'água de texto ou imagem. Personalize a aparência, a posição e a disposição e visualize o resultado antes de exportar.",
  sections: [
    {
      heading: "O que esta ferramenta permite fazer",
      bullets: [
        "Adicionar uma marca d'água de texto ou usar uma imagem, como um logotipo.",
        "Personalizar cor, fonte, tamanho, opacidade e rotação.",
        "Posicionar uma única marca d'água ou repeti-la pela imagem em um padrão.",
        "Escolher uma posição predefinida ou arrastar a marca d'água diretamente na pré-visualização.",
        "Exportar imagens com marca d'água nos formatos PNG ou JPG."
      ]
    },
    {
      heading: "Como adicionar uma marca d'água",
      paragraphs: [
        "Envie uma ou mais imagens. Escolha se deseja usar texto ou uma imagem como marca d'água e ajuste sua aparência e posição.",
        "Confira o resultado na pré-visualização ao vivo. No modo de marca única, você pode arrastá-la livremente. Quando estiver pronto, escolha o formato de saída e exporte suas imagens."
      ]
    },
    {
      heading: "Processamento em lote",
      paragraphs: [
        "Você pode adicionar várias imagens e aplicar as mesmas configurações de marca d'água a todas elas. Exporte-as juntas em um arquivo ZIP ou baixe cada imagem separadamente."
      ]
    },
    {
      heading: "Privacidade e processamento local",
      paragraphs: [
        "Suas imagens são processadas localmente no navegador e não são enviadas para um servidor. Você pode adicionar uma marca d'água e exportar os resultados sem enviar seus arquivos para um serviço de armazenamento on-line."
      ]
    }
  ]
};

export default content;
