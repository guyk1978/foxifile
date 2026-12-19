import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticlePt: ArticleContent = {
  title: "Extrair páginas de PDF online – Selecione e salve páginas",
  description: "Extraia páginas de PDF online gratuitamente. Selecione páginas individuais ou intervalos e salve tudo em um único PDF ou em arquivos separados dentro de um ZIP, diretamente no navegador.",
  intro: "Precisa de apenas algumas páginas de um documento PDF extenso? Com o FoxiFile, você pode selecionar páginas individuais ou intervalos e salvar somente o que precisa. Reúna sua seleção em um novo PDF ou exporte cada página selecionada como um PDF separado dentro de um arquivo ZIP. Todo o processamento acontece diretamente no navegador.",
  readingTime: "8 min de leitura",
  blocks: [
    s("1. Extrair páginas de PDF online",
      p("Quando você precisa de apenas algumas páginas de um PDF longo, compartilhar ou armazenar o documento inteiro pode ser desnecessário. Extrair as páginas selecionadas permite criar um arquivo separado contendo somente as informações que deseja guardar ou compartilhar."),
      p("Com a ", a("ferramenta FoxiFile para extrair páginas de PDF", "/tools/extract-pdf-pages/"), ", você pode selecionar páginas individuais ou informar intervalos. Salve a seleção em um único PDF ou crie um PDF separado para cada página selecionada e baixe todos os arquivos juntos em um arquivo ZIP.")
    ),
    s("2. O que significa extrair páginas de um PDF?",
      p("Extrair páginas significa criar um novo documento PDF usando páginas selecionadas de um PDF existente. O documento original não é substituído nem editado durante esse processo."),
      p("Por exemplo, se um documento tiver 30 páginas e você precisar das páginas 2, 5 e 10 a 12, poderá selecionar essas páginas e criar um novo PDF contendo somente elas. Também é possível exportar cada página selecionada como um arquivo PDF separado.")
    ),
    s("3. Por que extrair páginas específicas de um PDF?",
      p("Existem vários motivos para criar um PDF menor em vez de enviar ou guardar um documento inteiro."),
      l(
        ["**Compartilhar informações relevantes:** Envie somente as páginas que contêm os detalhes necessários para outra pessoa."],
        ["**Separar partes de um documento:** Crie um arquivo específico com capítulos, formulários ou páginas de relatórios selecionados."],
        ["**Preparar documentos para envio:** Salve apenas as páginas exigidas para uma inscrição ou análise."],
        ["**Organizar seus arquivos:** Mantenha páginas relacionadas juntas em um documento separado."],
        ["**Evitar páginas desnecessárias:** Crie um PDF mais curto, fácil de consultar e compartilhar."]
      )
    ),
    s("4. Como extrair páginas de PDF com o FoxiFile",
      p("Use a ", a("ferramenta FoxiFile para extrair páginas de PDF", "/tools/extract-pdf-pages/"), " para criar um novo PDF com as páginas que você escolher."),
      l(
        ["**Abra a ferramenta:** Acesse a página de extração de páginas de PDF."],
        ["**Selecione um PDF:** Escolha um arquivo PDF no seu dispositivo."],
        ["**Confira as páginas:** A área de trabalho mostra um botão numerado para cada página."],
        ["**Escolha as páginas:** Selecione páginas individualmente ou informe números e intervalos."],
        ["**Escolha o formato de exportação:** Reúna as páginas selecionadas em um único PDF ou crie arquivos PDF separados."],
        ["**Extraia e baixe:** Inicie o processo e salve o PDF ou arquivo ZIP resultante."]
      ),
      p("Todas as páginas ficam selecionadas por padrão quando um PDF é carregado. Você pode alterar a seleção antes de iniciar a extração.")
    ),
    s("5. Selecionar páginas individuais ou intervalos",
      p("Você pode escolher as páginas diretamente na grade de seleção. Selecione uma página para incluí-la ou selecione-a novamente para removê-la da seleção."),
      p("Também é possível informar números de páginas e intervalos crescentes no campo de seleção. Separe cada entrada com vírgulas. Por exemplo:"),
      p("1, 3, 5-8, 12"),
      p("Este exemplo seleciona as páginas 1, 3, 5, 6, 7, 8 e 12. A numeração começa em 1, e todos os números precisam estar dentro da quantidade total de páginas do documento. Seleções duplicadas são removidas automaticamente."),
      p("A ferramenta também oferece os controles Selecionar tudo e Desmarcar tudo. As páginas selecionadas são organizadas em ordem crescente, preservando a sequência original do documento.")
    ),
    s("6. Escolher como salvar as páginas extraídas",
      p("O FoxiFile oferece duas maneiras de exportar as páginas selecionadas."),
      p("**Opção 1: Salvar as páginas selecionadas em um único PDF**"),
      p("Esta opção reúne todas as páginas selecionadas em um novo arquivo PDF. É útil quando você deseja criar um documento menor com várias páginas do original."),
      p("**Opção 2: Salvar cada página selecionada separadamente**"),
      p("Esta opção cria um arquivo PDF para cada página selecionada e reúne os arquivos em um ZIP. Por exemplo, ao selecionar as páginas 2, 5 e 8, serão criados três arquivos PDF separados dentro do ZIP."),
      p("Escolha o formato de exportação mais adequado à maneira como pretende organizar, compartilhar ou utilizar o conteúdo extraído.")
    ),
    s("7. Extrair páginas de PDF sem enviar arquivos",
      p("O FoxiFile processa o PDF selecionado diretamente no navegador. A ferramenta lê o arquivo no seu dispositivo e utiliza o processamento de PDF no navegador para criar os novos documentos. O PDF não é enviado a um servidor do FoxiFile para a extração das páginas."),
      p("O PDF ou arquivo ZIP resultante é preparado no navegador e baixado para o seu dispositivo. Assim, você pode extrair páginas sem enviar o documento a um serviço remoto de processamento de PDF.")
    ),
    s("8. Quando é útil extrair páginas de um PDF?",
      p("Extrair páginas selecionadas pode ajudar em diversas tarefas cotidianas e profissionais relacionadas a documentos."),
      l(
        ["**Relatórios de trabalho:** Compartilhe somente as páginas relevantes para um projeto ou uma conversa."],
        ["**Educação:** Salve exercícios, materiais de leitura ou capítulos específicos."],
        ["**Faturas e registros:** Crie um arquivo separado com as páginas necessárias para uma tarefa específica."],
        ["**Inscrições e formulários:** Extraia as páginas exigidas para o envio de uma solicitação."],
        ["**Contratos e acordos:** Prepare páginas específicas para análise ou consulta."],
        ["**Documentos pessoais:** Reúna páginas importantes sem duplicar o documento inteiro."]
      )
    ),
    s("9. Dicas para extrair páginas de PDF com precisão",
      p("Uma rápida conferência da seleção ajuda a garantir que o novo arquivo contenha todas as páginas necessárias."),
      l(
        ["**Confira os números das páginas:** A numeração começa em 1 e segue a ordem das páginas no PDF."],
        ["**Use intervalos para páginas consecutivas:** Digite 4-9 em vez de selecionar cada página separadamente."],
        ["**Combine seleções diferentes:** Use vírgulas para informar valores como 1, 4-6, 10."],
        ["**Confira o formato de exportação:** Escolha um único PDF ou arquivos separados dentro de um ZIP."],
        ["**Mantenha o PDF original:** A extração cria novos arquivos e não substitui o documento de origem."],
        ["**Revise as páginas selecionadas:** A ferramenta exporta as páginas na ordem crescente original."]
      ),
      p("A grade de seleção mostra os números das páginas, não pré-visualizações renderizadas. Por isso, confira a numeração no documento original ao escolher as páginas.")
    ),
    s("10. Extraia somente as páginas de PDF necessárias",
      p("Você não precisa de um editor de PDF completo para computador apenas para salvar algumas páginas de um documento. O FoxiFile oferece uma maneira simples de selecionar páginas individuais, informar intervalos e exportar o resultado."),
      p("Crie um único PDF quando quiser um documento mais curto ou escolha a exportação de páginas separadas quando precisar de arquivos individuais em um ZIP. O PDF original permanece inalterado."),
      p("Comece usando a ", a("ferramenta FoxiFile para extrair páginas de PDF", "/tools/extract-pdf-pages/"), " e salve exatamente as páginas de que precisa.")
    )
  ],
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "Posso extrair páginas específicas de um PDF?",
      answer: ["Sim. Selecione páginas individuais na grade ou informe números e intervalos, como 2, 4-7, 10. A ferramenta cria um novo arquivo contendo sua seleção."]
    },
    {
      question: "Posso extrair várias páginas que não estão em sequência?",
      answer: ["Sim. Informe vários números de páginas separados por vírgulas. Por exemplo, 1, 5, 9-11 seleciona as páginas 1, 5, 9, 10 e 11."]
    },
    {
      question: "Posso salvar as páginas extraídas como arquivos PDF separados?",
      answer: ["Sim. Escolha o modo de exportação de páginas separadas. O FoxiFile cria um PDF para cada página selecionada e reúne os arquivos em um ZIP."]
    },
    {
      question: "Posso reunir as páginas selecionadas em um único PDF?",
      answer: ["Sim. Escolha o modo de exportação em PDF único para reunir todas as páginas selecionadas em um novo documento PDF."]
    },
    {
      question: "Extrair páginas altera o PDF original?",
      answer: ["Não. A ferramenta cria novos arquivos PDF com base na sua seleção. O arquivo original no seu dispositivo não é substituído nem modificado."]
    },
    {
      question: "Meus arquivos PDF são enviados para um servidor?",
      answer: ["Não. A extração acontece no navegador. O PDF é lido no seu dispositivo e não é enviado a um servidor do FoxiFile para extrair as páginas."]
    }
  ],
  relatedTool: {
    label: "Extrair páginas de PDF",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticlePt;