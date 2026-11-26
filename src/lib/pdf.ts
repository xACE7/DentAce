import { asset } from "@/lib/asset";

/* Open a local file (a lecture PDF, or an owner-only attachment) in a new tab.

   PDFs and attachments are LOCAL ONLY: they live in public/**\/pdf and
   public/**\/extra, both gitignored, so they exist on the author's machine and
   never reach the deployed site. Nothing is uploaded to Supabase and no signed
   URL is involved — this is a plain static path, served by `next dev` or by a
   local export. Callers only render these cards when the local-files manifest
   is present (see useLocalFiles), so on the deployed site this is unreachable.

   The tab is opened synchronously inside the click gesture so pop-up blockers
   don't swallow it. */
export function openLocalFile(file: string): void {
  if (typeof window === "undefined") return;
  const win = window.open(asset(file), "_blank");
  if (win) win.opener = null;
}

/** Kept under the old name so existing call sites read naturally. */
export const openPdf = openLocalFile;
