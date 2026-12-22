import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Adicionar texto às imagens",
    intro: "Adicione texto personalizado às suas imagens. Crie e edite várias camadas de texto, ajuste a aparência e a posição e exporte as imagens finalizadas.",
    sections: [
        {
            heading: "Adicionar e organizar camadas de texto",
            bullets: [
                "Adicione várias camadas de texto, selecione-as, duplique-as ou exclua-as.",
                "Mova, redimensione e gire o texto diretamente na pré-visualização.",
                "Altere a ordem das camadas e use as opções de desfazer e refazer."
            ]
        },
        {
            heading: "Personalizar a aparência",
            paragraphs: [
                "Edite o texto e escolha a fonte, o tamanho, a cor, o alinhamento e a opacidade. Aplique negrito, itálico e sublinhado.",
                "Visualize as alterações durante a edição. Trabalhe com várias imagens na mesma sessão e personalize cada uma separadamente."
            ]
        },
        {
            heading: "Exportar imagens",
            paragraphs: [
                "Baixe as imagens editadas em PNG, JPG ou WebP. Ajuste a qualidade de saída para os formatos JPG e WebP.",
                "Ao editar várias imagens, baixe todos os resultados juntos em um arquivo ZIP."
            ]
        },
        {
            heading: "Processamento privado no navegador",
            paragraphs: [
                "Suas imagens são processadas localmente no navegador e não são enviadas. São compatíveis os formatos JPEG, PNG, WebP, BMP, HEIC e HEIF."
            ]
        }
    ]
};

export default content;