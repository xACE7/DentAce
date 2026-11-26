/* Custom exams: pick any set of tests, draw a random sample from each, sit the
 * result as one paper. Re-running the same selection draws a different sample,
 * so a saved selection is a renewable exam rather than a fixed one.
 *
 * Content lives in public/content, so the browser can fetch a test file the same
 * way it fetches an image — no API, nothing new at build time.
 */

import { asset } from "@/lib/asset";
import type { Quiz, Mcq, Saq } from "@/lib/content/types";
import { testPath } from "@/lib/progress";

/** One chosen test, and how many questions to draw from it. */
export type Pick = { year: string; sem: string; sub: string; n: string };

export type ExamSpec = {
  picks: Pick[];
  /** MCQs to draw from each test; 0 = all of them */
  mcqPerTest: number;
  /** SAQs to draw from each test; 0 = none */
  saqPerTest: number;
  minutes: number;
  title: string;
};

/** A question plus where it came from, so the ladder can key on the origin. */
export type Origin = { test: string; i: number };

export type BuiltExam = {
  quiz: Quiz;
  /** parallel to quiz.mcqs */
  origins: Origin[];
  spec: ExamSpec;
};

const key = (p: Pick) => `${p.year}/${p.sem}/${p.sub}/${p.n}`;

export function samePick(a: Pick, b: Pick) {
  return key(a) === key(b);
}

/** Fisher–Yates on an index list. */
function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const cache = new Map<string, Quiz | null>();

export async function fetchTest(p: Pick): Promise<Quiz | null> {
  const k = key(p);
  if (cache.has(k)) return cache.get(k) ?? null;
  try {
    const res = await fetch(asset(`/content/${p.year}/${p.sem}/${p.sub}/test/${p.n}.json`));
    const q = res.ok ? ((await res.json()) as Quiz) : null;
    cache.set(k, q);
    return q;
  } catch {
    cache.set(k, null);
    return null;
  }
}

/** How many questions a test actually holds — for the "up to N" hints. */
export async function testSize(p: Pick): Promise<{ mcq: number; saq: number }> {
  const q = await fetchTest(p);
  return { mcq: q?.mcqs?.length ?? 0, saq: q?.saqs?.length ?? 0 };
}

/**
 * Draw the paper. Questions are sampled per test, then the whole pile is
 * shuffled so the exam does not run subject by subject.
 */
export async function buildExam(spec: ExamSpec): Promise<BuiltExam> {
  const mcqs: Mcq[] = [];
  const saqs: Saq[] = [];
  const origins: Origin[] = [];

  for (const p of spec.picks) {
    const quiz = await fetchTest(p);
    if (!quiz) continue;
    const tid = testPath(p.year, p.sem, p.sub, p.n);

    const allM = quiz.mcqs || [];
    const takeM = spec.mcqPerTest > 0 ? Math.min(spec.mcqPerTest, allM.length) : allM.length;
    for (const i of shuffled(allM.length).slice(0, takeM)) {
      mcqs.push(allM[i]);
      origins.push({ test: tid, i });
    }

    const allS = quiz.saqs || [];
    const takeS = spec.saqPerTest > 0 ? Math.min(spec.saqPerTest, allS.length) : 0;
    for (const i of shuffled(allS.length).slice(0, takeS)) saqs.push(allS[i]);
  }

  // interleave the whole paper
  const ord = shuffled(mcqs.length);
  const mixedM = ord.map((i) => mcqs[i]);
  const mixedO = ord.map((i) => origins[i]);
  const sOrd = shuffled(saqs.length);
  const mixedS = sOrd.map((i) => saqs[i]);

  return {
    quiz: {
      title: spec.title || "Custom exam",
      src: `${spec.picks.length} test${spec.picks.length === 1 ? "" : "s"} · ${mixedM.length} MCQ${mixedS.length ? ` · ${mixedS.length} SAQ` : ""}`,
      mcqs: mixedM,
      saqs: mixedS,
    },
    origins: mixedO,
    spec,
  };
}

/* ---- handing the built paper to the runner page ---- */

const RUN_KEY = "dentace-exam-run";
const SAVED_KEY = "dentace-exam-specs";

export function stashExam(e: BuiltExam) {
  try {
    sessionStorage.setItem(RUN_KEY, JSON.stringify(e));
  } catch {
    /* ignore */
  }
}

export function takeExam(): BuiltExam | null {
  try {
    const raw = sessionStorage.getItem(RUN_KEY);
    return raw ? (JSON.parse(raw) as BuiltExam) : null;
  } catch {
    return null;
  }
}

/* ---- saved selections, so a paper can be re-drawn later ---- */

export type SavedSpec = ExamSpec & { id: string; saved: number };

export function savedSpecs(): SavedSpec[] {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]") as SavedSpec[];
  } catch {
    return [];
  }
}

export function saveSpec(spec: ExamSpec): SavedSpec {
  const row: SavedSpec = { ...spec, id: String(Date.now()), saved: Date.now() };
  const all = [row, ...savedSpecs()].slice(0, 20);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
  return row;
}

export function deleteSpec(id: string) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedSpecs().filter((s) => s.id !== id)));
  } catch {
    /* ignore */
  }
}
