import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Cortar páginas PDF online",
  intro: "Corte páginas PDF ajustando as margens ou selecionando uma área personalizada. Aplique o mesmo corte a todas as páginas ou escolha um intervalo específico e baixe um novo PDF.",
  sections: [
    {
      heading: "O que a ferramenta de corte de PDF faz?",
      paragraphs: [
        "Esta ferramenta permite alterar a área visível das páginas de um PDF. Você pode reduzir margens desnecessárias ou definir uma área retangular personalizada para controlar qual parte de cada página será exibida.",
        "O corte altera os limites de exibição da página. Isso não garante que o conteúdo fora da área visível seja excluído permanentemente do arquivo PDF."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "A ferramenta é útil quando as páginas PDF têm margens muito largas, quando você deseja enquadrar melhor o conteúdo ou quando precisa de um layout visual mais uniforme."
      ],
      bullets: [
        "Estudantes que preparam anotações, apostilas e materiais de estudo.",
        "Profissionais que ajustam o layout de relatórios e documentos.",
        "Qualquer pessoa que queira reduzir as margens visíveis ou destacar uma área específica das páginas PDF."
      ]
    },
    {
      heading: "Como cortar um PDF",
      paragraphs: [
        "Envie um PDF para carregar o documento e exibir uma pré-visualização da primeira página. Escolha um método de corte, selecione as páginas que deseja modificar e baixe o PDF cortado."
      ],
      bullets: [
        "Escolha Cortar margens para inserir valores separados para as margens superior, inferior, esquerda e direita, em milímetros.",
        "Escolha Corte livre para desenhar uma área retangular na página. Arraste dentro da área para movê-la ou use a alça do canto para redimensioná-la. Você pode redefinir a seleção e desenhar outra área.",
        "Aplique o corte a todas as páginas ou desative Todas as páginas e informe um intervalo, por exemplo: 1-3, 5, 8-10.",
        "Use a pré-visualização da primeira página como referência visual durante os ajustes. A pré-visualização não mostra um resultado separado para cada página selecionada.",
        "Selecione Baixar PDF cortado para criar e salvar o novo arquivo. O nome do arquivo baixado termina com -cropped.pdf."
      ]
    },
    {
      heading: "Opções de corte e arquivos compatíveis",
      paragraphs: [
        "A ferramenta aceita um arquivo PDF por vez. O corte por margens utiliza valores em milímetros para cada lado. O corte livre permite desenhar, mover e redimensionar uma seleção retangular na pré-visualização.",
        "Quando várias páginas são selecionadas, os mesmos valores de margem ou a mesma área relativa de corte livre são aplicados a todas elas. Não é possível definir uma área de corte livre diferente para cada página.",
        "A ferramenta atualiza o Crop Box das páginas PDF em vez de convertê-las em imagens. O conteúdo fora da área cortada pode continuar presente no PDF subjacente e ainda estar acessível em alguns leitores ou editores de PDF. Não use o corte visual como método seguro para remover informações confidenciais."
      ]
    },
    {
      heading: "Sua privacidade em primeiro lugar",
      paragraphs: [
        "Seu PDF é lido e processado localmente no navegador. O documento não é enviado ao servidor da FoxiFile para o corte.",
        "O arquivo original permanece inalterado. A ferramenta cria um PDF cortado separado que você pode baixar e salvar no seu dispositivo."
      ]
    }
  ]
};

export default content;