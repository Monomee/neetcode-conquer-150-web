/**
 * Lấy một `#region` từ file C# mẫu. Ghi chú `//# ten` cuối dòng là nhãn để hình minh họa trỏ tới,
 * được bỏ khỏi code hiển thị.
 */
export function extract(source: string, region: string) {
  const lines = source.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `#region ${region}`);
  if (start < 0) throw new Error(`Không thấy "#region ${region}"`);

  const body: string[] = [];
  for (let i = start + 1, depth = 1; i < lines.length; i++) {
    const line = lines[i]!;
    if (/^\s*#region\b/.test(line)) depth++;
    else if (/^\s*#endregion\b/.test(line)) {
      if (--depth === 0) break;
    } else body.push(line);
  }

  const indent = Math.min(
    ...body.filter((line) => line.trim()).map((line) => line.search(/\S/)),
  );
  const labels: Record<string, number> = {};
  const code = body.map((line, i) => {
    const [text, label] = line.slice(indent).split(/\s*\/\/# /);
    if (label) labels[label.trim()] = i + 1;
    return text!.trimEnd();
  });
  return { code: code.join('\n'), labels };
}
