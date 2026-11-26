import React from "react";
import { chalkify } from "@/lib/theme/chalkify";

/* Mirror of render.js inline(): converts the flat inline markup
   [imp][exam][extra][def][mic][b][u][br] and [r]…[/r] into React nodes,
   chalkifying plain-text segments (emoji→chalk SVG) when `active`.

   Tag bodies are re-parsed, so markup nests: [imp]a [mic]FDG[/mic] b[/imp]
   renders FDG as a term inside the highlight instead of printing the raw
   [mic] tags. The regex is built per call because recursion would otherwise
   clobber a shared /g regex's lastIndex on the way back up. Keys are
   prefixed with the parent's key so sibling subtrees stay unique. */

const SPAN: Record<string, string> = { imp: "imp", exam: "exam", extra: "extra", def: "def", mic: "mic" };
const tagRe = () => /\[(imp|exam|extra|def|mic|b|u|r)\]([\s\S]*?)\[\/\1\]/g;

function text(s: string, active: boolean, key: string): React.ReactNode {
  if (s.indexOf("[br]") === -1) return chalkify(s, active);
  const parts = s.split("[br]");
  const out: React.ReactNode[] = [];
  parts.forEach((p, i) => {
    if (i) out.push(<br key={`${key}-br${i}`} />);
    out.push(<React.Fragment key={`${key}-t${i}`}>{chalkify(p, active)}</React.Fragment>);
  });
  return out;
}

export function renderInline(input: string | null | undefined, active: boolean, key = "i"): React.ReactNode {
  const s = input == null ? "" : String(input);
  if (s.indexOf("[") === -1) return chalkify(s, active);
  const re = tagRe();
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) {
      const pk = `${key}p${i}`;
      out.push(<React.Fragment key={pk}>{text(s.slice(last, m.index), active, pk)}</React.Fragment>);
    }
    const tag = m[1];
    const k = `${key}t${i++}`;
    const inner = renderInline(m[2], active, k);
    if (tag === "b") out.push(<b key={k}>{inner}</b>);
    else if (tag === "u") out.push(<u key={k}>{inner}</u>);
    else if (tag === "r")
      out.push(
        <span key={k} className="recall">
          <span className="ans">{inner}</span>
        </span>
      );
    else out.push(<span key={k} className={SPAN[tag]}>{inner}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) {
    const ek = `${key}end`;
    out.push(<React.Fragment key={ek}>{text(s.slice(last), active, ek)}</React.Fragment>);
  }
  return out;
}
