import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Converter Excel para CSV",
    "intro":  "Converta planilhas do Excel em arquivos CSV diretamente no navegador. Escolha uma planilha, confira a pré-visualização e baixe um ou vários arquivos.",
    "sections":  [
                     {
                         "heading":  "Como converter Excel para CSV",
                         "bullets":  [
                                         "Envie um ou mais arquivos XLSX ou XLS.",
                                         "Selecione a planilha que deseja converter.",
                                         "Confira a pré-visualização, que mostra até 25 linhas e 15 colunas.",
                                         "Converta a planilha selecionada e baixe o arquivo CSV gerado."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Você pode processar vários arquivos do Excel na mesma sessão. Quando vários arquivos são convertidos, o FoxiFile pode reunir os CSVs resultantes em um arquivo ZIP. Também é possível baixar todos os arquivos concluídos juntos."
                                        ],
                         "heading":  "Converter vários arquivos"
                     },
                     {
                         "paragraphs":  [
                                            "O conversor cria arquivos CSV com valores separados por vírgulas e inclui um BOM UTF-8 para ajudar os aplicativos de planilhas a reconhecer a codificação do texto. Cada planilha selecionada é exportada como um arquivo CSV separado."
                                        ],
                         "heading":  "Formato CSV e compatibilidade"
                     },
                     {
                         "paragraphs":  [
                                            "A ferramenta é útil para transferir dados de planilhas para bancos de dados, ferramentas de relatórios, fluxos de processamento de dados e aplicativos compatíveis com CSV."
                                        ],
                         "heading":  "Para quem esta ferramenta é indicada?"
                     },
                     {
                         "heading":  "Limites e privacidade",
                         "bullets":  [
                                         "Formatos compatíveis: XLSX e XLS.",
                                         "Tamanho máximo: 100 MB por arquivo.",
                                         "Os arquivos são processados localmente no navegador e não são enviados para um servidor."
                                     ]
                     }
                 ]
};

export default content;
