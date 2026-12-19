import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticleEn: ArticleContent = {
  title: "Compress PDF Without Uploading",
  description: "Learn how to compress PDF files online without uploading them to a server. Choose a compression level, process multiple PDFs, and download your results.",
  intro: "Large PDF files can be difficult to email, share, or store. FoxiFile lets you compress PDF documents directly in your browser without uploading them to a server. Add one or more files, choose a compression level, and download the results individually or together in a ZIP archive.",
  readingTime: "8 min read",
  blocks: [
    s("1. What Does It Mean to Compress a PDF Without Uploading?",
      p("Many online PDF services require you to send a document to a remote server before processing it. FoxiFile takes a different approach: PDF compression is performed locally in your browser, and your files are not uploaded to a FoxiFile server."),
      p("This can be useful when working with personal documents, business files, reports, invoices, or other PDFs that you prefer to keep on your own device.")
    ),
    s("2. How to Compress a PDF Online with FoxiFile",
      p("You can use the ", a("FoxiFile Compress PDF tool", "/tools/compress-pdf/"), " in a few straightforward steps."),
      l(
        ["**Open the tool:** Visit the FoxiFile Compress PDF page."],
        ["**Add your files:** Select one or more PDF documents or drag and drop them into the upload area."],
        ["**Choose a compression level:** Select Light, Recommended, or Strong for each file."],
        ["**Start compression:** Process your documents in the workspace."],
        ["**Download the results:** Save individual PDFs or collect successful results in a ZIP archive."]
      ),
      p("The tool displays the resulting file size so you can compare it with the original document.")
    ),
    s("3. Choose the Right PDF Compression Level",
      p("Different documents can respond differently to compression. FoxiFile provides three compression levels so you can choose the approach that best suits your needs."),
      l(
        ["**Light:** A more conservative compression profile."],
        ["**Recommended:** The default option and a balanced starting point for everyday PDF documents."],
        ["**Strong:** A more aggressive profile when reducing file size is your main priority."]
      ),
      p("If you are unsure which level to choose, start with Recommended. You can change the level and process the file again if needed.")
    ),
    s("4. Compress Multiple PDF Files in One Batch",
      p("You do not have to process every PDF separately. FoxiFile allows you to add multiple documents to the same workspace and process them in a batch."),
      p("You can choose a compression level for each file. After processing, download each result separately or collect successful results together in a ZIP archive."),
      p("Batch compression is useful when preparing several documents for email, sharing, or archiving.")
    ),
    s("5. Reduce PDF File Size for Email and Sharing",
      p("Email services and online platforms may impose attachment size limits. Compressing a PDF before sending it can help make the document easier to share."),
      l(
        ["**Email attachments:** Try reducing a large PDF before attaching it to a message."],
        ["**Online submissions:** Prepare documents for websites and online forms."],
        ["**Messaging applications:** Make PDF files more convenient to share."],
        ["**Storage:** Reduce the space used by documents when compression makes that possible."]
      ),
      p("The result depends on the original PDF. Some documents may become significantly smaller, while others may show only a small reduction.")
    ),
    s("6. Your PDF Files Stay on Your Device",
      p("Privacy is an important part of the FoxiFile experience. Your PDF files are processed locally in your browser and are not uploaded to a server. The compression process takes place on your device rather than relying on a remote file-processing service."),
      p("This gives you more control over your documents when working with private or sensitive information.")
    ),
    s("7. What Happens to the PDF After Compression?",
      p("After compression, FoxiFile prepares the resulting PDF for download. As part of the FoxiFile experience, every page of the resulting PDF includes the text **Created with FoxiFile · foxifile.com**, together with a clickable link to ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("The link provides a convenient way for anyone viewing the document to return to FoxiFile and continue working with its online tools. This is an intentional part of the output and should be considered when preparing documents for professional distribution.")
    ),
    s("8. Does PDF Compression Always Make a File Smaller?",
      p("No. Compression does not guarantee that every PDF will become smaller. The result depends on how the original document was created, the content it contains, and how much optimization is possible."),
      l(
        ["A PDF containing large images may have more opportunities for size reduction."],
        ["A document that is already optimized may show only a small difference."],
        ["Some PDFs may become slightly larger after processing."]
      ),
      p("FoxiFile compares the resulting file size with the original and displays whether the file became smaller, larger, or remained approximately the same.")
    ),
    s("9. Why Choose FoxiFile to Compress PDF Files?",
      p("FoxiFile combines practical PDF compression features with a browser-based workflow."),
      l(
        ["**No server upload:** Your PDF files are processed locally in your browser."],
        ["**Three compression levels:** Choose Light, Recommended, or Strong."],
        ["**Multiple-file support:** Add and process several PDF documents in one batch."],
        ["**ZIP downloads:** Collect multiple successful results in one archive."],
        ["**File-size comparison:** See how the result compares with the original."],
        ["**No desktop installation:** Work directly through your browser."]
      )
    ),
    s("10. Start Compressing Your PDF Files",
      p("Whether you need to prepare a document for email, reduce storage requirements, or process several PDFs at once, FoxiFile makes the process straightforward."),
      p("Choose your files, select a compression level, and download the results directly to your device."),
      p("Get started with the ", a("FoxiFile Compress PDF tool", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Frequently Asked Questions",
  faq: [
    {
      question: "Can I compress a PDF without uploading it?",
      answer: ["Yes. FoxiFile processes PDF files locally in your browser. Your documents are not uploaded to a FoxiFile server."]
    },
    {
      question: "Is FoxiFile Compress PDF free to use?",
      answer: ["Yes. You can use the FoxiFile Compress PDF tool online without installing desktop software."]
    },
    {
      question: "Can I compress multiple PDF files at once?",
      answer: ["Yes. Add multiple PDF files, choose a compression level for each one, and process them in a batch. You can download the results individually or together in a ZIP archive."]
    },
    {
      question: "Which compression level should I choose?",
      answer: ["Recommended is a good starting point for everyday documents. Choose Light for a more conservative approach or Strong when you want to try a more aggressive compression profile."]
    },
    {
      question: "Will compression always reduce my PDF file size?",
      answer: ["No. Some PDFs become smaller, while others may remain similar in size or become slightly larger. FoxiFile displays the actual size comparison after processing."]
    },
    {
      question: "Does FoxiFile add a watermark to compressed PDFs?",
      answer: ["Every page of a resulting PDF includes the text Created with FoxiFile · foxifile.com and a clickable link to foxifile.com. This is an intentional attribution included in the output."]
    }
  ],
  relatedTool: {
    label: "Compress PDF",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticleEn;