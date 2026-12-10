export type JsonFormatResult =
  | { success: true; value: string }
  | { success: false; error: string };

export function formatJson(
  input: string,
  indentation: 2 | 4,
  minify = false
): JsonFormatResult {
  if (!input.trim()) {
    return {
      success: false,
      error: "empty",
    };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    const result = JSON.stringify(
      parsed,
      null,
      minify ? undefined : indentation
    );

    if (typeof result !== "string") {
      return {
        success: false,
        error: "format",
      };
    }

    return {
      success: true,
      value: result,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "invalid",
    };
  }
}