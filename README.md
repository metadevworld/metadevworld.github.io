# metadevworld.github.io

The MetaDevWorld website, served at https://metadevworld.com by GitHub Pages from the `main` branch.

## Run it on your computer

You need git and Node.js 18 or newer. There are no packages to install.

```bash
git clone https://github.com/metadevworld/metadevworld.github.io.git
cd metadevworld.github.io
git checkout <branch you want to test>   # for example claude/hub-world
npm run dev
```

Then open these in your browser:

- Hub: http://localhost:8000/index.html
- Patch Notes: http://localhost:8000/news/index.html
- Sign-up page: http://localhost:8000/index.html#list
- Brightloom demo: http://localhost:8000/brightloom/index.html

`npm run dev` runs `server/dev.mjs`, a small preview server in plain Node, the same way Brightloom runs `node server/dev.mjs`. It uses port 8000, so it can run beside Brightloom's server on 8787. Stop it with Ctrl+C. To use another port, run `node server/dev.mjs 3000`.

The built pages are committed, so you don't need to build anything just to look at the site.

## Change it and rebuild

GitHub Pages serves the files as they are and runs no build, so after any change in `src/`, run the build and commit the source and the rebuilt pages together. `npm run build` runs both builds at once.

| You changed | Run | It rewrites |
| --- | --- | --- |
| A planet, its words or its art (`src/hub/`) | `node src/hub/build.js` | `index.html`, `signup.js` |
| A Patch Notes issue (`src/news/`) | `node src/news/build.mjs` | everything in `news/` |
| The sign-up form or its script link (`src/signup/`) | `node src/hub/build.js` | `index.html`, `signup.js` |

Then refresh the page in your browser to see it.

## What's where

- `index.html`: the hub, a little universe where each project is a planet. Built from `src/hub/`:
  - `projects.js`: the planets and what each one says
  - `art.js`: the planet drawings
  - `template.html`: the page itself
  - `icons.gen.js`: written by the build, don't edit it
- `news/`: Patch Notes, built from `src/news/`. See `src/news/README.md` for adding an issue.
- `signup.js` and `src/signup/`: the one sign-up form. See `src/signup/README.md`.
- `assets/`: MetaDevWorld logo and icon SVGs.
- `brightloom/index.html`: the free Brightloom demo, one ready-made page. It is built from the Brightloom game repo, not by hand; see below.
- `server/dev.mjs` and `package.json`: the local preview server and the `npm run dev` / `npm run build` commands.
- `CNAME`: the custom domain. Leave it in place, or the domain stops working.

## Brightloom demo

`brightloom/index.html` is the free demo: Brightloom Village plays, Willowbrook Commons shows as locked, Sensei is in her own window,
and every Join early access link opens this site's sign-up page. The hub's Play free button opens it.

To rebuild it after the game changes, from this repo's folder:

```bash
git clone https://github.com/metadevworld/brightloom.git ../brightloom
cd ../brightloom
git checkout a4f6adb                      # the early-access-membership branch the demo was made from
git apply ../metadevworld.github.io/src/brightloom-demo/sensei.diff
cd ../metadevworld.github.io
node src/brightloom-demo/build-demo.mjs ../brightloom brightloom/index.html '../index.html?from=brightloom-demo#join' site
```

`sensei.diff` adds Sensei, the guide window, to that version of the game. Once Sensei is in the game repo itself,
skip the `git apply` line. If the game code has moved on, the build stops and names the line it couldn't find.

## Email sign-ups

The site has one sign-up form, on the hub's list page; Patch Notes and the Brightloom demo link to it. It saves to a
private Google Sheet through a small Google Apps Script. Until the script is deployed and its link is in
`src/signup/endpoint.txt`, the form says sign-ups open soon. `src/signup/README.md` has the steps.

## Put a change live

Merge the pull request into `main`. GitHub Pages publishes `main` within a few minutes; refresh metadevworld.com to check.
