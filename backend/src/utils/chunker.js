export function chunkText(text, size = 300, overlap = 50) {
  const words = text.split(/\s+/);
  const chunks = [];
  let i = 0;

  while (i < words.length) {
    const chunk = words.slice(i, i + size).join(" ");
    chunks.push(chunk);
    i += size - overlap;
  }

  return chunks;
}
