import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de PNG para ICO",
    "intro":  "Converta uma ou mais imagens PNG em arquivos de ícone ICO diretamente no navegador. Cada arquivo ICO inclui quatro tamanhos: 16 × 16, 32 × 32, 48 × 48 e 256 × 256 pixels. Visualize as imagens e baixe os ícones individualmente ou juntos em um arquivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "O único formato de entrada compatível é PNG.",
                                         "Cada arquivo pode ter até 50 MB.",
                                         "As imagens não podem ultrapassar 32.767 pixels em cada lado nem 100 milhões de pixels no total."
                                     ],
                         "paragraphs":  [
                                            "Envie ou arraste uma ou mais imagens PNG. Cada imagem é convertida em seu próprio arquivo ICO."
                                        ],
                         "heading":  "Adicionar imagens PNG"
                     },
                     {
                         "bullets":  [
                                         "Os quatro tamanhos são gerados automaticamente.",
                                         "As proporções originais são preservadas e a imagem é centralizada em uma área quadrada transparente.",
                                         "O redimensionamento utiliza suavização de imagem de alta qualidade."
                                     ],
                         "paragraphs":  [
                                            "Cada arquivo ICO contém quatro imagens PNG incorporadas nos tamanhos 16 × 16, 32 × 32, 48 × 48 e 256 × 256 pixels. Esses tamanhos atendem a usos comuns, incluindo ícones de aplicativos e atalhos do Windows."
                                        ],
                         "heading":  "Criar ícones ICO em vários tamanhos"
                     },
                     {
                         "bullets":  [
                                         "Baixe cada arquivo ICO separadamente.",
                                         "Baixe todos os ícones convertidos juntos em um arquivo png-to-ico.zip.",
                                         "Os arquivos ICO gerados mantêm os nomes dos arquivos PNG originais."
                                     ],
                         "paragraphs":  [
                                            "Confira cada imagem enviada e suas dimensões originais antes de baixar o ícone gerado."
                                        ],
                         "heading":  "Pré-visualização e download"
                     },
                     {
                         "bullets":  [
                                         "Somente imagens PNG são aceitas.",
                                         "A ferramenta cria arquivos ICO; ela não converte arquivos ICO novamente para PNG."
                                     ],
                         "paragraphs":  [
                                            "As imagens são decodificadas e convertidas usando os recursos de imagem e canvas do navegador. Seus arquivos são processados localmente no navegador e não são enviados."
                                        ],
                         "heading":  "Privacidade e processamento local"
                     }
                 ]
};

export default content;
