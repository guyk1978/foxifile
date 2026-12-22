import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Unlock a Password-Protected PDF",
    "intro":  "Remove password protection from a PDF when you know its password, then download an unlocked copy. The original file you selected is not replaced.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Unlocks a password-protected PDF using the password you provide.",
                                            "Creates a separate PDF download with FoxiFile branding added."
                                        ],
                         "heading":  "What this tool does"
                     },
                     {
                         "paragraphs":  [
                                            "Add one or more PDF files.",
                                            "Enter the correct password for each file. Each file is handled separately.",
                                            "Select Unlock PDF, then download the unlocked copy when processing is complete."
                                        ],
                         "heading":  "How to unlock a PDF"
                     },
                     {
                         "paragraphs":  [
                                            "Useful when you need to work with a PDF you are authorized to access and already know its password."
                                        ],
                         "heading":  "Who can use it"
                     },
                     {
                         "paragraphs":  [
                                            "Input: PDF files (.pdf).",
                                            "Output: an unlocked PDF copy. FoxiFile branding is added to the downloaded document."
                                        ],
                         "heading":  "Supported format"
                     },
                     {
                         "paragraphs":  [
                                            "Your files are processed locally in your browser and are not uploaded.",
                                            "The selected original file is not overwritten; the tool creates a separate download."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
