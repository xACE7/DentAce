"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  findYear, findSem, findSubject, subjectBase, subjectKey, tokensForKind, pdfItems, isPractical, glowClass,
} from "@/lib/content/nav";
import { isDone, lecturePath, testPath, extraPath, celebratedOnce } from "@/lib/progress";
import { useProgressBump } from "@/lib/useProgressBump";
import { useAuth } from "@/lib/auth/AuthProvider";
import { TITLES } from "@/lib/titles";
import { Bi, Emoji } from "@/lib/content/Bi";
import { Dua } from "./Dua";
import { NotFoundNote } from "./NotFoundNote";
import { confetti } from "@/lib/confetti";
import { openLocalFile } from "@/lib/pdf";
import { useLocalFiles, localExtras, attachmentLabel, attachmentKind } from "@/lib/localFiles";
import { useTheme } from "@/lib/theme/ThemeProvider";
import type { Token } from "@/lib/content/contentIndex";
import type { Kind } from "@/lib/content/types";

const PLURAL: Record<Kind, [string, string]> = {
  lecture: ["Lectures", "المحاضرات"], pdf: ["PDFs", "ملفات PDF"], test: ["Tests", "الاختبارات"],
  extra: ["Extra", "إضافي"],
};
const LABEL: Record<Kind, [string, string]> = {
  lecture: ["Lecture", "محاضرة"], pdf: ["PDF", "PDF"], test: ["Test", "اختبار"], extra: ["Extra", "إضافي"],
};
const PRACTICAL: [string, string] = ["Practical", "عملي"];

/* `attachment` marks an owner-only file (a .pptx, say) living in the private
   Supabase bucket. It opens by signed URL instead of navigating to a page, and
   it is only ever put into the list for the admin. */
type Item = { token: Token; href: string; isLecture: boolean; attachment?: boolean; labelEn: string; labelAr: string; topicEn: string; topicAr: string; search: string };

