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

// Có tiền tố vì vài bài tập trùng id với bài học (ví dụ "subsets").
export const problemAnchor = (id: string) => `bai-tap-${id}`;
export const stepAnchor = (step: Step) => `buoc-${step.id}`;
