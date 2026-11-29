# DSA Lab

A responsive C learning website covering **Units 3–8**: Arrays, Pointers, Structures in C, Linked Lists, Stacks and Queues, and Introduction to Trees.

Each unit includes explanations, C examples, a visual playground, a quick quiz, and three coding exercises. The 18 exercises include hints, edge cases, worked solutions, and downloadable C programs. The visual design follows the supplied website design reference.

## Deploy to Vercel

1. Open [Vercel New Project](https://vercel.com/new) and import `kekeiscoding/dsa_review`.
2. Leave **Root Directory** at the repository root (`.`).
3. The committed `vercel.json` sets **Framework Preset: Other**, an empty build command, an empty install command, and **Output Directory: dist**.
4. Click **Deploy**. No environment variables or external services are required.

This is plain HTML, CSS, and browser JavaScript; no build or dependency installation is needed. See [Vercel static configuration](https://vercel.com/docs/project-configuration/vercel-json) and [static builds](https://vercel.com/docs/builds).

Hash navigation (such as `/#unit-3`) works on reload without SPA rewrite rules. Once the repository is connected, Vercel can deploy subsequent pushes automatically.

## Local development

With Node.js installed:

```sh
npm run check
npm start
```

Open `http://127.0.0.1:4175`. No `npm install` is needed because there are no package dependencies. You can also serve `dist` with any static HTTP server.

## Check worked C solutions

With GCC on your PATH:

```sh
npm run test:c
```

Set `CC` to another compatible compiler executable if needed. The check compiles all 18 worked solutions with C11 and strict warnings, runs them, and compares the demo outputs. This is a developer check, not a Vercel build requirement.

## Student data and external resources

Progress, drafts, and self-reviews are saved in the current browser's local storage. They do not synchronize between devices or domains. C exercises are downloaded and compiled locally; the website does not run or automatically grade C code.

Course handout links point to Google Drive and retain their existing permissions. Google Fonts are optional; system fonts provide fallbacks. All application JavaScript, styles, and diagrams are included in `dist`.

## Project layout

```text
dist/                 Deployable website
scripts/check.cjs     Static-site validation
preview.cjs           Local preview server
verify.cjs            Worked C solution verification
vercel.json           Vercel deployment configuration
package.json          Local development commands
```
