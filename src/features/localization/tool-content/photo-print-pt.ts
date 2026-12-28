import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Imprimir várias fotos em uma única página",
  intro: "Organize suas fotos em páginas prontas para impressão e crie um PDF diretamente no navegador. Escolha o tamanho do papel, a orientação, a quantidade de fotos por página, as margens e o espaçamento. Suas fotos permanecem no seu dispositivo.",
  sections: [
    {
      heading: "Crie um layout para imprimir fotos",
      paragraphs: [
        "O Photo Print permite colocar várias imagens na mesma folha em vez de imprimir cada foto separadamente. Escolha papel A4, A5 ou Letter e a orientação retrato ou paisagem.",
        "Selecione 1, 2, 4, 6, 9, 12 ou 16 fotos por página. Ajuste as margens e o espaço entre as imagens de acordo com sua impressora e seu papel."
      ]
    },
    {
      heading: "Ajustar ou preencher as fotos",
      paragraphs: [
        "Use Fit para mostrar a foto inteira sem cortar. Escolha Fill para preencher toda a área disponível, cortando as bordas quando necessário."
      ]
    },
    {
      heading: "Pré-visualização e exportação",
      bullets: [
        "Adicione várias imagens e altere a ordem antes de imprimir.",
        "Remova fotos individuais do layout.",
        "Visualize as páginas enquanto altera as configurações.",
        "Exporte as páginas prontas como PDF ou imprima-as."
      ]
    },
    {
      heading: "Processamento privado no navegador",
      paragraphs: [
        "O Photo Print processa suas imagens localmente no navegador. Suas fotos não são enviadas ao FoxiFile para processamento."
      ]
    }
  ]
};

export default content;