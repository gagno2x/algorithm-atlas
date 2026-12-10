import type { Progress as PyProgress } from "../tracks/python/progress";
import type { Progress as SatProgress } from "../tracks/sat/progress";
import type { Problem } from "../tracks/python/types";
import { AREAS, PATHS, TOPICS, topicDone } from "./content";
import { PATH_BONUS, PROJECT_POINTS, streak, TOPIC_BONUS, type LearnProgress } from "./progress";
import type { AreaId, L } from "./types";
import { tr } from "./viz/core";

/** Python track problems: 10 / 20 / 35 points by difficulty. SAT: 5 points per distinct question answered correctly. */
export const PY_POINTS = { 1: 10, 2: 20, 3: 35 } as const;
export const SAT_POINTS = 5;

export interface Badge {
  id: string;
  title: L;
  body: L;
  earned: boolean;
  /** 0..1 progress towards it. */
  ratio: number;
}

export interface Stats {
  points: number;
  exercisePoints: number;
  topicPoints: number;
  projectPoints: number;
  pathPoints: number;
  pythonPoints: number;
  satPoints: number;
  solved: number;
  noHint: number;
  topicsDone: number;
  streak: number;
  areas: { id: AreaId; done: number; total: number; ratio: number }[];
  pathsDone: string[];
  badges: Badge[];
  milestone: { current: Milestone | null; next: Milestone | null };
}

export interface Milestone {
  points: number;
  title: L;
}

export const MILESTONES: Milestone[] = [
  { points: 50, title: tr("First steps", "Первые шаги", "პირველი ნაბიჯები") },
  { points: 200, title: tr("Getting fluent", "Уверенный старт", "თავდაჯერებული დასაწყისი") },
  { points: 500, title: tr("Problem solver", "Решатель задач", "ამოცანების ამომხსნელი") },
  { points: 1000, title: tr("Builder", "Строитель", "მშენებელი") },
  { points: 2000, title: tr("Engineer", "Инженер", "ინჟინერი") },
  { points: 4000, title: tr("Cartographer of the Atlas", "Картограф Атласа", "ატლასის კარტოგრაფი") },
];

export function pathItemDone(item: string, p: LearnProgress, topicDoneSet: Set<string>): boolean {
  if (item.startsWith("project:")) return !!p.projects[item.slice(8)];
  return topicDoneSet.has(item);
}

