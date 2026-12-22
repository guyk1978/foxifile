import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Desbloquear um PDF protegido por senha",
    "intro":  "Remova a proteção por senha de um PDF se souber a senha e baixe uma cópia desbloqueada. O arquivo original selecionado não é substituído.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Desbloqueia um PDF protegido usando a senha fornecida.",
                                            "Cria uma cópia PDF separada para download, com a marca FoxiFile adicionada."
                                        ],
                         "heading":  "O que esta ferramenta faz"
                     },
                     {
                         "paragraphs":  [
                                            "Adicione um ou mais arquivos PDF.",
                                            "Digite a senha correta de cada arquivo. Cada arquivo é processado separadamente.",
                                            "Selecione Desbloquear PDF e baixe a cópia quando o processamento terminar."
                                        ],
                         "heading":  "Como desbloquear um PDF"
                     },
                     {
                         "paragraphs":  [
                                            "É útil para quem tem autorização para acessar um PDF e já conhece sua senha."
                                        ],
                         "heading":  "Para quem é indicada"
                     },
                     {
                         "paragraphs":  [
                                            "Entrada: arquivos PDF (.pdf).",
                                            "Saída: uma cópia PDF desbloqueada. A marca FoxiFile é adicionada ao documento baixado."
                                        ],
                         "heading":  "Formato compatível"
                     },
                     {
                         "paragraphs":  [
                                            "Seus arquivos são processados localmente no navegador e não são enviados.",
                                            "O arquivo original selecionado não é sobrescrito; uma cópia separada é criada para download."
                                        ],
                         "heading":  "Privacidade"
                     }
                 ]
};

export default content;