export function ListView({ year: yId, sem: sId, sub: subId, kind }: { year: string; sem: string; sub: string; kind: Kind }) {
  const { lang } = useTheme();
  const auth = useAuth();
  const isAdmin = !!auth?.isAdmin;
  const year = findYear(yId);
  const sem = findSem(year, sId);
  const sub = findSubject(sem, subId);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [q, setQ] = useState("");
  const [filt, setFilt] = useState<"all" | "todo" | "done">("all");
  // PDFs and attachments are local only. The manifest is present when running
  // from a tree that has them and absent on the deployed site, so it doubles as
  // the gate: null → render neither kind of card.
  const local = useLocalFiles();
  const bump = useProgressBump();

  const items: Item[] = useMemo(() => {
    if (!year || !sem || !sub) return [];
    const base = subjectBase(year, sem, sub);
    const rows: { token: Token; file?: string }[] =
      kind === "pdf"
        ? pdfItems(year.id, sem.id, sub.id).map((p) => ({ token: p.token, file: p.file }))
        : tokensForKind(year.id, sem.id, sub.id, kind).map((token) => ({ token }));
    const pages: Item[] = rows.map(({ token, file }) => {
      const isNum = typeof token === "number" || /^\d+$/.test(String(token));
      const prac = isNum && isPractical(sub.practical, kind, parseInt(String(token), 10));
      const href =
        kind === "pdf" ? file || "#"
        : kind === "lecture" ? `/lecture/${year.id}/${sem.id}/${sub.id}/${token}`
        : kind === "extra" ? `/extra/${year.id}/${sem.id}/${sub.id}/${token}`
        : `/test/${year.id}/${sem.id}/${sub.id}/${token}`;
      // Extras are numbered independently of lectures, so extra 1 and lecture 1
      // would otherwise share one title key; give extras their own namespace.
      const ti = TITLES[kind === "extra" ? `${base}|extra|${token}` : `${base}|${token}`];
      const topicEn = ti ? ti.e || ti.a : "";
      const topicAr = ti ? ti.a || ti.e : "";
      // A title may name the card itself; otherwise fall back to "<Kind> <number>".
      const labelEn = ti?.l?.e ?? `${LABEL[kind][0]} ${token}${prac ? " (Practical)" : ""}`;
      const labelAr = ti?.l?.a ?? `${LABEL[kind][1]} ${token}${prac ? ` (${PRACTICAL[1]})` : ""}`;
      return {
        token, href, isLecture: kind === "lecture", labelEn, labelAr, topicEn, topicAr,
        search: `${labelEn} ${labelAr} ${topicEn} ${topicAr}`.toLowerCase(),
      };
    });

    // Owner-only attachments sit at the end of the Extra list, named by the
    // local-only manifest. On the deployed site there is no manifest, so this is
    // empty and the files are not referenced anywhere in the shipped bundle.
    const attItems: Item[] =
      kind === "extra"
        ? localExtras(local, subjectKey(year.id, sem.id, sub.id)).map((name, i) => {
            const label = attachmentLabel(name);
            const tag = attachmentKind(name);
            return {
              token: `f${i + 1}`, href: `/${base}/extra/${name}`, isLecture: false, attachment: true,
              labelEn: label, labelAr: label, topicEn: `${tag} · local only`, topicAr: `${tag} · محلي فقط`,
              search: `${label} ${tag} local only`.toLowerCase(),
            };
          })
        : [];

    return [...pages, ...attItems];
  }, [year, sem, sub, kind, local]);

  useEffect(() => {
    if (!year || !sem || !sub) return;
    const d: Record<string, boolean> = {};
    if (kind === "lecture")
      items.forEach((it) => { d[String(it.token)] = isDone(lecturePath(year.id, sem.id, sub.id, it.token)); });
    else if (kind === "test")
      items.forEach((it) => { d[String(it.token)] = isDone(testPath(year.id, sem.id, sub.id, it.token)); });
    else if (kind === "extra")
      items.forEach((it) => { if (!it.attachment) d[String(it.token)] = isDone(extraPath(year.id, sem.id, sub.id, it.token)); });
    setDone(d);
  }, [items, year, sem, sub, kind, bump]);

  const doneCount = items.filter((it) => done[String(it.token)]).length;

  useEffect(() => {
    if (!year || !sem || !sub) return;
    if (items.length > 0 && kind === "lecture" && doneCount === items.length) {
      const base = subjectBase(year, sem, sub);
      if (!celebratedOnce(`${base}|${kind}`)) confetti();
    }
  }, [doneCount, items.length, kind, year, sem, sub]);

  if (!year || !sem || !sub) return <NotFoundNote msg="Open the list from a subject card." />;

  // PDFs are local only: without the manifest we are on the deployed site, where
  // the files do not exist, so the list has nothing to offer anyone.
  const hidden = kind === "pdf" && !local;
  if (hidden) {
    return (
      <main className="container" id="dmain">
        <section className="section">
          <div className="empty-note">
            <Bi v={{ en: "PDFs are kept on the author’s machine and aren’t published with the site.", ar: "ملفات PDF محفوظة على جهاز المؤلّف ولا تُنشر مع الموقع." }} />
          </div>
        </section>
      </main>
    );
  }

  const g = glowClass(sub.color);
  const ph = lang === "ar" ? `بحث في ${PLURAL[kind][1]}` : `Search ${PLURAL[kind][0]}`;

  const visible = (it: Item) => {
    const isd = !!done[String(it.token)];
    const matchQ = !q || it.search.indexOf(q.trim().toLowerCase()) !== -1;
    const matchF = filt === "all" || (filt === "done" && isd) || (filt === "todo" && !isd);
    return matchQ && matchF;
  };

  return (
    <main className="container" id="dmain">
      <section className="section">
        <Dua />
      </section>
      <section className="section">
        <div className="section-head bar" style={{ ["--bar-glow" as string]: `var(--glow-${sub.color || "pink"})` }}>
          <h2>
            <Emoji e={sub.emoji} />
            <Bi v={{ en: sub.name, ar: sub.nameAr }} /> — <Bi v={{ en: PLURAL[kind][0], ar: PLURAL[kind][1] }} />
          </h2>
        </div>

        {items.length === 0 ? (
          <div className="empty-note">
            <Bi v={{ en: `No ${PLURAL[kind][0]} yet.`, ar: `لا يوجد ${PLURAL[kind][1]} بعد.` }} />
          </div>
        ) : (
          <>
            <div className="list-tools">
              <input
                className="list-search"
                type="search"
                aria-label="Search"
                placeholder={`🔍 ${ph}…`}
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <div className="list-filter" role="group">
                {(["all", "todo", "done"] as const).map((f) => (
                  <button key={f} className={"lf-btn" + (filt === f ? " active" : "")} type="button" onClick={() => setFilt(f)}>
                    <Bi v={{ en: f === "all" ? "All" : f === "todo" ? "To do" : "Done", ar: f === "all" ? "الكل" : f === "todo" ? "المتبقّي" : "المنجز" }} />
                  </button>
                ))}
              </div>
              <span className="list-progress">
                {doneCount}/{items.length} <Bi v={{ en: "done", ar: "منجز" }} />
              </span>
            </div>

            <div className="board list-board" id="board">
              {items.map((it) => {
                const isd = !!done[String(it.token)];
                const card = (
                  <>
                    {isd ? <span className="done-badge">✓</span> : null}
                    <div className="ctitle nowrap">
                      <Bi v={{ en: it.labelEn, ar: it.labelAr }} />
                    </div>
                    {it.topicEn ? (
                      <div className="card-sub">
                        <Bi v={{ en: it.topicEn, ar: it.topicAr }} />
                      </div>
                    ) : null}
                  </>
                );
                const cls = `card ${g}${isd ? " is-done" : ""}`;
                return kind === "pdf" || it.attachment ? (
                  <a key={String(it.token)} className={cls} hidden={!visible(it)} role="button" tabIndex={0} style={{ cursor: "pointer" }}
                    onClick={(e) => { e.preventDefault(); if (it.href !== "#") openLocalFile(it.href); }}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (it.href !== "#") openLocalFile(it.href); } }}>
                    {card}
                  </a>
                ) : (
                  <Link key={String(it.token)} className={cls} href={it.href} hidden={!visible(it)}>
                    {card}
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </section>
      <section className="section">
        <Dua />
      </section>
    </main>
  );
}
