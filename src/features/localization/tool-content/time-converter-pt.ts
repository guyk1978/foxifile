import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de tempo",
  intro: "Converta durações entre unidades do dia a dia, unidades de calendário e unidades de tempo muito pequenas ou grandes. Introduza um valor, escolha as unidades e obtenha o resultado equivalente.",
  sections: [
    {
      heading: "Unidades disponíveis",
      paragraphs: ["Converta entre segundos, minutos, horas, dias, semanas, meses médios, anos médios, milissegundos, microssegundos e décadas médias."]
    },
    {
      heading: "Como utilizar o conversor",
      bullets: ["Introduza um valor não negativo.", "Escolha a unidade de origem e a unidade de destino.", "Troque as unidades para inverter o sentido da conversão.", "Guarde conversões úteis e carregue-as novamente mais tarde."]
    },
    {
      heading: "O significado das unidades médias de calendário",
      paragraphs: ["Meses, anos e décadas utilizam durações gregorianas médias. São úteis para conversões gerais de duração, mas não representam a duração exata de um mês específico nem o tempo entre duas datas concretas."]
    },
    {
      heading: "Conversões guardadas e histórico",
      paragraphs: ["Guarde conversões com um nome, altere o nome, mude a cor ou elimine-as. O conversor também mantém um histórico de até 50 conversões recentes, que pode carregar novamente."]
    },
    {
      heading: "Os seus dados permanecem no navegador",
      paragraphs: ["As conversões guardadas e o histórico são armazenados localmente no navegador através do IndexedDB. Não são enviados para a FoxiFile."]
    }
  ]
};

export default content;