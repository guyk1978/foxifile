import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de SVG para PNG",
    "intro":  "Converta um ou mais arquivos vetoriais SVG em imagens PNG diretamente no navegador. Mantenha as dimensões originais ou defina um tamanho personalizado, escolha um fundo transparente ou sólido, visualize os resultados e baixe imagens individuais ou um arquivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "O formato de entrada compatível é SVG.",
                                         "As dimensões são detectadas por width, height ou viewBox. Se não estiverem disponíveis, o padrão será 512 × 512 pixels."
                                     ],
                         "paragraphs":  [
                                            "Envie ou arraste um ou mais arquivos SVG. São aceitos arquivos de até 10 MB cada, e cada arquivo gera uma imagem PNG separada."
                                        ],
                         "heading":  "Adicionar arquivos SVG"
                     },
                     {
                         "bullets":  [
                                         "Defina largura e altura separadamente.",
                                         "Cada lado pode ter até 32.767 pixels.",
                                         "A área máxima de saída é de 100 milhões de pixels."
                                     ],
                         "paragraphs":  [
                                            "Por padrão, cada PNG utiliza as dimensões detectadas no SVG original. Ative o tamanho personalizado para definir largura e altura."
                                        ],
                         "heading":  "Escolher as dimensões de saída"
                     },
                     {
                         "paragraphs":  [
                                            "Escolha um fundo transparente para preservar a transparência ou desative essa opção e selecione uma cor de fundo sólida."
                                        ],
                         "heading":  "Definir o fundo"
                     },
                     {
                         "bullets":  [
                                         "Os downloads individuais mantêm o nome original com a extensão .png.",
                                         "Baixe todos os resultados em um arquivo svg-to-png.zip."
                                     ],
                         "paragraphs":  [
                                            "O conversor gera pré-visualizações PNG e mostra as dimensões de saída. Baixe cada imagem separadamente ou todas as imagens convertidas juntas."
                                        ],
                         "heading":  "Pré-visualização e download"
                     },
                     {
                         "bullets":  [
                                         "Seus arquivos são processados localmente no navegador e não são enviados.",
                                         "Dimensões de saída muito grandes podem ultrapassar os limites de tamanho ou de pixels."
                                     ],
                         "paragraphs":  [
                                            "O conteúdo SVG é limpo antes da renderização. Elementos não compatíveis, manipuladores de eventos, estilos e referências externas inseguras são removidos. Alguns recursos avançados de SVG podem, portanto, aparecer de forma diferente no PNG."
                                        ],
                         "heading":  "Processamento SVG e privacidade"
                     }
                 ]
};

export default content;
