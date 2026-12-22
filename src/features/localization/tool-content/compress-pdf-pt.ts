import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimir arquivos PDF sem fazer upload",
  intro: "Reduza o tamanho dos arquivos PDF diretamente no navegador. Escolha um nível de compressão, processe um ou vários arquivos e baixe os resultados sem enviar seus documentos para um servidor.",
  sections: [
    {
      heading: "O que a ferramenta de compressão de PDF faz?",
      paragraphs: [
        "A ferramenta ajuda a reduzir o tamanho dos documentos PDF. Arquivos menores podem ser mais fáceis de armazenar, compartilhar e anexar a e-mails.",
        "Você pode escolher um nível de compressão para cada arquivo e processá-los individualmente ou em conjunto."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "É útil para quem precisa reduzir o tamanho de documentos PDF antes de compartilhar, armazenar ou enviar.",
        "Também permite processar vários documentos PDF na mesma sessão."
      ],
      bullets: [
        "Pessoas que preparam anexos PDF para e-mails.",
        "Estudantes e profissionais que compartilham documentos.",
        "Quem organiza vários arquivos PDF."
      ]
    },
    {
      heading: "Como comprimir arquivos PDF",
      paragraphs: [
        "Adicione um ou mais arquivos PDF, escolha o nível de compressão de cada arquivo e inicie o processo."
      ],
      bullets: [
        "Selecione os arquivos PDF.",
        "Escolha a compressão Leve, Recomendada ou Forte.",
        "Comprima um arquivo individualmente ou use Comprimir tudo.",
        "Baixe cada resultado separadamente ou todos juntos em um arquivo ZIP."
      ]
    },
    {
      heading: "Formatos compatíveis",
      paragraphs: [
        "A ferramenta aceita documentos PDF e permite selecionar vários arquivos na mesma sessão.",
        "Os resultados são arquivos PDF. Você pode baixar vários resultados juntos em um arquivo ZIP."
      ]
    },
    {
      heading: "Sua privacidade vem em primeiro lugar",
      paragraphs: [
        "O processamento acontece localmente no navegador usando WebAssembly. Os documentos são processados no seu dispositivo e não são enviados para o nosso servidor.",
        "Você pode usar a ferramenta sem enviar seus documentos para um serviço remoto de processamento."
      ]
    }
  ],
  articleLink: {
    label: "Saiba mais sobre como comprimir PDF sem fazer upload",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;