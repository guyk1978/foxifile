import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Notas adesivas",
  intro: "Crie, edite e organize notas diretamente no navegador. Adicione imagens e etiquetas, escolha cores e direção do texto e reorganize as notas arrastando-as.",
  sections: [
    {
      heading: "Criar e editar notas",
      paragraphs: [
        "Crie notas com um título e conteúdo escrito. Abra uma nota para atualizar o texto, o título e outros detalhes.",
        "Cada nota mostra a data de criação e pode ser editada ou excluída."
      ]
    },
    {
      heading: "Organizar e personalizar",
      bullets: [
        "Escolha entre oito cores para as notas.",
        "Adicione etiquetas separadas por vírgulas para agrupar notas relacionadas.",
        "Defina um número para a nota e altere a direção do texto.",
        "Arraste as notas para alterar a ordem."
      ]
    },
    {
      heading: "Trabalhar com o conteúdo",
      paragraphs: [
        "Anexe uma imagem a uma nota ou remova a imagem existente. Copie o título e o conteúdo de uma nota para a área de transferência."
      ]
    },
    {
      heading: "Privacidade e armazenamento local",
      paragraphs: [
        "As notas e imagens anexadas são armazenadas localmente no navegador usando IndexedDB. Esta ferramenta não envia suas notas para um servidor.",
        "Limpar os dados do navegador ou o armazenamento do site pode excluir permanentemente as notas salvas."
      ]
    }
  ]
};

export default content;