import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de volume",
  intro: "Converta volumes de líquidos instantaneamente entre unidades métricas, americanas e imperiais. Insira um valor, escolha as unidades e veja o resultado ser atualizado automaticamente.",
  sections: [
    {
      heading: "Como converter volume",
      paragraphs: [
        "Insira um valor em qualquer um dos campos e selecione as unidades de origem e destino. O outro valor será atualizado automaticamente. Use o botão de troca para inverter a direção da conversão."
      ]
    },
    {
      heading: "Unidades de volume compatíveis",
      bullets: [
        "Sistema métrico: mililitros, litros e metros cúbicos.",
        "Sistema americano: colheres de chá, colheres de sopa, onças fluidas, xícaras, pints, quarts e galões.",
        "Sistema imperial: onças fluidas, pints e galões."
      ]
    },
    {
      heading: "Salvar e reutilizar conversões",
      paragraphs: [
        "Salve conversões frequentes com um nome e uma cor personalizados. Você pode carregar, renomear, alterar a cor ou excluir itens salvos e consultar seus cálculos recentes."
      ]
    },
    {
      heading: "Copiar e gerenciar o histórico",
      paragraphs: [
        "Copie o valor convertido ou a expressão completa. As conversões salvas e o histórico recente são armazenados localmente no navegador usando IndexedDB, não em uma conta remota. O histórico mantém até 50 conversões."
      ]
    }
  ]
};

export default content;