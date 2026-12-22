import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Speed Converter",
  intro: "Convert speed measurements between metric, imperial, nautical, and specialized units. Enter a value to see the equivalent speed instantly.",
  sections: [
    {
      heading: "What is a speed converter?",
      paragraphs: [
        "A speed converter changes a speed measurement from one unit to another while preserving the same physical speed.",
        "This tool supports kilometers per hour, meters per second, miles per hour, feet per second, knots, and Mach."
      ]
    },
    {
      heading: "How to convert speed",
      bullets: [
        "Enter a non-negative speed value in either input field.",
        "Choose the source and destination units.",
        "The equivalent value is calculated automatically.",
        "Use the swap control to reverse the conversion direction.",
        "Copy the converted value or the complete conversion expression."
      ]
    },
    {
      heading: "Save and revisit conversions",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load, rename, recolor, or delete saved entries.",
        "Recent conversions are also available in the history section for quick reference."
      ]
    },
    {
      heading: "Who is this tool for?",
      paragraphs: [
        "Useful for students, drivers, travelers, sports enthusiasts, sailors, and anyone comparing speed measurements across different systems."
      ]
    },
    {
      heading: "Privacy and storage",
      paragraphs: [
        "Conversions are calculated in your browser. Saved conversions and recent history are stored locally in your browser using IndexedDB and are not uploaded to a server."
      ]
    }
  ]
};

export default content;