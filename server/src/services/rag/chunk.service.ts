
export const chunkText = (
  text: string,
  chunkSize = 1000,
  overlap = 150
): string[] => {
  const normalized = text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();

  if (!normalized) return [];

  if (overlap < 0 || overlap >= chunkSize) {
    throw new Error("Overlap must be smaller than chunk size");
  }

  const chunks: string[] = [];
  let start = 0;

  while (start < normalized.length) {
    let end = Math.min(start + chunkSize, normalized.length);

    if (end < normalized.length) {
      const boundary = normalized.lastIndexOf(" ", end);

      if (boundary > start + chunkSize * 0.6) {
        end = boundary;
      }
    }

    const chunk = normalized.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= normalized.length) break;

    start = end - overlap;
  }

  return chunks;
};
