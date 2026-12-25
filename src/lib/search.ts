/** Bỏ dấu và chữ hoa, để gõ "con tro" vẫn ra "Con trỏ". */
export const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();

/** Khớp khi mọi từ đã gõ đều có trong văn bản, không cần đúng thứ tự. */
export function matches(text: string, query: string): boolean {
  const folded = fold(text);
  return fold(query)
    .split(/[^a-z0-9]+/)
    .every((word) => folded.includes(word));
}
