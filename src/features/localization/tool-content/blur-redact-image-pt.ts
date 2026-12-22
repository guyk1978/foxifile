import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Desfocar e ocultar imagens online",
  intro: "Desfoque, pixelize ou cubra áreas selecionadas com um retângulo preto sólido. Edite imagens no navegador e baixe os resultados como PNG ou ZIP.",
  sections: [
    { heading: "Selecione uma área", paragraphs: ["Envie uma imagem e arraste sobre as partes que deseja alterar. Você pode criar várias áreas separadas e gerenciá-las individualmente."] },
    { heading: "Escolha um efeito", bullets: ["Desfoque: suaviza os detalhes.", "Pixelização: transforma os detalhes em um mosaico.", "Ocultação: cobre a área com um retângulo preto sólido."] },
    { heading: "Ajuste as áreas", paragraphs: ["Altere a intensidade do desfoque ou o tamanho dos pixels, selecione áreas existentes, desfaça a última ação ou remova todas as áreas."] },
    { heading: "Baixe as imagens", paragraphs: ["Exporte uma imagem como PNG. Ao editar várias imagens, baixe todos os resultados juntos em um arquivo ZIP."] },
    { heading: "Privacidade e informações confidenciais", paragraphs: ["O desfoque e a pixelização podem não ocultar completamente detalhes de identificação e não são uma ocultação segura. Para informações confidenciais, use o efeito preto sólido e confira a imagem exportada antes de compartilhá-la. As imagens são processadas localmente no navegador e não são enviadas."] },
    { heading: "Formatos e limites", paragraphs: ["Compatível com JPEG, PNG, WebP, BMP, HEIC e HEIF. Cada arquivo pode ter até 40 MB e a imagem pode conter até 100 megapixels."] }
  ]
};

export default content;