import {
  PDFDict,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
  type PDFDocument,
} from "pdf-lib";

const BRAND_TEXT = "Created with FoxiFile · foxifile.com";
const BRAND_URL = "https://foxifile.com";

export async function addFoxiFileCredit(document: PDFDocument): Promise<void> {
  const font = await document.embedFont(StandardFonts.Helvetica);

  for (const page of document.getPages()) {
    const { width } = page.getSize();
    const fontSize = 8;
    const textWidth = font.widthOfTextAtSize(BRAND_TEXT, fontSize);
    const x = Math.max(8, (width - textWidth) / 2);
    const y = 14;

    page.drawText(BRAND_TEXT, {
      x,
      y,
      size: fontSize,
      font,
      color: rgb(0.43, 0.43, 0.43),
    });

    const annotation = document.context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: [x - 2, y - 2, x + textWidth + 2, y + fontSize + 2],
      Border: [0, 0, 0],
      A: {
        Type: "Action",
        S: "URI",
        URI: PDFString.of(BRAND_URL),
      },
    }) as PDFDict;

    const annotationRef = document.context.register(annotation);
    page.node.addAnnot(annotationRef);
  }
}

export async function saveBrandedPdf(document: PDFDocument): Promise<Uint8Array> {
  await addFoxiFileCredit(document);
  return document.save({ useObjectStreams: true });
}
