import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Como reparar um PDF danificado",
  intro: "O Repair PDF da FoxiFile tenta reconstruir a estrutura interna de um PDF danificado diretamente no navegador. Em seguida, verifica se o arquivo regravado pode ser aberto novamente e mantém o número original de páginas.",
  sections: [
    {
      heading: "O que a ferramenta Reparar PDF faz?",
      paragraphs: [
        "A ferramenta tenta corrigir problemas estruturais de um PDF carregando o documento e regravando sua estrutura interna.",
        "Depois, tenta abrir o novo arquivo e verifica se o número de páginas corresponde ao original. Se essas verificações forem bem-sucedidas, você poderá baixar uma cópia reparada separada.",
        "Esse processo não garante que todos os documentos danificados possam ser reparados nem que o conteúdo perdido possa ser recuperado."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "A ferramenta é útil quando um PDF não abre corretamente ou parece ter problemas estruturais que impedem um leitor de PDF de processá-lo.",
        "Você pode experimentá-la quando tiver um PDF danificado e quiser verificar se é possível regravar sua estrutura com sucesso.",
        "Ela não é uma solução garantida para arquivos gravemente danificados, páginas ausentes ou textos e imagens perdidos."
      ]
    },
    {
      heading: "Como reparar um PDF",
      bullets: [
        "Selecione um arquivo PDF no seu dispositivo ou arraste-o para a área de envio.",
        "Confira o arquivo selecionado e inicie o reparo.",
        "Aguarde enquanto a ferramenta tenta carregar e regravar o documento.",
        "A ferramenta tenta abrir novamente o PDF reparado e comparar seu número de páginas com o original.",
        "Se a validação for concluída com sucesso, baixe o novo arquivo com o nome terminado em _repaired.pdf."
      ]
    },
    {
      heading: "Formatos compatíveis e limitações",
      paragraphs: [
        "A ferramenta aceita um arquivo PDF por vez e produz um PDF reparado. Não oferece seleção de páginas nem outras configurações de reparo.",
        "PDFs criptografados ou protegidos por senha não são compatíveis. A ferramenta não contorna senhas nem remove a criptografia.",
        "Uma validação bem-sucedida confirma que o arquivo regravado pode ser aberto novamente e mantém o mesmo número de páginas. Ela não verifica se todos os textos, imagens, fontes e detalhes de layout estão intactos.",
        "Arquivos gravemente danificados e conteúdos ausentes podem não ser recuperáveis. A regravação de um PDF também pode invalidar assinaturas digitais existentes."
      ]
    },
    {
      heading: "Seus arquivos e sua privacidade",
      paragraphs: [
        "O PDF é processado localmente no navegador. Ele não é enviado ao servidor da FoxiFile para reparo.",
        "O documento reparado é criado no navegador e baixado como um arquivo separado. O PDF original não é modificado.",
        "Mantenha uma cópia de segurança de documentos importantes e revise o arquivo reparado antes de utilizá-lo, especialmente se ele contiver informações importantes ou assinaturas."
      ]
    }
  ],
  articleLink: {
    label: "Leia o guia completo para reparar um PDF",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;