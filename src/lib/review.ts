/* Spaced repetition over the questions you got wrong.
 *
 * Every MCQ you answer in a test or a custom exam is recorded against a stable
 * id (`<testId>#<index>`). Wrong answers enter a Leitner ladder; each later
 * correct answer promotes the card one box and pushes the next due date further
 * out, and a wrong answer knocks it back to the start. Cards that reach the top
 * box are retired — you have earned the right to stop seeing them.
 *
 * The whole ladder lives in ONE localStorage key so the existing cloud-sync
 * layer carries it between devices (see lib/sync.ts).
 */

import { emitProgress } from "@/lib/progress";

const KEY = "dentace-review";

/** Days until a card in each box comes back. The last box is "retired". */
export const BOX_DAYS = [0, 1, 3, 7, 16, 35] as const;
export const TOP_BOX = BOX_DAYS.length - 1;
const DAY = 86_400_000;

export type Card = {
  /** `${testId}#${index}` */
  id: string;
  /** the test this question came from, e.g. /test/4th/s1/removable/2 */
  test: string;
  /** index of the MCQ inside that test file */
  i: number;
  /** Leitner box, 0 = just missed, TOP_BOX = retired */
  box: number;
  /** epoch ms when it should next be shown */
  due: number;
  /** lifetime counters, so the UI can show "missed 3 times" */
  wrong: number;
  right: number;
  /** last time it was answered */
  seen: number;
};

type Store = Record<string, Card>;

const ok = () => typeof window !== "undefined";

function read(): Store {
  if (!ok()) return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

function write(s: Store) {
  if (!ok()) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* quota — nothing we can do, the ladder is a nicety */
  }
  emitProgress();
}

export const cardId = (test: string, i: number) => `${test}#${i}`;

/** Record one answered MCQ. Only wrong answers create a card; right answers
 *  promote a card that already exists and are otherwise ignored, so the store
 *  never grows to the size of the whole 6,598-question bank. */
export function recordAnswer(test: string, i: number, correct: boolean) {
  const s = read();
  const id = cardId(test, i);
  const now = Date.now();
  const c = s[id];

  if (!c) {
    if (correct) return; // nothing to track
    s[id] = { id, test, i, box: 0, due: now, wrong: 1, right: 0, seen: now };
    write(s);
    return;
  }

  if (correct) {
    c.right += 1;
    c.box = Math.min(TOP_BOX, c.box + 1);
  } else {
    c.wrong += 1;
    c.right = 0;
    c.box = 0;
  }
  c.seen = now;
  c.due = now + BOX_DAYS[c.box] * DAY;
  write(s);
}

/** Record a whole submitted test at once. */
export function recordBatch(rows: { test: string; i: number; correct: boolean }[]) {
  const s = read();
  const now = Date.now();
  for (const { test, i, correct } of rows) {
    const id = cardId(test, i);
    const c = s[id];
    if (!c) {
      if (correct) continue;
      s[id] = { id, test, i, box: 0, due: now, wrong: 1, right: 0, seen: now };
      continue;
    }
    if (correct) {
      c.right += 1;
      c.box = Math.min(TOP_BOX, c.box + 1);
    } else {
      c.wrong += 1;
      c.right = 0;
      c.box = 0;
    }
    c.seen = now;
    c.due = now + BOX_DAYS[c.box] * DAY;
  }
  write(s);
}

export function allCards(): Card[] {
  return Object.values(read());
}

/** Cards whose time has come, hardest first (most wrongs, then longest overdue). */
export function dueCards(now = Date.now()): Card[] {
  return allCards()
    .filter((c) => c.box < TOP_BOX && c.due <= now)
    .sort((a, b) => b.wrong - a.wrong || a.due - b.due);
}

export type ReviewStats = {
  tracked: number;
  due: number;
  learning: number;
  retired: number;
  /** when the next card falls due, or null if none are pending */
  nextDue: number | null;
};

export function reviewStats(now = Date.now()): ReviewStats {
  const all = allCards();
  const pending = all.filter((c) => c.box < TOP_BOX);
  const due = pending.filter((c) => c.due <= now);
  const later = pending.filter((c) => c.due > now).map((c) => c.due).sort((a, b) => a - b);
  return {
    tracked: all.length,
    due: due.length,
    learning: pending.length,
    retired: all.length - pending.length,
    nextDue: later.length ? later[0] : null,
  };
}

/** Group due cards by the test they came from, so the review session can fetch
 *  each test file once. */
export function groupByTest(cards: Card[]): Map<string, number[]> {
  const m = new Map<string, number[]>();
  for (const c of cards) {
    const list = m.get(c.test);
    if (list) list.push(c.i);
    else m.set(c.test, [c.i]);
  }
  return m;
}

export function forget(id: string) {
  const s = read();
  delete s[id];
  write(s);
}

export function forgetAll() {
  if (!ok()) return;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  emitProgress();
}
