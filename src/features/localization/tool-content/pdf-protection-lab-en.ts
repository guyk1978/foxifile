import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Protect Selected PDF Pages",
  intro: "Choose the pages you want to protect, set a shared password for those pages, and create a FoxiFile .foxipdf archive. You can later preview pages or restore the document as a regular PDF after unlocking its protected pages.",
  sections: [
    {
      heading: "What Does This Tool Do?",
      paragraphs: [
        "PDF Protection Lab lets you select specific pages in a PDF and protect the selected pages with a password. Each selected page is encrypted separately inside a FoxiFile archive.",
        "Pages you do not select remain unprotected. They can be viewed without entering a password."
      ]
    },
    {
      heading: "Who Is This Tool For?",
      bullets: [
        "People who want to restrict access to only certain pages in a document.",
        "Anyone who needs to keep some pages accessible while protecting other pages.",
        "Users who want to open a protected archive later or restore it as a regular PDF."
      ]
    },
    {
      heading: "How to Protect Selected Pages",
      bullets: [
        "Upload a PDF file and wait for its pages to appear.",
        "Select the pages you want to protect. Use Select All or Clear to adjust your selection.",
        "Enter a password of at least 8 characters and confirm it. The same password is used for all pages selected in this protection session.",
        "Start the protection process and wait for the pages to be encrypted and validated.",
        "Download the resulting .foxipdf archive and keep your password somewhere safe."
      ]
    },
    {
      heading: "Open or Restore a FoxiFile Archive",
      paragraphs: [
        "You can open a .foxipdf archive in the reader to browse its pages. Unprotected pages can be previewed directly. A protected page must be unlocked with its password before it can be viewed.",
        "You can also use the restore workflow to rebuild the complete document as a regular PDF. Enter the required password or passwords for all protected pages, then download the restored PDF.",
        "The restore workflow supports a shared password or separate passwords for individual protected pages when the archive was created with different passwords."
      ]
    },
    {
      heading: "File Format and Password Notes",
      paragraphs: [
        "The protection process creates a .foxipdf archive, which is a FoxiFile-specific format rather than a standard PDF. It cannot be opened directly in an ordinary PDF reader.",
        "The current protection workflow uses one shared password for all pages selected in the same session. Separate page passwords can be entered during restoration for archives whose pages were protected with different passwords.",
        "To obtain a regular PDF, open the archive in FoxiFile and complete the restore process."
      ]
    },
    {
      heading: "Your Privacy",
      paragraphs: [
        "Your files are processed locally in your browser and are not uploaded. The original PDF remains on your device, and you can download the resulting archive directly."
      ]
    }
  ]
};

export default content;