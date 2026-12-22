import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de HTML para PDF",
  intro: "Converta arquivos HTML e arquivos ZIP com páginas da web em documentos PDF diretamente no navegador. Visualize a página e depois imprima ou baixe um PDF.",
  sections: [
    {
      heading: "O que esta ferramenta faz",
      paragraphs: [
        "A ferramenta converte um documento HTML ou um projeto HTML compatível dentro de um arquivo ZIP em PDF. Os arquivos ZIP podem incluir imagens, folhas de estilo e fontes locais usadas pela página."
      ]
    },
    {
      heading: "Como converter HTML para PDF",
      bullets: [
        "Adicione um arquivo HTML ou um ZIP que contenha a página e seus recursos locais.",
        "Selecione o documento e confira a pré-visualização.",
        "Escolha Imprimir para abrir a janela de impressão do navegador ou Baixar PDF para criar um PDF A4 em orientação retrato.",
        "Salve o PDF no seu dispositivo."
      ]
    },
    {
      heading: "Privacidade e segurança",
      paragraphs: [
        "Seus arquivos são processados localmente no navegador e não são enviados. Por segurança, scripts, quadros incorporados, formulários e links ativos são removidos do documento preparado. Recursos externos não são buscados."
      ]
    },
    {
      heading: "Observações importantes",
      paragraphs: [
        "O layout do PDF pode ser diferente da página original, dependendo dos estilos, das fontes e da renderização do navegador. O download direto usa páginas A4 em orientação retrato e pode não reproduzir exatamente todos os layouts da web."
      ]
    }
  ]
};

export default content;