// Kiểm tra dữ liệu và trang đã build (docs/PLAN.md mục 8). Chạy sau `astro build`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import config from '../astro.config.mjs';

const errors = [];
const expect = (ok, message) => ok || errors.push(message);
const read = (path) => readFileSync(path, 'utf8');

// 1. roadmap.json
const roadmap = JSON.parse(read('data/roadmap.json'));
const lessonIds = roadmap.lessons.map((lesson) => lesson.id);
const problemIds = roadmap.problems.map((problem) => problem.id);
const placedLessons = roadmap.steps.flatMap((step) =>
  [...step.blocks, ...step.hard].flatMap((block) => block.lessons),
);
const placedProblems = roadmap.steps.flatMap((step) => [
  ...step.blocks.flatMap((block) => block.problems),
  ...step.hard.map((hard) => hard.problem),
]);
for (const [name, ids, placed, total] of [
  ['bài học', lessonIds, placedLessons, 60],
  ['bài tập', problemIds, placedProblems, 150],
]) {
  expect(ids.length === total, `roadmap.json có ${ids.length} ${name}, cần ${total}`);
  expect(new Set(ids).size === ids.length, `roadmap.json có id ${name} bị trùng`);
  expect(
    [...ids].sort().join() === [...placed].sort().join(),
    `Các bước trong roadmap.json phải dùng mỗi ${name} đúng một lần`,
  );
}

// 2. Bài học đã viết: id khớp, có code mẫu, trang đã build có đủ mục đúng thứ tự
const lessonsDir = 'src/content/lessons';
const written = existsSync(lessonsDir)
  ? readdirSync(lessonsDir).filter((file) => file.endsWith('.mdx')).map((file) => file.slice(0, -4))
  : [];
const spec = read('docs/LESSONS.md').split(/^### /m);
for (const id of written) {
  expect(lessonIds.includes(id), `${id}.mdx không có trong roadmap.json`);
  expect(existsSync(`samples/Lessons/${id}.cs`), `${id}: thiếu samples/Lessons/${id}.cs`);
  expect(!read(`${lessonsDir}/${id}.mdx`).includes('```'), `${id}.mdx: code phải nằm trong samples/, không dán vào MDX`);
  const page = `dist/bai/${id}/index.html`;
  if (!existsSync(page)) {
    errors.push(`${id}: chưa build ra ${page}`);
    continue;
  }
  const hasUnity = spec.find((part) => part.includes(`\n\`${id}\``))?.includes('**Trong Unity:**');
  const wanted = [
    'Vấn đề',
    'Hình dung',
    'Cơ chế',
    'Code C#',
    'Độ phức tạp',
    'Dấu hiệu nhận biết',
    'Lỗi hay gặp',
    ...(hasUnity ? ['Trong Unity'] : []),
    'Tự kiểm tra',
    'Làm bài',
  ].join(' / ');
  const found = [...read(page).matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)]
    .map((match) => match[1].replace(/<[^>]+>/g, '').trim())
    .join(' / ');
  expect(found === wanted, `${id}: các mục phải là "${wanted}", đang là "${found}"`);
}

// 3. Trang đã build: link nội bộ sống, có base, và không lộ trường overlap
const base = config.base.replace(/\/?$/, '/');
const files = readdirSync('dist', { recursive: true }).map((file) => file.replaceAll('\\', '/'));
const pages = files.filter((file) => file.endsWith('.html'));
const anchors = new Map(
  pages.map((file) => [
    file,
    new Set([...read(`dist/${file}`).matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])),
  ]),
);
expect(pages.length > 0, 'dist không có trang nào');
for (const file of files.filter((name) => /\.(html|js)$/.test(name))) {
  expect(!/\boverlap\b/.test(read(`dist/${file}`)), `${file}: lộ trường overlap`);
}
for (const file of pages) {
  const links = [...read(`dist/${file}`).matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const link of new Set(links)) {
    if (/^(https?:|mailto:|data:)/.test(link)) continue;
    const [path, hash] = link.split('#');
    if (path && !path.startsWith(base)) {
      errors.push(`${file}: link "${link}" thiếu base, hãy dùng url()`);
      continue;
    }
    const inside = path.slice(base.length);
    const target = !path ? file : inside === '' || inside.endsWith('/') ? `${inside}index.html` : inside;
    if (!files.includes(target)) errors.push(`${file}: link hỏng "${link}"`);
    else if (hash) expect(anchors.get(target)?.has(hash), `${file}: không có mục "#${hash}" (${link})`);
  }
}

if (errors.length) {
  console.error(`Có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Ổn: ${lessonIds.length} bài học (đã viết ${written.length}), ${problemIds.length} bài tập, ${pages.length} trang.`);
