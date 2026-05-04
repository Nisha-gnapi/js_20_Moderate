Ex 16 — Git Interactive Rebase & Clean History
What This Question Is Asking

Build:

messy Git history → clean professional history

using:

git rebase -i
MAIN IDEA

While developing:
developers make:

small messy WIP commits

Before merging:
they:

clean history professionally
WHAT WE WILL LEARN
interactive rebase
squash commits
clean history
linear history
rebase vs merge
fixup vs squash
MAIN WORKFLOW
messy commits
↓
interactive rebase
↓
squash commits
↓
clean history
↓
professional review-ready branch
WHAT IS WIP?

WIP means:

Work In Progress

Temporary messy development commits.

BEFORE REBASE

History looks messy:

wip start
wip login
fix typo
wip logout
wip cleanup
wip more cleanup
AFTER REBASE

History becomes clean:

feat(auth): add login function with validation
feat(auth): add logout and cleanup
WHY IMPORTANT?

Because:

clean history easier for teams to review/debug
FILE STRUCTURE
ex_16_rebase/
│
├── auth.js
└── REBASE_NOTES.md


# Rebase Notes

## Squash vs Fixup

- squash
  combines commits AND allows editing commit message.

- fixup
  combines commits BUT discards fixup commit message.

---

## Rebase vs Merge

- merge
  preserves branch history using merge commits.

- rebase
  creates cleaner linear history by replaying commits.

---

## Golden Rule

Never rebase commits already pushed to shared branches.

Reason:
Rebase rewrites commit history and can break other developers' branches.