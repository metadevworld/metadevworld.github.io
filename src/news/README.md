# Patch Notes (MetaDevWorld newsletter), working site

## Add an issue
1. Copy templates/new-issue.md to issues/002.md (next number).
2. Fill in the top block and the stories. Each story starts with `## Headline`, then optional `id:`, `tag:`, `color:` (lime, cyan, pink or blank) and `quest: yes` lines.
3. Inside a story: plain paragraphs, `### Learn it: ...` and `### Try it` boxes, `::formula ...` for a formula, a fenced code block (gets a Copy button), `- ` bullets, and a `Sources:` line with [name](url) links.
4. Run `node src/news/build.mjs`. The finished site lands in /news at the top of the repo (home page with every issue, one page per issue, newest first), which is metadevworld.com/news once the site is live. The build stops and lists what to fix if a field is missing.

## Turn on subscribing (the one missing piece)
Paste the embed code from your newsletter platform (Kit: form > Publish > JavaScript; beehiiv: subscribe form > Get embed code) into subscribe-embed.html and build again. It replaces the placeholder form on the home page and every issue. Until then the form tells visitors sign-ups open soon.

## Other files
- site.json: name, tagline, cadence and subscribe wording.
- assets/: style.css (MetaDevWorld colours and fonts), site.js (copy buttons, the quest demos, placeholder form), logo.svg.
- Demos: put `<div data-demo="ranker" data-query="..."></div>` in an issue to use a built-in interactive demo from site.js. New demos are added there.
- /news is plain static files served by GitHub Pages with the rest of the site.
