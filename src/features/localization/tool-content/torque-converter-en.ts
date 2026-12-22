import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Torque Converter",
  intro: "Convert torque values between metric, imperial, and gravitational units. The converter updates in both directions and keeps your saved conversions and recent history in your browser.",
  sections: [
    {
      heading: "What is torque?",
      paragraphs: [
        "Torque describes the turning effect of a force around a pivot or axis. It depends on the applied force and the distance from the pivot, measured perpendicular to the force."
      ]
    },
    {
      heading: "How to convert torque units",
      paragraphs: [
        "Enter a value in either field and choose the source and target units. The other field updates automatically. You can also swap the units to reverse the conversion.",
        "The conversion uses each unit's factor relative to newton meters, so the result is calculated consistently across all supported units."
      ],
      bullets: [
        "Newton meter (Nm)",
        "Kilonewton meter (kNm)",
        "Pound-foot (lb-ft)",
        "Pound-inch (lb-in)",
        "Kilogram-force meter (kgf·m)"
      ]
    },
    {
      heading: "Useful features",
      bullets: [
        "Edit either value for bidirectional live conversion.",
        "Search units and filter them by category.",
        "Copy the converted value or the conversion expression.",
        "Save conversions with a custom name and color.",
        "Rename, recolor, or delete saved conversions.",
        "Review recent conversions."
      ]
    },
    {
      heading: "Who is this converter for?",
      paragraphs: [
        "Useful for engineers, mechanics, students, technicians, and anyone working with rotating systems, fasteners, engines, tools, or mechanical specifications."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Conversions and saved items are handled in your browser. Your values are not uploaded to a server."
      ]
    }
  ]
};

export default content;