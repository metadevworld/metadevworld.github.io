// Builds the public Brightloom demo: one self-contained page with Brightloom Village playable,
// Willowbrook Commons shown but locked (its lessons are left out), and Sensei in her own window.
// Run: node build-demo.mjs <path to a brightloom checkout with the membership code + Sensei> <output.html> [join link] [site]
// The join link defaults to the live hub. Pass "site" for the copy that lives in the MetaDevWorld site repo:
// the join link then opens in the same tab and the page leaves out the claude.ai search tag.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [root, out, joinArg, mode] = process.argv.slice(2);
const SITE = mode === 'site';
const read = p => readFileSync(join(root, p), 'utf8');
const JOIN = joinArg || 'https://metadevworld.com/?from=brightloom-demo#join';
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); return s.replace(a, b); };

let game = read('src/game.js');
game = must(game, "const EARLY_ACCESS = 'early-access/';", 'const EARLY_ACCESS = ' + JSON.stringify(JOIN) + ';');
game = must(game, "btn(game ? 'Get Brightloom' : 'Join early access', 'primary', () => { location.href = EARLY_ACCESS + '#tiers'; }),\n    btn('I’m a member, sign in', '', () => { location.href = EARLY_ACCESS + '#signin'; }),",
  "joinLink('primary'),");
game = must(game, "function openLocked(r) {", `/* Early access sign-up lives on the MetaDevWorld site; a link opens it outside the game. */
function joinLink(cls) { const a = el('a', 'btn' + (cls ? ' ' + cls : '')); a.href = EARLY_ACCESS;` + (SITE ? '' : ` a.target = '_blank'; a.rel = 'noopener';`) + ` a.textContent = 'Join early access'; return a; }
function demoCta() {
  const box = el('div', 'demo-cta');
  box.append(el('h4', '', 'You finished the Brightloom demo!'));
  box.append(el('p', '', 'Willowbrook Commons and more regions open with early access. Add your email to hear first when they do.'));
  const row = el('div', 'row'); row.style.justifyContent = 'center'; row.append(joinLink('primary')); box.append(row);
  return box;
}
function openLocked(r) {`);
game = must(game, "'That’s every quest in region one. Brightloom is glowing!'", "'That’s every quest in the demo. Brightloom is glowing!'");
game = must(game, "  wrap.append(nl);\n", "  wrap.append(nl);\n  if (R1 && !next) wrap.append(demoCta());\n");
game = must(game, "if (state.sensei.tour === 'new') { setTimeout(() => tourStep(0), 500); return; }", "if (state.sensei.tour === 'new') { setTimeout(() => { if (!anyPanelOpen()) tourStep(0); }, 500); return; }");
game = must(game, "dlgName.textContent = game ? 'Full game' : 'Members first';", "dlgName.textContent = 'Early access';");
game = must(game, "toast('Region one complete!', 'xp', 2600);", "toast('Demo complete!', 'xp', 2600);");
game = must(game, "dlgText.textContent = r.name + (game ? ' comes with the full game. ' : ' opens for early access members. ') + (r.blurb ? r.blurb + ' ' : '') + 'Every purchase helps fund new regions while Brightloom grows.';",
  "dlgText.textContent = r.name + ' opens with early access. ' + (r.blurb ? r.blurb + ' ' : '') + 'Join early access to hear when it opens.';");
game = must(game, "note.textContent = r.name + (game ? ' comes with the full game. ' : ' opens for early access members. ');",
  "note.textContent = r.name + ' opens with early access. ';");
game = must(game, "const join = el('a'); join.href = EARLY_ACCESS + '#tiers'; join.textContent = game ? 'Get Brightloom' : 'Join early access';\n  const sign = el('a'); sign.href = EARLY_ACCESS + '#signin'; sign.textContent = 'sign in';\n  note.append(join, document.createTextNode(' or '), sign, document.createTextNode(game ? ' if you already have it.' : ' if you’re a member.'));",
  "const join = el('a'); join.href = EARLY_ACCESS;" + (SITE ? '' : " join.target = '_blank'; join.rel = 'noopener';") + " join.textContent = 'Join early access';\n  note.append(join, document.createTextNode(' to hear when it opens.'));");
game = must(game, "(r.requires === 'game' ? ' (full game)' : ' (members)')", "' (early access)'");
game = must(game, "esc(r.access === 'free' ? 'Free' : (r.requires === 'game' ? 'Full game' : 'Members') + (r.locked ? ' · locked' : ''))", "esc(r.access === 'free' ? 'Free' : 'Early access')");

let html = read('index.html');
html = html.replace(/<title>[^<]*<\/title>/, '<title>Brightloom: Play the demo</title>');
html = html.replace(/<meta name="claude:search"[^>]*>\n?/, '');
html = must(html, '<span class="proto-tag">Early preview</span>', '<span class="proto-tag">Free demo</span>');
html = must(html, '<script src="src/curricula/fcc-basic-javascript.js"></script>\n', '');
html = must(html, '<script src="src/members.js"></script>', '<script>window.BL_MEMBERS_API = "";</script>\n<script src="src/members.js"></script>\n' +
  '<script>window.BL_MEMBERS.locked.push({ id: "willowbrook", access: "members", locked: true, requires: "member", name: "Willowbrook Commons", kicker: "A riverside market town", blurb: "A riverside market town with ten new neighbors to help." });</script>');
if (!SITE) html = html.replace(/<title>Brightloom: Play the demo<\/title>/, '<title>Brightloom: Play the demo</title>\n<meta name="claude:search" content="The free demo of Brightloom, a cozy pixel-art game where you learn JavaScript by helping village neighbors with real coding challenges. Walk around Brightloom Village, finish its quests with tips from Sensei, your guide, and see the next region waiting behind early access.">');
const DEMO_CSS = ('.demo-cta{margin-top:14px;padding:14px;border:2px dashed currentColor;border-radius:14px;text-align:center}.demo-cta h4{margin:0 0 6px}.demo-cta p{margin:0 0 10px}a.btn{text-decoration:none;display:inline-flex;align-items:center;justify-content:center}');
html = html.replace('<link rel="stylesheet" href="style.css">', () => '<style>\n' + read('style.css') + '\n</style>');
html = must(html, read('style.css'), read('style.css') + '\n' + DEMO_CSS);
html = html.replace(/<script src="(src\/[\w./-]+)"><\/script>/g, (_, p) => '<script>\n' + (p === 'src/game.js' ? game : read(p)).replace(/<\/script/gi, '<\\/script') + '\n</script>');
writeFileSync(out, html);
console.log(out, (html.length / 1024).toFixed(1) + ' KB');
