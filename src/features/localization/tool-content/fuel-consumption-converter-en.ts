import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Fuel Consumption Converter",
  intro: "Convert fuel consumption and fuel economy values between metric, US, and UK units. Edit either field for instant conversion, and keep saved conversions and recent history in your browser.",
  sections: [
    {
      heading: "Understanding fuel consumption and fuel economy",
      paragraphs: [
        "Fuel consumption describes how much fuel a vehicle uses over a distance. Liters per 100 kilometers (L/100 km) measures the amount of fuel needed to travel 100 kilometers. A lower value means better fuel efficiency.",
        "Fuel economy expresses how far a vehicle travels using a given amount of fuel. Kilometers per liter (km/L) and miles per gallon (MPG) use this approach, so higher values mean better fuel economy."
      ]
    },
    {
      heading: "How to convert fuel consumption units",
      paragraphs: [
        "Enter a value in either field, then select the source and target units. The other value updates automatically. You can swap the units to reverse the conversion.",
        "The converter supports liters per 100 kilometers, kilometers per liter, miles per US gallon, and miles per Imperial (UK) gallon. US and Imperial gallons are different sizes, so make sure you select the correct MPG unit."
      ],
      bullets: [
        "Liters per 100 kilometers (L/100 km)",
        "Kilometers per liter (km/L)",
        "Miles per US gallon (MPG US)",
        "Miles per Imperial gallon (MPG UK)"
      ]
    },
    {
      heading: "Useful features",
      bullets: [
        "Edit either value for bidirectional live conversion.",
        "Search for units and filter them by Metric, US, or UK / Imperial category.",
        "Swap the selected units.",
        "Copy the converted value or the conversion expression.",
        "Save conversions with a custom name and color.",
        "Rename, recolor, or delete saved conversions.",
        "Review your recent conversion history."
      ]
    },
    {
      heading: "Who is this converter for?",
      paragraphs: [
        "Useful for drivers, vehicle owners, mechanics, travelers, and anyone comparing fuel economy figures, vehicle specifications, or fuel usage across countries."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Conversions, saved items, and recent history are handled in your browser using local browser storage. Your values are not uploaded to a server."
      ]
    }
  ]
};

export default content;