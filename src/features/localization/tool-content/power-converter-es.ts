import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertidor de potencia",
    "intro":  "Convierte entre vatios, kilovatios, megavatios, caballos de fuerza, BTU por hora y kilovoltamperios.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Convierte entre W, kW, MW, hp, BTU/h y kVA. Las unidades se agrupan en categorías Métrico y SI, Imperial y EE. UU., y Eléctrico."
                                        ],
                         "heading":  "Unidades compatibles"
                     },
                     {
                         "paragraphs":  [
                                            "Introduce un valor no negativo y selecciona las unidades de origen y destino. Busca una unidad o filtra por categoría. El resultado se actualiza mientras escribes. Intercambia las unidades para invertir la conversión o copia el resultado o la expresión completa."
                                        ],
                         "heading":  "Cómo convertir potencia"
                     },
                     {
                         "paragraphs":  [
                                            "kVA mide la potencia aparente, mientras que kW mide la potencia activa. La conversión entre kVA y unidades de potencia activa requiere un factor de potencia. Ajústalo entre 0,01 y 1,00. Las conversiones sin kVA utilizan factores estándar."
                                        ],
                         "heading":  "kVA y factor de potencia"
                     },
                     {
                         "paragraphs":  [
                                            "Guarda una conversión con un nombre y color personalizados. Puedes cambiar su nombre o color, eliminarla y volver a cargar conversiones recientes."
                                        ],
                         "heading":  "Conversiones guardadas e historial"
                     },
                     {
                         "paragraphs":  [
                                            "Los cálculos se realizan en tu navegador. Las conversiones guardadas y el historial se almacenan localmente mediante IndexedDB y no se suben a FoxiFile."
                                        ],
                         "heading":  "Privacidad y almacenamiento local"
                     }
                 ]
};

export default content;
