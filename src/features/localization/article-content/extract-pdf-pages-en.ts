import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticleEn: ArticleContent = {
  title: "Extract PDF Pages Online – Select and Save Pages",
  description: "Extract PDF pages online for free. Select individual pages or page ranges, save them as one PDF or separate files in a ZIP, directly in your browser.",
  intro: "Need only a few pages from a large PDF document? FoxiFile lets you select individual pages or page ranges and save only the pages you need. Combine your selection into one new PDF or export each selected page as a separate PDF inside a ZIP archive. The extraction process runs directly in your browser.",
  readingTime: "8 min read",
  blocks: [
    s("1. Extract PDF Pages Online",
      p("When you only need a few pages from a long PDF, sharing or storing the entire document may be unnecessary. Extracting selected pages gives you a separate file containing only the information you want to keep or share."),
      p("With the ", a("FoxiFile Extract PDF Pages tool", "/tools/extract-pdf-pages/"), ", you can select individual pages or enter page ranges. Save the selection as one combined PDF, or create a separate PDF for every selected page and download the files together in a ZIP archive.")
    ),
    s("2. What Does It Mean to Extract Pages from a PDF?",
      p("Extracting pages means creating a new PDF document from selected pages of an existing PDF. The original document is not replaced or edited by this process."),
      p("For example, if a document contains 30 pages and you need pages 2, 5, and 10 through 12, you can select those pages and create a new PDF containing only that selection. You can also export each selected page as its own PDF file.")
    ),
    s("3. Why Extract Specific Pages from a PDF?",
      p("There are many reasons to create a smaller PDF instead of sending or keeping an entire document."),
      l(
        ["**Share relevant information:** Send only the pages that contain the details someone needs."],
        ["**Separate document sections:** Create a focused file from selected chapters, forms, or report pages."],
        ["**Prepare documents for submission:** Save only the pages required for an application or review."],
        ["**Organize your files:** Keep related pages together in a separate document."],
        ["**Avoid unnecessary pages:** Create a shorter PDF that is easier to review and share."]
      )
    ),
    s("4. How to Extract PDF Pages with FoxiFile",
      p("Use the ", a("FoxiFile Extract PDF Pages tool", "/tools/extract-pdf-pages/"), " to create a new PDF from the pages you choose."),
      l(
        ["**Open the tool:** Visit the Extract PDF Pages page."],
        ["**Select a PDF:** Choose a PDF file from your device."],
        ["**Review the pages:** The workspace displays a numbered selection button for each page."],
        ["**Choose your pages:** Select pages individually or enter page numbers and ranges."],
        ["**Choose an export mode:** Combine the selected pages into one PDF or create separate PDF files."],
        ["**Extract and download:** Start the process and save the resulting PDF or ZIP archive."]
      ),
      p("All pages are selected by default when a PDF is loaded. You can change the selection before starting the extraction.")
    ),
    s("5. Select Individual Pages or Page Ranges",
      p("You can choose pages directly in the page selection grid. Select a page to include it, or select it again to remove it from your selection."),
      p("You can also enter page numbers and ascending ranges in the selection field. Separate entries with commas. For example:"),
      p("1, 3, 5-8, 12"),
      p("This example selects pages 1, 3, 5, 6, 7, 8, and 12. Page numbers start at 1, and every number must be within the document's page count. Duplicate selections are removed automatically."),
      p("The tool also provides Select All and Deselect All controls. Selected pages are arranged in ascending order, matching their original order in the document.")
    ),
    s("6. Choose How to Save Your Extracted Pages",
      p("FoxiFile offers two ways to export the pages you selected."),
      p("**Option 1: Save selected pages in one PDF**"),
      p("This option combines all selected pages into a single new PDF file. It is useful when you want one shorter document containing several pages from the original."),
      p("**Option 2: Save each selected page separately**"),
      p("This option creates one PDF file for each selected page and packages the files into a ZIP archive. For example, selecting pages 2, 5, and 8 creates three separate PDF files inside the ZIP."),
      p("Choose the export mode that best fits how you plan to organize, share, or use the extracted content.")
    ),
    s("7. Extract PDF Pages Without Uploading",
      p("FoxiFile processes the selected PDF in your browser. The tool reads the file from your device and uses browser-based PDF processing to create the extracted documents. Your PDF is not uploaded to a FoxiFile server for the extraction process."),
      p("The resulting PDF or ZIP archive is prepared in the browser and downloaded to your device. This lets you extract pages without sending your document to a remote PDF-processing service.")
    ),
    s("8. When Is Extracting PDF Pages Useful?",
      p("Extracting selected pages can help with many everyday and professional document tasks."),
      l(
        ["**Work reports:** Share only the pages relevant to a project or discussion."],
        ["**Education:** Save selected exercises, reading materials, or chapters."],
        ["**Invoices and records:** Create a separate file containing the pages needed for a particular task."],
        ["**Applications and forms:** Extract the pages required for submission."],
        ["**Contracts and agreements:** Prepare selected pages for review or reference."],
        ["**Personal documents:** Keep important pages together without duplicating the entire document."]
      )
    ),
    s("9. Tips for Accurate PDF Page Extraction",
      p("A quick review of your selection can help ensure that the new file contains all the pages you need."),
      l(
        ["**Check page numbers:** Page numbering starts at 1 and follows the page order in the PDF."],
        ["**Use ranges for consecutive pages:** Enter 4-9 instead of selecting each page separately."],
        ["**Combine separate selections:** Use commas to enter values such as 1, 4-6, 10."],
        ["**Review the export mode:** Choose one combined PDF or separate page files in a ZIP archive."],
        ["**Keep the original PDF:** Extraction creates new files and does not replace your source document."],
        ["**Check the selected pages:** The tool exports selected pages in their original ascending order."]
      ),
      p("The page selection grid shows page numbers rather than rendered page previews. Check the page numbering in your source document when choosing pages.")
    ),
    s("10. Extract Only the PDF Pages You Need",
      p("You do not need a full desktop PDF editor just to save a few pages from a document. FoxiFile provides a straightforward way to select individual pages, enter page ranges, and export the result."),
      p("Create one combined PDF when you want a shorter document, or choose separate-page export when you need individual files in a ZIP archive. The original PDF remains unchanged."),
      p("Get started with the ", a("FoxiFile Extract PDF Pages tool", "/tools/extract-pdf-pages/"), " and save exactly the pages you need.")
    )
  ],
  faqTitle: "Frequently Asked Questions",
  faq: [
    {
      question: "Can I extract specific pages from a PDF?",
      answer: ["Yes. Select individual pages in the page grid or enter page numbers and ranges, such as 2, 4-7, 10. The tool creates a new file containing your selection."]
    },
    {
      question: "Can I extract multiple non-consecutive pages?",
      answer: ["Yes. Enter multiple page numbers separated by commas. For example, 1, 5, 9-11 selects pages 1, 5, 9, 10, and 11."]
    },
    {
      question: "Can I save extracted pages as separate PDF files?",
      answer: ["Yes. Choose the separate-pages export mode. FoxiFile creates one PDF for each selected page and packages the files into a ZIP archive."]
    },
    {
      question: "Can I combine selected pages into one PDF?",
      answer: ["Yes. Choose the single-PDF export mode to combine all selected pages into one new PDF document."]
    },
    {
      question: "Does extracting pages change the original PDF?",
      answer: ["No. The tool creates new PDF files from your selection. It does not replace or modify the original file on your device."]
    },
    {
      question: "Are my PDF files uploaded to a server?",
      answer: ["No. The extraction process runs in your browser. Your PDF is read from your device and is not uploaded to a FoxiFile server for page extraction."]
    }
  ],
  relatedTool: {
    label: "Extract PDF Pages",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticleEn;