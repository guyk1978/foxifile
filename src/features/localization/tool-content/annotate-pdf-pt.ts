import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Anote arquivos PDF diretamente no navegador",
  intro: "Adicione destaques, notas de texto e desenhos a documentos PDF diretamente no navegador. Confira as alterações e baixe uma cópia anotada sem enviar o arquivo.",
  sections: [
    {
      heading: "O que a ferramenta Annotate PDF faz?",
      paragraphs: [
        "O Annotate PDF permite marcar páginas de PDF com destaques, notas de texto, desenhos à mão livre, linhas, setas e retângulos.",
        "Você pode navegar entre páginas, escolher cores e espessuras, desfazer ações recentes e excluir anotações selecionadas."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "Ela é útil quando você precisa revisar um documento, destacar informações importantes ou adicionar comentários visuais antes de compartilhá-lo.",
        "Você pode usá-la com documentos pessoais, materiais de estudo, arquivos de trabalho e outros PDFs que precisem de comentários visuais."
      ],
      bullets: [
        "Estudantes que destacam trechos importantes dos materiais de estudo.",
        "Profissionais que revisam documentos e sinalizam pontos que merecem atenção.",
        "Qualquer pessoa que queira adicionar notas ou desenhos simples a um PDF."
      ]
    },
    {
      heading: "Como anotar um PDF",
      paragraphs: [
        "Envie um PDF, escolha uma ferramenta de anotação e adicione marcações à página. Navegue pelas páginas conforme necessário e baixe o documento anotado."
      ],
      bullets: [
        "Selecione um arquivo PDF ou arraste-o para a ferramenta.",
        "Escolha destaque, nota de texto, desenho livre, linha, seta ou retângulo.",
        "Selecione uma cor e uma espessura e adicione a anotação.",
        "Desfaça ações recentes ou exclua uma anotação selecionada.",
        "Baixe o PDF final quando terminar."
      ]
    },
    {
      heading: "Ferramentas de anotação e opções de edição",
      paragraphs: [
        "Escolha entre as cores predefinidas ou use o seletor de cores personalizado. As ferramentas de desenho e formas oferecem quatro níveis de espessura.",
        "Na exportação, as anotações são incorporadas ao PDF como uma camada de imagem. Elas continuam visíveis no documento, mas não são objetos de anotação PDF independentes que possam ser editados em outros aplicativos."
      ],
      bullets: [
        "Destaque áreas e adicione notas de texto.",
        "Desenhe à mão livre ou adicione linhas, setas e retângulos.",
        "Escolha entre seis cores predefinidas ou selecione uma cor personalizada.",
        "Use quatro espessuras, desfaça ações recentes e exclua marcações selecionadas."
      ]
    },
    {
      heading: "Sua privacidade em primeiro lugar",
      paragraphs: [
        "Seu PDF é lido e processado localmente no navegador. A ferramenta usa o arquivo selecionado para exibir as páginas e criar o PDF anotado para download; o documento não é enviado ao nosso servidor.",
        "As anotações permanecem na sessão atual do navegador enquanto você trabalha. Baixe o PDF final para guardar uma cópia das alterações."
      ]
    }
  ],
  articleLink: {
    label: "Saiba mais sobre como anotar arquivos PDF",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;