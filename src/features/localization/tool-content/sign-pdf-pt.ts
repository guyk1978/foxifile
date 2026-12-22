import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Assinar PDF online",
  intro: "Adicione sua assinatura manuscrita às páginas de um PDF. Desenhe uma assinatura, escolha a cor, posicione-a no documento, ajuste o tamanho e a rotação e baixe um novo PDF.",
  sections: [
    {
      heading: "O que a ferramenta Assinar PDF faz?",
      paragraphs: [
        "Esta ferramenta permite desenhar uma assinatura manuscrita diretamente no navegador e colocá-la nas páginas de um PDF. Você pode mover, redimensionar e girar cada assinatura posicionada antes de criar o novo documento.",
        "A assinatura é incorporada ao documento como uma imagem. A ferramenta não cria uma assinatura digital baseada em certificado, não verifica sua identidade e não oferece autenticação criptográfica do documento."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "A ferramenta é útil quando você precisa adicionar uma assinatura manuscrita visível a um PDF sem imprimir o documento para assiná-lo à mão."
      ],
      bullets: [
        "Pessoas que assinam formulários e documentos que aceitam uma assinatura manuscrita inserida.",
        "Profissionais que desejam adicionar uma assinatura visual a relatórios, cartas ou documentos comerciais.",
        "Qualquer pessoa que queira posicionar assinaturas em páginas específicas de um PDF."
      ]
    },
    {
      heading: "Como assinar um PDF",
      paragraphs: [
        "Envie um PDF, desenhe sua assinatura e posicione-a na página. Confira a posição e a aparência e baixe uma nova cópia assinada."
      ],
      bullets: [
        "Envie um arquivo PDF para abrir o documento e exibir a prévia das páginas.",
        "Desenhe sua assinatura na área de desenho. Você pode ampliar essa área, escolher uma cor ou apagar o desenho para começar novamente.",
        "Selecione Adicionar assinatura à página para colocá-la na página exibida no momento.",
        "Arraste uma assinatura posicionada para mudar sua localização. Use o controle de tamanho para ajustar a largura e o controle de rotação para girá-la.",
        "Navegue entre as páginas para adicionar assinaturas em outras páginas. É possível colocar mais de uma assinatura na mesma página.",
        "Selecione Baixar PDF assinado para criar e baixar um novo arquivo cujo nome termina em -signed.pdf."
      ]
    },
    {
      heading: "Opções de assinatura e arquivos compatíveis",
      paragraphs: [
        "A ferramenta aceita um arquivo PDF por vez. As assinaturas são desenhadas à mão em uma área de desenho; você pode escolher a cor, ampliar a área e apagar o desenho.",
        "Cada assinatura posicionada pode ser movida, redimensionada entre 15% e 65% da largura da prévia da página e girada entre -180 e 180 graus. Você também pode remover a assinatura selecionada e adicionar várias assinaturas em páginas diferentes.",
        "A assinatura é incorporada ao PDF como uma imagem PNG. Assinaturas digitais baseadas em certificados, verificação de identidade e assinaturas criptográficas não são compatíveis."
      ]
    },
    {
      heading: "Sua privacidade em primeiro lugar",
      paragraphs: [
        "Seu PDF é lido e processado localmente no navegador. O documento não é enviado ao servidor da FoxiFile para ser assinado.",
        "O arquivo original permanece inalterado. Um PDF assinado separado é criado para você baixar e salvar no seu dispositivo."
      ]
    }
  ]
};

export default content;