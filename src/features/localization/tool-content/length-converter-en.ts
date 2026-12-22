import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Length Converter",
  intro: "Convert lengths and distances instantly between metric, imperial, US, and nautical units. Enter a value, choose your units, and see the result update automatically.",
  sections: [
    {
      heading: "How to convert length",
      paragraphs: [
        "Enter a value in either field and select the units you want to convert between. The other value updates automatically. Use the swap button to reverse the conversion direction."
      ]
    },
    {
      heading: "Supported length units",
      bullets: [
        "Metric: millimeters, centimeters, meters, and kilometers.",
        "Imperial and US: inches, feet, yards, and miles.",
        "Additional: nautical miles."
      ]
    },
    {
      heading: "Save and reuse conversions",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load, rename, recolor, or delete saved entries, and revisit recent calculations."
      ]
    },
    {
      heading: "Copy and manage your history",
      paragraphs: [
        "Copy the converted value or the complete conversion expression. Saved conversions and recent history are stored locally in your browser using IndexedDB, not in a remote account."
      ]
    }
  ]
};

export default content;