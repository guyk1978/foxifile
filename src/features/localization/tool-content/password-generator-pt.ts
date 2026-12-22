import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crie uma senha forte no seu navegador",
  intro: "Gere uma senha aleatória e escolha o comprimento e os tipos de caracteres. A geração acontece localmente no navegador, sem enviar a senha para um servidor.",
  sections: [
    { heading: "O que o gerador de senhas faz?", paragraphs: ["A ferramenta cria uma senha aleatória usando os grupos selecionados. Combine letras maiúsculas, minúsculas, números e símbolos e copie o resultado para uma conta ou serviço."] },
    { heading: "Para quem é indicado?", paragraphs: ["É útil ao criar uma conta, substituir uma senha fraca ou reutilizada ou gerar uma senha exclusiva para um site ou aplicativo."] },
    { heading: "Como usar?", bullets: ["Escolha um comprimento entre 8 e 64 caracteres.", "Selecione pelo menos um grupo: maiúsculas, minúsculas, números ou símbolos.", "Opcionalmente, exclua caracteres fáceis de confundir, como O, 0, l e 1.", "Gere a senha e use o botão para copiá-la."] },
    { heading: "Aleatoriedade e força da senha", paragraphs: ["O gerador usa a API criptográfica de números aleatórios do navegador, com seleção sem viés e embaralhamento seguro. O indicador estima a entropia com base no comprimento e no conjunto escolhido. É uma estimativa teórica, não uma auditoria nem uma garantia de segurança."] },
    { heading: "Arquivos e privacidade", paragraphs: ["Nenhum arquivo é necessário. A senha é gerada localmente no navegador e não é enviada aos servidores da FoxiFile. A cópia depende da permissão da área de transferência. Guarde a senha em um local seguro e não a compartilhe."] }
  ],
  articleLink: { label: "Saiba como criar uma senha forte", href: "/articles/password-generator-without-uploading/" }
};

export default content;