import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteger páginas selecionadas de um PDF",
  intro: "Escolha as páginas que pretende proteger, defina uma palavra-passe partilhada para essas páginas e crie um arquivo .foxipdf da FoxiFile. Mais tarde, poderá pré-visualizar as páginas ou restaurar o documento como um PDF normal depois de desbloquear as páginas protegidas.",
  sections: [
    {
      heading: "O que faz esta ferramenta?",
      paragraphs: [
        "O PDF Protection Lab permite selecionar páginas específicas de um PDF e protegê-las com uma palavra-passe. Cada página selecionada é encriptada separadamente dentro de um arquivo FoxiFile.",
        "As páginas que não selecionar permanecem desprotegidas e podem ser visualizadas sem introduzir uma palavra-passe."
      ]
    },
    {
      heading: "A quem se destina?",
      bullets: [
        "A quem pretende restringir o acesso apenas a determinadas páginas de um documento.",
        "A quem precisa de manter algumas páginas acessíveis e proteger outras.",
        "A utilizadores que pretendem abrir um arquivo protegido mais tarde ou restaurá-lo como um PDF normal."
      ]
    },
    {
      heading: "Como proteger as páginas selecionadas",
      bullets: [
        "Carregue um ficheiro PDF e aguarde que as páginas sejam apresentadas.",
        "Selecione as páginas que pretende proteger. Pode utilizar Selecionar tudo ou Limpar seleção.",
        "Introduza uma palavra-passe com pelo menos 8 caracteres e confirme-a. A mesma palavra-passe será utilizada em todas as páginas selecionadas nesta operação.",
        "Inicie a proteção e aguarde que as páginas sejam encriptadas e validadas.",
        "Transfira o arquivo .foxipdf e guarde a palavra-passe num local seguro."
      ]
    },
    {
      heading: "Abrir ou restaurar um arquivo FoxiFile",
      paragraphs: [
        "Pode abrir um arquivo .foxipdf no leitor e percorrer as páginas. As páginas desprotegidas podem ser pré-visualizadas diretamente. Para visualizar uma página protegida, terá primeiro de a desbloquear com a respetiva palavra-passe.",
        "Também pode restaurar o documento completo como um PDF normal. Introduza a palavra-passe ou as palavras-passe necessárias para todas as páginas protegidas e, em seguida, transfira o PDF restaurado.",
        "O processo de restauro aceita uma palavra-passe partilhada ou palavras-passe diferentes para páginas protegidas individuais, quando o arquivo foi criado com palavras-passe distintas."
      ]
    },
    {
      heading: "Formato do ficheiro e notas sobre palavras-passe",
      paragraphs: [
        "A proteção cria um arquivo .foxipdf, um formato específico da FoxiFile e não um PDF padrão. Não pode ser aberto diretamente num leitor de PDF comum.",
        "O processo de proteção atual utiliza uma palavra-passe partilhada para todas as páginas selecionadas na mesma operação. Durante o restauro, podem ser introduzidas palavras-passe diferentes se o arquivo contiver páginas protegidas com palavras-passe distintas.",
        "Para obter um PDF normal, abra o arquivo na FoxiFile e conclua o processo de restauro."
      ]
    },
    {
      heading: "A sua privacidade",
      paragraphs: [
        "Os seus ficheiros são processados localmente no navegador e não são carregados para um servidor. O PDF original permanece no seu dispositivo e pode transferir diretamente o arquivo criado."
      ]
    }
  ]
};

export default content;