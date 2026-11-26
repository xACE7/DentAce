"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { takeExam, type BuiltExam } from "@/lib/exam";
import { useTheme } from "@/lib/theme/ThemeProvider";

/** Runs the paper the builder stashed in sessionStorage. Nothing is pre-rendered:
 *  the exam only exists in this tab, which is also why a reload re-reads the same
 *  draw rather than silently producing a different one. */
export function CustomExamRunner({ backHref = "/exam" }: { backHref?: string }) {
  const { lang } = useTheme();
  const AR = lang === "ar";
  const [exam, setExam] = useState<BuiltExam | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setExam(takeExam());
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!exam || !exam.quiz.mcqs.length) {
    return (
      <section className="sheet cover acc-blue">
        <div className="border" /><div className="border2" />
        <div className="wrap">
          <h1 className="ptitle chalk">{AR ? "لا يوجد امتحان" : "No exam to sit"}</h1>
          <p className="quiz-src">
            {AR
              ? "ابنِ امتحانًا أوّلًا باختيار الاختبارات التي تريدها."
              : "Build one first by choosing the tests you want to be examined on."}
          </p>
          <div className="quiz-controls">
            <Link className="qctl go" href={backHref}>{AR ? "ابنِ امتحانًا" : "Build an exam"}</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <QuizEngine
      quiz={exam.quiz}
      origins={exam.origins}
      customId={`/exam/${exam.spec.title}`}
      defaultMinutes={exam.spec.minutes}
      backHref={backHref}
      year=""
      sem=""
      sub=""
      n=""
    />
  );
}
