import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparar documentos PDF",
  intro: "Compare duas versões de um PDF para identificar texto adicionado, removido ou que permaneceu inalterado. O FoxiFile compara o texto extraído página por página e apresenta as diferenças num relatório claro.",
  sections: [
    {
      heading: "O que faz a ferramenta Comparar PDF?",
      paragraphs: [
        "A ferramenta lê o texto de um PDF original e de uma versão atualizada e, em seguida, compara as páginas e linhas correspondentes. Os resultados mostram as linhas adicionadas, as removidas e as páginas que contêm alterações."
      ]
    },
    {
      heading: "Para quem é esta ferramenta?",
      paragraphs: [
        "É útil para rever versões atualizadas de contratos, relatórios, manuais, propostas e outros documentos PDF com texto. Ajuda a identificar alterações entre uma versão anterior e uma versão mais recente."
      ]
    },
    {
      heading: "Como comparar dois PDFs",
      bullets: [
        "Carregue o PDF original na primeira área de ficheiros.",
        "Carregue o PDF atualizado na segunda área.",
        "Inicie a comparação e aguarde enquanto o texto é extraído e comparado.",
        "Consulte o resumo e a lista, página a página, das linhas adicionadas e removidas."
      ]
    },
    {
      heading: "Ficheiros suportados e limites",
      bullets: [
        "Ambos os ficheiros têm de ser documentos PDF.",
        "Cada ficheiro pode ter até 100 MB e um máximo de 250 páginas.",
        "A comparação baseia-se no texto extraído e associa as páginas pelos respetivos números.",
        "Páginas digitalizadas sem uma camada de texto extraível podem ser indicadas como indisponíveis. A ferramenta não executa OCR.",
        "A ferramenta compara o conteúdo textual, não o aspeto visual, as imagens, os tipos de letra ou a formatação."
      ]
    },
    {
      heading: "Os seus ficheiros permanecem no seu dispositivo",
      paragraphs: [
        "A extração e a comparação do texto são realizadas localmente no navegador. Os documentos não são enviados para um servidor. A ferramenta apresenta um relatório e não cria um PDF combinado ou editado."
      ]
    }
  ]
};

export default content;