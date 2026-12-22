import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de peso",
  intro: "Converta pesos e massas entre unidades métricas, imperiais, americanas e especializadas. Obtenha resultados instantâneos, guarde conversões úteis e consulte cálculos recentes.",
  sections: [
    {
      heading: "O que esta ferramenta faz",
      paragraphs: [
        "Converta entre 16 unidades de peso e massa, de microgramas e miligramas a quilogramas, toneladas, libras, onças e unidades especializadas como quilates, grãos e onças troy.",
        "O conversor utiliza as definições das unidades e os fatores de conversão integrados na ferramenta."
      ]
    },
    {
      heading: "Como converter peso",
      bullets: [
        "Introduza um valor numérico não negativo.",
        "Escolha as unidades de origem e destino nos seletores com pesquisa.",
        "Veja o resultado atualizar enquanto escreve.",
        "Troque as unidades ou copie o resultado e a expressão de conversão."
      ]
    },
    {
      heading: "Categorias de unidades",
      paragraphs: [
        "Explore as categorias Métrica, Imperial e americana, e Especializada. Pesquise pelo nome ou símbolo da unidade."
      ]
    },
    {
      heading: "Guardar e consultar conversões",
      paragraphs: [
        "Guarde conversões frequentes com um nome e uma cor personalizados. Pode carregá-las, mudar o nome ou a cor e eliminá-las.",
        "Os cálculos recentes também são guardados no navegador, até um máximo de 50 conversões."
      ]
    },
    {
      heading: "Para quem é esta ferramenta?",
      paragraphs: [
        "Útil para medições diárias, culinária, educação, compras, ciência, joalharia e outras tarefas que exigem conversões de unidades de peso."
      ]
    },
    {
      heading: "Privacidade e armazenamento no navegador",
      paragraphs: [
        "As conversões guardadas e os cálculos recentes são armazenados no IndexedDB do navegador. Permanecem neste navegador e não são enviados durante a conversão."
      ]
    }
  ]
};

export default content;