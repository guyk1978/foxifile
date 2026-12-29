import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compare Folders",
  intro: "Compare two folders and identify files that were added, removed, changed, or left identical. FoxiFile compares file contents using SHA-256 directly in your browser and lets you download a CSV report.",
  sections: [
    {
      heading: "What does Compare Folders do?",
      paragraphs: [
        "The tool compares the relative paths and contents of files in two selected folders, including files inside nested subfolders. It uses SHA-256 hashes to determine whether files with matching paths have identical contents."
      ]
    },
    {
      heading: "Understand the comparison results",
      bullets: [
        "Added: a file exists only in the second folder.",
        "Missing: a file exists only in the first folder.",
        "Changed: a file exists in both folders, but its contents differ.",
        "Identical: a file exists in both folders and its contents match."
      ]
    },
    {
      heading: "How to compare two folders",
      bullets: [
        "Select the first folder.",
        "Select the second folder.",
        "Start the comparison and wait for file hashing to finish.",
        "Filter the results by status to focus on specific differences.",
        "Download the comparison report as a CSV file."
      ]
    },
    {
      heading: "Private, browser-based processing",
      paragraphs: [
        "Folder contents are read and compared locally in your browser. Your files are not uploaded to FoxiFile. SHA-256 hashes are calculated in the browser to compare file contents."
      ]
    }
  ]
};

export default content;
