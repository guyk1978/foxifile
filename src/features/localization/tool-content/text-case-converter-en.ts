import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Text Case Converter",
    "intro":  "Convert text between common letter cases and programming-friendly naming formats. Choose a conversion style and see the result update automatically.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "The tool supports uppercase, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE."
                                        ],
                         "heading":  "What you can convert"
                     },
                     {
                         "heading":  "How to use the converter",
                         "bullets":  [
                                         "Paste or type text into the input area.",
                                         "Choose the desired case format from the dropdown.",
                                         "Review the converted result in the output area.",
                                         "Copy the result or clear the text to start again."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Letter-case conversions change capitalization while keeping the original text structure where applicable. Naming formats split text into words and join them using the capitalization or separators required by each format."
                                        ],
                         "heading":  "How the conversions work"
                     },
                     {
                         "paragraphs":  [
                                            "Your text is processed locally in your browser and is not uploaded."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
