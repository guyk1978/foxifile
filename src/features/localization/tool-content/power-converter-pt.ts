import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de potência",
    "intro":  "Converta entre watts, quilowatts, megawatts, cavalos-vapor, BTU por hora e quilovolt-amperes.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Converta entre W, kW, MW, hp, BTU/h e kVA. As unidades são agrupadas nas categorias Métrico e SI, Imperial e EUA, e Elétrico."
                                        ],
                         "heading":  "Unidades compatíveis"
                     },
                     {
                         "paragraphs":  [
                                            "Insira um valor não negativo e escolha as unidades de origem e destino. Pesquise uma unidade ou filtre por categoria. O resultado é atualizado enquanto você digita. Troque as unidades ou copie o resultado ou a expressão completa."
                                        ],
                         "heading":  "Como converter potência"
                     },
                     {
                         "paragraphs":  [
                                            "kVA mede a potência aparente, enquanto kW mede a potência ativa. A conversão entre kVA e unidades de potência ativa exige um fator de potência entre 0,01 e 1,00. Conversões sem kVA usam fatores padrão."
                                        ],
                         "heading":  "kVA e fator de potência"
                     },
                     {
                         "paragraphs":  [
                                            "Salve uma conversão com nome e cor personalizados. Você pode renomeá-la, alterar sua cor, excluí-la e carregar conversões recentes novamente."
                                        ],
                         "heading":  "Conversões salvas e histórico"
                     },
                     {
                         "paragraphs":  [
                                            "Os cálculos são realizados no navegador. As conversões salvas e o histórico ficam armazenados localmente no IndexedDB e não são enviados ao FoxiFile."
                                        ],
                         "heading":  "Privacidade e armazenamento local"
                     }
                 ]
};

export default content;
