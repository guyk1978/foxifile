import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Selecione cores de qualquer imagem",
  intro: "Envie uma imagem e selecione qualquer pixel para identificar sua cor. Copie o valor exato em HEX, RGB ou RGBA, consulte sua posição e volte às cores selecionadas recentemente.",
  sections: [
    {
      heading: "Como usar o seletor de cores",
      paragraphs: [
        "Envie uma imagem PNG, JPG, JPEG ou WebP. Clique ou toque na imagem para selecionar a cor daquele pixel. Você também pode usar o teclado para selecionar o centro da imagem.",
        "A cor selecionada aparece em uma pré-visualização com seus valores e coordenadas na imagem. Use os controles de cópia para copiar o formato desejado."
      ]
    },
    {
      heading: "Formatos de cor e histórico",
      bullets: [
        "HEX: valor hexadecimal da cor, incluindo um componente alfa quando o pixel é transparente.",
        "RGB: valores dos canais vermelho, verde e azul.",
        "RGBA: valores RGB junto com a transparência do pixel.",
        "Cores recentes: consulte novamente até 20 cores selecionadas durante a sessão de trabalho atual."
      ]
    },
    {
      heading: "Formatos e limites de imagem",
      bullets: [
        "Formatos compatíveis: PNG, JPG, JPEG e WebP.",
        "Tamanho máximo do arquivo: 50 MB.",
        "Dimensões máximas: 32.767 pixels por lado e 40 megapixels no total."
      ]
    },
    {
      heading: "Sua privacidade",
      paragraphs: [
        "A imagem é processada localmente no navegador e não é enviada para um servidor. Ela permanece no seu dispositivo enquanto você seleciona as cores."
      ]
    }
  ],
  articleLink: {
    label: "Aprenda a selecionar cores de uma imagem",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;