import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de EPUB para PDF",
    "intro":  "Converta livros digitais EPUB em arquivos PDF para baixar diretamente no navegador. Adicione vários livros, converta-os individualmente ou todos de uma vez e baixe PDFs separados ou um único arquivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Converta vários livros EPUB na mesma sessão.",
                                         "Baixe cada PDF separadamente ou todos os livros convertidos em um arquivo ZIP.",
                                         "Oferece suporte a textos em hebraico e latim."
                                     ],
                         "paragraphs":  [
                                            "O conversor segue a ordem de leitura dos capítulos e reconstrói o conteúdo legível no formato PDF. Ele oferece suporte a texto, títulos, parágrafos, citações, listas numeradas e com marcadores, além de muitas imagens incorporadas. Os títulos também são usados para criar marcadores PDF e facilitar a navegação."
                                        ],
                         "heading":  "O que esta ferramenta faz"
                     },
                     {
                         "heading":  "Como converter EPUB para PDF",
                         "bullets":  [
                                         "Selecione ou arraste um ou mais arquivos EPUB para a área de envio.",
                                         "Converta um livro individual ou inicie a conversão de todos os livros da lista.",
                                         "Baixe cada PDF concluído ou todos os resultados juntos em um arquivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Cada arquivo EPUB deve ter no máximo 50 MB. Também há um limite de conteúdo para manter o processamento controlado. Layouts complexos e recursos não compatíveis podem ser simplificados ou omitidos. O layout do PDF é reconstruído e pode não corresponder exatamente à aparência original do EPUB."
                                        ],
                         "heading":  "Limites de arquivo e formatação"
                     },
                     {
                         "paragraphs":  [
                                            "Seus arquivos são processados localmente no navegador e não são enviados para um servidor. Selecione os arquivos EPUB que deseja converter e baixe os PDFs resultantes no seu dispositivo."
                                        ],
                         "heading":  "Privacidade"
                     }
                 ]
};

export default content;
