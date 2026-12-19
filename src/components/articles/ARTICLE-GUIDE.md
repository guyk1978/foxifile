# FoxiFile — Article and Hero Image Guidelines

This document is the source of truth for creating, editing, and
illustrating FoxiFile articles.

Read this guide before:
- Writing a new article.
- Editing an existing article's structure.
- Creating an article hero image.
- Creating an article archive card.
- Preparing an image-generation prompt for FoxiFile.

Reference article:
https://foxifile.com/articles/wifi-qr-code-not-working

---

# 1. Article structure and editorial direction

## General principle

Every article should feel like part of the same professionally
edited technology publication.

Use the reference article as the structural and editorial model.
Preserve the existing FoxiFile article layout and CSS conventions.

The article should be:
- Clear, practical, and genuinely useful.
- Well organized and easy to scan.
- Written in natural, professional language.
- Focused on solving the reader's actual problem.
- Consistent in structure across all supported languages.

Do not introduce a new page design for individual articles.

## Standard article hierarchy

Follow this order unless the existing component architecture
requires otherwise:

1. Article title (H1).
2. Short descriptive subtitle.
3. Hero image.
4. Reading-time information.
5. Introductory paragraph.
6. Main article sections using numbered headings.
7. Relevant tips, warnings, or important-information callouts.
8. Privacy reminder when relevant to the subject.
9. Frequently Asked Questions (FAQ).
10. Relevant FoxiFile tool or next-step link.

### Title and description
- One clear H1 per article.
- The title should communicate the subject immediately.
- The description should explain what the reader will learn.
- Avoid unnecessarily long or vague introductions.

### Introduction
- Explain the problem or task.
- Establish why the information matters.
- Tell readers what the article will help them accomplish.

### Main sections
- Use descriptive H2 headings.
- Organize information in a logical sequence.
- Use numbered sections when the article is a guide or troubleshooting tutorial.
- Use lists for actionable steps and comparisons.
- Avoid repetitive sections and filler content.
- Use callouts only when they genuinely improve comprehension.

### Privacy and tool references
FoxiFile processes files locally in the browser.
Do not claim that files are uploaded to a server.
Explain privacy behavior accurately and only where relevant.
Link to the appropriate FoxiFile tool when it provides a useful next step.

### FAQ
- Include useful questions readers are likely to ask.
- Answers should be direct and self-contained.
- Avoid repeating entire sections of the article.

---

# 2. Approved visual identity for article images

## Core visual direction

Premium editorial SaaS illustration.

The images should feel like carefully art-directed illustrations
from a modern professional technology publication.

The style must be:
- Sophisticated.
- Modern.
- Minimalist.
- Clean.
- Premium.
- Professional.
- Visually understandable at a glance.

Use polished digital illustration, NOT generic stock photography.

## Color palette

Use a restrained, cool palette:
- Soft blue-gray.
- Cool slate.
- White and off-white.
- Subtle light-blue accents.

Maintain a bright, clean visual appearance.

Avoid:
- Orange.
- Dark or black backgrounds.
- Gradients.
- Excessively saturated colors.
- Unnecessary decorative colors.

## Lighting, depth and materials

- Gentle depth.
- Refined, subtle shadows.
- Smooth geometric shapes.
- Natural-looking object details.
- Clean edges.
- Carefully controlled contrast.
- Balanced highlights.

Avoid excessive glow, particles, dramatic lighting,
or futuristic visual effects.

## Composition

- Wide horizontal composition.
- 16:9 aspect ratio.
- Balanced visual weight.
- Generous negative space.
- Main subject clearly recognizable.
- Important elements kept inside the central safe area.
- Clear visual hierarchy.
- Uncluttered background.

The illustration must remain understandable when displayed
as a smaller article archive card.

---

# 3. Image concept must explain the article

Every image should communicate the article's actual subject.

Do not create a generic technology illustration that could
belong to any article.

Examples:

- Background removal:
  Show the same subject before and after background removal.
- PDF compression:
  Visually demonstrate a document becoming smaller while
  preserving its appearance.
- PDF page extraction:
  Show selected pages being separated from a document.
- HEIC to JPG:
  Clearly communicate an image-format conversion.
- QR troubleshooting:
  Show a QR code and a recognizable scanning or connection
  problem.
- Password generation:
  Show a strong password-generation concept without readable
  credentials.

The concept should be simple enough to understand immediately.

When showing before-and-after states, preserve the exact same
object, angle, proportions, and scale wherever possible.

Do not introduce visual elements unrelated to the article.

---

# 4. Technical image requirements

Preferred generation dimensions:
- 1600 x 900 pixels or higher.
- Aspect ratio: 16:9.

