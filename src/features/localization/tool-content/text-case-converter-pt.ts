import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de maiúsculas e minúsculas",
    "intro":  "Converta texto entre estilos de capitalização comuns e formatos de nomes usados na programação. Escolha um estilo e o resultado será atualizado automaticamente.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "A ferramenta oferece MAIÚSCULAS, minúsculas, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case e CONSTANT_CASE."
                                        ],
                         "heading":  "Formatos disponíveis"
                     },
                     {
                         "heading":  "Como usar o conversor",
                         "bullets":  [
                                         "Digite ou cole o texto na área de entrada.",
                                         "Escolha o formato desejado na lista.",
                                         "Confira o resultado na área de saída.",
                                         "Copie o resultado ou limpe o texto para começar novamente."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "As conversões de maiúsculas e minúsculas alteram a capitalização e preservam a estrutura do texto quando aplicável. Os formatos de nomes dividem o texto em palavras e as juntam usando a capitalização ou os separadores correspondentes."
                                        ],
                         "heading":  "Como as conversões funcionam"
                     },
                     {
                         "paragraphs":  [
                                            "Seu texto é processado localmente no navegador e não é enviado para um servidor."
                                        ],
                         "heading":  "Privacidade"
                     }
                 ]
};

export default content;
