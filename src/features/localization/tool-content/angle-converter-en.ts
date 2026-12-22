import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Angle Converter",
  intro: "Convert angles between degrees, radians, gradians, arcminutes, arcseconds, and revolutions. Edit either value for instant conversion and save useful conversions in your browser.",
  sections: [
    {
      heading: "Understanding angle units",
      paragraphs: [
        "An angle describes the amount of rotation between two directions. Degrees and radians are widely used in mathematics, science, engineering, and everyday applications. Gradians divide a full turn into 400 parts.",
        "Arcminutes and arcseconds are smaller subdivisions of a degree. One degree contains 60 arcminutes and 3,600 arcseconds. A revolution represents one complete turn."
      ]
    },
    {
      heading: "How to convert angles",
      paragraphs: [
        "Enter a value in either field and choose the source and target units. The other value updates automatically. You can swap the units to reverse the conversion.",
        "The converter supports six units: degree, radian, gradian, arcminute, arcsecond, and revolution. Both positive and negative angles are supported."
      ],
      bullets: [
        "360 degrees = 2π radians",
        "360 degrees = 400 gradians",
        "360 degrees = 1 revolution",
        "1 degree = 60 arcminutes",
        "1 degree = 3,600 arcseconds"
      ]
    },
    {
      heading: "Useful features",
      bullets: [
        "Edit either value for bidirectional live conversion.",
        "Search for units and filter them by category.",
        "Swap the selected units.",
        "Copy the converted value or conversion expression.",
        "Save conversions with a custom name and color.",
        "Rename, recolor, or delete saved conversions.",
        "Review recent conversion history."
      ]
    },
    {
      heading: "Who is this converter for?",
      paragraphs: [
        "Useful for students, teachers, engineers, designers, scientists, and anyone working with geometry, navigation, rotation, or angular measurements."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Conversions, saved items, and recent history are handled locally in your browser. Your values are not uploaded to a server."
      ]
    }
  ]
};

export default content;