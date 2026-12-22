import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Volume Converter",
  intro: "Convert liquid volumes instantly between metric, US customary, and imperial units. Enter a value, choose your units, and see the converted result update automatically.",
  sections: [
    {
      heading: "How to convert volume",
      paragraphs: [
        "Enter a value in either field and select the units you want to convert between. The other value updates automatically. Use the swap button to reverse the conversion direction."
      ]
    },
    {
      heading: "Supported volume units",
      bullets: [
        "Metric: milliliters, liters, and cubic meters.",
        "US customary: teaspoons, tablespoons, fluid ounces, cups, pints, quarts, and gallons.",
        "Imperial: fluid ounces, pints, and gallons."
      ]
    },
    {
      heading: "Save and reuse conversions",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load, rename, recolor, or delete saved entries, and revisit your recent calculations."
      ]
    },
    {
      heading: "Copy and manage your history",
      paragraphs: [
        "Copy the converted value or the complete conversion expression. Saved conversions and recent history are stored locally in your browser using IndexedDB, not in a remote account. Recent history keeps up to 50 conversions."
      ]
    }
  ]
};

export default content;