import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de ângulos",
  intro: "Converta ângulos entre graus, radianos, grados, minutos de arco, segundos de arco e voltas. Edite qualquer um dos valores para obter uma conversão instantânea e guarde conversões no navegador.",
  sections: [
    {
      heading: "Compreender as unidades angulares",
      paragraphs: [
        "Um ângulo descreve a rotação entre duas direções. Graus e radianos são amplamente utilizados em matemática, ciência e engenharia. Os grados dividem uma volta completa em 400 partes.",
        "Minutos e segundos de arco são subdivisões menores do grau. Um grau contém 60 minutos de arco ou 3.600 segundos de arco. Uma volta representa uma rotação completa."
      ]
    },
    {
      heading: "Como converter ângulos",
      paragraphs: [
        "Introduza um valor em qualquer um dos campos e selecione as unidades de origem e destino. O outro valor é atualizado automaticamente. Pode trocar as unidades para inverter a conversão.",
        "O conversor suporta seis unidades: grau, radiano, grado, minuto de arco, segundo de arco e volta. Também aceita ângulos positivos e negativos."
      ],
      bullets: [
        "360 graus = 2π radianos",
        "360 graus = 400 grados",
        "360 graus = 1 volta",
        "1 grau = 60 minutos de arco",
        "1 grau = 3.600 segundos de arco"
      ]
    },
    {
      heading: "Funcionalidades úteis",
      bullets: [
        "Editar qualquer valor para uma conversão bidirecional instantânea.",
        "Pesquisar unidades e filtrá-las por categoria.",
        "Trocar as unidades selecionadas.",
        "Copiar o valor convertido ou a expressão de conversão.",
        "Guardar conversões com um nome e uma cor personalizados.",
        "Renomear, alterar a cor ou eliminar conversões guardadas.",
        "Consultar o histórico recente."
      ]
    },
    {
      heading: "Para quem é este conversor?",
      paragraphs: [
        "É útil para estudantes, professores, engenheiros, designers, cientistas e qualquer pessoa que trabalhe com geometria, navegação, rotação ou medições angulares."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "As conversões, os itens guardados e o histórico são processados localmente no navegador. Os valores não são enviados para um servidor."
      ]
    }
  ]
};

export default content;