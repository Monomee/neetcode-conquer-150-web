import data from '../../data/roadmap.json';

export const { stages, steps } = data;
export type Step = (typeof steps)[number];

const problems = new Map(data.problems.map((problem) => [problem.id, problem]));
const lessons = new Map(data.lessons.map(({ id, title }) => [id, { id, title }]));

function get<T>(map: Map<string, T>, id: string): T {
  const value = map.get(id);
  if (!value) throw new Error(`roadmap.json không có "${id}"`);
  return value;
}
export const getProblem = (id: string) => get(problems, id);
export const getLesson = (id: string) => get(lessons, id);

/** Bài học đã có file MDX. Bài chưa có thì hiện "sắp có", không đặt link. */
export const writtenLessons = new Set(
  Object.keys(import.meta.glob('../content/lessons/*.mdx')).map((path) =>
    path.replace(/^.*\/|\.mdx$/g, ''),
  ),
);

/** Id bài tập của một bước, theo thứ tự làm. */
export const stepProblems = (step: Step) => [
  ...step.blocks.flatMap((block) => block.problems),
  ...step.hard.map((hard) => hard.problem),
];

/** Bài học của một bước theo thứ tự học. */
export const stepLessons = (step: Step) =>
  [...step.blocks, ...step.hard].flatMap((block) => block.lessons);

const lessonOrder = steps.flatMap(stepLessons);

/** Bài học nằm ở đâu trong lộ trình: bước, các bài cùng cụm, bài tập của cụm, bài học kế tiếp. */
export function lessonContext(id: string) {
  for (const step of steps) {
    const clusters = [
      ...step.blocks,
      ...step.hard.map((hard) => ({ lessons: hard.lessons, problems: [hard.problem] })),
    ];
    const cluster = clusters.find(({ lessons }) => lessons.includes(id));
    if (cluster) return { step, ...cluster, next: lessonOrder[lessonOrder.indexOf(id) + 1] };
  }
  throw new Error(`roadmap.json không có bài học "${id}"`);
}

// Có tiền tố vì vài bài tập trùng id với bài học (ví dụ "subsets").
export const problemAnchor = (id: string) => `bai-tap-${id}`;
export const stepAnchor = (step: Step) => `buoc-${step.id}`;
