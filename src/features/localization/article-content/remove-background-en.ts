import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticleEn: ArticleContent = {
  title: "Remove Image Background Online – Free AI Background Remover",
  description: "Remove image backgrounds online with AI. Create transparent PNG images, process multiple pictures, and download your results directly in your browser.",
  intro: "Need a transparent image for a product listing, presentation, or design project? FoxiFile helps you remove image backgrounds online with an AI-powered process that runs in your browser. Add one or more pictures, process each image, preview the result, and download a transparent PNG.",
  readingTime: "8 min read",
  blocks: [
    s("1. Remove Image Background Online with AI",
      p("Removing the background from an image can make a subject easier to use in product listings, presentations, graphics, and marketing materials. FoxiFile uses an AI image-segmentation model to identify the foreground and create a transparent background."),
      p("You can preview the original image and the result before downloading it. The exported image is a PNG with transparency, while its width and height remain the same as the original.")
    ),
    s("2. How to Remove a Background from an Image",
      p("Use the ", a("FoxiFile Remove Background tool", "/tools/remove-background/"), " to process an image in a few steps."),
      l(
        ["**Open the tool:** Visit the FoxiFile Remove Background page."],
        ["**Add your images:** Select one or more supported image files."],
        ["**Select an image:** Choose an image from the workspace gallery."],
        ["**Remove the background:** Start the AI processing for that image."],
        ["**Preview the result:** Compare the original with the background-removed version."],
        ["**Download the PNG:** Save the transparent image to your device."]
      ),
      p("Each image is processed individually. You can review the result before deciding which files to download.")
    ),
    s("3. How AI Background Removal Works in Your Browser",
      p("FoxiFile uses the BiRefNet-lite image-segmentation model through ONNX Runtime Web. The image is prepared as a 512 × 512 model input, and the model produces a foreground mask. FoxiFile scales that mask to the original image dimensions and applies it as transparency."),
      p("The resulting PNG keeps the original image width and height. The model identifies the subject automatically, but the quality of the result depends on the image and how clearly the subject can be distinguished from its background.")
    ),
    s("4. Make an Image Background Transparent",
      p("The result is a PNG image with an alpha channel, which means transparent areas can remain see-through when you place the image over another background."),
      l(
        ["**Product images:** Place a product on a clean background for an online catalog."],
        ["**Presentations:** Add a person or object to a slide without its original surroundings."],
        ["**Design projects:** Combine a cutout subject with a new background."],
        ["**Social media and marketing:** Prepare images for layouts, banners, and promotional graphics."]
      ),
      p("Transparency is preserved in the PNG download. If you convert the result to a format that does not support transparency, the transparent areas may be filled with a solid color.")
    ),
    s("5. Remove Backgrounds from Multiple Images",
      p("If you have several pictures to prepare, you can add multiple images to the same FoxiFile workspace. Select each image and run background removal for it individually."),
      p("Completed results can be downloaded one at a time. You can also collect the successful results into a ZIP archive instead of downloading every PNG separately."),
      p("This workflow can help when preparing a group of product photos or other images. Processing time depends on your device, browser, and image dimensions.")
    ),
    s("6. Your Images Are Processed Locally",
      p("The background-removal process runs in your browser. Your selected image files are processed locally on your device and are not uploaded to a remote background-removal service."),
      p("The browser does download the model and runtime resources needed to run the feature. Those resources are separate from your personal image files. Once the required resources are available, the image processing itself takes place in the browser.")
    ),
    s("7. Browser Compatibility and WebGPU Requirements",
      p("The Remove Background tool uses ONNX Runtime Web with the WebGPU execution provider. Your browser and device must support WebGPU for this feature to run."),
      p("If WebGPU is unavailable, the tool cannot start background removal. This implementation does not provide a WASM or CPU fallback for this feature. Use an up-to-date browser on a device with WebGPU support. Processing speed can vary depending on your hardware and the size of the image.")
    ),
    s("8. What Types of Images Work Best?",
      p("Background removal is generally easier when the subject has clear edges and good contrast against its surroundings. Well-lit images with a distinct subject often give the model more useful visual information."),
      l(
        ["**Clear subject boundaries:** Objects that are easy to distinguish from the background can be easier to segment."],
        ["**Good lighting:** Even lighting can help preserve visible details."],
        ["**Sufficient image quality:** Sharp images can provide clearer edges than heavily compressed or blurry pictures."]
      ),
      p("Fine hair, transparent objects, motion blur, soft shadows, intricate edges, and low-contrast scenes can be challenging. AI results are not guaranteed to be perfect, so preview the output before using it in a final design or publication.")
    ),
    s("9. Why Choose FoxiFile as Your Online Background Remover?",
      p("FoxiFile provides a browser-based workflow for removing image backgrounds and downloading transparent results."),
      l(
        ["**AI-powered segmentation:** Identify a subject and create a background mask."],
        ["**Local image processing:** Your image files are processed in the browser rather than uploaded to a background-removal service."],
        ["**Transparent PNG output:** Download images with an alpha channel."],
        ["**Original dimensions:** The exported image retains the original width and height."],
        ["**Multiple-image workspace:** Add several pictures and process them individually."],
        ["**ZIP download:** Collect completed results into one archive."],
        ["**No desktop installation:** Use the tool through a compatible browser with WebGPU support."]
      )
    ),
    s("10. Remove Image Backgrounds with FoxiFile",
      p("Whether you are preparing product photos, creating presentation graphics, or making a subject ready for a new design, FoxiFile gives you a straightforward way to create transparent PNG images in your browser."),
      p("Add your images, process them one at a time, review the results, and download the PNG files you need."),
      p("Get started with the ", a("FoxiFile Remove Background tool", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Frequently Asked Questions",
  faq: [
    {
      question: "Can I remove an image background without uploading the image?",
      answer: ["Yes. The image-processing work runs locally in your browser, and your selected image file is not uploaded to a remote background-removal service. The browser does download the model and runtime resources required by the tool."]
    },
    {
      question: "Does the tool create a transparent background?",
      answer: ["Yes. The result is exported as a PNG with an alpha channel, so transparent areas remain transparent in applications and formats that support PNG transparency."]
    },
    {
      question: "Can I remove backgrounds from multiple images?",
      answer: ["Yes. You can add multiple images to the workspace and process each one individually. Completed results can be downloaded separately or collected into a ZIP archive."]
    },
    {
      question: "Will the result keep the original image dimensions?",
      answer: ["Yes. The foreground mask is resized to the original image dimensions and applied to the original image. The exported PNG keeps the original width and height."]
    },
    {
      question: "Why can't the background remover start in my browser?",
      answer: ["The tool requires WebGPU through ONNX Runtime Web. If your browser or device does not support WebGPU, background removal cannot start. This feature does not currently provide a WASM or CPU fallback."]
    },
    {
      question: "Will AI remove every background perfectly?",
      answer: ["No. Results depend on the image. Clear subject boundaries and good lighting can help, while fine hair, transparent objects, blur, shadows, and low-contrast scenes may be more difficult. Preview the result before using it."]
    }
  ],
  relatedTool: {
    label: "Remove Background",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticleEn;