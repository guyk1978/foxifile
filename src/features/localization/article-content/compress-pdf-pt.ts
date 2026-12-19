import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticlePt: ArticleContent = {
  title: "Comprimir PDF sem enviar arquivos para um servidor",
  description: "Aprenda a comprimir arquivos PDF online sem enviá-los para um servidor. Escolha um nível de compressão, processe vários PDFs e baixe os resultados.",
  intro: "Arquivos PDF grandes podem dificultar o envio por e-mail, o compartilhamento e o armazenamento. O FoxiFile permite comprimir documentos PDF diretamente no navegador, sem enviá-los para um servidor do FoxiFile. Adicione um ou vários arquivos, escolha um nível de compressão e baixe os resultados individualmente ou juntos em um arquivo ZIP.",
  readingTime: "8 min de leitura",
  blocks: [
    s("1. O que significa comprimir um PDF sem enviá-lo para um servidor?",
      p("Muitos serviços de PDF online exigem que você envie o documento para um servidor remoto para processá-lo. O FoxiFile funciona de outra maneira: a compressão é realizada localmente no navegador, e seus arquivos não são enviados para um servidor do FoxiFile."),
      p("Isso pode ser útil ao trabalhar com documentos pessoais, arquivos comerciais, relatórios, faturas ou outros PDFs que você prefere manter no seu próprio dispositivo.")
    ),
    s("2. Como comprimir um PDF online com o FoxiFile",
      p("Você pode usar a ", a("ferramenta Compress PDF do FoxiFile", "/tools/compress-pdf/"), " seguindo algumas etapas simples."),
      l(
        ["**Abra a ferramenta:** acesse a página Compress PDF do FoxiFile."],
        ["**Adicione seus arquivos:** selecione um ou vários documentos PDF ou arraste-os para a área de envio."],
        ["**Escolha um nível de compressão:** selecione Light, Recommended ou Strong."],
        ["**Inicie a compressão:** processe seus documentos no espaço de trabalho."],
        ["**Baixe os resultados:** salve os PDFs individualmente ou reúna os resultados processados com sucesso em um arquivo ZIP."]
      ),
      p("A ferramenta mostra o tamanho do arquivo resultante para que você possa compará-lo com o original.")
    ),
    s("3. Escolha o nível de compressão PDF adequado",
      p("Cada documento pode reagir de maneira diferente à compressão. O FoxiFile oferece três níveis para que você escolha a abordagem mais adequada às suas necessidades."),
      l(
        ["**Light:** um perfil de compressão mais moderado e conservador."],
        ["**Recommended:** a opção padrão e um ponto de partida equilibrado para documentos do dia a dia."],
        ["**Strong:** um perfil mais agressivo quando reduzir o tamanho do arquivo é sua prioridade."]
      ),
      p("Se não souber qual nível escolher, comece com Recommended. Você pode alterar o nível e processar o arquivo novamente, se necessário.")
    ),
    s("4. Comprima vários arquivos PDF em um único lote",
      p("Você não precisa processar cada PDF separadamente. O FoxiFile permite adicionar vários documentos ao mesmo espaço de trabalho e processá-los em lote."),
      p("Você pode escolher um nível de compressão para cada arquivo. Depois do processamento, baixe cada resultado separadamente ou reúna os arquivos processados com sucesso em um único ZIP."),
      p("A compressão em lote é útil quando você prepara vários documentos para enviar por e-mail, compartilhar ou arquivar.")
    ),
    s("5. Reduza o tamanho de um PDF para enviar por e-mail e compartilhar",
      p("Serviços de e-mail e plataformas online podem impor limites ao tamanho dos anexos. Comprimir um PDF antes de enviá-lo pode facilitar o compartilhamento do documento."),
      l(
        ["**Anexos de e-mail:** tente reduzir um PDF grande antes de anexá-lo a uma mensagem."],
        ["**Envios online:** prepare documentos para sites e formulários."],
        ["**Aplicativos de mensagens:** torne os arquivos PDF mais práticos de compartilhar."],
        ["**Armazenamento:** reduza o espaço ocupado pelos documentos quando a compressão permitir."]
      ),
      p("O resultado depende do PDF original. Alguns documentos podem ficar consideravelmente menores, enquanto outros apresentam apenas uma pequena redução.")
    ),
    s("6. Seus arquivos PDF permanecem no seu dispositivo",
      p("A privacidade é uma parte importante da experiência FoxiFile. Seus arquivos PDF são processados localmente no navegador e não são enviados para um servidor. A compressão acontece no seu dispositivo, sem depender de um serviço remoto de processamento de arquivos."),
      p("Isso oferece mais controle sobre seus documentos quando você trabalha com informações particulares ou confidenciais.")
    ),
    s("7. O que acontece com o PDF depois da compressão?",
      p("Depois da compressão, o FoxiFile prepara o PDF resultante para download. Como parte da experiência FoxiFile, cada página do PDF gerado inclui o texto **Created with FoxiFile · foxifile.com**, junto com um link clicável para ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("O link oferece às pessoas que consultam o documento uma maneira prática de voltar ao FoxiFile e continuar usando suas ferramentas online. Essa atribuição faz parte intencionalmente do arquivo e deve ser considerada antes de distribuir documentos profissionalmente.")
    ),
    s("8. A compressão sempre reduz o tamanho de um PDF?",
      p("Não. A compressão não garante que todos os PDFs ficarão menores. O resultado depende de como o documento original foi criado, do conteúdo que ele inclui e das possibilidades de otimização."),
      l(
        ["Um PDF com imagens grandes pode oferecer mais oportunidades de redução."],
        ["Um documento que já está otimizado pode apresentar uma diferença pequena."],
        ["Alguns PDFs podem ficar ligeiramente maiores depois do processamento."]
      ),
      p("O FoxiFile compara o tamanho do arquivo resultante com o original e informa se ele ficou menor, maior ou aproximadamente do mesmo tamanho.")
    ),
    s("9. Por que escolher o FoxiFile para comprimir arquivos PDF?",
      p("O FoxiFile combina recursos práticos de compressão de PDF com um fluxo de trabalho diretamente no navegador."),
      l(
        ["**Sem enviar arquivos para um servidor:** seus PDFs são processados localmente no navegador."],
        ["**Três níveis de compressão:** escolha Light, Recommended ou Strong."],
        ["**Vários arquivos:** adicione e processe vários documentos PDF em um único lote."],
        ["**Downloads ZIP:** reúna vários resultados concluídos com sucesso em um arquivo."],
        ["**Comparação de tamanhos:** veja como o resultado se compara ao documento original."],
        ["**Sem instalação:** trabalhe diretamente no navegador."]
      )
    ),
    s("10. Comece a comprimir seus arquivos PDF",
      p("Seja para preparar um documento para enviar por e-mail, reduzir o espaço de armazenamento ou processar vários PDFs de uma só vez, o FoxiFile simplifica o processo."),
      p("Selecione seus arquivos, escolha um nível de compressão e baixe os resultados diretamente no seu dispositivo."),
      p("Comece com a ", a("ferramenta Compress PDF do FoxiFile", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "Posso comprimir um PDF sem enviá-lo para um servidor?",
      answer: ["Sim. O FoxiFile processa os arquivos PDF localmente no navegador. Seus documentos não são enviados para um servidor do FoxiFile."]
    },
    {
      question: "A ferramenta Compress PDF do FoxiFile é gratuita?",
      answer: ["Sim. Você pode usar a ferramenta Compress PDF do FoxiFile online sem instalar um programa no computador."]
    },
    {
      question: "Posso comprimir vários arquivos PDF ao mesmo tempo?",
      answer: ["Sim. Adicione vários arquivos PDF, escolha um nível de compressão para cada um e processe-os em lote. Você pode baixar os resultados individualmente ou juntos em um arquivo ZIP."]
    },
    {
      question: "Qual nível de compressão devo escolher?",
      answer: ["Recommended é um bom ponto de partida para documentos do dia a dia. Escolha Light para uma abordagem mais conservadora ou Strong se quiser experimentar um perfil de compressão mais agressivo."]
    },
    {
      question: "A compressão sempre reduzirá o tamanho do meu PDF?",
      answer: ["Não. Alguns PDFs ficam menores, enquanto outros podem manter um tamanho semelhante ou aumentar ligeiramente. O FoxiFile mostra a comparação real dos tamanhos após o processamento."]
    },
    {
      question: "O FoxiFile adiciona uma marca d'água aos PDFs comprimidos?",
      answer: ["Cada página do PDF resultante inclui o texto Created with FoxiFile · foxifile.com e um link clicável para foxifile.com. Essa atribuição faz parte intencionalmente do resultado."]
    }
  ],
  relatedTool: {
    label: "Comprimir PDF",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticlePt;