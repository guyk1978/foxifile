import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de área",
  intro: "Converta medidas de área entre unidades métricas, imperiais, americanas e unidades de medição de terrenos.",
  sections: [
    {
      heading: "O que este conversor faz",
      paragraphs: [
        "Converta entre milímetros quadrados, centímetros quadrados, metros quadrados, quilômetros quadrados, polegadas quadradas, pés quadrados, jardas quadradas, milhas quadradas, hectares e acres.",
        "O resultado é atualizado quando você altera o valor ou as unidades."
      ]
    },
    {
      heading: "Como converter uma área",
      bullets: [
        "Insira o valor que deseja converter.",
        "Selecione a unidade de origem e a unidade de destino.",
        "Consulte o valor convertido no campo de resultado.",
        "Use o controle de troca para inverter a conversão."
      ]
    },
    {
      heading: "Unidades métricas, imperiais e de terreno",
      paragraphs: [
        "O conversor inclui unidades métricas e imperiais comuns, além de hectares e acres para medir terrenos.",
        "As conversões utilizam fatores baseados no metro quadrado. Valores negativos não são aceitos."
      ]
    },
    {
      heading: "Salvar e reutilizar conversões",
      paragraphs: [
        "Salve uma conversão com um nome e uma cor personalizados para usá-la novamente.",
        "As conversões recentes também ficam armazenadas no navegador e aparecem no histórico."
      ]
    },
    {
      heading: "Privacidade e armazenamento local",
      paragraphs: [
        "As conversões salvas e o histórico ficam armazenados localmente no navegador usando IndexedDB. Esses dados não são enviados aos servidores da FoxiFile."
      ]
    }
  ]
};

export default content;