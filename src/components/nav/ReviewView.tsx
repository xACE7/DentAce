"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme/ThemeProvider";
import { dueCards, reviewStats, groupByTest, forgetAll, BOX_DAYS, TOP_BOX, type Card, type ReviewStats } from "@/lib/review";
import { fetchTest, stashExam, type Origin, type Pick } from "@/lib/exam";
import type { Mcq } from "@/lib/content/types";
import { findSubject, findSem, findYear } from "@/lib/content/nav";

/** `/test/4th/s1/removable/2` → the pieces the loader needs. */
function parseTestId(id: string): Pick | null {
  const m = /^\/test\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(id);
  return m ? { year: m[1], sem: m[2], sub: m[3], n: m[4] } : null;
}

function subjectLabel(p: Pick): string {
  const sub = findSubject(findSem(findYear(p.year), p.sem), p.sub);
  return `${sub?.name ?? p.sub} · ${p.n}`;
}

const when = (ms: number, AR: boolean) => {
  const d = Math.round((ms - Date.now()) / 86_400_000);
  if (d <= 0) return AR ? "اليوم" : "today";
  if (d === 1) return AR ? "غدًا" : "tomorrow";
  return AR ? `بعد ${d} يومًا` : `in ${d} days`;
};

const ZERO: ReviewStats = { tracked: 0, due: 0, learning: 0, retired: 0, nextDue: null };

export function ReviewView() {
  const { lang } = useTheme();
  const AR = lang === "ar";
  const router = useRouter();

  // Zeroed until the effect reads localStorage, so the page shell still
  // prerenders (and does not flash blank) on the static export.
  const [stats, setStats] = useState<ReviewStats>(ZERO);
  const [due, setDue] = useState<Card[]>([]);
  const [busy, setBusy] = useState(false);
  const [limit, setLimit] = useState(20);

  useEffect(() => {
    setStats(reviewStats());
    setDue(dueCards());
  }, []);

  /** Pull the actual questions behind the due cards and hand them to the engine. */
  async function startReview() {
    const take = due.slice(0, Math.max(1, limit));
    if (!take.length) return;
    setBusy(true);
    try {
      const mcqs: Mcq[] = [];
      const origins: Origin[] = [];
      for (const [testId, idxs] of groupByTest(take)) {
        const p = parseTestId(testId);
        if (!p) continue;
        const quiz = await fetchTest(p);
        if (!quiz) continue;
        for (const i of idxs) {
          const m = quiz.mcqs?.[i];
          if (!m) continue; // the bank changed under an old card — skip it
          mcqs.push(m);
          origins.push({ test: testId, i });
        }
      }
      if (!mcqs.length) { setBusy(false); return; }

      // shuffle so the session does not run test by test
      for (let i = mcqs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mcqs[i], mcqs[j]] = [mcqs[j], mcqs[i]];
        [origins[i], origins[j]] = [origins[j], origins[i]];
      }

      stashExam({
        quiz: {
          title: AR ? "مراجعة الأخطاء" : "Review your misses",
          src: `${mcqs.length} ${AR ? "سؤالًا أخطأت فيه" : "questions you got wrong"}`,
          mcqs,
          saqs: [],
        },
        origins,
        spec: { picks: [], mcqPerTest: 0, saqPerTest: 0, minutes: Math.max(5, Math.round(mcqs.length * 0.75)), title: "Review" },
      });
      router.push("/exam/run");
    } catch {
      setBusy(false);
    }
  }

  function reset() {
    forgetAll();
    setStats(reviewStats());
    setDue([]);
  }

  const byBox = Array.from({ length: TOP_BOX + 1 }, (_, b) => due.filter((c) => c.box === b).length);

  return (
    <main className="container" id="dmain">
      <p className="plan-intro">
        {AR
          ? "كلّ سؤال تخطئ فيه يعود إليك بعد يوم، ثمّ ثلاثة، ثمّ أسبوع — وكلّما أصبته ابتعد موعده أكثر حتّى يتقاعد."
          : "Every question you get wrong comes back tomorrow, then in three days, then a week — each time you get it right it moves further out, until it retires."}
      </p>

      <section className="card review-stats">
        <div className="review-stat"><b>{stats.due}</b><span>{AR ? "مستحقّ اليوم" : "due now"}</span></div>
        <div className="review-stat"><b>{stats.learning}</b><span>{AR ? "قيد التعلّم" : "still learning"}</span></div>
        <div className="review-stat"><b>{stats.retired}</b><span>{AR ? "متقاعد" : "retired"}</span></div>
        <div className="review-stat"><b>{stats.tracked}</b><span>{AR ? "متتبَّع" : "tracked"}</span></div>
      </section>

      {stats.tracked === 0 ? (
        <p className="empty-note">
          {AR
            ? "لم تُسجَّل أخطاء بعد. أنهِ أيّ اختبار أو امتحان وستبدأ المراجعة بالامتلاء."
            : "Nothing tracked yet. Finish any test or custom exam and the questions you miss will land here."}
        </p>
      ) : stats.due === 0 ? (
        <p className="empty-note">
          {AR ? "لا شيء مستحقّ الآن." : "Nothing due right now."}{" "}
          {stats.nextDue ? (AR ? `التالي ${when(stats.nextDue, true)}.` : `Next card ${when(stats.nextDue, false)}.`) : ""}
        </p>
      ) : (
        <>
          <section className="card exam-setup">
            <div className="exam-setup-row">
              <label className="exam-field num">
                <span>{AR ? "عدد الأسئلة" : "How many"}</span>
                <input type="number" min={1} max={Math.max(1, due.length)} value={limit}
                  onChange={(e) => setLimit(Math.max(1, Math.min(due.length, parseInt(e.target.value, 10) || 1)))} />
                <small>{AR ? `المستحقّ ${due.length}` : `${due.length} due`}</small>
              </label>
              <div className="exam-field">
                <span>{AR ? "التوزيع" : "Spread"}</span>
                <div className="review-boxes">
                  {byBox.map((n, b) => (
                    <span key={b} className={"review-box" + (n ? " has" : "")} title={b === 0 ? (AR ? "جديد/أخطأت فيه" : "just missed") : `+${BOX_DAYS[b]}d`}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>
              <button className="ex-btn go" disabled={busy} onClick={startReview}>
                {busy ? (AR ? "جارٍ…" : "Loading…") : (AR ? "▶ ابدأ المراجعة" : "▶ Start review")}
              </button>
            </div>
          </section>

          <section className="exam-sem">
            <h2 className="exam-sem-h">{AR ? "ما سيعود إليك" : "What is coming back"}</h2>
            <div className="card review-list">
              {due.slice(0, 40).map((c) => {
                const p = parseTestId(c.test);
                return (
                  <div className="review-row" key={c.id}>
                    <span className="review-row-t">{p ? subjectLabel(p) : c.test}</span>
                    <span className="review-row-m">
                      {AR ? `أخطأت ${c.wrong}` : `missed ${c.wrong}×`}
                      {c.right ? (AR ? ` · صحيح ${c.right}` : ` · ${c.right} right since`) : ""}
                    </span>
                  </div>
                );
              })}
              {due.length > 40 ? <div className="review-row more">+{due.length - 40} {AR ? "غيرها" : "more"}</div> : null}
            </div>
          </section>
        </>
      )}

      <p className="review-foot">
        <Link className="ex-btn" href="/exam">{AR ? "بناء امتحان" : "Build an exam"}</Link>
        {stats.tracked ? <button className="ex-btn" onClick={reset}>{AR ? "مسح السجلّ" : "Clear history"}</button> : null}
      </p>
    </main>
  );
}
