import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteger PDF com senha",
  intro: "Proteja seus arquivos PDF com uma senha e criptografia AES-256. Defina e confirme uma senha, verifique sua força e baixe um novo PDF criptografado.",
  sections: [
    {
      heading: "O que a ferramenta Proteger PDF faz?",
      paragraphs: [
        "Proteger PDF adiciona criptografia com senha aos documentos PDF. A senha escolhida será necessária para abrir o arquivo protegido.",
        "A ferramenta usa criptografia AES-256 e verifica o arquivo criptografado antes de disponibilizá-lo para download."
      ]
    },
    {
      heading: "Para quem esta ferramenta é indicada?",
      paragraphs: [
        "A ferramenta é útil quando você precisa compartilhar ou armazenar documentos PDF com uma camada adicional de proteção por senha."
      ],
      bullets: [
        "Pessoas que compartilham documentos e querem permitir a abertura apenas a quem conhece a senha.",
        "Profissionais que protegem relatórios, documentos comerciais e outros arquivos PDF.",
        "Qualquer pessoa que queira proteger um PDF antes de enviá-lo ou armazená-lo."
      ]
    },
    {
      heading: "Como proteger um PDF",
      paragraphs: [
        "Envie um ou mais arquivos PDF, escolha uma senha para cada arquivo e baixe as cópias protegidas."
      ],
      bullets: [
        "Envie ou arraste seus arquivos PDF para a área de upload. É possível adicionar vários arquivos.",
        "Selecione um arquivo na lista para abrir suas configurações de proteção.",
        "Digite uma senha com pelo menos 6 caracteres e digite-a novamente para confirmar.",
        "Consulte o indicador de força e escolha uma senha forte e exclusiva.",
        "Selecione Protect PDF e aguarde a conclusão da criptografia e da verificação.",
        "Selecione Download protected PDF para salvar o novo arquivo. Repita o processo para cada arquivo."
      ]
    },
    {
      heading: "Senha e opções de criptografia",
      paragraphs: [
        "Cada PDF tem suas próprias configurações de senha. Você pode mostrar ou ocultar os campos e consultar um indicador de força enquanto digita.",
        "A senha deve ter pelo menos 6 caracteres e os dois campos devem ser iguais. A ferramenta usa criptografia AES-256 (AESv3) e verifica o resultado antes de confirmar o sucesso.",
        "Arquivos PDF que já estejam criptografados ou protegidos por senha não são compatíveis. Envie um PDF sem proteção."
      ]
    },
    {
      heading: "Sua privacidade é importante",
      paragraphs: [
        "Seus arquivos PDF são processados localmente no navegador e não são enviados ao servidor da FoxiFile para proteção.",
        "Os arquivos originais permanecem inalterados. Um PDF criptografado separado é criado para download. Guarde sua senha em um local seguro: você precisará dela para abrir o arquivo protegido."
      ]
    }
  ]
};

export default content;