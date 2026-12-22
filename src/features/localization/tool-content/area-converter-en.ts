import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Area Converter",
  intro: "Convert area measurements between metric, imperial, US customary, and land measurement units.",
  sections: [
    {
      heading: "What this area converter does",
      paragraphs: [
        "Convert a value between square millimeters, square centimeters, square meters, square kilometers, square inches, square feet, square yards, square miles, hectares, and acres.",
        "The result updates as you enter a value or choose different units."
      ]
    },
    {
      heading: "How to convert area",
      bullets: [
        "Enter the area value you want to convert.",
        "Choose the source unit and the target unit.",
        "Read the converted value in the result field.",
        "Use the swap control to reverse the conversion."
      ]
    },
    {
      heading: "Metric, imperial, and land units",
      paragraphs: [
        "The converter includes common metric and imperial area units, as well as hectares and acres for land measurement.",
        "Area conversions use square-meter-based conversion factors. Negative values are not accepted."
      ]
    },
    {
      heading: "Save and revisit conversions",
      paragraphs: [
        "Save a conversion with your own name and color, then load it again when needed.",
        "Recent conversions are also kept in your browser, with the latest entries available in the history."
      ]
    },
    {
      heading: "Privacy and local storage",
      paragraphs: [
        "Saved conversions and recent history are stored locally in your browser using IndexedDB. They are not uploaded to FoxiFile servers."
      ]
    }
  ]
};

export default content;