import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Remover páginas em branco de PDF",
  intro: "Analise um PDF para encontrar páginas que parecem estar em branco, verifique os resultados e remova as páginas desnecessárias. Baixe um novo PDF com as páginas restantes.",
  sections: [
    {
      heading: "O que a ferramenta de remoção de páginas em branco faz?",
      paragraphs: [
        "Esta ferramenta analisa as páginas de um PDF e estima a quantidade de conteúdo visível em cada uma. Identifica páginas que parecem estar em branco, destaca páginas que podem conter pouco conteúdo e permite remover páginas selecionadas de um novo PDF.",
        "O arquivo original não é alterado. A ferramenta cria um PDF separado com as páginas que você escolher manter."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "É útil quando um PDF contém páginas vazias desnecessárias, por exemplo, após digitalizar, combinar documentos ou exportar arquivos."
      ],
      bullets: [
        "Estudantes que desejam organizar anotações e materiais de estudo digitalizados.",
        "Profissionais que preparam relatórios e documentos para compartilhar.",
        "Qualquer pessoa que queira remover páginas vazias antes de imprimir ou arquivar um PDF."
      ]
    },
    {
      heading: "Como remover páginas em branco",
      paragraphs: [
        "Envie um PDF e aguarde a conclusão da análise das páginas. Escolha a seleção automática ou revise as páginas manualmente antes de criar o documento limpo."
      ],
      bullets: [
        "No modo automático, as páginas identificadas como em branco são selecionadas para remoção.",
        "No modo de revisão, examine as miniaturas e selecione ou desmarque cada página individualmente.",
        "Use Selecionar tudo ou Desmarcar tudo para alterar rapidamente a seleção no modo de revisão.",
        "Abra a pré-visualização de uma página para examiná-la em tamanho maior, ajustar o zoom e navegar entre as páginas.",
        "Confira as páginas selecionadas e verifique se pelo menos uma página será mantida.",
        "Selecione Remover e baixar para criar o PDF limpo. Você pode baixar o resultado novamente se precisar."
      ]
    },
    {
      heading: "Detecção e arquivos compatíveis",
      paragraphs: [
        "A ferramenta aceita um arquivo PDF por vez. Ela analisa imagens renderizadas das páginas para estimar a quantidade de conteúdo que não é branco em cada uma. As páginas são classificadas como em branco, suspeitas ou com conteúdo.",
        "A seleção automática se concentra nas páginas classificadas como em branco. Páginas classificadas como suspeitas não são selecionadas automaticamente e devem ser verificadas com atenção. A detecção é baseada no conteúdo visual e não garante identificar todas as páginas vazias nem reconhecer corretamente cada marca tênue, elemento claro ou layout incomum.",
        "O resultado é um novo PDF criado com as páginas mantidas, na ordem original. A ferramenta remove páginas sem reescrever o conteúdo visível das páginas restantes."
      ]
    },
    {
      heading: "Sua privacidade em primeiro lugar",
      paragraphs: [
        "O PDF é lido, analisado e processado localmente no seu navegador. O documento não é enviado ao servidor da FoxiFile para detectar ou remover páginas em branco.",
        "O PDF original permanece inalterado. Baixe o novo PDF para salvá-lo no seu dispositivo."
      ]
    }
  ]
};

export default content;