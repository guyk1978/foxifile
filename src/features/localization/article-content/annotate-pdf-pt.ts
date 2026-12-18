import type { ArticleContent } from "./types";

const annotatePdfArticlePt: ArticleContent = {
  title: "Como Anotar um PDF: Adicione Destaques, Notas e Desenhos Online",
  description: "Aprenda a anotar um PDF online com destaques, notas, setas e desenhos. Veja como marcar páginas, guardar as alterações e descarregar o documento anotado.",
  intro: "Anotar um PDF é uma forma prática de destacar informações importantes, adicionar comentários e assinalar partes de um documento sem alterar o texto original. Com uma ferramenta de anotação online, pode marcar páginas, desenhar e guardar uma nova cópia do ficheiro.",
  readingTime: "8 min de leitura",
  blocks: [
    {
      type: "section",
      heading: "O que significa anotar um PDF?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Anotar um PDF significa acrescentar elementos visuais ou comentários a um documento para explicar, destacar ou chamar a atenção para determinadas informações. As anotações podem incluir realces, notas, linhas, setas e formas."
          ]
        },
        {
          type: "paragraph",
          content: [
            "As anotações aparecem sobre as páginas do documento. Não reescrevem nem alteram o texto original do PDF. Isto torna a anotação útil para revisão, estudo, feedback e colaboração."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Por que motivo deve anotar um PDF?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "As anotações ajudam a organizar informação e a identificar rapidamente os pontos mais relevantes de um documento. Em vez de procurar novamente uma passagem, pode destacá-la ou acrescentar uma nota junto dela."
          ]
        },
        {
          type: "list",
          items: [
            ["Destacar definições, datas, números e ideias importantes."],
            ["Adicionar comentários durante a revisão de documentos."],
            ["Assinalar alterações ou pontos que precisam de atenção."],
            ["Desenhar setas e formas para explicar relações entre elementos."],
            ["Preparar materiais de estudo ou documentos para discussão."]
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como anotar um PDF online",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Pode utilizar uma ferramenta de anotação de PDF no navegador, sem instalar um programa adicional. O processo básico é simples:"
          ]
        },
        {
          type: "list",
          items: [
            ["Abra a ferramenta ", { type: "link", label: "Anotar PDF", href: "/tools/annotate-pdf/" }, "."],
            ["Selecione o ficheiro PDF no seu dispositivo."],
            ["Escolha o tipo de anotação, como realce, nota, desenho, linha, seta ou retângulo."],
            ["Selecione uma cor e ajuste a espessura da linha, quando disponível."],
            ["Clique ou desenhe na página para adicionar a anotação."],
            ["Repita o processo noutras páginas, se necessário."],
            ["Exporte e descarregue o PDF anotado."]
          ]
        },
        {
          type: "callout",
          title: "Privacidade",
          content: [
            "Nesta ferramenta, o ficheiro é processado localmente no navegador e não é enviado para um servidor."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como destacar texto num PDF",
      blocks: [
        {
          type: "paragraph",
          content: [
            "O realce é útil para identificar visualmente passagens importantes. Selecione o modo de realce e escolha uma cor antes de marcar a área pretendida na página."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Utilize cores de forma consistente. Por exemplo, pode reservar uma cor para conceitos principais e outra para datas ou tarefas. Evite realçar grandes blocos de texto, porque isso torna mais difícil identificar o que realmente importa."
          ]
        },
        {
          type: "paragraph",
          content: [
            "O realce é aplicado como uma camada visual sobre a página. Não altera nem extrai o texto original do documento."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como adicionar notas e comentários",
      blocks: [
        {
          type: "paragraph",
          content: [
            "As notas permitem acrescentar explicações, perguntas ou lembretes a uma página. Selecione a ferramenta de nota e clique no local onde pretende colocar o comentário. Introduza o texto quando lhe for solicitado."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Escreva comentários curtos e específicos. Uma nota como «Confirmar este valor» ou «Rever esta secção» é normalmente mais útil do que um comentário longo sem uma indicação clara."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como desenhar, adicionar setas e marcar áreas importantes",
      blocks: [
        {
          type: "paragraph",
          content: [
            "As ferramentas de desenho ajudam a explicar visualmente uma ideia ou a chamar a atenção para uma parte da página. Pode utilizar desenho livre, linhas, setas e retângulos."
          ]
        },
        {
          type: "list",
          items: [
            ["Desenho livre: faça círculos, sublinhados ou marcas à mão livre."],
            ["Linha: ligue visualmente dois pontos ou separe áreas."],
            ["Seta: indique uma direção ou a relação entre elementos."],
            ["Retângulo: contorne uma tabela, imagem ou bloco de conteúdo."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Escolha uma cor contrastante e uma espessura adequada para manter as marcas visíveis sem esconder o conteúdo do documento."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como anotar várias páginas de um PDF",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Se o documento tiver várias páginas, utilize os controlos de navegação para avançar ou recuar até à página que pretende marcar. As anotações podem ser adicionadas em diferentes páginas antes de exportar o ficheiro."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Antes de descarregar, percorra o documento e confirme se as marcas estão nas páginas certas. Verifique também se nenhuma anotação cobre texto ou imagens importantes."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Como guardar e descarregar um PDF anotado",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Quando terminar, utilize a opção de exportação para criar e descarregar uma nova cópia do PDF. O ficheiro exportado inclui as anotações visuais nas páginas correspondentes."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Na exportação desta ferramenta, as anotações são incorporadas nas páginas como conteúdo de imagem. Não são guardadas como objetos de anotação PDF independentes e editáveis. Por isso, mantenha uma cópia do PDF original caso precise de fazer alterações mais tarde."
          ]
        },
        {
          type: "callout",
          title: "Importante",
          content: [
            "As marcas visuais não constituem uma forma segura de ocultar informação confidencial. Para remover dados sensíveis, utilize uma ferramenta de redação própria e confirme que o conteúdo foi realmente removido."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Dicas para criar anotações claras e eficazes",
      blocks: [
        {
          type: "list",
          items: [
            ["Utilize poucas cores e mantenha o mesmo significado para cada uma."],
            ["Escreva notas curtas, junto ao conteúdo a que se referem."],
            ["Evite cobrir texto, números ou imagens importantes."],
            ["Use setas e formas apenas quando ajudarem a compreender a página."],
            ["Reveja todas as páginas antes de exportar o documento."],
            ["Guarde o PDF original separadamente do ficheiro anotado."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Uma boa anotação deve tornar o documento mais fácil de compreender. Se as marcas forem excessivas ou inconsistentes, podem dificultar a leitura em vez de a melhorar."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Perguntas frequentes",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Encontre respostas a algumas dúvidas comuns sobre como anotar documentos PDF."
          ]
        }
      ]
    }
  ],
  faqTitle: "Perguntas frequentes sobre anotações em PDF",
  faq: [
    {
      question: "Posso anotar um PDF gratuitamente online?",
      answer: [
        "Sim. Pode utilizar uma ferramenta de anotação de PDF no navegador para adicionar realces, notas e desenhos e depois descarregar uma nova cópia do documento."
      ]
    },
    {
      question: "Posso destacar texto num PDF?",
      answer: [
        "Sim. Selecione a ferramenta de realce, escolha uma cor e marque a área pretendida. O realce aparece sobre a página e não altera o texto original."
      ]
    },
    {
      question: "Posso adicionar comentários e notas a um PDF?",
      answer: [
        "Sim. A ferramenta de notas permite colocar comentários em locais específicos das páginas. Pode utilizá-los para perguntas, lembretes ou explicações."
      ]
    },
    {
      question: "As minhas anotações continuam editáveis depois de descarregar?",
      answer: [
        "Na exportação desta ferramenta, as anotações são incorporadas como conteúdo de imagem nas páginas. Não ficam disponíveis como objetos de anotação PDF independentes que possam ser editados separadamente."
      ]
    },
    {
      question: "O PDF original é alterado quando adiciono anotações?",
      answer: [
        "Não. A ferramenta cria uma nova cópia anotada. O ficheiro original no seu dispositivo não é substituído."
      ]
    },
    {
      question: "É seguro ocultar informação privada com um realce ou retângulo?",
      answer: [
        "Não. Um realce ou retângulo é apenas uma marca visual e pode não remover o conteúdo subjacente. Para ocultar dados confidenciais, utilize uma ferramenta de redação que remova efetivamente a informação."
      ]
    }
  ],
  relatedTool: {
    label: "Anotar PDF",
    href: "/tools/annotate-pdf/"
  }
};

export default annotatePdfArticlePt;