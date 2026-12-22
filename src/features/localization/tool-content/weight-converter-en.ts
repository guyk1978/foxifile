import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Weight Converter",
  intro: "Convert weights and masses between metric, imperial, US, and specialized units. Get instant results, save useful conversions, and revisit recent calculations.",
  sections: [
    {
      heading: "What this tool does",
      paragraphs: [
        "Convert between 16 weight and mass units, from micrograms and milligrams to kilograms, tonnes, pounds, ounces, and specialized units such as carats, grains, and troy ounces.",
        "The converter uses the unit definitions and conversion factors built into the tool."
      ]
    },
    {
      heading: "How to convert weight",
      bullets: [
        "Enter a non-negative number in the value field.",
        "Choose the source and target units using the searchable unit selectors.",
        "View the converted result as you type.",
        "Swap the selected units or copy the result and conversion expression."
      ]
    },
    {
      heading: "Unit categories",
      paragraphs: [
        "Browse Metric, Imperial and US, and Specialized categories. Search by unit name or symbol to find the unit you need."
      ]
    },
    {
      heading: "Save and revisit conversions",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load, rename, recolor, or delete saved entries.",
        "Recent calculations are also kept in the browser, with up to 50 recent conversions stored."
      ]
    },
    {
      heading: "Who is this tool for?",
      paragraphs: [
        "Useful for everyday measurements, cooking, education, shopping, science, jewelry, and other tasks that require converting between weight units."
      ]
    },
    {
      heading: "Privacy and browser storage",
      paragraphs: [
        "Saved conversions and recent calculations are stored in IndexedDB in your browser. They are kept in this browser rather than uploaded as part of the conversion."
      ]
    }
  ]
};

export default content;