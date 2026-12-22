import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de temperatura",
  intro: "Converta temperaturas entre Celsius, Fahrenheit e Kelvin instantaneamente. Insira um valor, escolha as unidades e veja o resultado atualizado automaticamente.",
  sections: [
    {
      heading: "O que esta ferramenta faz",
      paragraphs: [
        "O conversor permite converter entre Celsius (°C), Fahrenheit (°F) e Kelvin (K). O resultado é recalculado quando você altera o valor ou as unidades."
      ],
      bullets: [
        "Conversões nos dois sentidos entre as três escalas.",
        "Troca das unidades de origem e destino.",
        "Cópia do resultado ou da expressão completa da conversão."
      ]
    },
    {
      heading: "Como usar o conversor",
      paragraphs: [
        "Insira uma temperatura, selecione a unidade atual e escolha a unidade de destino. O resultado é calculado automaticamente. Use o controle de troca para inverter a conversão."
      ]
    },
    {
      heading: "Conversões salvas e histórico",
      paragraphs: [
        "Salve conversões frequentes com um nome e uma cor personalizados. Você pode carregá-las, renomeá-las, alterar suas cores ou excluí-las. As conversões recentes também ficam disponíveis."
      ]
    },
    {
      heading: "Precisão e valores válidos",
      paragraphs: [
        "Temperaturas abaixo do zero absoluto não são válidas. O conversor verifica o limite mínimo de cada escala e evita casas decimais desnecessárias."
      ]
    },
    {
      heading: "Privacidade e armazenamento",
      paragraphs: [
        "As conversões salvas e o histórico ficam armazenados localmente no navegador usando IndexedDB. Eles não são enviados para um servidor da FoxiFile."
      ]
    }
  ]
};

export default content;