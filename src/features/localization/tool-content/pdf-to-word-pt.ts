import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Como converter PDF para Word",
  intro: "Converta documentos PDF em arquivos Word editáveis. Processe vários PDFs, baixe cada arquivo DOCX separadamente ou reúna os documentos convertidos em um único arquivo ZIP.",
  sections: [
    {
      heading: "O que a ferramenta PDF para Word faz?",
      paragraphs: [
        "A ferramenta converte documentos PDF em arquivos DOCX editáveis. Você pode adicionar vários PDFs e convertê-los individualmente ou processar toda a lista em sequência.",
        "O relatório de conversão pode indicar conteúdo removido, degradado ou substituído durante a conversão, permitindo verificar possíveis diferenças no documento resultante."
      ]
    },
    {
      heading: "Para quem é esta ferramenta?",
      paragraphs: [
        "É útil quando você precisa continuar editando no Microsoft Word ou em outro aplicativo compatível com DOCX o texto de um PDF. Pode ser usada com relatórios, documentos, formulários e outros PDFs que contenham texto selecionável."
      ]
    },
    {
      heading: "Como usar a ferramenta?",
      bullets: [
        "Envie um ou mais arquivos PDF.",
        "Se um PDF estiver protegido por senha, informe a senha quando solicitado.",
        "Converta um arquivo individual ou inicie a conversão de todos os arquivos da lista.",
        "Confira o status de conversão de cada arquivo e as alterações de conteúdo indicadas.",
        "Baixe cada arquivo DOCX separadamente ou baixe todos os documentos concluídos juntos em um arquivo ZIP."
      ]
    },
    {
      heading: "Quais formatos e opções são compatíveis?",
      paragraphs: [
        "O formato de entrada é PDF e o formato de saída é DOCX. Vários PDFs podem ser processados em sequência. Os documentos convertidos podem ser baixados individualmente ou juntos em um arquivo ZIP.",
        "A ferramenta extrai texto selecionável. PDFs digitalizados que contêm apenas imagens precisam de OCR antes da conversão. Esta ferramenta não oferece OCR. O relatório pode indicar conteúdo que não pôde ser totalmente preservado."
      ]
    },
    {
      heading: "O que acontece com seus arquivos?",
      paragraphs: [
        "Seus PDFs são processados localmente no navegador e não são enviados ao nosso servidor. Os documentos Word e o arquivo ZIP são gerados no navegador para download no seu dispositivo."
      ]
    }
  ]
};

export default content;