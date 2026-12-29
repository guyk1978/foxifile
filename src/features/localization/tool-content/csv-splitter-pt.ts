import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Divisor de CSV",
  intro: "Divida um ficheiro CSV grande em ficheiros menores, definindo o número máximo de linhas de dados por parte. Cada parte mantém a linha de cabeçalho original e o processamento ocorre no navegador.",
  sections: [
    {
      heading: "O que faz o divisor de CSV?",
      paragraphs: [
        "A ferramenta divide um ficheiro CSV em vários ficheiros menores. Escolha o número máximo de linhas de dados por ficheiro para criar partes numeradas."
      ]
    },
    {
      heading: "Cabeçalhos e formato CSV",
      bullets: [
        "A linha de cabeçalho original é incluída no início de cada parte.",
        "O cabeçalho não é contado no limite de linhas de dados.",
        "Vírgulas, aspas, aspas escapadas e quebras de linha em campos entre aspas são preservadas."
      ]
    },
    {
      heading: "Como dividir um ficheiro CSV",
      bullets: [
        "Selecione um ficheiro CSV no seu dispositivo.",
        "Introduza o número máximo de linhas de dados por ficheiro.",
        "Selecione Dividir CSV para criar as partes.",
        "Transfira cada parte individualmente ou todas juntas num ficheiro ZIP."
      ]
    },
    {
      heading: "Processamento privado no navegador",
      paragraphs: [
        "O ficheiro CSV é lido e processado localmente no navegador. Não é enviado para a FoxiFile e o ficheiro original não é alterado."
      ]
    }
  ]
};

export default content;