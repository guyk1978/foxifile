import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Juntar arquivos PDF",
  intro: "Combine vários documentos PDF em um único arquivo diretamente no navegador. Adicione os arquivos, organize-os na ordem desejada e crie um PDF único sem enviar seus documentos para um servidor.",
  sections: [
    {
      heading: "O que a ferramenta de juntar PDF faz?",
      paragraphs: [
        "A ferramenta combina dois ou mais arquivos PDF em um único documento. Todas as páginas de cada arquivo selecionado são incluídas no PDF final e mantêm a ordem original dentro de cada documento."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "Ela é útil quando você precisa reunir documentos relacionados, como relatórios, formulários, faturas, contratos ou documentos digitalizados, em um único PDF mais fácil de guardar e compartilhar."
      ]
    },
    {
      heading: "Como juntar arquivos PDF?",
      bullets: [
        "Selecione ou arraste pelo menos dois arquivos PDF para a área de envio.",
        "Confira a lista de arquivos selecionados.",
        "Use as setas para cima e para baixo para alterar a ordem dos arquivos.",
        "Remova os arquivos que não deseja incluir.",
        "Inicie a combinação e salve o PDF resultante."
      ]
    },
    {
      heading: "Ordem dos arquivos e resultado",
      paragraphs: [
        "Os arquivos são combinados na ordem exibida na lista. Todas as páginas do primeiro arquivo vêm antes das páginas do segundo, e assim por diante. Você pode alterar a ordem antes de iniciar a combinação.",
        "O documento resultante é baixado com o nome foxifile-merged.pdf."
      ]
    },
    {
      heading: "Seus arquivos e sua privacidade",
      paragraphs: [
        "Seus arquivos PDF são processados localmente no navegador e não são enviados para um servidor. A combinação acontece no seu dispositivo, e você pode salvar o documento resultante diretamente."
      ]
    }
  ]
};

export default content;