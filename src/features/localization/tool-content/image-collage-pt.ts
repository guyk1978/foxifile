import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Criar colagens de fotos online",
  intro: "Combine várias fotos em uma única colagem. Escolha uma grade ou um layout livre, organize as imagens, personalize formas e bordas e exporte o resultado como imagem.",
  sections: [
    {
      heading: "Organize suas fotos",
      paragraphs: [
        "Adicione até 32 imagens e organize-as em uma grade ou livremente. Altere a ordem, escolha um modelo uniforme, largo ou alto e ajuste o espaçamento e o fundo."
      ]
    },
    {
      heading: "Personalize cada imagem",
      paragraphs: [
        "Recorte e posicione imagens, gire-as e escolha formas como círculo, estrela, coração e hexágono. Adicione bordas e ajuste a espessura e a cor."
      ]
    },
    {
      heading: "Como criar uma colagem",
      bullets: [
        "Envie as fotos que deseja combinar.",
        "Escolha um modelo de grade ou mude para o layout livre.",
        "Organize as imagens e personalize sua aparência.",
        "Defina as dimensões da colagem e a cor do fundo.",
        "Visualize o resultado e exporte em PNG, JPEG ou WebP."
      ]
    },
    {
      heading: "Configurações de exportação e limites",
      paragraphs: [
        "Você pode usar até 32 imagens, com tamanho máximo de 40 MB por imagem. A saída é limitada a 100 megapixels e a uma dimensão máxima de 32.767 pixels. É possível ajustar a qualidade das exportações JPEG e WebP."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "Seus arquivos são processados localmente no navegador e não são enviados para um servidor. Suas fotos permanecem no dispositivo durante a criação e a exportação da colagem."
      ]
    }
  ]
};

export default content;