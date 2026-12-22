import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Energy Converter",
intro: "Convert energy values between joules, calories, watt-hours, kilowatt-hours, and BTU. Results update instantly in your browser.",
sections: [{
bullets: ["Joule (J) and kilojoule (kJ)", "Calorie (cal) and kilocalorie (kcal)", "Watt-hour (Wh) and kilowatt-hour (kWh)", "British thermal unit (BTU)"],
paragraphs: ["Convert between seven energy units across metric and SI, thermal, and electrical categories."],
heading: "What you can convert"
}, {
paragraphs: ["Enter a value, choose the source and target units, and read the converted result. Swap the units to reverse the conversion. You can copy the result or its conversion expression."],
heading: "How to use the converter"
}, {
paragraphs: ["Save useful conversions with a custom name and color. Rename, recolor, or delete saved entries, and revisit recent conversions from the history list."],
heading: "Save conversions"
}, {
paragraphs: ["Your conversions are calculated in your browser. Saved conversions and recent history use local browser storage and are not uploaded."],
heading: "Private by design"
}]
};

export default content;