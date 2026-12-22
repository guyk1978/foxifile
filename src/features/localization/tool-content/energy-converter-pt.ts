import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Conversor de energia",
intro: "Converta valores de energia entre joules, calorias, watt-horas, quilowatt-horas e BTU. Os resultados são atualizados instantaneamente no navegador.",
sections: [{
bullets: ["Joule (J) e quilojoule (kJ)", "Caloria (cal) e quilocaloria (kcal)", "Watt-hora (Wh) e quilowatt-hora (kWh)", "Unidade térmica britânica (BTU)"],
paragraphs: ["Converta entre sete unidades de energia das categorias métrica e SI, térmica e elétrica."],
heading: "Unidades disponíveis"
}, {
paragraphs: ["Insira um valor, escolha as unidades de origem e destino e consulte o resultado. Inverta as unidades para mudar a direção da conversão. Você pode copiar o resultado ou a expressão de conversão."],
heading: "Como usar o conversor"
}, {
paragraphs: ["Salve conversões úteis com um nome e uma cor personalizados. Renomeie, altere a cor, exclua entradas e consulte as conversões recentes."],
heading: "Salvar conversões"
}, {
paragraphs: ["Os cálculos são realizados no navegador. As conversões salvas e o histórico permanecem no armazenamento local do navegador e não são enviados."],
heading: "Privacidade"
}]
};

export default content;