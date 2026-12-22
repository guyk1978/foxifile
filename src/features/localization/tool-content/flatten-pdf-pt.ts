import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Achatar PDF",
  intro: "Transforme campos de formulário interativos de um PDF em conteúdo estático ou converta cada página numa imagem dentro de um novo PDF. Escolha o método adequado ao seu documento.",
  sections: [
    {
      heading: "Escolha como achatar o PDF",
      paragraphs: [
        "Achatar campos de formulário transforma os campos interativos compatíveis em conteúdo estático da página. O restante conteúdo da página não é convertido numa imagem.",
        "Achatar tudo processa cada página como uma imagem PNG e insere as imagens num novo PDF. O conteúdo das páginas torna-se estático e o texto do documento resultante deixa de poder ser selecionado ou pesquisado."
      ]
    },
    {
      heading: "Como utilizar a ferramenta",
      bullets: [
        "Carregue um ficheiro PDF.",
        "Escolha Achatar campos de formulário ou Achatar tudo.",
        "Se escolher Achatar tudo, selecione uma qualidade de 1,5×, 2× ou 3×.",
        "Inicie o processo e transfira o PDF achatado."
      ]
    },
    {
      heading: "Qualidade e compatibilidade",
      paragraphs: [
        "Uma qualidade de renderização superior pode produzir imagens mais nítidas, mas também aumentar o tamanho do ficheiro e os recursos necessários ao processamento. Páginas muito grandes podem ultrapassar os limites de píxeis ou dimensões da área de desenho.",
        "O modo de campos de formulário não suporta formulários XFA e requer que o PDF contenha campos de formulário. Se o documento não tiver campos, pode utilizar o outro modo se for adequado às suas necessidades."
      ]
    },
    {
      heading: "Os seus ficheiros permanecem privados",
      paragraphs: [
        "O processamento do PDF ocorre localmente no seu navegador. O ficheiro não é enviado para um servidor."
      ]
    }
  ]
};

export default content;