import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Torne um PDF digitalizado pesquisável com OCR",
  intro: "Reconheça o texto das páginas digitalizadas de um PDF e crie uma cópia na qual é possível pesquisar e selecionar texto. As imagens originais das páginas são mantidas e uma camada de texto invisível é adicionada.",
  sections: [
    {
      heading: "O que esta ferramenta faz",
      paragraphs: [
        "Utiliza o reconhecimento óptico de caracteres (OCR) para identificar texto em páginas de PDF digitalizadas.",
        "Mantém a imagem de cada página como fundo visual e adiciona uma camada de texto invisível que permite pesquisar e selecionar o texto reconhecido.",
        "Cria um download separado de um PDF pesquisável com a marca FoxiFile."
      ]
    },
    {
      heading: "Como tornar um PDF pesquisável",
      paragraphs: [
        "Adicione um ou mais arquivos PDF. Cada arquivo é processado separadamente, um de cada vez.",
        "Escolha os idiomas de reconhecimento: inglês, hebraico ou inglês e hebraico.",
        "Inicie o OCR para um arquivo. Quando o processamento terminar, baixe a cópia pesquisável."
      ]
    },
    {
      heading: "Quem pode usar",
      paragraphs: [
        "Útil para documentos digitalizados e PDFs baseados em imagens que não possuem uma camada de texto pesquisável.",
        "A qualidade do reconhecimento depende da nitidez da digitalização, da orientação das páginas e dos idiomas selecionados. Os resultados do OCR podem conter erros e devem ser verificados quando a precisão for importante."
      ]
    },
    {
      heading: "Formato compatível",
      paragraphs: [
        "Entrada: arquivos PDF (.pdf).",
        "Saída: um PDF pesquisável que mantém as imagens das páginas e adiciona uma camada de texto invisível. A marca FoxiFile é adicionada ao documento baixado."
      ]
    },
    {
      heading: "Privacidade",
      paragraphs: [
        "Seus arquivos são processados localmente no navegador e não são enviados para um servidor.",
        "Os arquivos originais não são substituídos. A ferramenta cria um download separado."
      ]
    }
  ]
};

export default content;