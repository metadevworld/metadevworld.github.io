/* Sends MetaDevWorld sign-up forms. Built into /signup.js by src/signup/build.js; edit this file, not /signup.js. */
(function () {
  var ENDPOINT = __ENDPOINT__;
  var forms = document.querySelectorAll('form[data-mdw-signup]');
  /* A link from another page can say where the visitor came from: index.html?from=news#list */
  var from = (location.search.match(/[?&]from=([a-z0-9-]{1,40})(&|$)/i) || [])[1];
  Array.prototype.forEach.call(forms, function (f) {
    var msg = f.querySelector('.msg'), btn = f.querySelector('button[type="submit"]');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Check your email address.'; f.elements.email.focus(); return; }
      if (!ENDPOINT) { msg.textContent = 'Sign-ups open soon. Check back here.'; return; }
      var ticked = function (n) { var a = []; Array.prototype.forEach.call(f.querySelectorAll('input[name="' + n + '"]:checked'), function (c) { a.push(c.value); }); return a.join(', '); };
      var body = new URLSearchParams();
      body.set('name', name); body.set('email', email); body.set('interests', ticked('interests'));
      body.set('languages', ticked('languages')); body.set('level', ticked('level'));
      body.set('form', f.getAttribute('data-form') || ''); body.set('source', from || f.getAttribute('data-source') || location.pathname);
      body.set('website', f.elements.website ? f.elements.website.value : '');
      btn.disabled = true; msg.textContent = 'Sending…';
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
        f.reset(); msg.textContent = "Thanks, you're on the list.";
      }, function () {
        msg.textContent = "That didn't go through. Try again in a minute.";
      }).then(function () { btn.disabled = false; });
    });
  });
})();
