// Patch Notes site builder. No dependencies: run `node build.mjs` from this folder.
// Reads site.json and issues/*.md; writes the finished site to /news at the top of this repo.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, '..', '..', 'news');
const site = JSON.parse(readFileSync(join(ROOT, 'site.json'), 'utf8'));
// The subscribe form is the site's shared sign-up form (src/signup), sent by /signup.js to the private sign-ups Sheet.
const require = createRequire(import.meta.url);
const { formHTML } = require('../signup/form.js');
const endpoint = require('../signup/build.js')();
let formNo = 0;
const problems = [];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

// Inline markdown: `code`, **bold**, [text](https://...)
function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
}

function frontMatter(src, file) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${file}: missing the --- block at the top`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  return { meta, body: src.slice(m[0].length) };
}

// Turn one story's lines into HTML blocks.
function renderBody(lines, storyId, isQuest) {
  const html = [];
  let box = null; // { cls, title, parts }
  let codeN = 0;
  const push = (h) => (box ? box.parts.push(h) : html.push(h));
  const closeBox = () => {
    if (!box) return;
    html.push(`<div class="box ${box.cls}"><h3>${inline(box.title)}</h3>${box.parts.join('')}</div>`);
    box = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (line.startsWith('### ')) {
      closeBox();
      const title = line.slice(4).trim();
      box = { cls: /^try/i.test(title) ? 'try' : 'learn', title, parts: [] };
      continue;
    }
    if (line.startsWith('```')) {
      const code = [];
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i]);
      const id = `${storyId}-code-${++codeN}`;
      push(`<pre id="${id}"><code>${esc(code.join('\n'))}</code></pre>` +
        `<div class="row"><button type="button" class="alt" data-copy="${id}">Copy code</button><p class="msg" role="status"></p></div>`);
      continue;
    }
    if (/^Sources?:/.test(line)) { closeBox(); html.push(`<p class="src">${inline(line)}</p>`); continue; }
    if (line.startsWith('::formula ')) { push(`<div class="formula">${esc(line.slice(10))}</div>`); continue; }
    if (line.startsWith('<')) { closeBox(); html.push(line); continue; } // raw HTML, e.g. a demo
    if (line.startsWith('- ')) {
      const items = [];
      for (; i < lines.length && lines[i].startsWith('- '); i++) items.push(`<li>${inline(lines[i].slice(2))}</li>`);
      i--; push(`<ul>${items.join('')}</ul>`); continue;
    }
    const para = [line];
    while (i + 1 < lines.length && lines[i + 1].trim() && !/^(###|```|<|- |::|Sources?:)/.test(lines[i + 1])) para.push(lines[++i]);
    push(`<p>${inline(para.join(' '))}</p>`);
  }
  closeBox();
  return html.join('\n');
}

function parseIssue(file) {
  const src = readFileSync(join(ROOT, 'issues', file), 'utf8').replace(/\r\n/g, '\n');
  const { meta, body } = frontMatter(src, file);
  for (const k of ['number', 'date', 'summary']) if (!meta[k]) problems.push(`${file}: add "${k}:" to the top block`);
  const stories = [];
  for (const chunk of body.split(/^## /m).slice(1)) {
    const lines = chunk.split('\n');
    const title = lines.shift().trim();
    const opts = {};
    while (lines.length && /^(id|tag|color|quest):/.test(lines[0])) {
      const [k, ...v] = lines.shift().split(':');
      opts[k] = v.join(':').trim();
    }
    const id = opts.id || slug(title);
    const quest = /^(yes|true)$/i.test(opts.quest || '');
    stories.push({ title, id, tag: opts.tag || '', color: opts.color || '', quest, html: renderBody(lines, id, quest) });
  }
  if (!stories.length) problems.push(`${file}: no stories found (each starts with "## ")`);
  return { file, meta, stories, number: Number(meta.number) };
}

const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
};

function subscribeBlock() {
  const inner = formHTML({ id: 'pn' + (++formNo), form: 'Patch Notes', source: 'news', checked: ['Patch Notes news'], button: 'Subscribe', cls: 'subform' });
  return `<section class="sub" id="subscribe"><h2>${esc(site.subscribeHeading)}</h2><p>${esc(site.subscribeText)}</p>${inner}</section>`;
}

