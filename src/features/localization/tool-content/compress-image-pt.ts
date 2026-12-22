import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimir imagens online",
  intro: "Reduza o tamanho dos arquivos de imagem diretamente no navegador. Processe várias imagens, escolha o formato e a qualidade, redimensione e tente atingir um tamanho de arquivo desejado.",
  sections: [
    {
      heading: "O que o compressor de imagens oferece",
      paragraphs: [
        "Comprima imagens individualmente ou em lote. Escolha a saída automática em WebP, mantenha um formato original compatível ou converta para WebP, JPEG ou PNG.",
        "O modo automático tenta exportar em WebP primeiro e usa PNG como alternativa se o navegador não oferecer suporte à exportação WebP."
      ],
      bullets: [
        "Escolha qualidade menor, equilibrada ou alta, ou defina um valor entre 10% e 100%.",
        "Defina largura e altura máximas mantendo a proporção da imagem.",
        "Defina um tamanho de arquivo desejado e permita redimensionamento adicional para tentar alcançá-lo.",
        "Personalize qualidade, formato, dimensões e tamanho desejado para cada imagem.",
        "Baixe os resultados individualmente ou em um arquivo ZIP."
      ]
    },
    {
      heading: "Como comprimir imagens",
      paragraphs: [
        "Adicione uma ou mais imagens, escolha a qualidade e o formato de saída e, se desejar, ative o redimensionamento ou o tamanho desejado. Inicie a compressão e baixe os arquivos concluídos."
      ],
      bullets: [
        "Use WebP ou JPEG para compressão com perda e qualidade ajustável.",
        "A exportação PNG não usa a configuração de qualidade da mesma forma que JPEG ou WebP.",
        "Com um tamanho desejado ativado, o compressor tenta níveis de qualidade menores. O redimensionamento adicional pode ajudar, mas não garante o tamanho solicitado."
      ]
    },
    {
      heading: "Privacidade e processamento de arquivos",
      paragraphs: [
        "A decodificação, o redimensionamento e a codificação das imagens acontecem no navegador. Os arquivos de saída são criados localmente para download e as imagens não são enviadas a um servidor de conversão."
      ]
    }
  ]
};

export default content;