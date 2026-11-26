#!/usr/bin/env bash
# =============================================================================
# Remove every PDF and owner-only presentation blob from this repository's history.
#
# WHY
#   PDFs were committed early on and later removed from the working tree, but
#   the blobs stay in history forever. Right now:
#       160 PDF objects      ~520 MB
#       everything else      ~175 MB
#   so roughly three quarters of the repository is files nothing can reach.
#   PDFs are LOCAL ONLY now: they live in public/**/pdf/ on the author machine,
#   are gitignored, and are never uploaded or deployed. Nothing outside this
#   machine needs them, so the blobs in history serve no purpose at all.
#
#   The two presentations under public/**/extra/ are stripped for a sharper
#   reason: they were tracked AND shipped in the export, and one of them names a
#   real student. They are local only now, but deleting them from the working
#   tree does not remove them from history — anyone with the repo could still
#   recover them until this runs.
#
# WHAT THIS DOES
#   Rewrites every commit that ever touched a .pdf, so every commit hash after
#   the first affected one CHANGES. That means:
#     * you must force-push;
#     * any other clone of this repo must be re-cloned, not pulled;
#     * open pull requests against the old hashes break.
#   Nothing in your working tree changes. No PDF on disk is touched.
#
# BEFORE YOU RUN IT
#   Have the PDFs and presentations backed up somewhere other than this repo —
#   after this runs, the copies in public/**/pdf/ (457 MB) and public/**/extra/
#   on this machine are the ONLY copies. Back that folder up first.
#
# RUN IT FROM THE REPO ROOT:
#     bash tools/scrub-pdf-history.sh
# =============================================================================
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

if ! git filter-repo --version >/dev/null 2>&1; then
  echo "git-filter-repo is not installed.  pip install git-filter-repo" >&2
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "Working tree is not clean. Commit or stash first — this rewrites history." >&2
  exit 1
fi

BACKUP="../DentAce-backup-$(date +%Y%m%d-%H%M%S).git"
echo "1/4  mirror backup → $BACKUP"
git clone --mirror . "$BACKUP" >/dev/null 2>&1
echo "     done. If anything goes wrong, restore with:"
echo "       git remote set-url origin $BACKUP && git fetch --all"

echo "2/4  size before"
git count-objects -vH | grep size-pack

echo "3/4  stripping *.pdf and *.ppt/*.pptx from every commit"
# --invert-paths with a glob removes the path everywhere it has ever existed.
# --force is needed because this is not a fresh clone.
git filter-repo --invert-paths \
  --path-glob '*.pdf' \
  --path-glob '*.pptx' \
  --path-glob '*.ppt' \
  --force

echo "4/4  size after"
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git count-objects -vH | grep size-pack

cat <<'EOF'

Done locally. The remote still has the old history until you push:

    git remote add origin https://github.com/xACE7/DentAce.git   # filter-repo drops remotes
    git push --force --all origin
    git push --force --tags origin

Re-clone anywhere else you have this repo. Do not pull into an old clone.
EOF
