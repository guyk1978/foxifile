const content = {
    "title":  "JSON Formatter",
    "intro":  "Format, validate, and minify JSON directly in your browser. Improve readability with consistent indentation or create compact JSON for use in applications and APIs.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Format JSON with 2-space or 4-space indentation.",
                                         "Minify JSON into a compact representation.",
                                         "Detect invalid JSON and display the parsing error.",
                                         "Copy the formatted or minified result."
                                     ],
                         "paragraphs":  [
                                            "The JSON Formatter takes JSON text and converts it into a readable, consistently indented structure. It can also minify valid JSON by removing unnecessary whitespace."
                                        ],
                         "heading":  "What this tool does"
                     },
                     {
                         "bullets":  [
                                         "Use Clear to reset both panels.",
                                         "Use Copy to copy the generated result.",
                                         "Correct any reported syntax error and run the operation again."
                                     ],
                         "paragraphs":  [
                                            "Paste or type JSON into the input panel, or use the paste button. Choose 2 or 4 spaces for indentation, then select Format or Minify. The result appears in the output panel."
                                        ],
                         "heading":  "How to use the JSON Formatter"
                     },
                     {
                         "bullets":  [
                                         "Input must be valid JSON.",
                                         "Formatting supports 2-space and 4-space indentation.",
                                         "The original input is not modified when a result is generated."
                                     ],
                         "paragraphs":  [
                                            "The tool parses the input using the browser\u0027s JSON parser. Formatting preserves the JSON data while changing its whitespace and indentation. Minification removes formatting whitespace without changing the parsed data."
                                        ],
                         "heading":  "Formatting and validation"
                     },
                     {
                         "paragraphs":  [
                                            "Your JSON text is processed locally in your browser and is not uploaded. The formatting and minification operations run on your device."
                                        ],
                         "heading":  "Privacy and local processing"
                     }
                 ]
};

export default content;
