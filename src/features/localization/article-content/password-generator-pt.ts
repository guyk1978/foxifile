import type { ArticleContent } from "./types";

const passwordGeneratorArticlePT: ArticleContent = {
    "title":  "Gerador de senhas privado – Crie senhas fortes no seu navegador",
    "description":  "Crie senhas aleatórias e fortes com um gerador privado. Escolha de 8 a 64 caracteres e gere senhas localmente no navegador.",
    "intro":  "Criar uma senha forte e exclusiva é uma das maneiras mais simples de melhorar a segurança das suas contas online. Uma senha deve ser difícil de adivinhar, suficientemente longa e diferente das outras senhas que você utiliza. O Gerador de Senhas Privado da FoxiFile cria senhas aleatórias diretamente no navegador, permitindo escolher o comprimento e os tipos de caracteres. A senha é gerada localmente e nunca é enviada para um servidor.",
    "readingTime":  "8 min read",
    "blocks":  [
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Um gerador de senhas privado cria senhas aleatórias mantendo o processo no seu dispositivo. Em vez de escolher uma senha por conta própria ou reutilizar uma combinação conhecida, você pode gerar uma sequência de caracteres mais difícil de prever. O gerador da FoxiFile funciona diretamente no navegador e não envia a senha criada para um servidor."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "1. O que é um gerador de senhas privado?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Nomes, datas de nascimento, palavras comuns e sequências numéricas previsíveis podem ser fáceis de adivinhar. Reutilizar a mesma senha em vários sites também coloca outras contas em risco se uma delas for comprometida. Use uma senha diferente para cada conta, prefira senhas mais longas, combine vários tipos de caracteres, evite informações pessoais e armazene suas senhas em um gerenciador confiável."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "2. Por que usar uma senha aleatória e forte?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Criar uma senha com a FoxiFile é simples: abra a ferramenta, escolha o comprimento usando o controle deslizante, selecione os tipos de caracteres, ative opcionalmente a exclusão de caracteres confusos e clique em Generate Password. Depois, copie a senha e use-a na sua conta. A ferramenta também mostra a quantidade de caracteres e um nível de força estimado."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "3. Como gerar uma senha online",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "O comprimento é um fator importante para a segurança. Uma senha aleatória mais longa geralmente oferece mais combinações possíveis e é mais difícil de adivinhar. A FoxiFile permite escolher de 8 a 64 caracteres. Ajuste o comprimento aos requisitos do serviço e, quando possível, prefira uma senha mais longa."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "4. Escolha o comprimento da senha",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Você pode escolher os grupos de caracteres incluídos: letras maiúsculas A–Z, letras minúsculas a–z, números 0–9 e símbolos especiais, incluindo pontuação e outros símbolos. Combine os grupos conforme os requisitos do site. É necessário selecionar pelo menos um grupo, e o gerador garante pelo menos um caractere de cada grupo selecionado."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "5. Personalize os tipos de caracteres",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Alguns caracteres são parecidos, especialmente em determinadas fontes ou em telas pequenas. A letra O maiúscula pode ser confundida com o zero, e a letra l minúscula com o número 1. A FoxiFile permite excluir O, 0, l e 1. Essa opção altera o conjunto de caracteres disponível e pode facilitar a leitura e a digitação manual."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "6. Excluir caracteres confusos",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "A FoxiFile usa a API do navegador crypto.getRandomValues() em vez da função comum Math.random(). Essa API fornece valores aleatórios criptograficamente seguros. O gerador também usa Rejection Sampling para evitar distorções na seleção de caracteres e depois os embaralha de forma segura. A segurança da conta também depende de como você armazena e utiliza a senha. Use senhas exclusivas e um gerenciador confiável."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "7. Qual é a segurança da geração de senhas?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "A FoxiFile exibe um de quatro níveis estimados: fraca, razoável, forte ou muito forte. A estimativa considera o comprimento da senha e o tamanho do conjunto de caracteres disponível. Uma senha mais longa e um conjunto maior aumentam as combinações possíveis. A ferramenta calcula uma estimativa de entropia em bits. Trata-se de uma estimativa matemática do espaço de busca, não de uma garantia contra todos os ataques nem de uma verificação de vazamentos."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "8. Entenda a estimativa de força da senha",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "A FoxiFile gera senhas localmente no navegador usando o gerador criptográfico do próprio navegador. A senha criada nunca é enviada para um servidor. O processo não exige o envio de arquivos, a criação de uma conta ou o fornecimento de informações pessoais. Você pode copiar a senha diretamente do campo de saída. Lembre-se de que ela ficará na área de transferência do dispositivo; tenha cuidado em dispositivos compartilhados e evite colá-la em aplicativos ou sites não confiáveis."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "9. Gere senhas sem enviá-las para um servidor",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Uma senha forte é mais útil quando é exclusiva da conta que protege. Não reutilize a mesma senha em vários serviços, pois uma violação em um site pode colocar outras contas em risco. Gere uma senha aleatória diferente para cada conta, escolha um comprimento aceito pelo serviço, combine tipos de caracteres quando permitido e salve-a em um gerenciador confiável. Nunca compartilhe senhas por mensagens inseguras."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "10. Crie uma senha exclusiva para cada conta",
                       "type":  "section"
                   }
               ],
    "faqTitle":  "Perguntas frequentes",
    "faq":  [
                {
                    "question":  "O Gerador de Senhas da FoxiFile é gratuito?",
                    "answer":  [
                                   "Sim. Você pode criar senhas aleatórias no navegador sem criar uma conta."
                               ]
                },
                {
                    "question":  "As senhas geradas são enviadas para um servidor?",
                    "answer":  [
                                   "Não. As senhas são geradas localmente no navegador e nunca são enviadas para um servidor."
                               ]
                },
                {
                    "question":  "Qual pode ser o comprimento de uma senha gerada?",
                    "answer":  [
                                   "Você pode escolher qualquer comprimento entre 8 e 64 caracteres usando o controle deslizante."
                               ]
                },
                {
                    "question":  "Posso gerar uma senha com números e símbolos?",
                    "answer":  [
                                   "Sim. Você pode selecionar letras maiúsculas, minúsculas, números e símbolos especiais, individualmente ou em combinação."
                               ]
                },
                {
                    "question":  "O que faz a opção de excluir caracteres confusos?",
                    "answer":  [
                                   "A opção remove O maiúsculo, zero, l minúsculo e o número 1 do conjunto de caracteres disponível."
                               ]
                },
                {
                    "question":  "Como funciona a estimativa de força da senha?",
                    "answer":  [
                                   "A estimativa considera o comprimento da senha e a quantidade de caracteres disponíveis. Ela calcula uma entropia aproximada e não verifica senhas em bancos de dados de senhas vazadas."
                               ]
                }
            ],
    "relatedTool":  {
                        "href":  "/tools/password-generator/",
                        "label":  "Password Generator"
                    }
};

export default passwordGeneratorArticlePT;
