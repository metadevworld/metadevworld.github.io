/* MetaDevWorld sign-ups: saves each sign-up form to the "Sign-ups" tab of the Sheet this script is attached to.
   Paste this into the Sheet's Apps Script project and deploy it as a web app (see README.md in this folder). */
var TAB = 'Sign-ups';
var PER_MINUTE = 20;        // most sign-ups accepted from everyone together in one minute
var SAME_EMAIL_MINUTES = 10; // the same email is saved once in this many minutes

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return done_();                 // filled by bots only
  var email = clean_(p.email).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return done_();
  if (p.name && clean_(p.name).length > 80) return done_();
  if (email.length > 200) return done_();
  var cache = CacheService.getScriptCache();
  if (cache.get('e:' + email)) return done_();   // same email again soon after: skip
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return done_();
  try {
    var minute = 'm:' + Math.floor(Date.now() / 60000);
    var count = Number(cache.get(minute) || 0);
    if (count >= PER_MINUTE) return done_();     // a burst bigger than real visitors make
    cache.put(minute, String(count + 1), 120);
    cache.put('e:' + email, '1', SAME_EMAIL_MINUTES * 60);
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB)
      .appendRow([new Date(), clean_(p.name), email, clean_(p.interests), clean_(p.languages), clean_(p.level), clean_(p.source), clean_(p.form)]);
  } finally {
    lock.releaseLock();
  }
  return done_();
}

function doGet() { return done_(); }

// Keeps each value short and plain, and stores anything that starts like a formula as text.
function clean_(v) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 300);
  return /^[=+\-@|%]/.test(v) ? "'" + v : v;
}

function done_() { return ContentService.createTextOutput('ok'); }
