import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Gerador de códigos QR em lote",
  intro: "Crie vários códigos QR a partir de uma lista de textos, links ou dados de planilhas. Importe arquivos CSV ou Excel, selecione as colunas, personalize a aparência e baixe os códigos individualmente ou em um arquivo ZIP.",
  sections: [
    {
      heading: "O que é um gerador de códigos QR em lote?",
      paragraphs: [
        "Um gerador em lote cria vários códigos QR individuais a partir de uma coleção de valores em uma única operação. Em vez de inserir cada item separadamente, você pode colar uma lista ou importar uma planilha.",
        "Cada linha não vazia pode gerar seu próprio código QR. Valores duplicados são mantidos como entradas separadas."
      ]
    },
    {
      heading: "Adicionar seus dados",
      paragraphs: [
        "Cole uma lista com um valor por linha ou importe um arquivo CSV ou Excel. Se a planilha tiver várias colunas, selecione a coluna com o conteúdo que deseja codificar e, opcionalmente, outra coluna para os rótulos."
      ],
      bullets: [
        "Cole textos ou endereços de sites, um por linha.",
        "Importe arquivos CSV ou pastas de trabalho do Excel.",
        "Selecione a planilha e a coluna de conteúdo quando necessário.",
        "Use outra coluna para nomear ou identificar cada código.",
        "Linhas vazias são ignoradas, mas valores repetidos são mantidos."
      ]
    },
    {
      heading: "Personalizar e gerar códigos QR",
      paragraphs: [
        "Defina configurações comuns para todos os códigos: cores de primeiro plano e fundo, tamanho da imagem, margem e nível de correção de erros. As mesmas configurações são aplicadas a todo o lote."
      ],
      bullets: [
        "Confira quantos itens podem ser gerados.",
        "Veja a prévia e pesquise um item específico.",
        "Baixe cada código individualmente como imagem PNG.",
        "Crie um arquivo ZIP com todas as imagens QR.",
        "Imprima uma folha de códigos com seus rótulos."
      ]
    },
    {
      heading: "Como usar o gerador em lote",
      bullets: [
        "Cole uma lista ou envie um arquivo CSV ou Excel.",
        "Se importar uma planilha, selecione a planilha e a coluna de conteúdo.",
        "Se desejar, selecione uma coluna de rótulos.",
        "Ajuste as configurações dos códigos QR.",
        "Gere os códigos e confira os resultados.",
        "Baixe imagens individuais, crie um ZIP ou imprima a folha."
      ]
    },
    {
      heading: "Processamento local e privacidade",
      paragraphs: [
        "Sua lista e suas planilhas são processadas localmente no navegador. As informações usadas para criar os códigos QR não são enviadas para a FoxiFile nem para um serviço externo de geração de códigos."
      ]
    }
  ]
};

export default content;