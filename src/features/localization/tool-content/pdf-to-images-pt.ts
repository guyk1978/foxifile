import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Converter PDF em imagens",
  intro: "Transforme páginas de PDF em imagens PNG ou JPG individuais diretamente no navegador. Escolha as páginas, ajuste a resolução e baixe as imagens separadamente ou juntas em um arquivo ZIP.",
  sections: [
    {
      heading: "O que esta ferramenta faz?",
      paragraphs: [
        "PDF para imagens converte as páginas de um documento PDF em arquivos de imagem separados. Você pode exportar as páginas nos formatos PNG ou JPG e escolher a resolução de renderização."
      ]
    },
    {
      heading: "Para quem é indicada?",
      paragraphs: [
        "Use esta ferramenta quando precisar de versões em imagem de páginas PDF para compartilhar, incluir em apresentações, documentos, sites ou outros fluxos de trabalho que exijam arquivos de imagem individuais."
      ]
    },
    {
      heading: "Como usar?",
      bullets: [
        "Selecione um arquivo PDF ou arraste-o para a área de envio.",
        "Escolha converter todas as páginas, um intervalo ou páginas específicas. Também é possível selecionar páginas na galeria de miniaturas.",
        "Escolha PNG ou JPG e defina a resolução como 96, 150, 200 ou 300 DPI.",
        "Para JPG, ajuste a qualidade da imagem entre 60% e 100%.",
        "Inicie a conversão e baixe cada imagem individualmente ou todas juntas em um único arquivo ZIP."
      ]
    },
    {
      heading: "Formatos e configurações",
      paragraphs: [
        "Entrada: PDF. Saída: PNG ou JPG. Você pode converter todas as páginas ou escolher um intervalo ou uma lista de páginas específicas. As listas aceitam números separados por vírgulas e intervalos, por exemplo: 1, 3, 5-7. As resoluções disponíveis são 96, 150, 200 e 300 DPI. A qualidade JPG pode ser ajustada de 60% a 100% e está disponível somente para a saída JPG."
      ]
    },
    {
      heading: "Pré-visualização e downloads",
      paragraphs: [
        "A ferramenta mostra miniaturas das páginas para que você possa revisá-las e selecioná-las antes da conversão. É possível abrir uma pré-visualização ampliada, ajustar o zoom e navegar entre as páginas. As imagens convertidas podem ser baixadas individualmente ou juntas em um arquivo ZIP."
      ]
    },
    {
      heading: "Seus arquivos e privacidade",
      paragraphs: [
        "Seu PDF é processado localmente no navegador e não é enviado aos servidores da FoxiFile."
      ]
    }
  ]
};

export default content;