# todo

## Rules

- TypeScript, ESM, Node >= 24, JS-only packages: no Go, no native launcher, no platform packages.
- Branches: `main` (released), `integration` (the factory merges here), one branch per task. Never push to `main` or `integration` by hand once the factory runs.
- Issues live in the private repo wadeck-app/todo_issues (never copy their text into commits, PRs or CI logs of this public repo).
- The factory flows and scripts are NOT in this repo: they live in the todo project configuration on the build machine.
- Dependencies are installed by the host, not by builders: a change to a `package.json` or `package-lock.json` is refused by the factory gates. A new dependency is a task for the owner.
- Item text is written by models: the app-module renders it as text, never as markup.

## Gates (same as the factory runs)

`npm run build`, `npm test`, `npm run violations`, `npm run check`, `npm run bundle`.
