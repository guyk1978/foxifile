import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Como organizar páginas de um PDF",
  intro: "Reorganize as páginas de um PDF, gire as que estiverem na orientação incorreta e remova as que não forem necessárias. Confira as alterações na pré-visualização e salve um novo PDF organizado.",
  sections: [
    {
      heading: "O que a ferramenta Organizar PDF faz?",
      paragraphs: [
        "A ferramenta permite alterar a ordem das páginas de um documento, girar páginas individualmente e remover páginas desnecessárias. Você pode conferir as miniaturas e abrir uma pré-visualização ampliada antes de salvar.",
        "A ferramenta cria um novo PDF com a ordem e as rotações selecionadas. O arquivo original não é substituído."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "Use-a quando páginas digitalizadas estiverem fora de ordem, algumas estiverem de lado ou o documento contiver páginas que você não precisa mais. Ela é útil para organizar relatórios, formulários, materiais de estudo e documentos digitalizados."
      ]
    },
    {
      heading: "Como usar?",
      bullets: [
        "Envie um arquivo PDF.",
        "Arraste as miniaturas para reorganizar as páginas ou use os controles de seta.",
        "Gire páginas individuais quando precisar corrigir a orientação.",
        "Remova as páginas que não deseja manter no documento final.",
        "Abra a pré-visualização ampliada para conferir uma página e ajustar o zoom.",
        "Salve o PDF organizado para criar e baixar um novo arquivo."
      ]
    },
    {
      heading: "Quais formatos e opções são compatíveis?",
      paragraphs: [
        "A ferramenta processa um documento PDF por vez. Você pode reorganizar, girar, remover e visualizar as páginas. O documento salvo mantém a ordem e as rotações escolhidas."
      ]
    },
    {
      heading: "O que acontece com o seu arquivo?",
      paragraphs: [
        "O PDF é processado localmente no seu navegador e não é enviado ao nosso servidor. O resultado é gerado no navegador e baixado para o seu dispositivo."
      ]
    }
  ]
};

export default content;