Website integration:
- Final website asset: WebP.
- Existing article component dimensions: 1344 x 756.
- Use responsive image sizing.
- Preserve the 16:9 ratio.
- Use the same image in the article hero and its archive card.
- Use meaningful image alt text based on the article subject.
- Avoid unnecessary oversized files.

File location:
public/images/

Filename convention:
Use the article slug.

Example:
compress-pdf-without-uploading.webp

The image must be visually suitable for both:
- Full article hero display.
- Smaller archive card display.

---

# 5. Strict image-generation restrictions

Never include:
- Readable text.
- Random letters or numbers.
- Fake UI text.
- Logos.
- Branding.
- Watermarks.
- Unrequested interface elements.
- Unnecessary futuristic effects.
- Orange elements.
- Dark backgrounds.
- Gradients.
- Visual clutter.

Do not allow important objects to be cut off at the edges.

Do not use a different visual style simply because the
article subject changes.

---

# 6. Standard image prompt template

Use the following structure for every new article image.

Create a premium editorial hero illustration for a technology
article titled "[ARTICLE TITLE]".

Main concept:
[Describe the article's central visual idea.
Explain exactly what the illustration should communicate.]

Visual style:
- Sophisticated modern SaaS editorial illustration.
- Minimalist, clean, premium and professional.
- Soft blue-gray, cool slate, white and subtle light-blue accents.
- Gentle depth, refined shadows and smooth geometric shapes.
- Balanced composition with generous negative space.
- Consistent with a modern privacy-focused online tools brand.
- Polished digital illustration, not stock photography.

Composition:
[Describe the specific objects, their positions,
their relationship, and the visual storytelling.]

- Wide horizontal composition.
- Keep all important elements within the central safe area.
- Keep the composition uncluttered and balanced.
- Make the main concept immediately recognizable.
- Ensure the image remains clear at small archive-card size.

Technical requirements:
- 16:9 aspect ratio.
- High resolution, ideally 1600 x 900 pixels or higher.
- No readable text, no letters, no numbers.
- No logos, no branding, no watermark.
- No orange, no dark background, no gradients.
- Avoid excessive AI effects, glowing particles or futuristic interfaces.
- Suitable for both a website article hero image and a small article archive card.

The final result should feel like a carefully art-directed
illustration from a premium technology publication, visually
consistent with a coordinated series of FoxiFile article illustrations.

IMPORTANT:
Only the article concept and its specific composition should
change between prompts. Preserve the approved visual identity.

---

# 7. Before approving a generated image

Check the following:

1. Does the image clearly represent the article?
2. Does it follow the approved color palette?
3. Does it look like a premium editorial SaaS illustration?
4. Is the composition clean and balanced?
5. Are all important elements inside the safe area?
6. Does it work at both hero and archive-card sizes?
7. Does it avoid text, logos, watermarks and prohibited effects?
8. Does it look consistent with the existing FoxiFile article images?

If the image fails these checks, revise the prompt before
integrating the image.

---

# 8. Article implementation rules

- Keep article content in the existing localization architecture.
- Keep the shared article layout consistent.
- Use the existing article image mapping architecture.
- Use one image per article slug.
- Reuse the same image in the hero and archive card.
- Preserve the existing responsive design and CSS conventions.
- Respect the static-export image configuration.
- Do not change unrelated components or article content.

Before completing any article-image task:
- Verify the image dimensions and format.
- Verify the image filename and article slug mapping.
- Verify the hero image.
- Verify the archive card image.
- Run focused ESLint.
- Run the production build when appropriate.

---

# 9. Hero image creation workflow

The user creates every article hero image outside ChatGPT.
ChatGPT must NEVER generate, render, or create the image itself.

For every new article, follow this workflow:

1. Complete the article content and its implementation plan first.
2. Prepare a complete, ready-to-use image-generation prompt.
3. Write the entire image-generation prompt in English only.
4. Follow the approved visual identity and the standard prompt
   template in Section 6.
5. Change only the article-specific concept and composition.
6. Provide the exact image filename, including the `.webp` extension.
   The filename must match the article slug exactly:
   `[article-slug].webp`
7. Specify the exact destination directory:
   `C:\FoxiFile-New\public\images`
8. The user generates the image using an external image-generation
   service and places it in the specified directory.
9. Do not integrate or reference the image until the user confirms
   that the file has been placed in the directory.
10. After the user confirms, verify the actual file exists, inspect
    its dimensions and format, and verify that the article image
    mapping points to it.
11. Verify that the same image is displayed in both the article hero
    and the corresponding article archive card.

Never substitute an image generated by ChatGPT.
Never invent or assume that an image file exists.
Always provide the exact English prompt and exact filename
as part of the article handoff.

---
# 9. Final rule

Consistency is more important than novelty.

Every new FoxiFile article should look like it belongs
to the same publication, both in editorial structure
and in visual presentation.

When uncertain, follow the reference article and the
approved image prompt rather than inventing a new style.