"use client";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

/* PDFs and owner-only attachments are LOCAL ONLY. They live in public/**\/pdf
   and public/**\/extra, both gitignored, so they exist on the author's machine
   and are absent from the deployed site — nothing is uploaded anywhere.

   The app therefore needs to know, at runtime, whether it is running from a tree
   that actually has those files. `npm run discover` writes this manifest next to
   them (also gitignored); if the fetch succeeds we are running locally and the
   cards are worth showing, and if it 404s we are on the deployed site and they
   are not. NODE_ENV would be the wrong signal — a local `npm run export`
   preview sets it to "production" and would hide the author's own files.

   The manifest also carries the attachment FILENAMES, which deliberately never
   enter contentIndex.ts: that file is bundled to every visitor, and one of these
   presentations is named after a real student. */
export type LocalFiles = Record<string, { extra: string[] }>;

/** undefined = not fetched yet · null = absent (deployed) · object = present */
let cache: LocalFiles | null | undefined;
let inflight: Promise<LocalFiles | null> | null = null;

function load(): Promise<LocalFiles | null> {
  if (cache !== undefined) return Promise.resolve(cache);
  if (inflight) return inflight;
  inflight = fetch(asset("/_local-files.json"))
    .then((r) => (r.ok ? (r.json() as Promise<LocalFiles>) : null))
    .catch(() => null)
    .then((v) => {
      cache = v;
      inflight = null;
      return v;
    });
  return inflight;
}

/** The local-files manifest, or null when running from the deployed site. */
export function useLocalFiles(): LocalFiles | null {
  const [files, setFiles] = useState<LocalFiles | null>(cache ?? null);
  useEffect(() => {
    let alive = true;
    void load().then((v) => { if (alive) setFiles(v); });
    return () => { alive = false; };
  }, []);
  return files;
}

/** Owner-only attachment filenames for a subject, from the manifest. */
export function localExtras(files: LocalFiles | null, key: string): string[] {
  return files?.[key]?.extra ?? [];
}

/** A human label for an attachment filename: "ARF_RHD_Presentation.pptx" →
 *  "ARF RHD Presentation". The extension is shown separately on the card. */
export function attachmentLabel(name: string): string {
  return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
}

/** "…x.pptx" → "PPTX". Used for the small type tag on the card. */
export function attachmentKind(name: string): string {
  const m = name.match(/\.([^.]+)$/);
  return m ? m[1].toUpperCase() : "FILE";
}
