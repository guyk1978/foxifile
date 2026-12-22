import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de consumo de combustível",
  intro: "Converta valores de consumo e eficiência de combustível entre unidades métricas, americanas e britânicas. Edite qualquer um dos campos para obter uma conversão imediata e mantenha conversões e histórico no navegador.",
  sections: [
    {
      heading: "Entender o consumo e a eficiência de combustível",
      paragraphs: [
        "O consumo de combustível indica quanto combustível um veículo utiliza numa determinada distância. Litros por 100 quilómetros (L/100 km) medem a quantidade necessária para percorrer 100 quilómetros. Um valor mais baixo significa maior eficiência.",
        "A eficiência de combustível indica a distância percorrida com uma determinada quantidade de combustível. Quilómetros por litro (km/L) e milhas por galão (MPG) utilizam esta abordagem, pelo que valores mais altos indicam maior eficiência."
      ]
    },
    {
      heading: "Como converter unidades de combustível",
      paragraphs: [
        "Introduza um valor em qualquer um dos campos e selecione as unidades de origem e destino. O outro campo é atualizado automaticamente. Também pode trocar as unidades para inverter a conversão.",
        "O conversor suporta litros por 100 quilómetros, quilómetros por litro, milhas por galão americano e milhas por galão imperial britânico. Os galões americanos e imperiais têm volumes diferentes; selecione a unidade MPG correta."
      ],
      bullets: [
        "Litros por 100 quilómetros (L/100 km)",
        "Quilómetros por litro (km/L)",
        "Milhas por galão americano (MPG US)",
        "Milhas por galão imperial (MPG UK)"
      ]
    },
    {
      heading: "Funcionalidades úteis",
      bullets: [
        "Edite qualquer um dos valores para converter nos dois sentidos.",
        "Pesquise unidades e filtre por categoria métrica, americana ou britânica.",
        "Troque as unidades selecionadas.",
        "Copie o valor convertido ou a expressão de conversão.",
        "Guarde conversões com um nome e uma cor personalizados.",
        "Altere o nome ou a cor, ou elimine conversões guardadas.",
        "Consulte o histórico de conversões recentes."
      ]
    },
    {
      heading: "A quem se destina este conversor?",
      paragraphs: [
        "É útil para condutores, proprietários de veículos, mecânicos, viajantes e qualquer pessoa que compare dados de eficiência, especificações de veículos ou consumo entre países."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "As conversões, os itens guardados e o histórico são processados no navegador através do armazenamento local. Os seus valores não são enviados para um servidor."
      ]
    }
  ]
};

export default content;