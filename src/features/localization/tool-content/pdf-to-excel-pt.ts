import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Converter tabelas PDF para Excel",
  intro: "Extraia texto selecionável de um PDF e organize as linhas detetadas num livro do Excel. Cada página com linhas detetadas torna-se uma folha separada.",
  sections: [
    { heading: "O que faz esta ferramenta?", paragraphs: ["A ferramenta lê a posição do texto em cada página do PDF, agrupa elementos próximos em linhas e exporta os dados para um ficheiro XLSX."] },
    { heading: "A quem se destina?", paragraphs: ["É útil quando um PDF contém texto selecionável organizado em linhas ou tabelas simples que pretende continuar a editar no Excel."] },
    { heading: "Como utilizar?", bullets: ["Carregue um único ficheiro PDF.", "Verifique as páginas onde foram detetadas linhas e abra uma pré-visualização, se necessário.", "Exporte os dados extraídos como um livro do Excel."] },
    { heading: "Formatos e limitações", paragraphs: ["Entrada: PDF. Saída: XLSX. Cada página com linhas detetadas torna-se uma folha separada. A deteção baseia-se na posição do texto, pelo que estruturas complexas podem não ser reconstruídas com precisão. PDFs digitalizados sem texto selecionável e ficheiros protegidos por palavra-passe não são suportados."] },
    { heading: "Os seus ficheiros e privacidade", paragraphs: ["O PDF é processado localmente no seu navegador e não é enviado para os servidores da FoxiFile."] }
  ]
};

export default content;