export type MarkdownInsertion = {
  value: string;
  selectionStart: number;
  selectionEnd: number;
};

export function createMarkdownInsertion(
  source: string,
  selectionStart: number,
  selectionEnd: number,
  before: string,
  after = "",
  placeholder = "text"
): MarkdownInsertion {
  const selected = source.slice(selectionStart, selectionEnd);
  const content = selected || placeholder;
  const insertion = `${before}${content}${after}`;
  const value =
    source.slice(0, selectionStart) +
    insertion +
    source.slice(selectionEnd);

  const nextStart = selectionStart + before.length;
  const nextEnd = nextStart + content.length;

  return {
    value,
    selectionStart: nextStart,
    selectionEnd: nextEnd,
  };
}

export function prefixSelectedLines(
  source: string,
  selectionStart: number,
  selectionEnd: number,
  prefix: string
): MarkdownInsertion {
  const lineStart = source.lastIndexOf("\n", selectionStart - 1) + 1;
  const selected = source.slice(lineStart, selectionEnd || selectionStart);
  const lines = selected.split("\n").map((line) => `${prefix}${line}`);
  const replacement = lines.join("\n");
  const value =
    source.slice(0, lineStart) +
    replacement +
    source.slice(selectionEnd || selectionStart);

  return {
    value,
    selectionStart: lineStart,
    selectionEnd: lineStart + replacement.length,
  };
}

export function downloadMarkdown(content: string): void {
  const blob = new Blob([content], {
    type: "text/markdown;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "document.md";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export const markdownExample = `# Welcome to Markdown Editor

Write **bold text**, *italic text*, and ~~strikethrough~~.

## Lists

- First item
- Second item
- Third item

## Task list

- [x] Write Markdown
- [ ] Preview the result

## Table

| Feature | Status |
| --- | --- |
| Live preview | Ready |
| GFM support | Ready |

## Code

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

> Markdown makes writing structured documents simple.

[Visit FoxiFile](https://foxifile.com)
`;