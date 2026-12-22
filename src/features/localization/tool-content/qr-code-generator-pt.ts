import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crie códigos QR para links, texto, Wi-Fi e contatos",
  intro: "Crie códigos QR personalizados diretamente no navegador. Escolha quais informações incluir, personalize a aparência, confira a prévia e baixe o resultado como imagem PNG ou arquivo SVG.",
  sections: [
    {
      heading: "O que é um gerador de códigos QR?",
      paragraphs: [
        "Um código QR é uma imagem escaneável que pode armazenar informações como o endereço de um site, uma mensagem de texto, dados de conexão Wi-Fi ou informações de contato.",
        "Esta ferramenta transforma as informações inseridas em um código QR que pode ser escaneado por um celular ou leitor compatível."
      ]
    },
    {
      heading: "Para que você pode criar um código QR?",
      paragraphs: [
        "Escolha um dos quatro tipos de conteúdo, de acordo com o que deseja compartilhar:"
      ],
      bullets: [
        "URL de site: crie um código que abre um site HTTP ou HTTPS.",
        "Texto: compartilhe uma mensagem de texto ou outras informações escritas.",
        "Wi-Fi: codifique o nome da rede e, quando necessário, a senha e o tipo de segurança.",
        "Contato: crie um cartão vCard com um nome e dados opcionais, como telefone, e-mail, organização, site e endereço."
      ]
    },
    {
      heading: "Como criar um código QR",
      paragraphs: [
        "Selecione o tipo de informação que deseja codificar, insira os dados necessários e confira a prévia."
      ],
      bullets: [
        "Escolha URL, Texto, Wi-Fi ou Contato.",
        "Insira as informações nos campos correspondentes.",
        "Personalize as cores e as configurações do código, se necessário.",
        "Confira o código gerado na prévia.",
        "Baixe como PNG ou SVG, ou copie a imagem PNG se o navegador oferecer suporte à gravação de imagens na área de transferência."
      ]
    },
    {
      heading: "Personalização e download do código QR",
      paragraphs: [
        "Escolha a cor do código e a cor do fundo. A ferramenta também exibe um aviso quando o contraste entre as cores pode ser muito baixo.",
        "Selecione um tamanho de 256, 512, 1024 ou 2048 pixels, um nível de correção de erros L, M, Q ou H e ajuste a margem ao redor do código de 0 a 8.",
        "Baixe o resultado como imagem PNG ou arquivo SVG. Você também pode copiar a imagem PNG quando o navegador oferecer os recursos de área de transferência necessários."
      ]
    },
    {
      heading: "Sua privacidade é importante",
      paragraphs: [
        "O conteúdo do código QR é gerado diretamente no navegador. A imagem é criada localmente e não é necessário enviar as informações inseridas para um serviço QR externo.",
        "Lembre-se de que um código QR de Wi-Fi pode conter a senha da sua rede. Compartilhe-o apenas com pessoas em quem você confia."
      ]
    }
  ],
  articleLink: {
    label: "Saiba como resolver problemas com códigos QR de Wi-Fi",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;