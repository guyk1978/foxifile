import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Como preencher formulários PDF",
    "intro":  "Preencha formulários PDF interativos diretamente no navegador. A ferramenta deteta os campos compatíveis, permite inserir informações com uma pré-visualização em tempo real e cria um PDF preenchido para transferência.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "A ferramenta deteta campos interativos num formulário PDF e apresenta-os num painel editável ao lado da pré-visualização do documento.",
                                            "Pode preencher os campos compatíveis sem imprimir o formulário nem utilizar outra aplicação PDF para computador."
                                        ],
                         "heading":  "O que a ferramenta faz"
                     },
                     {
                         "paragraphs":  [
                                            "Preencha campos de texto de uma ou várias linhas, caixas de seleção, listas pendentes, listas de seleção múltipla e grupos de botões de opção.",
                                            "Os campos obrigatórios são assinalados e os campos só de leitura não podem ser editados."
                                        ],
                         "heading":  "Campos de formulário compatíveis"
                     },
                     {
                         "paragraphs":  [
                                            "A pré-visualização do documento é atualizada quando altera os valores. Pode navegar pelas páginas do PDF para rever o formulário.",
                                            "Antes de criar o ficheiro, a ferramenta verifica se os campos obrigatórios foram preenchidos."
                                        ],
                         "heading":  "Pré-visualização e validação"
                     },
                     {
                         "paragraphs":  [
                                            "Selecione Preencher e transferir PDF para criar uma cópia preenchida. Os valores são incorporados no documento para continuarem visíveis nos leitores de PDF comuns.",
                                            "O ficheiro original não é substituído. O PDF preenchido é transferido como um ficheiro separado."
                                        ],
                         "heading":  "Transferir o PDF preenchido"
                     },
                     {
                         "paragraphs":  [
                                            "O PDF é processado localmente no navegador e não é enviado para um servidor.",
                                            "A ferramenta requer um PDF com campos de formulário interativos compatíveis. Um PDF normal que contenha apenas linhas impressas ou espaços em branco não é um formulário interativo e não permite detetar campos para preenchimento."
                                        ],
                         "heading":  "Privacidade e limitações"
                     }
                 ]
};

export default content;
