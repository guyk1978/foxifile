import type {
  ArticleContent,
  ArticleBlock,
  ArticleInlineContent,
} from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({
  type: "paragraph",
  content,
});

const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({
  type: "list",
  items,
});

const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({
  type: "section",
  heading,
  blocks,
});

const a = (label: string, href: string): ArticleInlineContent => ({
  type: "link",
  label,
  href,
});

const imageColorPickerArticleEn: ArticleContent = {
  title: "How to Pick Colors from an Image Online",

  description:
    "Learn how to pick any color from an image, get its HEX, RGB, and RGBA values, and copy color codes instantly with a free online image color picker.",

  intro: "Need to match a color from a photo, recreate a design, or find the exact shade used in an image? An online image color picker makes it easy to select a specific point in an image and get its color values in seconds." + " " + "Instead of guessing a shade or trying to match it by eye, you can choose an image, click the exact area you want, and instantly get its HEX, RGB, and RGBA values." + " " + "In this guide, you'll learn how to pick colors from an image, understand the different color formats, copy color codes, and use your recent color history. You'll also learn which image formats are supported and how your images are handled.",

  readingTime: "8 min read",

  blocks: [
    s(
      "1. What Is an Image Color Picker?",
      p(
        "An image color picker is a tool that lets you select a specific point in an image and read the color of the pixel at that location. Instead of estimating a shade visually, you can get its exact color values."
      ),
      p(
        "This can be useful when you want to:"
      ),
      l(
        ["Match a color from a photograph, illustration, or reference image."],
        ["Recreate a color scheme for a website or interface."],
        ["Find colors to use in presentations, graphics, or digital artwork."],
        ["Identify colors in a logo or visual asset that you are authorized to use."]
      ),
      p(
        "The FoxiFile Image Color Picker lets you select a point in an image and view its HEX, RGB, and RGBA values."
      )
    ),

    s(
      "2. How to Pick a Color from an Image",
      p(
        "You can pick a color directly in your browser without installing software or creating an account."
      ),
      l(
        [
          a("Open the Image Color Picker", "/tools/image-color-picker/"),
          " on FoxiFile."
        ],
        ["Select an image from your device or drag and drop it into the tool."],
        ["Make sure your image is in PNG, JPG, JPEG, or WebP format."],
        ["Click or tap the exact point in the image where you want to sample a color."],
        ["View the selected color and its HEX, RGB, and RGBA values."],
        ["Copy the color format you need."]
      ),
      p(
        "The tool also displays the selected pixel's coordinates. If you use a keyboard, press Enter or Space to sample the center of the image."
      ),
      p(
        "You can select another point whenever you want to inspect a different color."
      )
    ),

    s(
      "3. Understanding HEX, RGB, and RGBA Color Values",
      p(
        "The same color can be represented in different formats. HEX, RGB, and RGBA are commonly used in web development and digital design."
      ),
      p(
        "HEX: A hexadecimal color code usually starts with a # followed by six characters. For example, #3498DB represents a shade of blue. When the selected pixel has transparency, the HEX value also includes alpha information."
      ),
      p(
        "RGB: RGB describes a color using red, green, and blue values. Each channel ranges from 0 to 255. For example, rgb(52, 152, 219) represents the same blue color."
      ),
      p(
        "RGBA: RGBA adds an alpha channel to RGB, which represents opacity. For example, rgba(52, 152, 219, 0.5) represents the color with 50% opacity. An alpha value of 1 is fully opaque, while 0 is fully transparent."
      ),
      p(
        "Choose the format that matches the application or design tool where you plan to use the color."
      )
    ),

    s(
      "4. How to Copy and Reuse Color Codes",
      p(
        "Once you select a pixel, the Image Color Picker displays the available color values with copy controls. Copy the format you need and paste it into your project."
      ),
      l(
        ["Use HEX values in CSS and many design applications."],
        ["Use RGB values when a project or tool expects separate red, green, and blue channels."],
        ["Use RGBA when you need to work with transparency in a supported design or web environment."]
      ),
      p(
        "Copying the value directly helps avoid typing mistakes and makes it easier to reuse the same color consistently."
      )
    ),

    s(
      "5. Use Your Recent Color History",
      p(
        "When you select colors, the tool keeps a recent color history so you can return to colors you picked earlier without sampling the image again."
      ),
      l(
        ["Up to 20 recently selected colors are kept in the history."],
        ["The newest selection appears first."],
        ["Select a history entry to make that color active again."],
        ["Clear the history when you no longer need it."]
      ),
      p(
        "This is useful when you are collecting several colors from the same image or comparing shades before choosing one."
      )
    ),

    s(
      "6. Supported Image Formats and Limits",
      p(
        "The Image Color Picker supports common image formats and has file and image-dimension limits to help the browser process images reliably."
      ),
      l(
        ["Supported formats: PNG, JPG, JPEG, and WebP."],
        ["Maximum file size: 50 MB."],
        ["Maximum image side length: 32,767 pixels."],
        ["Maximum total image size: 40 million pixels."]
      ),
      p(
        "If an image cannot be opened, check its format, file size, and dimensions. Very large images may need to be resized before you select colors from them."
      )
    ),

    s(
      "7. Is It Safe to Pick Colors from an Image Online?",
      p(
        "FoxiFile processes the selected image locally in your browser. The image is not uploaded to a FoxiFile server for color sampling."
      ),
      p(
        "The tool uses a local image preview and reads the selected pixel in the browser. When you remove or replace the image, the local preview is released."
      ),
      p(
        "If you are working with sensitive images, continue to follow your organization's data-handling policies and make sure you are using a device and browser you trust."
      )
    ),

    s(
      "Pick Colors from Your Image",
      p(
        "You don't have to guess a shade or match it by eye. Select a pixel in your image, view its HEX, RGB, and RGBA values, and copy the color code you need."
      ),
      p(
        a("Try the free FoxiFile Image Color Picker", "/tools/image-color-picker/"),
        " and find the exact colors in your images."
      )
    ),
  ],

  faqTitle: "Frequently Asked Questions",

  faq: [
    {
      question: "Can I pick a color from any point in an image?",
      answer:
        ["Yes. Click or tap the point you want to sample. The tool reads the color of the selected pixel. You can also press Enter or Space on your keyboard to sample the center of the image."],
    },
    {
      question: "Which image formats are supported?",
      answer:
        ["The tool supports PNG, JPG, JPEG, and WebP images."],
    },
    {
      question: "Can I copy HEX and RGB color codes?",
      answer:
        ["Yes. The tool displays HEX, RGB, and RGBA values and provides copy controls for the available formats."],
    },
    {
      question: "Can the color picker read transparent pixels?",
      answer:
        ["Yes. When the selected pixel contains transparency, the color values include alpha information."],
    },
    {
      question: "Can I pick multiple colors from one image?",
      answer:
        ["Yes. Select different points one after another. The tool keeps up to 20 recently selected colors in its history."],
    },
    {
      question: "Do I need to install anything?",
      answer:
        ["No. The Image Color Picker works in your browser. You do not need to install software or create an account."],
    },
    {
      question: "Is my image uploaded to a server?",
      answer:
        ["No. The image is processed locally in your browser and is not uploaded to a FoxiFile server."],
    },
    {
      question: "What if my image is too large?",
      answer:
        ["Check that the file is no larger than 50 MB, that neither side exceeds 32,767 pixels, and that the total image size does not exceed 40 million pixels. You may need to resize a larger image before using it."],
    },
  ],

  relatedTool: {
    label: "Image Color Picker",
    href: "/tools/image-color-picker/",
  },
};

export default imageColorPickerArticleEn;