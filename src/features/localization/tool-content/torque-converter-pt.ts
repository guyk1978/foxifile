import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de torque",
  intro: "Converta valores de torque entre unidades métricas, imperiais e gravitacionais. A conversão é atualizada nos dois sentidos, e as conversões salvas e o histórico recente permanecem no navegador.",
  sections: [
    {
      heading: "O que é torque?",
      paragraphs: [
        "Torque descreve o efeito de rotação de uma força em torno de um eixo ou ponto de apoio. Ele depende da força aplicada e da distância perpendicular entre o ponto de rotação e a linha de ação da força."
      ]
    },
    {
      heading: "Como converter unidades de torque",
      paragraphs: [
        "Insira um valor em qualquer um dos campos e selecione as unidades de origem e destino. O outro campo será atualizado automaticamente. Você também pode trocar as unidades para inverter a conversão.",
        "O cálculo utiliza o fator de cada unidade em relação ao newton-metro, garantindo resultados consistentes entre todas as unidades compatíveis."
      ],
      bullets: [
        "Newton-metro (Nm)",
        "Quilonewton-metro (kNm)",
        "Libra-pé (lb-ft)",
        "Libra-polegada (lb-in)",
        "Quilograma-força metro (kgf·m)"
      ]
    },
    {
      heading: "Recursos úteis",
      bullets: [
        "Edite qualquer um dos valores para conversão instantânea nos dois sentidos.",
        "Pesquise unidades e filtre por categoria.",
        "Copie o valor convertido ou a expressão da conversão.",
        "Salve conversões com nome e cor personalizados.",
        "Renomeie, altere a cor ou exclua conversões salvas.",
        "Consulte as conversões recentes."
      ]
    },
    {
      heading: "Para quem é este conversor?",
      paragraphs: [
        "É útil para engenheiros, mecânicos, estudantes e técnicos que trabalham com sistemas rotativos, fixadores, motores, ferramentas ou especificações mecânicas."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "As conversões e os itens salvos são processados no navegador. Seus valores não são enviados para um servidor."
      ]
    }
  ]
};

export default content;