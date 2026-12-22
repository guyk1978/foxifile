import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Time Converter",
  intro: "Convert durations between everyday, calendar-based, and very small or large units of time. Enter a value, choose the units, and see the equivalent result.",
  sections: [
    {
      heading: "What you can convert",
      paragraphs: ["Convert between seconds, minutes, hours, days, weeks, average months, average years, milliseconds, microseconds, and average decades."]
    },
    {
      heading: "How to use the converter",
      bullets: ["Enter a non-negative value.", "Choose the source and target time units.", "Swap the units to reverse the conversion.", "Save useful conversions and load them again later."]
    },
    {
      heading: "Understanding average calendar units",
      paragraphs: ["Months, years, and decades use average Gregorian durations. They are useful for general duration conversions, but do not represent the exact length of a particular calendar month or the time between two specific dates."]
    },
    {
      heading: "Saved conversions and history",
      paragraphs: ["Save named conversions, rename them, change their color, or delete them. The converter also keeps a recent history of up to 50 conversions, with the latest entries available to reload."]
    },
    {
      heading: "Your data stays in your browser",
      paragraphs: ["Saved conversions and recent history are stored locally in your browser using IndexedDB. They are not uploaded to FoxiFile."]
    }
  ]
};

export default content;