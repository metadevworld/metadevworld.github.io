{
  // Copy buttons under code blocks
  for (const btn of document.querySelectorAll('[data-copy]')) {
    const pre = document.getElementById(btn.dataset.copy);
    const note = btn.nextElementSibling;
    btn.addEventListener('click', () => {
      const fail = () => { note.textContent = 'Copy didn\u2019t work here. Select the code and copy it.'; };
      try { navigator.clipboard.writeText(pre.textContent).then(() => { note.textContent = 'Copied.'; }, fail); }
      catch (err) { fail(); }
    });
  }

  // Built-in demos, placed in an issue with <div data-demo="name"></div>
  const demos = {
    ranker(el) {
      const notes = [
        'Fixed the login bug by clearing the session cookie',
        'Player sprite now jumps higher on level two',
        'Decided to save progress in localStorage for now',
        'Login page loads slowly on mobile',
      ];
      const rank = (query, docs) => {
        const words = query.toLowerCase().split(/\W+/).filter(Boolean);
        return docs
          .map((text) => {
            const tokens = text.toLowerCase().split(/\W+/);
            const score = words.reduce((sum, w) => sum + tokens.filter((t) => t === w).length, 0);
            return { text, score };
          })
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score);
      };
      const id = 'q' + Math.random().toString(36).slice(2, 8);
      const form = document.createElement('form');
      form.className = 'row';
      const label = document.createElement('label');
      label.htmlFor = id; label.textContent = 'Search the notes';
      const input = document.createElement('input');
      input.type = 'text'; input.id = id; input.autocomplete = 'off';
      input.value = el.dataset.query || '';
      const run = document.createElement('button');
      run.type = 'submit'; run.textContent = 'Run it';
      form.append(label, input, run);
      const out = document.createElement('ul');
      out.className = 'out'; out.setAttribute('aria-live', 'polite');
      el.append(form, out);
      const show = () => {
        out.replaceChildren();
        const res = rank(input.value, notes);
        if (!res.length) {
          const li = document.createElement('li');
          li.textContent = 'No matches. Every note scored 0.';
          out.append(li);
          return;
        }
        for (const r of res) {
          const li = document.createElement('li');
          const b = document.createElement('b');
          b.textContent = 'score ' + r.score + '  ';
          li.append(b, document.createTextNode(r.text));
          out.append(li);
        }
      };
      form.addEventListener('submit', (e) => { e.preventDefault(); show(); });
      show();
    },
  };
  for (const el of document.querySelectorAll('[data-demo]')) {
    const fn = demos[el.dataset.demo];
    if (fn) fn(el);
  }

  // Subscribe form shown before a newsletter service is connected
  for (const form of document.querySelectorAll('form[data-signup-soon]')) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.nextElementSibling.textContent = 'Sign-ups open soon. Check back here.';
    });
  }
}
