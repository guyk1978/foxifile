import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de velocidade",
  intro: "Converta medidas de velocidade entre unidades métricas, imperiais, náuticas e especializadas. Insira um valor para ver instantaneamente a velocidade equivalente.",
  sections: [
    {
      heading: "O que é um conversor de velocidade?",
      paragraphs: [
        "Um conversor de velocidade transforma uma medida de uma unidade para outra sem alterar a velocidade física representada.",
        "Esta ferramenta aceita quilômetros por hora, metros por segundo, milhas por hora, pés por segundo, nós e Mach."
      ]
    },
    {
      heading: "Como converter velocidades",
      bullets: [
        "Insira um valor de velocidade não negativo em qualquer um dos campos.",
        "Selecione as unidades de origem e destino.",
        "O valor equivalente é calculado automaticamente.",
        "Use o controle de troca para inverter a direção da conversão.",
        "Copie o resultado ou a expressão completa da conversão."
      ]
    },
    {
      heading: "Salvar e consultar conversões",
      paragraphs: [
        "Salve conversões frequentes com um nome e uma cor personalizados. Você pode carregá-las, renomeá-las, alterar suas cores ou excluí-las.",
        "O histórico das conversões recentes também fica disponível para consulta rápida."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "É útil para estudantes, motoristas, viajantes, praticantes de esportes, navegadores e qualquer pessoa que compare unidades de velocidade."
      ]
    },
    {
      heading: "Privacidade e armazenamento",
      paragraphs: [
        "As conversões são calculadas no navegador. As conversões salvas e o histórico são armazenados localmente no navegador usando IndexedDB e não são enviados a um servidor."
      ]
    }
  ]
};

export default content;