import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticlePt: ArticleContent = {
  title: "Remover o fundo de uma imagem online – Removedor de fundo com IA grátis",
  description: "Remova fundos de imagens online com IA. Crie imagens PNG transparentes, processe várias fotografias e transfira os resultados diretamente no seu navegador.",
  intro: "Precisa de uma imagem transparente para uma página de produto, apresentação ou projeto de design? O FoxiFile ajuda a remover fundos de imagens online através de um processo com IA executado no seu navegador. Adicione uma ou mais imagens, processe cada uma individualmente, visualize o resultado e transfira um PNG transparente.",
  readingTime: "8 min de leitura",
  blocks: [
    s("1. Remova o fundo de uma imagem online com IA",
      p("Remover o fundo de uma imagem pode facilitar a utilização do objeto principal em páginas de produtos, apresentações, elementos gráficos e materiais de marketing. O FoxiFile utiliza um modelo de segmentação de imagens com IA para identificar o primeiro plano e criar um fundo transparente."),
      p("Pode visualizar a imagem original e o resultado antes de o transferir. A imagem exportada é um PNG com transparência e mantém a largura e a altura da imagem original.")
    ),
    s("2. Como remover o fundo de uma imagem",
      p("Utilize a ", a("ferramenta de remoção de fundo do FoxiFile", "/tools/remove-background/"), " para processar uma imagem em poucos passos."),
      l(
        ["**Abra a ferramenta:** Aceda à página do FoxiFile para remover fundos."],
        ["**Adicione as imagens:** Selecione um ou mais ficheiros de imagem compatíveis."],
        ["**Selecione uma imagem:** Escolha uma imagem na galeria do espaço de trabalho."],
        ["**Remova o fundo:** Inicie o processamento com IA dessa imagem."],
        ["**Visualize o resultado:** Compare a imagem original com a versão sem fundo."],
        ["**Transfira o PNG:** Guarde a imagem transparente no seu dispositivo."]
      ),
      p("Cada imagem é processada individualmente. Pode verificar o resultado antes de decidir quais os ficheiros que pretende transferir.")
    ),
    s("3. Como funciona a remoção de fundos com IA no seu navegador",
      p("O FoxiFile utiliza o modelo de segmentação de imagens BiRefNet-lite através do ONNX Runtime Web. A imagem é preparada como uma entrada de 512 × 512 píxeis para o modelo, que produz uma máscara do primeiro plano. O FoxiFile ajusta essa máscara às dimensões originais da imagem e aplica-a como transparência."),
      p("O PNG resultante mantém a largura e a altura originais. O modelo identifica automaticamente o objeto principal, mas a qualidade do resultado depende da imagem e da facilidade com que o objeto se distingue do fundo.")
    ),
    s("4. Torne transparente o fundo de uma imagem",
      p("O resultado é uma imagem PNG com um canal alfa. Assim, as áreas transparentes permanecem transparentes quando coloca a imagem sobre outro fundo."),
      l(
        ["**Imagens de produtos:** Coloque um produto sobre um fundo simples para um catálogo online."],
        ["**Apresentações:** Adicione uma pessoa ou um objeto a um diapositivo sem o ambiente original."],
        ["**Projetos de design:** Combine um objeto recortado com um novo fundo."],
        ["**Redes sociais e marketing:** Prepare imagens para composições, banners e elementos gráficos promocionais."]
      ),
      p("A transparência é preservada no ficheiro PNG transferido. Se converter o resultado para um formato que não suporte transparência, as áreas transparentes poderão ser preenchidas com uma cor sólida.")
    ),
    s("5. Remova fundos de várias imagens",
      p("Se precisar de preparar várias fotografias, pode adicionar várias imagens ao mesmo espaço de trabalho do FoxiFile. Selecione cada imagem e execute a remoção do fundo individualmente."),
      p("Os resultados concluídos podem ser transferidos um de cada vez. Também pode reunir os resultados processados com sucesso num arquivo ZIP, em vez de transferir cada PNG separadamente."),
      p("Este fluxo de trabalho pode ser útil ao preparar um conjunto de fotografias de produtos ou outras imagens. O tempo de processamento depende do dispositivo, do navegador e das dimensões das imagens.")
    ),
    s("6. As suas imagens são processadas localmente",
      p("O processo de remoção do fundo é executado no seu navegador. Os ficheiros de imagem selecionados são processados localmente no seu dispositivo e não são enviados para um serviço remoto de remoção de fundos."),
      p("No entanto, o navegador transfere o modelo e os recursos de execução necessários para utilizar esta funcionalidade. Esses recursos são independentes dos seus ficheiros de imagem pessoais. Depois de os recursos necessários estarem disponíveis, o processamento das imagens ocorre no navegador.")
    ),
    s("7. Compatibilidade do navegador e requisitos do WebGPU",
      p("A ferramenta de remoção de fundos utiliza o ONNX Runtime Web com o fornecedor de execução WebGPU. O seu navegador e dispositivo têm de suportar WebGPU para que esta funcionalidade possa funcionar."),
      p("Se o WebGPU não estiver disponível, a ferramenta não consegue iniciar a remoção do fundo. Esta implementação não disponibiliza uma alternativa WASM ou CPU para esta funcionalidade. Utilize um navegador atualizado num dispositivo com suporte para WebGPU. A velocidade de processamento pode variar consoante o hardware e o tamanho da imagem.")
    ),
    s("8. Que tipos de imagens oferecem melhores resultados?",
      p("A remoção de fundos é geralmente mais fácil quando o objeto principal tem contornos nítidos e um bom contraste em relação ao ambiente. Imagens bem iluminadas e com um objeto claramente identificável costumam fornecer informações visuais mais úteis ao modelo."),
      l(
        ["**Limites bem definidos:** Os objetos fáceis de distinguir do fundo podem ser segmentados com maior facilidade."],
        ["**Boa iluminação:** Uma iluminação uniforme pode ajudar a preservar os detalhes visíveis."],
        ["**Qualidade de imagem suficiente:** Imagens nítidas podem apresentar contornos mais claros do que fotografias desfocadas ou muito comprimidas."]
      ),
      p("Cabelos finos, objetos transparentes, desfocagem por movimento, sombras suaves, contornos complexos e cenas com pouco contraste podem ser difíceis de processar. Os resultados da IA não são garantidamente perfeitos, por isso visualize o resultado antes de o utilizar num design ou publicação final.")
    ),
    s("9. Porquê escolher o FoxiFile para remover fundos online?",
      p("O FoxiFile disponibiliza um fluxo de trabalho no navegador para remover fundos de imagens e transferir resultados transparentes."),
      l(
        ["**Segmentação com IA:** Identifique o objeto principal e crie uma máscara do fundo."],
        ["**Processamento local de imagens:** Os seus ficheiros são processados no navegador em vez de serem enviados para um serviço de remoção de fundos."],
        ["**Resultado PNG transparente:** Transfira imagens com canal alfa."],
        ["**Dimensões originais:** A imagem exportada mantém a largura e a altura originais."],
        ["**Espaço de trabalho para várias imagens:** Adicione várias fotografias e processe-as individualmente."],
        ["**Transferência ZIP:** Reúna os resultados concluídos num único arquivo."],
        ["**Sem instalação no computador:** Utilize a ferramenta num navegador compatível com WebGPU."]
      )
    ),
    s("10. Remova fundos de imagens com o FoxiFile",
      p("Quer esteja a preparar fotografias de produtos, a criar elementos gráficos para apresentações ou a adaptar um objeto principal a um novo design, o FoxiFile oferece uma forma simples de criar imagens PNG transparentes diretamente no navegador."),
      p("Adicione as imagens, processe-as uma de cada vez, verifique os resultados e transfira os ficheiros PNG de que precisa."),
      p("Comece a utilizar a ", a("ferramenta de remoção de fundo do FoxiFile", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "Posso remover o fundo de uma imagem sem a enviar para um servidor?",
      answer: ["Sim. O processamento da imagem ocorre localmente no seu navegador e o ficheiro selecionado não é enviado para um serviço remoto de remoção de fundos. No entanto, o navegador transfere o modelo e os recursos de execução necessários para a ferramenta."]
    },
    {
      question: "A ferramenta cria um fundo transparente?",
      answer: ["Sim. O resultado é exportado como PNG com um canal alfa, pelo que as áreas transparentes permanecem transparentes em aplicações e formatos que suportam transparência PNG."]
    },
    {
      question: "Posso remover fundos de várias imagens?",
      answer: ["Sim. Pode adicionar várias imagens ao espaço de trabalho e processar cada uma individualmente. Os resultados concluídos podem ser transferidos separadamente ou reunidos num arquivo ZIP."]
    },
    {
      question: "O resultado mantém as dimensões originais da imagem?",
      answer: ["Sim. A máscara do primeiro plano é redimensionada para as dimensões originais da imagem e aplicada à imagem original. O PNG exportado mantém a largura e a altura originais."]
    },
    {
      question: "Porque é que a ferramenta de remoção de fundos não inicia no meu navegador?",
      answer: ["A ferramenta requer WebGPU através do ONNX Runtime Web. Se o seu navegador ou dispositivo não suportar WebGPU, a remoção do fundo não pode ser iniciada. Atualmente, esta funcionalidade não disponibiliza uma alternativa WASM ou CPU."]
    },
    {
      question: "A IA remove todos os fundos na perfeição?",
      answer: ["Não. Os resultados dependem da imagem. Contornos nítidos do objeto e boa iluminação podem ajudar, enquanto cabelos finos, objetos transparentes, desfocagem, sombras e cenas com pouco contraste podem ser mais difíceis. Verifique o resultado antes de o utilizar."]
    }
  ],
  relatedTool: {
    label: "Remover fundo",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticlePt;