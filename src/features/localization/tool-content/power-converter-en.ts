import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Power Converter",
    "intro":  "Convert power measurements between watts, kilowatts, megawatts, horsepower, BTU per hour and kilovolt-amperes.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Convert between W, kW, MW, hp, BTU/h and kVA. Units are grouped into Metric \u0026 SI, Imperial \u0026 US and Electrical categories."
                                        ],
                         "heading":  "Supported power units"
                     },
                     {
                         "paragraphs":  [
                                            "Enter a non-negative value and select the source and target units. Search for a unit or filter by category. The result updates as you type. Swap units to reverse the conversion, or copy the result or full expression."
                                        ],
                         "heading":  "How to convert power"
                     },
                     {
                         "paragraphs":  [
                                            "kVA measures apparent power, while kW measures real power. Converting between kVA and real-power units requires a power factor. Set it between 0.01 and 1.00. Conversions that do not involve kVA use standard unit conversion factors."
                                        ],
                         "heading":  "kVA and power factor"
                     },
                     {
                         "paragraphs":  [
                                            "Save a conversion with a custom name and color. You can rename it, change its color or delete it. Recent conversions can also be loaded again."
                                        ],
                         "heading":  "Saved conversions and history"
                     },
                     {
                         "paragraphs":  [
                                            "Calculations run in your browser. Saved conversions and recent history are stored locally using IndexedDB and are not uploaded to FoxiFile."
                                        ],
                         "heading":  "Privacy and local storage"
                     }
                 ]
};

export default content;
