import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Convertidor de energía",
intro: "Convierte valores de energía entre julios, calorías, vatios-hora, kilovatios-hora y BTU. Los resultados se actualizan al instante en tu navegador.",
sections: [{
bullets: ["Julio (J) y kilojulio (kJ)", "Caloría (cal) y kilocaloría (kcal)", "Vatio-hora (Wh) y kilovatio-hora (kWh)", "Unidad térmica británica (BTU)"],
paragraphs: ["Convierte entre siete unidades de energía de las categorías métrica y SI, térmica y eléctrica."],
heading: "Unidades disponibles"
}, {
paragraphs: ["Introduce un valor, selecciona las unidades de origen y destino y consulta el resultado. Intercambia las unidades para invertir la conversión. Puedes copiar el resultado o la expresión de conversión."],
heading: "Cómo usar el convertidor"
}, {
paragraphs: ["Guarda conversiones útiles con un nombre y color personalizados. Puedes cambiar el nombre o el color, eliminar entradas y consultar las conversiones recientes."],
heading: "Guardar conversiones"
}, {
paragraphs: ["Los cálculos se realizan en tu navegador. Las conversiones guardadas y el historial se almacenan localmente y no se suben a ningún servidor."],
heading: "Privacidad"
}]
};

export default content;