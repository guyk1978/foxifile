import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Word Counter",
    "intro":  "Analyze text instantly with live word and character counts, sentence and paragraph statistics, and estimated reading and speaking times.",
    "sections":  [
                     {
                         "heading":  "What you can measure",
                         "bullets":  [
                                         "Words and characters, with and without spaces.",
                                         "Sentences, paragraphs, and lines.",
                                         "Estimated reading and speaking time.",
                                         "Average words per sentence and average word length."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Type or paste text into the editor. Statistics update automatically as you write.",
                                            "Use Paste to add clipboard text, Copy to copy the current text, or Clear to empty the editor."
                                        ],
                         "heading":  "How to use the tool"
                     },
                     {
                         "paragraphs":  [
                                            "Reading and speaking times are estimates based on text length and configured average rates. Actual times vary by individual pace."
                                        ],
                         "heading":  "Understanding the estimates"
                     },
                     {
                         "paragraphs":  [
                                            "Text analysis takes place in your browser. Your text is not uploaded to a server."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
