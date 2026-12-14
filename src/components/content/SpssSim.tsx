"use client";
/* Mock SPSS — the seventh interactive lecture block.

   The student does the procedure the way the practical exam asks for it:
     1. click through the real SPSS menu path (Analyze → Compare Means → …),
     2. move each variable into its dialog box with the arrow button,
     3. tick the extra settings (Define Groups…, Statistics… → Chi-square, …),
     4. press OK and read the output.
   It ends by printing the whole thing as the one-line sequence to write in the
   written exam. The menu tree below copies IBM SPSS Statistics (v26+), so the wrong
   items are real distractors rather than filler. Menu labels stay English on purpose:
   SPSS itself is English, and that is what the student must recognise. */
import React, { useState } from "react";
import { Bi } from "@/lib/content/Bi";
import { useInteractive } from "@/lib/content/interactive";
import type { Spss } from "@/lib/content/types";

const TOP = ["File", "Edit", "View", "Data", "Transform", "Analyze", "Graphs", "Utilities", "Extensions", "Window", "Help"];
const SEP = ">";

/* key = the open chain joined by ">"; a key that exists means "has a submenu" */
const MENU: Record<string, string[]> = {
  File: ["New", "Open", "Import Data", "Close", "Save", "Save As...", "Export", "Print...", "Exit"],
  "File>New": ["Data", "Syntax", "Output", "Script"],
  "File>Open": ["Data...", "Syntax...", "Output...", "Script..."],
  "File>Import Data": ["Excel...", "CSV Data...", "Text Data..."],
  "File>Export": ["Excel...", "CSV Data...", "PDF..."],
  Edit: ["Undo", "Redo", "Cut", "Copy", "Paste", "Insert Variable", "Insert Cases", "Find...", "Go to Case...", "Options..."],
  View: ["Status Bar", "Toolbars", "Fonts...", "Grid Lines", "Value Labels", "Variables"],
  Data: [
    "Define Variable Properties...", "Copy Data Properties...", "Define Date and Time...", "Identify Duplicate Cases...",
    "Sort Cases...", "Sort Variables...", "Transpose...", "Merge Files", "Restructure...", "Aggregate...",
    "Split File...", "Select Cases...", "Weight Cases...",
  ],
  "Data>Merge Files": ["Add Cases...", "Add Variables..."],
  Transform: [
    "Compute Variable...", "Count Values within Cases...", "Shift Values...", "Recode into Same Variables...",
    "Recode into Different Variables...", "Automatic Recode...", "Visual Binning...", "Rank Cases...",
    "Date and Time Wizard...", "Replace Missing Values...",
  ],
  Analyze: [
    "Reports", "Descriptive Statistics", "Bayesian Statistics", "Tables", "Compare Means", "General Linear Model",
    "Generalized Linear Models", "Mixed Models", "Correlate", "Regression", "Loglinear", "Classify",
    "Dimension Reduction", "Scale", "Nonparametric Tests", "Forecasting", "Survival", "Multiple Response",
    "Missing Value Analysis...", "Complex Samples", "ROC Curve...",
  ],
  "Analyze>Reports": ["Codebook...", "Case Summaries..."],
  "Analyze>Descriptive Statistics": ["Frequencies...", "Descriptives...", "Explore...", "Crosstabs...", "Ratio...", "P-P Plots...", "Q-Q Plots..."],
  "Analyze>Bayesian Statistics": ["One Sample Normal...", "Independent Samples Normal...", "Pearson Correlation..."],
  "Analyze>Tables": ["Custom Tables..."],
  "Analyze>Compare Means": [
    "Means...", "One-Sample T Test...", "Independent-Samples T Test...", "Summary Independent-Samples T Test...",
    "Paired-Samples T Test...", "One-Way ANOVA...",
  ],
  "Analyze>General Linear Model": ["Univariate...", "Multivariate...", "Repeated Measures...", "Variance Components..."],
  "Analyze>Generalized Linear Models": ["Generalized Linear Models...", "Generalized Estimating Equations..."],
  "Analyze>Mixed Models": ["Linear...", "Generalized Linear..."],
  "Analyze>Correlate": ["Bivariate...", "Partial...", "Distances...", "Canonical Correlation"],
  "Analyze>Regression": [
    "Automatic Linear Modeling...", "Linear...", "Curve Estimation...", "Partial Least Squares...",
    "Binary Logistic...", "Multinomial Logistic...", "Ordinal...", "Probit...",
  ],
  "Analyze>Loglinear": ["General...", "Logit...", "Model Selection..."],
  "Analyze>Classify": ["TwoStep Cluster...", "K-Means Cluster...", "Hierarchical Cluster...", "Discriminant..."],
  "Analyze>Dimension Reduction": ["Factor...", "Correspondence Analysis..."],
  "Analyze>Scale": ["Reliability Analysis...", "Multidimensional Scaling..."],
  "Analyze>Nonparametric Tests": ["One Sample...", "Independent Samples...", "Related Samples...", "Legacy Dialogs"],
  "Analyze>Nonparametric Tests>Legacy Dialogs": [
    "Chi-square...", "Binomial...", "Runs...", "1-Sample K-S...", "2 Independent Samples...",
    "K Independent Samples...", "2 Related Samples...", "K Related Samples...",
  ],
  "Analyze>Forecasting": ["Create Traditional Models...", "Sequence Charts..."],
  "Analyze>Survival": ["Life Tables...", "Kaplan-Meier...", "Cox Regression..."],
  "Analyze>Multiple Response": ["Define Variable Sets...", "Frequencies...", "Crosstabs..."],
  "Analyze>Complex Samples": ["Prepare for Analysis...", "Frequencies..."],
  Graphs: ["Chart Builder...", "Graphboard Template Chooser...", "Legacy Dialogs"],
  "Graphs>Legacy Dialogs": [
    "Bar...", "3-D Bar...", "Line...", "Area...", "Pie...", "High-Low...", "Boxplot...", "Error Bar...",
    "Population Pyramid...", "Scatter/Dot...", "Histogram...",
  ],
  Utilities: ["Variables...", "Data File Comments...", "Define Variable Sets...", "Use Variable Sets..."],
  Extensions: ["Extension Hub...", "Install Local Extension Bundle..."],
  Window: ["Split", "Minimize All Windows", "Go to Designated Viewer Window"],
  Help: ["Topics", "Tutorial", "Command Syntax Reference", "About..."],
};

