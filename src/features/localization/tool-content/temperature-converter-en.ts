import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Temperature Converter",
  intro: "Convert temperatures between Celsius, Fahrenheit, and Kelvin instantly. Enter a value, choose the units, and see the converted result update automatically.",
  sections: [
    {
      heading: "What this tool does",
      paragraphs: [
        "The Temperature Converter supports conversions between Celsius (°C), Fahrenheit (°F), and Kelvin (K). It recalculates the result as you edit the input and change the selected units."
      ],
      bullets: [
        "Convert in either direction between all three temperature scales.",
        "Swap the input and output units.",
        "Copy the converted value or the complete conversion expression."
      ]
    },
    {
      heading: "How to use the converter",
      paragraphs: [
        "Enter a temperature, select its current unit, and choose the unit you want. The converted value is calculated automatically. Use the swap control to reverse the conversion."
      ]
    },
    {
      heading: "Saved conversions and history",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load, rename, recolor, or delete saved entries. Recent conversions are also available for quick reference."
      ]
    },
    {
      heading: "Accuracy and valid values",
      paragraphs: [
        "Temperatures below absolute zero are not valid. The converter checks the minimum value for each scale and formats results to avoid unnecessary decimal digits."
      ]
    },
    {
      heading: "Privacy and storage",
      paragraphs: [
        "Saved conversions and recent history are stored locally in your browser using IndexedDB. They are not uploaded to a FoxiFile server."
      ]
    }
  ]
};

export default content;