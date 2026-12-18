import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const heicToJpgArticlePt: ArticleContent = {
  title: "Como converter HEIC para JPG online",
  description: "Aprenda a converter imagens HEIC e HEIF para JPG online. Escolha a qualidade JPEG, converta várias imagens e transfira os ficheiros convertidos.",
  intro: "As imagens HEIC são habitualmente utilizadas por dispositivos Apple para guardar fotografias de forma eficiente, mas nem todas as aplicações ou sites são compatíveis com este formato. Converter HEIC para JPG facilita a utilização das imagens em diferentes plataformas. O FoxiFile permite converter imagens HEIC e HEIF para JPEG, ajustar a qualidade de saída e transferir ficheiros individuais ou um ZIP com várias imagens convertidas.",
  readingTime: "8 min de leitura",
  blocks: [
    s("1. O que são ficheiros HEIC e HEIF?",
      p("HEIF significa High Efficiency Image File Format. É um formato de imagem moderno concebido para armazenar fotografias de forma eficiente, mantendo a qualidade da imagem. HEIC é uma extensão de ficheiro frequentemente utilizada para imagens guardadas neste formato."),
      p("As imagens HEIC estão frequentemente associadas a fotografias tiradas com iPhones e outros dispositivos Apple. Dependendo do dispositivo e das definições, os ficheiros de imagem podem utilizar a extensão .heic ou .heif."),
      p("Embora o HEIC seja útil para poupar espaço de armazenamento, alguns sites, aplicações mais antigas e fluxos de trabalho com imagens funcionam mais facilmente com ficheiros JPG.")
    ),
    s("2. Porquê converter HEIC para JPG?",
      p("JPG, também conhecido como JPEG, é amplamente suportado por navegadores, sistemas operativos, editores de imagem, formulários online e sistemas de gestão de conteúdos. Converter uma imagem HEIC para JPG pode facilitar a sua partilha ou carregamento."),
      l(
        ["**Maior compatibilidade:** O JPG funciona com uma grande variedade de sites e aplicações."],
        ["**Partilha mais simples:** Muitas plataformas aceitam imagens JPG sem exigir uma conversão adicional."],
        ["**Edição prática:** A maioria das ferramentas comuns de edição de imagens suporta JPG."],
        ["**Qualidade de saída flexível:** Pode escolher uma definição de qualidade que equilibre os detalhes visuais e o tamanho do ficheiro."]
      )
    ),
    s("3. HEIC vs. JPG: qual é a diferença?",
      p("HEIC e JPG são formatos de imagem, mas utilizam métodos de compressão diferentes. O HEIC foi concebido para armazenar imagens de forma eficiente, enquanto o JPG é um formato estabelecido com uma compatibilidade muito ampla."),
      l(
        ["**HEIC:** Proporciona frequentemente um armazenamento eficiente e é utilizado habitualmente por dispositivos Apple."],
        ["**JPG:** Oferece ampla compatibilidade com sites, aplicações e dispositivos."],
        ["**Compressão:** Ambos os formatos podem utilizar compressão com perdas, pelo que a conversão entre eles pode afetar os dados da imagem."],
        ["**Extensão do ficheiro:** Os ficheiros HEIC terminam normalmente em .heic, enquanto os ficheiros JPG terminam normalmente em .jpg ou .jpeg."]
      ),
      p("O melhor formato depende da forma como pretende utilizar a imagem. O HEIC pode ser conveniente para armazenamento, enquanto o JPG é muitas vezes uma escolha prática quando a compatibilidade é importante.")
    ),
    s("4. Como converter HEIC para JPG online",
      p("Pode converter as suas imagens com o ", a("conversor HEIC para JPG do FoxiFile", "/tools/heic-to-jpg/"), " seguindo alguns passos simples."),
      l(
        ["**Abra o conversor:** Aceda à ferramenta HEIC para JPG."],
        ["**Adicione as imagens:** Selecione um ou mais ficheiros HEIC ou HEIF."],
        ["**Verifique os ficheiros:** Consulte as pré-visualizações das imagens e as dimensões apresentadas."],
        ["**Escolha a qualidade:** Ajuste a definição de qualidade JPEG para as imagens que pretende converter."],
        ["**Inicie a conversão:** Converta uma imagem individual ou utilize a opção de conversão em lote."],
        ["**Transfira os resultados:** Transfira os ficheiros JPG individualmente ou reúna todos os ficheiros convertidos num arquivo ZIP."]
      ),
      { type: "callout", title: "Pronto para converter?", content: ["Abra o ", a("conversor HEIC para JPG", "/tools/heic-to-jpg/"), " e comece."] }
    ),
    s("5. Como escolher a qualidade JPEG adequada",
      p("A qualidade JPEG influencia o equilíbrio entre os detalhes da imagem e o tamanho do ficheiro de saída. As definições de qualidade mais elevadas geralmente preservam mais detalhes visuais, enquanto as definições mais baixas aplicam uma compressão mais intensa."),
      p("O conversor do FoxiFile disponibiliza um controlo deslizante de qualidade entre 40% e 100%, em incrementos de 5%. A definição predefinida é 90%."),
      l(
        ["**Qualidade elevada:** Um bom ponto de partida quando é importante preservar os detalhes visuais."],
        ["**Qualidade média:** Pode proporcionar um equilíbrio prático entre o aspeto e o tamanho do ficheiro."],
        ["**Qualidade baixa:** Pode reduzir o tamanho do ficheiro de saída, mas também introduzir mais artefactos de compressão visíveis."]
      ),
      p("Não existe uma definição ideal para todas as imagens. Comece pela definição predefinida, verifique o resultado convertido e ajuste a qualidade se necessário.")
    ),
    s("6. Como converter várias imagens HEIC de uma só vez",
      p("Se tiver várias fotografias HEIC, convertê-las uma a uma pode demorar mais do que o necessário. O conversor do FoxiFile permite adicionar várias imagens e processá-las através da opção de conversão em lote."),
      p("Depois de adicionar os ficheiros, pode verificar as imagens e as respetivas definições de qualidade e, em seguida, iniciar a conversão em lote. O conversor processa as imagens pendentes e disponibiliza os resultados para transferência."),
      p("Pode transferir as imagens convertidas individualmente ou utilizar a opção ZIP para reunir os ficheiros convertidos num único arquivo. Esta opção é conveniente quando prepara um conjunto de fotografias para partilhar ou carregar.")
    ),
    s("7. O que acontece durante a conversão de HEIC para JPG?",
      p("Um conversor tem de descodificar a imagem HEIC ou HEIF de origem e codificar a imagem resultante no formato JPEG. São formatos de imagem diferentes, pelo que a conversão envolve mais do que uma simples alteração da extensão do ficheiro."),
      p("O FoxiFile utiliza a biblioteca JavaScript ", a("heic-to", "https://www.npmjs.com/package/heic-to"), " para efetuar a conversão de HEIC para JPEG. O conversor cria uma imagem JPEG e aplica a definição de qualidade selecionada."),
      p("A imagem convertida é disponibilizada como um novo ficheiro JPG. A alteração do formato de saída não transforma o próprio ficheiro HEIC original num ficheiro JPG.")
    ),
    s("8. Sugestões para obter melhores resultados",
      l(
        ["**Comece pela imagem original:** Sempre que possível, utilize o ficheiro HEIC ou HEIF original em vez de uma cópia que já tenha sido comprimida."],
        ["**Escolha uma definição de qualidade adequada:** Comece pela definição predefinida de 90% e ajuste-a de acordo com as suas necessidades."],
        ["**Verifique a imagem convertida:** Confirme se o resultado é adequado antes de o partilhar ou carregar."],
        ["**Guarde o ficheiro original:** Conserve a imagem de origem se puder precisar dela novamente no formato original."],
        ["**Experimente primeiro um pequeno grupo:** Ao trabalhar com muitas imagens, verificar alguns resultados pode ajudar a escolher uma definição de qualidade adequada."]
      )
    ),
    s("9. Problemas comuns na conversão HEIC e sugestões",
      p("Por vezes, a conversão pode não funcionar como esperado. As verificações seguintes podem ajudar a resolver situações comuns."),
      l(
        ["**O ficheiro não é aceite:** Confirme que o ficheiro selecionado é uma imagem HEIC ou HEIF e que não está danificado."],
        ["**Não é possível converter a imagem:** Tente selecionar novamente o ficheiro original. Um ficheiro transferido parcialmente ou danificado pode não ser legível."],
        ["**O resultado parece diferente:** O JPEG utiliza compressão com perdas. Experimente uma definição de qualidade superior e compare o resultado."],
        ["**O ficheiro de saída não está onde esperava:** Verifique a área de transferências do navegador ou a localização configurada para os downloads."],
        ["**Ocorre um problema na conversão em lote:** Verifique o estado de cada imagem e tente converter individualmente o ficheiro problemático."]
      ),
      p("Se um determinado ficheiro continuar a falhar, poderá utilizar uma variante de imagem que o conversor não consegue processar. Experimentar outra imagem original pode ajudar a determinar se o problema é específico desse ficheiro.")
    ),
    s("10. Escolha o formato certo para as suas imagens",
      p("O HEIC é útil quando é importante armazenar imagens de forma eficiente, enquanto o JPG é muitas vezes mais conveniente quando precisa de ampla compatibilidade. Ter ambos os formatos disponíveis permite escolher o mais adequado para cada situação."),
      p("Quando precisar de uma versão JPG de uma fotografia HEIC ou HEIF, utilize o ", a("conversor HEIC para JPG do FoxiFile", "/tools/heic-to-jpg/"), " para ajustar a qualidade de saída, converter imagens individuais ou em lote e transferir os resultados.")
    )
  ],
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "Como posso converter HEIC para JPG online?",
      answer: ["Abra o ", a("conversor HEIC para JPG do FoxiFile", "/tools/heic-to-jpg/"), ", adicione a sua imagem HEIC ou HEIF, escolha uma definição de qualidade JPEG e inicie a conversão. Depois poderá transferir o ficheiro JPG resultante."]
    },
    {
      question: "HEIC e HEIF são a mesma coisa?",
      answer: ["HEIF é o nome do formato de ficheiro de imagem, enquanto HEIC é uma extensão frequentemente utilizada para imagens guardadas nesse formato. O conversor do FoxiFile suporta ficheiros .heic e .heif."]
    },
    {
      question: "Por que razão devo converter HEIC para JPG?",
      answer: ["O JPG é amplamente suportado por sites, aplicações e dispositivos. Converter HEIC para JPG pode facilitar o carregamento, a partilha e a edição de uma imagem, bem como a sua utilização em aplicações que não aceitam ficheiros HEIC."]
    },
    {
      question: "Posso escolher a qualidade do JPG?",
      answer: ["Sim. O conversor do FoxiFile disponibiliza um controlo deslizante de qualidade JPEG entre 40% e 100%, em incrementos de 5%. A definição predefinida é 90%. Os valores mais elevados geralmente preservam mais detalhes visuais, enquanto os valores mais baixos aplicam uma compressão mais intensa."]
    },
    {
      question: "Posso converter várias imagens HEIC de uma só vez?",
      answer: ["Sim. Pode adicionar várias imagens HEIC ou HEIF e utilizar a opção de conversão em lote. Após a conversão, pode transferir os ficheiros JPG individualmente ou todos juntos num arquivo ZIP."]
    },
    {
      question: "A conversão de HEIC para JPG substitui a imagem original?",
      answer: ["Não. O conversor cria um novo ficheiro JPG para transferência. O ficheiro HEIC ou HEIF original não é substituído pelo ficheiro convertido."]
    }
  ],
  relatedTool: {
    label: "Converter HEIC para JPG",
    href: "/tools/heic-to-jpg/"
  }
};

export default heicToJpgArticlePt;