const clean = (s: string) => s.replace(/\.\.\.$/, "");
/* "Systolic BP [sbp]" → "sbp" for the data-grid header */
const shortName = (v: string) => (v.match(/\[([^\]]+)\]\s*$/)?.[1] ?? v);

type Stage = "menu" | "dialog" | "out";

export function SpssSimView({ s, id }: { s: Spss; id: string }) {
  const { done, finish } = useInteractive(id);
  const slots = s.slots || [];
  const pre = s.pre || [];
  const then = s.then || [];
  const ticks = [...pre, ...then];
  const vars = s.vars || [];
  const hasDialog = slots.length > 0 || ticks.length > 0;

  const [stage, setStage] = useState<Stage>("menu");
  const [open, setOpen] = useState<string[]>([]);
  const [miss, setMiss] = useState(0);
  const [hint, setHint] = useState(false);
  const [shake, setShake] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [filled, setFilled] = useState<string[][]>(() => slots.map(() => []));
  const [ticked, setTicked] = useState<boolean[]>(() => ticks.map(() => false));

  const wrong = (k: string, m: string) => {
    setMiss((x) => x + 1);
    setShake(k);
    setMsg(m);
    window.setTimeout(() => setShake((x) => (x === k ? null : x)), 650);
  };

  const reset = () => {
    setStage("menu"); setOpen([]); setMiss(0); setHint(false); setShake(null); setMsg("");
    setSel(null); setFilled(slots.map(() => [])); setTicked(ticks.map(() => false));
  };

  /* how far the open chain agrees with the target path → the next correct click */
  let agree = 0;
  while (agree < open.length && agree < s.path.length && open[agree] === s.path[agree]) agree++;
  // the first wrong (or missing) step; its menu is always on screen, so the hint can point at it
  const nextGood = stage === "menu" ? s.path[agree] ?? null : null;
  const nextLevel = agree; // 0 = top bar, k = column k-1
  const isHint = (level: number, item: string) => hint && nextGood === item && nextLevel === level;

  const clickTop = (t: string) => {
    if (stage !== "menu") return;
    setOpen(open[0] === t ? [] : [t]);
    setMsg("");
  };

  const clickItem = (level: number, item: string) => {
    if (stage !== "menu") return;
    const chain = [...open.slice(0, level + 1), item];
    const k = chain.join(SEP);
    if (MENU[k]) { setOpen(chain); setMsg(""); return; }
    const right = chain.length === s.path.length && chain.every((c, i) => c === s.path[i]);
    if (!right) { wrong(k, `“${clean(item)}” is not the procedure this task needs — try again.`); return; }
    setOpen(chain);
    setMsg("");
    if (hasDialog) setStage("dialog");
    else { setStage("out"); finish(); }
  };

  const placed = (v: string) => filled.some((f) => f.includes(v));
  const slotDone = (i: number) => slots[i].answer.every((a) => filled[i].includes(a));
  const allSlots = slots.every((_, i) => slotDone(i));
  const allTicked = ticked.every(Boolean);

  const moveTo = (i: number) => {
    if (!sel) { setMsg("Select a variable in the list first, then press the arrow."); return; }
    if (slots[i].answer.includes(sel) && !filled[i].includes(sel)) {
      setFilled(filled.map((f, j) => (j === i ? [...f, sel] : f)));
      setSel(null);
      setMsg("");
    } else {
      wrong("slot" + i, `“${shortName(sel)}” does not go in “${slots[i].label}”.`);
      setSel(null);
    }
  };

  const tick = (i: number) => setTicked(ticked.map((t, j) => (j === i ? !t : t)));

  const pressOk = () => {
    if (!allSlots) { setMsg("Some boxes are still empty."); return; }
    if (!allTicked) { setMsg("Tick every setting in the list before pressing OK."); return; }
    setMsg("");
    setStage("out");
    finish();
  };

  const tickList = (from: number, items: typeof ticks) =>
    items.length ? (
      <ul className="sp-then">
        {items.map((t, j) => {
          const i = from + j;
          return (
            <li key={i}>
              <button type="button" className={"sp-tick" + (ticked[i] ? " on" : "")} onClick={() => tick(i)} aria-pressed={ticked[i]}>
                <span className="sp-cb">{ticked[i] ? "✔" : ""}</span><Bi v={t} />
              </button>
            </li>
          );
        })}
      </ul>
    ) : null;

  const dlgTitle = clean(s.path[s.path.length - 1] || "");
  const gridVars = vars.length ? vars : [];

  return (
    <div className={"ix ix-spss" + (stage === "out" || done ? " solved" : "")}>
      <p className="ix-q"><span className="ix-tag">Do it in SPSS</span><Bi v={s.task} /></p>

      <div className="sp-win" dir="ltr">
        <div className="sp-titlebar">
          <span className="sp-logo" aria-hidden="true" />
          {stage === "out" ? "*Output1 [Document1] - IBM SPSS Statistics Viewer" : "*Untitled1 [DataSet1] - IBM SPSS Statistics Data Editor"}
        </div>
        <div className="sp-menubar" role="menubar">
          {TOP.map((t) => (
            <button
              key={t}
              type="button"
              role="menuitem"
              className={"sp-top" + (open[0] === t ? " on" : "") + (isHint(0, t) ? " hint" : "")}
              onClick={() => clickTop(t)}
              disabled={stage !== "menu"}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="sp-body">
          {stage !== "out" ? (
            <div className="sp-grid" aria-hidden="true">
              <div className="sp-grid-row sp-grid-head">
                <span className="sp-rn" />
                {(gridVars.length ? gridVars : ["var", "var", "var"]).map((v, i) => <span key={i}>{shortName(v)}</span>)}
              </div>
              {[1, 2, 3, 4, 5, 6].map((r) => (
                <div className="sp-grid-row" key={r}>
                  <span className="sp-rn">{r}</span>
                  {(gridVars.length ? gridVars : ["", "", ""]).map((_, i) => <span key={i} />)}
                </div>
              ))}
            </div>
          ) : null}

          {stage === "menu" && open.length ? (
            <div className="sp-menus">
              {open.map((_, level) => {
                const k = open.slice(0, level + 1).join(SEP);
                const items = MENU[k];
                if (!items) return null;
                return (
                  <ul className="sp-col" key={k} role="menu">
                    {items.map((it) => {
                      const sub = !!MENU[k + SEP + it];
                      const kk = k + SEP + it;
                      return (
                        <li key={it}>
                          <button
                            type="button"
                            role="menuitem"
                            className={"sp-item" + (open[level + 1] === it ? " on" : "") + (shake === kk ? " bad" : "") + (isHint(level + 1, it) ? " hint" : "")}
                            onClick={() => clickItem(level, it)}
                          >
                            <span>{it}</span>{sub ? <span className="sp-arr">▸</span> : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                );
              })}
            </div>
          ) : null}

          {stage === "dialog" ? (
            <div className="sp-dlg" role="dialog" aria-label={dlgTitle}>
              <div className="sp-dlg-title">{dlgTitle}</div>
              {tickList(0, pre)}
              {slots.length ? (
                <div className="sp-dlg-main">
                  <ul className="sp-varlist" aria-label="Variables">
                    {vars.filter((v) => !placed(v)).map((v) => (
                      <li key={v}>
                        <button type="button" className={"sp-var" + (sel === v ? " on" : "")} onClick={() => setSel(sel === v ? null : v)} aria-pressed={sel === v}>
                          {v}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="sp-slots">
                    {slots.map((sl, i) => (
                      <div className={"sp-slot" + (slotDone(i) ? " full" : "")} key={i}>
                        <button type="button" className={"sp-move" + (shake === "slot" + i ? " bad" : "")} onClick={() => moveTo(i)} aria-label={`Move selected variable to ${sl.label}`}>
                          ➜
                        </button>
                        <div className="sp-box">
                          <span className="sp-box-lbl">{sl.label}</span>
                          <div className="sp-well">{filled[i].map((v) => <span className="sp-chip" key={v}>{v}</span>)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
              {tickList(pre.length, then)}
              <div className="sp-dlg-btns">
                <button type="button" className="sp-btn sp-ok" onClick={pressOk}>OK</button>
                <button type="button" className="sp-btn" onClick={() => { setFilled(slots.map(() => [])); setTicked(ticks.map(() => false)); setSel(null); }}>Reset</button>
                <button type="button" className="sp-btn" onClick={() => { setStage("menu"); setOpen([]); }}>Cancel</button>
              </div>
            </div>
          ) : null}

          {stage === "out" ? (
            <div className="sp-out">
              {(s.out || []).map((t, ti) => (
                <div className="sp-out-tbl" key={ti}>
                  <div className="sp-out-title">{t.title}</div>
                  <table>
                    <thead><tr>{t.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                    <tbody>{t.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} className={ci === 0 ? "rh" : undefined}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              ))}
              {!s.out?.length ? <div className="sp-out-title">Output ready.</div> : null}
            </div>
          ) : null}
        </div>

        <div className="sp-status">
          {stage === "menu" ? (open.length ? open.map(clean).join("  ›  ") : "Click a menu to start") : stage === "dialog" ? "Select a variable, press ➜ to move it into its box, tick the settings, then OK" : "IBM SPSS Statistics Processor is ready"}
        </div>
      </div>

      {msg ? <p className="sp-msg" role="status">{msg}</p> : null}

      {stage === "menu" ? (
        <div className="sp-help">
          {!hint ? <button type="button" className="ix-reset" onClick={() => setHint(true)}>Stuck? Highlight the next click</button> : <span className="sp-hinted">Hint on — follow the dashed item.</span>}
        </div>
      ) : null}

      {stage === "out" ? (
        <>
          {s.read ? <p className="ix-explain sp-read"><b className="sp-lbl">Reading the output: </b><Bi v={s.read} /></p> : null}
          <div className="sp-seq">
            <b className="sp-lbl">Write it like this:</b>{" "}
            <span className="sp-path">{s.path.map(clean).join(" → ")}</span>
            {pre.map((t, i) => <span key={"p" + i}> → <Bi v={t} /></span>)}
            {slots.map((sl, i) => <span key={i}> → move <b>{sl.answer.map(shortName).join(", ")}</b> into <i>{sl.label}</i></span>)}
            {then.map((t, i) => <span key={"t" + i}> → <Bi v={t} /></span>)}
            <span> → <b>OK</b></span>
          </div>
          <p className="ix-explain ok">
            {miss === 0 && !hint ? "Perfect — no wrong clicks." : `Done${hint ? " with a hint" : ""} · ${miss} wrong click${miss === 1 ? "" : "s"}. Do it again until it is clean.`}
          </p>
          <button type="button" className="ix-reset" onClick={reset}>Do it again</button>
        </>
      ) : null}
    </div>
  );
}
