"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { SITE } from "@/lib/site-config";
import { testTokens, hasContent } from "@/lib/content/nav";
import { TITLES } from "@/lib/titles";
import { Bi } from "@/lib/content/Bi";
import { useTheme } from "@/lib/theme/ThemeProvider";
import { subjectBase } from "@/lib/content/nav";
import {
  buildExam, stashExam, savedSpecs, saveSpec, deleteSpec, testSize,
  type Pick, type ExamSpec, type SavedSpec,
} from "@/lib/exam";
import { reviewStats, type ReviewStats } from "@/lib/review";

const pk = (p: Pick) => `${p.year}/${p.sem}/${p.sub}/${p.n}`;

/** Title of a test, from the shared titles map, falling back to "Test N". */
function testTitle(base: string, n: string): { en: string; ar: string } {
  const t = TITLES[`${base}|${n}`];
  return t ? { en: t.e, ar: t.a || t.e } : { en: `Test ${n}`, ar: `اختبار ${n}` };
}

export function ExamView() {
  const { lang } = useTheme();
  const AR = lang === "ar";
  const router = useRouter();

  const [sel, setSel] = useState<Record<string, Pick>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [mcqPerTest, setMcqPerTest] = useState(10);
  const [saqPerTest, setSaqPerTest] = useState(1);
  const [minutes, setMinutes] = useState(30);
  const [title, setTitle] = useState("");
  const [saved, setSaved] = useState<SavedSpec[]>([]);
  const [busy, setBusy] = useState(false);
  const [sizes, setSizes] = useState<Record<string, { mcq: number; saq: number }>>({});
  const [stats, setStats] = useState<ReviewStats | null>(null);

  useEffect(() => {
    setSaved(savedSpecs());
    setStats(reviewStats());
  }, []);

  const picks = useMemo(() => Object.values(sel), [sel]);

  /* Once a subject is opened, ask each of its tests how many questions it holds
     so the "up to N" hint and the estimated total are honest. */
  useEffect(() => {
    let alive = true;
    (async () => {
      for (const p of picks) {
        if (sizes[pk(p)]) continue;
        const s = await testSize(p);
        if (!alive) return;
        setSizes((prev) => ({ ...prev, [pk(p)]: s }));
      }
    })();
    return () => { alive = false; };
  }, [picks, sizes]);

  const estMcq = picks.reduce((t, p) => {
    const have = sizes[pk(p)]?.mcq;
    if (have == null) return t + mcqPerTest;
    return t + (mcqPerTest > 0 ? Math.min(mcqPerTest, have) : have);
  }, 0);
  const estSaq = picks.reduce((t, p) => {
    const have = sizes[pk(p)]?.saq ?? 0;
    return t + (saqPerTest > 0 ? Math.min(saqPerTest, have) : 0);
  }, 0);

  const toggle = (p: Pick) =>
    setSel((s) => {
      const k = pk(p);
      if (s[k]) { const { [k]: _drop, ...rest } = s; return rest; }
      return { ...s, [k]: p };
    });

  function toggleSubject(year: string, sem: string, sub: string, on: boolean) {
    const toks = testTokens(year, sem, sub).map(String);
    setSel((s) => {
      const next = { ...s };
      for (const n of toks) {
        const p = { year, sem, sub, n };
        if (on) next[pk(p)] = p;
        else delete next[pk(p)];
      }
      return next;
    });
  }

  const spec = (): ExamSpec => ({
    picks,
    mcqPerTest,
    saqPerTest,
    minutes,
    title: title.trim() || (AR ? "امتحان مخصّص" : "Custom exam"),
  });

  async function start(s: ExamSpec) {
    if (!s.picks.length) return;
    setBusy(true);
    try {
      const built = await buildExam(s);
      if (!built.quiz.mcqs.length) { setBusy(false); return; }
      stashExam(built);
      router.push("/exam/run");
    } catch {
      setBusy(false);
    }
  }

  function onSave() {
    if (!picks.length) return;
    setSaved([saveSpec(spec()), ...saved].slice(0, 20));
  }

  function onDelete(id: string) {
    deleteSpec(id);
    setSaved(saved.filter((s) => s.id !== id));
  }

  return (
    <main className="container" id="dmain">
      <p className="plan-intro">
        {AR
          ? "اختر الاختبارات التي تريد الامتحان فيها. في كلّ مرّة تبدأ، تُسحب أسئلة عشوائية من كلّ اختبار اخترته."
          : "Pick the tests you want to be examined on. Every time you start, a fresh random sample is drawn from each test you selected."}
      </p>

      {stats && stats.due > 0 ? (
        <Link className="exam-due-banner" href="/review">
          <b>{stats.due}</b>{" "}
          {AR ? "سؤالًا أخطأت فيه جاهز للمراجعة اليوم" : `question${stats.due === 1 ? "" : "s"} you got wrong ${stats.due === 1 ? "is" : "are"} due for review`} →
        </Link>
      ) : null}

      {/* ---------- settings ---------- */}
      <section className="card exam-setup">
        <div className="exam-setup-row">
          <label className="exam-field">
            <span>{AR ? "اسم الامتحان" : "Exam name"}</span>
            <input type="text" value={title} placeholder={AR ? "امتحان منتصف الفصل" : "Midterm mock"} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="exam-field num">
            <span>{AR ? "أسئلة اختيار من كلّ اختبار" : "MCQ from each test"}</span>
            <input type="number" min={0} max={100} value={mcqPerTest} onChange={(e) => setMcqPerTest(Math.max(0, parseInt(e.target.value, 10) || 0))} />
            <small>{AR ? "0 = كلّ الأسئلة" : "0 = all of them"}</small>
          </label>
          <label className="exam-field num">
            <span>{AR ? "أسئلة مقالية من كلّ اختبار" : "SAQ from each test"}</span>
            <input type="number" min={0} max={20} value={saqPerTest} onChange={(e) => setSaqPerTest(Math.max(0, parseInt(e.target.value, 10) || 0))} />
            <small>{AR ? "0 = بلا مقالية" : "0 = none"}</small>
          </label>
          <label className="exam-field num">
            <span>{AR ? "الدقائق" : "Minutes"}</span>
            <input type="number" min={1} max={180} value={minutes} onChange={(e) => setMinutes(Math.max(1, parseInt(e.target.value, 10) || 30))} />
          </label>
        </div>
      </section>

      {/* ---------- the picker ---------- */}
      {SITE.years.map((y) =>
        y.semesters.map((s) => {
          const subs = s.subjects.filter((sub) => hasContent(y.id, s.id, sub.id) && testTokens(y.id, s.id, sub.id).length);
          if (!subs.length) return null;
          return (
            <section className="exam-sem" key={`${y.id}/${s.id}`}>
              <h2 className="exam-sem-h">
                <Bi v={{ en: `${y.name} · ${s.name}`, ar: `${y.nameAr || y.name} · ${s.nameAr || s.name}` }} />
              </h2>
              {subs.map((sub) => {
                const key = `${y.id}/${s.id}/${sub.id}`;
                const toks = testTokens(y.id, s.id, sub.id).map(String);
                const base = subjectBase(y, s, sub);
                const chosen = toks.filter((n) => sel[`${key}/${n}`]).length;
                const isOpen = !!open[key];
                return (
                  <div className={"card exam-sub" + (chosen ? " has" : "")} key={key}>
                    <div className="exam-sub-head">
                      <button className="exam-sub-name" onClick={() => setOpen({ ...open, [key]: !isOpen })} aria-expanded={isOpen}>
                        <span className="exam-emoji">{sub.emoji || "📘"}</span>
                        <Bi v={{ en: sub.name, ar: sub.nameAr || sub.name }} />
                        <span className="sec-count">{chosen ? `${chosen}/${toks.length}` : toks.length}</span>
                        <span className="exam-chev">{isOpen ? "▾" : "▸"}</span>
                      </button>
                      <button className="exam-all" onClick={() => toggleSubject(y.id, s.id, sub.id, chosen !== toks.length)}>
                        {chosen === toks.length ? (AR ? "إلغاء الكلّ" : "None") : (AR ? "الكلّ" : "All")}
                      </button>
                    </div>
                    {isOpen ? (
                      <div className="exam-tests">
                        {toks.map((n) => {
                          const p = { year: y.id, sem: s.id, sub: sub.id, n };
                          const on = !!sel[pk(p)];
                          const t = testTitle(base, n);
                          const sz = sizes[pk(p)];
                          return (
                            <label className={"exam-test" + (on ? " on" : "")} key={n}>
                              <input type="checkbox" checked={on} onChange={() => toggle(p)} />
                              <span className="exam-test-n">{n}</span>
                              <span className="exam-test-t"><Bi v={t} /></span>
                              {sz ? <small className="exam-test-q">{sz.mcq} MCQ</small> : null}
                            </label>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </section>
          );
        }),
      )}

      {/* ---------- saved selections ---------- */}
      {saved.length ? (
        <section className="exam-sem">
          <h2 className="exam-sem-h">{AR ? "اختيارات محفوظة" : "Saved selections"}</h2>
          {saved.map((s) => (
            <div className="card exam-saved" key={s.id}>
              <div className="exam-saved-t">
                <b>{s.title}</b>
                <small>
                  {s.picks.length} {AR ? "اختبار" : s.picks.length === 1 ? "test" : "tests"} ·{" "}
                  {s.mcqPerTest || (AR ? "كل" : "all")} {AR ? "سؤال لكلّ اختبار" : "MCQ each"} · {s.minutes} {AR ? "د" : "min"}
                </small>
              </div>
              <div className="exam-saved-btns">
                <button className="ex-btn go" disabled={busy} onClick={() => start(s)}>{AR ? "▶ اسحب أسئلة جديدة" : "▶ Draw a fresh paper"}</button>
                <button className="ex-btn" onClick={() => onDelete(s.id)}>{AR ? "حذف" : "Delete"}</button>
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {/* ---------- sticky summary ---------- */}
      <div className={"exam-bar" + (picks.length ? " on" : "")}>
        <div className="exam-bar-sum">
          <b>{picks.length}</b> {AR ? "اختبار" : picks.length === 1 ? "test" : "tests"}
          <span className="exam-dot"> · </span>
          <b>{estMcq}</b> {AR ? "سؤال" : "MCQ"}
          {estSaq ? <><span className="exam-dot"> · </span><b>{estSaq}</b> SAQ</> : null}
          <span className="exam-dot"> · </span>
          <b>{minutes}</b> {AR ? "د" : "min"}
        </div>
        <div className="exam-bar-btns">
          <button className="ex-btn" disabled={!picks.length} onClick={onSave}>{AR ? "احفظ الاختيار" : "Save selection"}</button>
          <button className="ex-btn go" disabled={!picks.length || busy} onClick={() => start(spec())}>
            {busy ? (AR ? "جارٍ البناء…" : "Building…") : (AR ? "▶ ابدأ الامتحان" : "▶ Start exam")}
          </button>
        </div>
      </div>
    </main>
  );
}
