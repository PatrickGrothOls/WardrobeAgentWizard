# Accent NOT only

## Scope

Apply Patrick's correction: only NOT is terracotta. The rest of the second
line uses the same dark ink as the first line. Keep equal type sizes, one
phrase per line, the photograph, layout and both prompt destinations.

## Tasks

- [x] Move the accent class from the second line onto NOT alone.
- [x] Build and inspect phone, tablet and desktop captures.
- [ ] Publish and verify the public page.

## Current state

Branch `codex/not-word-accent` starts at current origin/main. Reusing the
clean `equal-headline-lines` worktree after a fresh checkout failed because
the Mac was nearly full. Prior local documentation commits remain on their
original branch. Only two duplicate preview node_modules directories created
in this conversation were removed; no source or media was removed.

## Audit log

1. Patrick explicitly requested an accent on NOT, not the entire bottom line.
2. A nested inline span changes only that word's color. Type metrics and
   all numeric layout values remain unchanged.

## Verification

Showcase build passed. Real Chrome at 390x844, 820x1180 and 1440x1000 confirms the only accented headline text is NOT. Both line containers and the remaining phrase are dark; font sizes are equal, line boxes remain adjacent, no horizontal overflow and exact prompt destinations are preserved. All three final captures opened and reviewed. CSS, JavaScript and photo build hashes are unchanged, so publication needs only the HTML and source receipt.
