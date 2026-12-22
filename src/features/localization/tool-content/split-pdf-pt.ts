import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Dividir arquivos PDF",
  intro: "Divida um documento PDF em vários arquivos PDF menores diretamente no navegador. Selecione páginas individuais ou intervalos de páginas e baixe todos os arquivos resultantes juntos em um único arquivo ZIP.",
  sections: [
    {
      heading: "O que a ferramenta de divisão de PDF faz?",
      paragraphs: [
        "A ferramenta divide um documento PDF em arquivos separados com base nos grupos de páginas que você indicar. Cada grupo separado por vírgula cria um arquivo PDF próprio com as páginas selecionadas."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "É útil quando você precisa separar capítulos, formulários, faturas, seções específicas ou páginas individuais de um PDF extenso sem criar cada documento manualmente."
      ]
    },
    {
      heading: "Como dividir um PDF?",
      bullets: [
        "Selecione um arquivo PDF ou arraste-o para a área de envio.",
        "Digite os números das páginas ou os intervalos que deseja extrair, separando os grupos com vírgulas.",
        "Você pode indicar uma página individual, como 5, ou um intervalo, como 2-6.",
        "Combine vários grupos, por exemplo: 1-3, 5, 8-10.",
        "Inicie a divisão e baixe o arquivo ZIP."
      ]
    },
    {
      heading: "Intervalos de páginas e arquivos resultantes",
      paragraphs: [
        "Cada grupo separado por vírgula se transforma em um arquivo PDF separado. Por exemplo, ao inserir 1-3, 5, 8-10, são criados três arquivos: um com as páginas 1 a 3, outro com a página 5 e outro com as páginas 8 a 10.",
        "A ferramenta verifica se os intervalos são válidos e não ultrapassam o número de páginas do documento. Os PDFs gerados são reunidos em um único arquivo ZIP cujo nome se baseia no arquivo original e termina com -split.zip."
      ]
    },
    {
      heading: "Seus arquivos e sua privacidade",
      paragraphs: [
        "Seu PDF é processado localmente no navegador e não é enviado para um servidor. A divisão acontece no seu dispositivo e você pode salvar diretamente o arquivo ZIP resultante."
      ]
    }
  ]
};

export default content;