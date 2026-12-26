import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Localizar e substituir texto",
  intro: "Encontre um texto específico no seu conteúdo e substitua todas as ocorrências correspondentes de uma só vez. O texto original permanece inalterado e a versão atualizada é exibida separadamente.",
  sections: [
    {
      heading: "Como localizar e substituir texto",
      bullets: [
        "Cole ou digite seu conteúdo no campo Texto original.",
        "Digite o texto que deseja localizar e o texto de substituição.",
        "Escolha se deseja diferenciar maiúsculas e minúsculas ou localizar apenas palavras inteiras.",
        "Confira a contagem de correspondências e selecione Substituir tudo.",
        "Copie o resultado quando estiver pronto."
      ]
    },
    {
      heading: "Opções de pesquisa",
      bullets: [
        "Diferenciar maiúsculas e minúsculas trata letras maiúsculas e minúsculas de forma diferente.",
        "Somente palavras inteiras evita encontrar o texto dentro de palavras maiores.",
        "Deixe o campo de substituição vazio para excluir o texto encontrado.",
        "A ferramenta faz buscas de texto comum, não buscas com expressões regulares."
      ]
    },
    {
      heading: "Processamento privado do texto",
      paragraphs: [
        "Seu texto é processado localmente no navegador e não é enviado para um servidor.",
        "O resultado é sempre calculado a partir do texto original, permitindo alterar as opções sem modificar a fonte."
      ]
    }
  ]
};

export default content;
