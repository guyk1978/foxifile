import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Frequency Converter",
  intro: "Convert frequency values between hertz, kilohertz, megahertz, gigahertz, terahertz, and revolutions per minute. The converter updates instantly as you enter a value or change units.",
  sections: [
    {
      heading: "What this frequency converter does",
      paragraphs: [
        "Frequency measures how often a repeating event occurs in one second. This tool converts between common SI frequency units, higher-frequency units used in radio and communications, and rotational speed expressed in revolutions per minute (RPM)."
      ],
      bullets: [
        "Hertz (Hz) and kilohertz (kHz)",
        "Megahertz (MHz), gigahertz (GHz), and terahertz (THz)",
        "Revolutions per minute (RPM)"
      ]
    },
    {
      heading: "How to convert frequency",
      paragraphs: [
        "Enter a non-negative number, choose the source and target units, and the converted value appears automatically. You can also edit the result directly, swap the units, or search and filter the unit list."
      ],
      bullets: [
        "1 kHz = 1,000 Hz",
        "1 MHz = 1,000,000 Hz",
        "1 GHz = 1,000,000,000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "Understanding RPM and hertz",
      paragraphs: [
        "RPM describes complete rotations per minute, while hertz describes cycles per second. For a repeating rotation, one revolution per minute corresponds to 1/60 of a cycle per second. This conversion assumes one cycle per revolution."
      ]
    },
    {
      heading: "Save conversions and recent history",
      paragraphs: [
        "Save frequently used conversions with a custom name and color. You can load a saved conversion, rename it, change its color, or delete it. Recent calculations can also be loaded again."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your frequency conversions are calculated locally in your browser. Saved conversions and recent history are stored in your browser and are not uploaded to a server."
      ]
    }
  ]
};

export default content;