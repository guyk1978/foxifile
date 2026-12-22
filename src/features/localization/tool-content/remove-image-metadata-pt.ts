import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Remover metadados de imagens online",
    "intro": "Remova metadados incorporados criando novas cópias das imagens diretamente no navegador. Processe várias imagens e faça o download individualmente ou em um arquivo ZIP.",
    "sections": [
        {
            "heading": "Como funciona a remoção de metadados",
            "paragraphs": [
                "A ferramenta redesenha cada imagem em um novo canvas e exporta um novo arquivo. Isso remove os metadados incorporados que não são preservados durante a exportação, como informações EXIF comuns."
            ]
        },
        {
            "heading": "Adicionar e processar várias imagens",
            "bullets": [
                "Adicione imagens JPEG, PNG, WebP, HEIC ou HEIF.",
                "Processe as imagens individualmente ou vários arquivos na mesma sessão.",
                "Baixe cada imagem processada separadamente ou reúna os resultados em um arquivo ZIP."
            ]
        },
        {
            "heading": "Formatos de saída e qualidade",
            "paragraphs": [
                "Imagens JPEG, PNG e WebP são exportadas em seus respectivos formatos. Arquivos HEIC e HEIF são convertidos para PNG. A nova codificação pode alterar o tamanho do arquivo ou características da imagem; portanto, mantenha os originais se precisar de cópias sem alterações."
            ]
        },
        {
            "heading": "Processamento privado no navegador",
            "paragraphs": [
                "Suas imagens são processadas localmente no navegador e não são enviadas para um servidor. A ferramenta cria novos arquivos sem transmitir suas fotos."
            ]
        }
    ]
};

export default content;