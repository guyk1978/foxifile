import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Editar PDF",
  intro: "Adicione texto, imagens e assinaturas às páginas PDF diretamente no navegador. Posicione e personalize o conteúdo adicionado e, em seguida, baixe uma cópia editada do documento.",
  sections: [
    {
      heading: "O que esta ferramenta faz?",
      paragraphs: [
        "Editar PDF permite colocar novos textos e imagens sobre as páginas existentes de um PDF. É útil para adicionar notas, etiquetas, informações de contato e assinaturas em formato de imagem. A ferramenta não reescreve diretamente o texto que já faz parte do documento original."
      ]
    },
    {
      heading: "Para quem é indicada?",
      paragraphs: [
        "Use esta ferramenta quando precisar adicionar informações a um PDF, inserir uma imagem de assinatura ou complementar um documento com texto e elementos gráficos sem instalar programas no computador."
      ]
    },
    {
      heading: "Como usar?",
      bullets: [
        "Envie um arquivo PDF ou arraste-o para a área de trabalho.",
        "Use os controles de navegação para alternar entre as páginas.",
        "Digite o texto e adicione-o à página atual ou envie uma imagem PNG ou JPEG.",
        "Selecione um item adicionado e arraste-o para a posição desejada. Use as alças para redimensionar ou girar o item.",
        "Ajuste as opções disponíveis de texto ou imagem e remova itens adicionados quando necessário.",
        "Quando terminar, baixe o PDF editado."
      ]
    },
    {
      heading: "Opções de texto e imagem",
      paragraphs: [
        "As opções de texto incluem tamanho e cor da fonte, peso normal ou negrito, alinhamento, opacidade e direção da esquerda para a direita ou da direita para a esquerda. As imagens podem ser movidas, redimensionadas, giradas e ajustadas em opacidade. Os arquivos de imagem devem estar no formato PNG ou JPEG e ter no máximo 15 MB cada."
      ]
    },
    {
      heading: "Exportar o PDF",
      paragraphs: [
        "O arquivo exportado mantém as páginas do documento original e inclui os textos e as imagens adicionados a cada página. O novo texto é incorporado ao PDF como conteúdo de imagem. O arquivo baixado usa o nome original com o sufixo -edited.pdf."
      ]
    },
    {
      heading: "Seus arquivos e privacidade",
      paragraphs: [
        "Seu PDF e as imagens adicionadas são processados localmente no navegador e não são enviados aos servidores da FoxiFile."
      ]
    }
  ]
};

export default content;