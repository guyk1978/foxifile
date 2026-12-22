import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de comprimento",
  intro: "Converta comprimentos e distâncias instantaneamente entre unidades métricas, imperiais, americanas e náuticas. Insira um valor, escolha as unidades e o resultado será atualizado automaticamente.",
  sections: [
    {
      heading: "Como converter comprimentos",
      paragraphs: [
        "Insira um valor em qualquer um dos campos e selecione as unidades de origem e destino. O outro valor será atualizado automaticamente. Use o botão de troca para inverter a direção da conversão."
      ]
    },
    {
      heading: "Unidades de comprimento compatíveis",
      bullets: [
        "Métricas: milímetros, centímetros, metros e quilômetros.",
        "Imperiais e americanas: polegadas, pés, jardas e milhas.",
        "Adicionais: milhas náuticas."
      ]
    },
    {
      heading: "Salvar e reutilizar conversões",
      paragraphs: [
        "Salve conversões frequentes com um nome e uma cor personalizados. Você pode carregar, renomear, alterar a cor ou excluir itens salvos e consultar cálculos recentes."
      ]
    },
    {
      heading: "Copiar e gerenciar o histórico",
      paragraphs: [
        "Copie o valor convertido ou a expressão completa. As conversões salvas e o histórico recente são armazenados localmente no navegador usando IndexedDB, não em uma conta remota."
      ]
    }
  ]
};

export default content;