const page = ({ title, desc, base, body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="${base}assets/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/style.css">
</head>
<body>
${body}
<footer><div class="wrap">${esc(site.name)} is a ${esc(site.brand)} newsletter. Every story links to its original source, and we note when a fact is a company's own claim.<br><a href="${base}../index.html">Back to the MetaDevWorld hub</a> · © ${new Date().getFullYear()} ${esc(site.brand)}</div></footer>
<script src="${base}assets/site.js"></script>
<script src="${base}../signup.js" defer></script>
</body>
</html>
`;

const brandLink = (base) => `<a class="brand" href="${base}index.html"><img src="${base}assets/logo.svg" alt=""><span><b>${esc(site.brand)}</b> · ${esc(site.name)}</span></a>`;

function issuePage(issue, prev, next) {
  const { meta, stories } = issue;
  const list = stories.map((s) => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('');
  const cards = stories.map((s) => `<article id="${s.id}"${s.quest ? ' class="quest"' : ''}>${s.tag ? `<span class="tag ${esc(s.color)}">${esc(s.tag)}</span>` : ''}<h2>${inline(s.title)}</h2>\n${s.html}\n</article>`).join('\n');
  const bits = [`Issue ${issue.number}`, fmtDate(meta.date), meta.covers, meta.minutes ? `About ${meta.minutes} minutes` : ''].filter(Boolean).map(esc).join(' · ');
  const nav = `<nav class="nav" aria-label="More issues"><span>${prev ? `<a href="${prev.number}.html">← Issue ${prev.number}</a>` : ''}</span><a href="../index.html">All issues</a><span>${next ? `<a href="${next.number}.html">Issue ${next.number} →</a>` : ''}</span></nav>`;
  return page({
    title: `${site.name}, issue ${issue.number}`,
    desc: `${site.name} issue ${issue.number} from ${site.brand}: ${meta.summary}`,
    base: '../',
    body: `<header class="mast"><div class="wrap">${brandLink('../')}
<h1>${esc(site.name)}</h1><p class="dek">${esc(site.tagline)}</p><p class="meta">${bits}</p>
<div class="term" role="region" aria-label="This week's patches"><div class="bar"><i style="background:#ff4fa3"></i><i style="background:#d4ff00"></i><i style="background:#2fd6d0"></i></div><ol>${list}</ol></div>
</div></header>
<main><div class="wrap">${meta.intro ? `<p class="lead">${inline(meta.intro)}</p>` : ''}
${cards}
${subscribeBlock()}
${nav}
</div></main>`,
  });
}

function homePage(issues) {
  const [latest, ...rest] = issues;
  const item = (i) => `<li><span class="no">Issue ${i.number} · ${esc(fmtDate(i.meta.date))}</span><h2><a href="issues/${i.number}.html">${inline(i.stories[0].title)}</a></h2><p>${inline(i.meta.summary)}</p></li>`;
  return page({
    title: `${site.name} from ${site.brand}`,
    desc: `${site.name} is a weekly AI and tech newsletter from ${site.brand}. Each story comes with one idea to learn and one thing to try. This page lists every issue.`,
    base: '',
    body: `<header class="mast"><div class="wrap">${brandLink('')}
<h1>${esc(site.name)}</h1><p class="dek">${esc(site.tagline)}</p><p class="meta">A new issue ${esc(site.cadence)}.</p>
</div></header>
<main><div class="wrap">
${latest ? `<section class="latest"><p class="sec">Latest issue</p><span class="no fd">Issue ${latest.number} · ${esc(fmtDate(latest.meta.date))}</span><h2>${inline(latest.stories[0].title)}</h2><p>${inline(latest.meta.summary)}</p><a class="btn" href="issues/${latest.number}.html">Read issue ${latest.number}</a></section>` : ''}
${subscribeBlock()}
${rest.length ? `<p class="sec">Past issues</p><ul class="issues">${rest.map(item).join('')}</ul>` : ''}
</div></main>`,
  });
}

// Build
const issues = readdirSync(join(ROOT, 'issues')).filter((f) => f.endsWith('.md')).sort().map(parseIssue);
const seen = new Set();
for (const i of issues) { if (seen.has(i.number)) problems.push(`two issues use number ${i.number}`); seen.add(i.number); }
issues.sort((a, b) => b.number - a.number);
if (problems.length) { console.error('Fix these first:\n- ' + problems.join('\n- ')); process.exit(1); }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'issues'), { recursive: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'assets'))) copyFileSync(join(ROOT, 'assets', f), join(OUT, 'assets', f));
const asc = [...issues].reverse();
asc.forEach((iss, n) => writeFileSync(join(OUT, 'issues', `${iss.number}.html`), issuePage(iss, asc[n - 1], asc[n + 1])));
writeFileSync(join(OUT, 'index.html'), homePage(issues));
console.log(`Built ${issues.length} issue(s) into /news.`);
if (!endpoint) console.log('Note: src/signup/endpoint.txt is empty, so the subscribe form says sign-ups open soon. See src/signup/README.md.');
