# Git History Explained

- chore: init project
  Initial repository setup.

- feat: add package.json
  Added npm project configuration.

- feat(string-utils): add capitalise function
  Added capitalize utility.

- feat(string-utils): add truncate and slugify
  Added truncate + slugify utilities.

- feat(string-utils): add countWords
  Added word counting utility.

- fix(string-utils): handle null input in capitalise
  Prevented crash on null input.

- feat: merge string-utils feature
  Merged feature branch into dev.

- Merge dev into main
  Released stable version.

- v1.0.0
  Tagged first stable release.

  main
↓
dev
↓
feature branch
↓
commits
↓
review fix
↓
merge into dev
↓
merge into main
↓
release tag

| Command                                  | One Line Meaning                                    |
| ---------------------------------------- | --------------------------------------------------- |
| `git branch dev`                         | creates new branch named `dev` from current branch  |
| `git switch dev`                         | moves/switches working area to `dev` branch         |
| `git switch -c feature/string-utils`     | creates and switches to new feature branch          |
| `git add .`                              | stages all changed files for commit                 |
| `git commit -m "message"`                | saves snapshot/change history                       |
| `git merge feature/string-utils`         | combines feature branch changes into current branch |
| `git merge --no-ff feature/string-utils` | merges while preserving branch history graph        |
| `git tag -a v1.0.0 -m "msg"`             | creates named release/version snapshot              |
| `git log --oneline --graph`              | shows visual branch + commit history                |
| `git show v1.0.0`                        | displays tagged release details                     |
| `git init`                               | initializes Git repository                          |
| `git switch main`                        | moves back to main branch                           |
| `git push origin main`                   | uploads main branch to GitHub                       |
| `git push origin --tags`                 | uploads release tags to GitHub                      |

![alt text](image.png)