import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Sticky Notes",
  intro: "Create, edit, and organize notes in your browser. Add images and tags, choose colors and text direction, and rearrange notes with drag and drop.",
  sections: [
    {
      heading: "Create and edit notes",
      paragraphs: [
        "Create notes with a title and written content. Open a note whenever you need to update its text, title, or other details.",
        "Each note displays its creation date and can be edited or deleted."
      ]
    },
    {
      heading: "Organize and customize",
      bullets: [
        "Choose from eight note colors.",
        "Add comma-separated tags to group related notes.",
        "Set a note number and change its text direction between left-to-right and right-to-left.",
        "Drag and drop notes to change their order."
      ]
    },
    {
      heading: "Work with note content",
      paragraphs: [
        "Attach an image to a note or remove its existing image. Copy a note's title and content to the clipboard."
      ]
    },
    {
      heading: "Privacy and local storage",
      paragraphs: [
        "Notes and attached images are stored locally in your browser using IndexedDB. This tool does not upload your notes to a server.",
        "Clearing browser data or removing site storage may permanently delete locally saved notes."
      ]
    }
  ]
};

export default content;