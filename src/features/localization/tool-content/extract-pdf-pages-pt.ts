import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extrair páginas de PDF online",
  intro: "Selecione as páginas de que precisa num PDF e crie um novo documento que contenha apenas essas páginas. Exporte a seleção como um único PDF ou como ficheiros PDF separados num arquivo ZIP.",
  sections: [
    {
      heading: "O que faz a ferramenta de extração de páginas PDF?",
      paragraphs: [
        "Esta ferramenta permite selecionar páginas específicas de um documento PDF e criar novos ficheiros PDF a partir da seleção. Pode guardar apenas as páginas necessárias sem alterar o documento original.",
        "Por predefinição, todas as páginas estão selecionadas. Pode alterar a seleção página a página ou introduzir números e intervalos de páginas."
      ]
    },
    {
      heading: "Para quem é esta ferramenta?",
      paragraphs: [
        "É útil quando precisa apenas de uma parte de um documento PDF, em vez do ficheiro completo."
      ],
      bullets: [
        "Estudantes que reúnem páginas específicas dos materiais de estudo.",
        "Profissionais que preparam secções específicas de relatórios ou documentos.",
        "Qualquer pessoa que precise de separar, partilhar ou organizar páginas selecionadas."
      ]
    },
    {
      heading: "Como extrair páginas de um PDF",
      paragraphs: [
        "Adicione um PDF, escolha as páginas que pretende manter e selecione como guardar os resultados."
      ],
      bullets: [
        "Selecione ou desmarque páginas individuais na grelha de números.",
        "Use Select All ou Deselect All para alterar rapidamente a seleção.",
        "Introduza números ou intervalos de páginas, por exemplo: 1, 3, 5-8, 12.",
        "Escolha um único PDF combinado ou ficheiros PDF separados agrupados num arquivo ZIP.",
        "Transfira o ficheiro ou o arquivo criado."
      ]
    },
    {
      heading: "Ficheiros suportados e opções de exportação",
      paragraphs: [
        "A ferramenta aceita um documento PDF de cada vez. Pode selecionar páginas individuais ou intervalos crescentes dentro do documento.",
        "Exporte todas as páginas selecionadas num único PDF ou crie um PDF por cada página selecionada e transfira-os juntos num arquivo ZIP. As páginas mantêm a ordem crescente original."
      ]
    },
    {
      heading: "A sua privacidade em primeiro lugar",
      paragraphs: [
        "O PDF é lido e processado localmente no seu navegador. O documento não é enviado para o servidor da FoxiFile para extrair as páginas.",
        "A ferramenta cria novos ficheiros de saída e não altera o PDF original. Transfira os resultados para os guardar no seu dispositivo."
      ]
    }
  ],
  articleLink: {
    label: "Saiba mais sobre como extrair páginas de um PDF",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;