export function computeStats(p: LearnProgress, py: PyProgress, sat: SatProgress, pyProblems: Pick<Problem, "id" | "difficulty">[]): Stats {
  const solvedIds = Object.keys(p.solved);
  const exercisePoints = solvedIds.reduce((s, id) => s + p.solved[id].points, 0);
  const done = TOPICS.filter((t) => topicDone(t, p.solved));
  const doneSet = new Set(done.map((t) => t.id));
  const topicPoints = done.length * TOPIC_BONUS;
  const projectPoints = Object.keys(p.projects).length * PROJECT_POINTS;
  const pathsDone = PATHS.filter((path) => path.stages.every((s) => s.items.every((it) => pathItemDone(it, p, doneSet)))).map((x) => x.id);
  const pathPoints = pathsDone.length * PATH_BONUS;
  const pyDiff = Object.fromEntries(pyProblems.map((x) => [x.id, x.difficulty]));
  const pythonPoints = py.solved.reduce((s, id) => s + (pyDiff[id] ? PY_POINTS[pyDiff[id]] : 0), 0);
  const satCorrect = new Set(sat.attempts.filter((a) => a.ok).map((a) => a.id));
  const satPoints = satCorrect.size * SAT_POINTS;
  const points = exercisePoints + topicPoints + projectPoints + pathPoints + pythonPoints + satPoints;
  const noHint = solvedIds.filter((id) => p.solved[id].hints === 0 && !p.solved[id].peeked).length;
  const st = streak(p.days);
  const areas = AREAS.map((a) => {
    const ts = TOPICS.filter((t) => t.area === a.id);
    const d = ts.filter((t) => doneSet.has(t.id)).length;
    return { id: a.id, done: d, total: ts.length, ratio: ts.length ? d / ts.length : 0 };
  });
  const expertSolved = TOPICS.flatMap((t) => t.exercises).filter((e) => e.level === "expert" && p.solved[e.id]).length;
  const codeSolved = TOPICS.flatMap((t) => t.exercises).filter((e) => e.type === "code" && p.solved[e.id]).length;
  const n = solvedIds.length;
  const badge = (id: string, title: L, body: L, value: number, goal: number): Badge => ({ id, title, body, earned: value >= goal, ratio: Math.min(1, value / goal) });
  const badges: Badge[] = [
    badge("first", tr("First answer", "Первый ответ", "პირველი პასუხი"), tr("Solve your first exercise.", "Решите первое упражнение.", "ამოხსენით პირველი სავარჯიშო."), n, 1),
    badge("ten", tr("Ten down", "Десятка", "ათეული"), tr("Solve 10 exercises.", "Решите 10 упражнений.", "ამოხსენით 10 სავარჯიშო."), n, 10),
    badge("fifty", tr("Half a hundred", "Полсотни", "ორმოცდაათი"), tr("Solve 50 exercises.", "Решите 50 упражнений.", "ამოხსენით 50 სავარჯიშო."), n, 50),
    badge("clean", tr("No hints needed", "Без подсказок", "მინიშნებების გარეშე"), tr("Solve 10 exercises without a hint.", "Решите 10 упражнений без подсказок.", "ამოხსენით 10 სავარჯიშო მინიშნების გარეშე."), noHint, 10),
    badge("coder", tr("It runs", "Работает", "მუშაობს"), tr("Pass the tests on 5 write-code exercises.", "Пройдите тесты в 5 заданиях на написание кода.", "გაიარეთ ტესტები კოდის დაწერის 5 სავარჯიშოში."), codeSolved, 5),
    badge("expert", tr("Expert level", "Уровень эксперта", "ექსპერტის დონე"), tr("Solve an expert exercise.", "Решите упражнение уровня «эксперт».", "ამოხსენით ექსპერტის დონის სავარჯიშო."), expertSolved, 1),
    badge("streak3", tr("Three days running", "Три дня подряд", "სამი დღე ზედიზედ"), tr("Solve something on 3 days in a row.", "Решайте что-нибудь 3 дня подряд.", "ამოხსენით რამე 3 დღე ზედიზედ."), st, 3),
    badge("streak7", tr("A full week", "Целая неделя", "მთელი კვირა"), tr("Keep a 7-day streak.", "Держите серию 7 дней.", "შეინარჩუნეთ 7-დღიანი სერია."), st, 7),
    badge("project", tr("Shipped", "Сделано", "აწყობილია"), tr("Build one of the projects.", "Соберите один из проектов.", "ააწყვეთ ერთ-ერთი პროექტი."), Object.keys(p.projects).length, 1),
    badge("path", tr("Path walker", "Прошедший путь", "გზის გამვლელი"), tr("Finish a whole learning path.", "Пройдите целый учебный путь.", "გაიარეთ მთელი სასწავლო გზა."), pathsDone.length, 1),
    ...AREAS.map((a) => {
      const ar = areas.find((x) => x.id === a.id)!;
      return badge(`area-${a.id}`, a.title, tr("Complete every topic in this area.", "Пройдите все темы этого раздела.", "გაიარეთ ამ განყოფილების ყველა თემა."), ar.done, Math.max(1, ar.total));
    }),
  ];
  const reached = MILESTONES.filter((m) => points >= m.points);
  return {
    points,
    exercisePoints,
    topicPoints,
    projectPoints,
    pathPoints,
    pythonPoints,
    satPoints,
    solved: n,
    noHint,
    topicsDone: done.length,
    streak: st,
    areas,
    pathsDone,
    badges,
    milestone: { current: reached.at(-1) ?? null, next: MILESTONES.find((m) => points < m.points) ?? null },
  };
}
