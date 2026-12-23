/* MetaDevWorld hub: planet art in the Little World logo style.
   Thick ink outline, a darker crescent for shade, one soft highlight, lime and cyan sparkles.
   Plain functions that return SVG strings, so the page and the render check share one copy. */
var MDW_ART = (function () {
  var INK = '#2a1030', OL = 4.5;
  var so = 'stroke="' + INK + '" stroke-width="' + OL + '" stroke-linejoin="round" stroke-linecap="round"';
  var f = function (n) { return Math.round(n * 100) / 100; };

  function star(cx, cy, r, fill, cls) {
    var k = r * 0.28;
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' fill="' + fill + '" ' + so + ' d="M' + f(cx) + ' ' + f(cy - r) +
      ' Q' + f(cx + k) + ' ' + f(cy - k) + ' ' + f(cx + r) + ' ' + f(cy) + ' Q' + f(cx + k) + ' ' + f(cy + k) + ' ' + f(cx) + ' ' + f(cy + r) +
      ' Q' + f(cx - k) + ' ' + f(cy + k) + ' ' + f(cx - r) + ' ' + f(cy) + ' Q' + f(cx - k) + ' ' + f(cy - k) + ' ' + f(cx) + ' ' + f(cy - r) + 'Z"/>';
  }

  /* The body of a planet: fill, shade crescent, highlight, then the outline on top. */
  function body(r, c, inner) {
    var sh = 'M' + f(r) + ' 0 A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(-0.862 * r) + ' ' + f(0.5 * r) +
      ' A' + f(1.069 * r) + ' ' + f(1.069 * r) + ' 0 0 0 ' + f(0.828 * r) + ' ' + f(-0.586 * r) +
      ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(r) + ' 0Z';
    return '<circle r="' + f(r) + '" fill="' + c.base + '"/>' + (inner || '') +
      '<path d="' + sh + '" fill="' + c.shade + '"/>' +
      '<circle cx="' + f(-0.379 * r) + '" cy="' + f(-0.448 * r) + '" r="' + f(0.19 * r) + '" fill="' + c.hi + '"/>' +
      '<circle r="' + f(r) + '" fill="none" ' + so + '/>';
  }

  /* A ring drawn in two halves so the front half passes over the planet. */
  function ring(id, r, color, tilt) {
    var rx = f(1.52 * r), ry = f(0.43 * r), w = f(0.224 * r), dy = f(0.07 * r);
    var e = '<ellipse cy="' + dy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + INK + '" stroke-width="' + f(w + 2 * OL) + '"/>' +
      '<ellipse cy="' + dy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>';
    return {
      defs: '<clipPath id="' + id + '-front"><rect x="' + f(-2 * r) + '" y="' + dy + '" width="' + f(4 * r) + '" height="' + f(1.4 * r) + '"/></clipPath>',
      back: '<g transform="rotate(' + tilt + ')">' + e + '</g>',
      front: '<g transform="rotate(' + tilt + ')" clip-path="url(#' + id + '-front)">' + e + '</g>'
    };
  }

  /* Place something standing on the surface at angle a (degrees from the top). */
  function onTop(r, a, s, g) {
    var t = a * Math.PI / 180;
    return '<g transform="translate(' + f(r * Math.sin(t)) + ' ' + f(-r * Math.cos(t)) + ') rotate(' + a + ') scale(' + s + ')">' + g + '</g>';
  }

  var bits = {
    cottage: function (roof) {
      return '<rect x="-12" y="-22" width="24" height="28" rx="2" fill="#fffafd" ' + so + '/>' +
        '<path d="M-17-20 L0-38 L17-20Z" fill="' + roof + '" ' + so + '/>' +
        '<path d="M-4 6 V-5 A4 4 0 0 1 4-5 V6Z" fill="#d4ff00" ' + so + '/>' +
        '<rect x="4" y="-17" width="5" height="5" rx="1" fill="#f6ffcc"/>';
    },
    lantern: function () {
      return '<circle cy="-36" r="13" fill="#d4ff00" opacity=".35" class="glow"/>' +
        '<path d="M0 6 V-28" fill="none" ' + so + '/>' +
        '<rect x="-6" y="-43" width="12" height="13" rx="3" fill="#d4ff00" ' + so + '/>';
    },
    tree: function () {
      return '<path d="M0 6 V-14" fill="none" ' + so + '/>' +
        '<circle cy="-24" r="13" fill="#2fd6d0" ' + so + '/><circle cx="-4" cy="-28" r="4" fill="#c9fbf8"/>';
    },
    tent: function () {
      return '<path d="M-24 6 L0-30 L24 6Z" fill="#d4ff00" ' + so + '/>' +
        '<path d="M-7 6 L0-10 L7 6Z" fill="' + INK + '"/>' +
        '<path d="M0-30 L0-40 L10-36 L0-33" fill="#ff4fa3" ' + so + '/>';
    },
    fire: function () {
      return '<path d="M-14 6 L14-2 M-14-2 L14 6" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M-14 6 L14-2 M-14-2 L14 6" fill="none" stroke="#fffafd" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path class="flame" d="M0-4 C-12-10 -8-22 -2-32 C0-24 6-24 6-30 C14-20 12-8 0-4Z" fill="#ff4fa3" ' + so + '/>' +
        '<path d="M0-8 C-4-12 -3-17 0-21 C2-16 5-14 0-8Z" fill="#d4ff00"/>';
    },
    terminal: function () {
      return '<path d="M-30 6 L30 6 L24-4 L-24-4Z" fill="#fffafd" ' + so + '/>' +
        '<rect x="-24" y="-44" width="48" height="38" rx="5" fill="' + INK + '" ' + so + '/>' +
        '<text x="-16" y="-20" font-family="JetBrains Mono,ui-monospace,monospace" font-weight="700" font-size="15" fill="#2fd6d0">&gt;_</text>' +
        '<rect class="blink" x="-16" y="-15" width="20" height="4" rx="2" fill="#d4ff00"/>';
    },
    blocks: function () {
      return '<rect x="-30" y="-20" width="24" height="24" rx="4" fill="#2fd6d0" ' + so + '/>' +
        '<rect x="-4" y="-20" width="24" height="24" rx="4" fill="#ff4fa3" ' + so + '/>' +
        '<rect x="-17" y="-44" width="24" height="24" rx="4" fill="#d4ff00" ' + so + '/>' +
        '<path d="M-18-12 l3-3 3 3 -3 3Z M8-8 a4 4 0 1 1 0.1 0" fill="#fffafd"/>' +
        '<path d="M-5-38 l2 4 4 .5 -3 3 .8 4 -3.8-2 -3.8 2 .8-4 -3-3 4-.5Z" fill="#ff4fa3"/>' +
        '<path d="M22 4 L34-22 L46 4Z" fill="#ffc2de" ' + so + '/>';
    },
    bunny: function () {
      return '<path d="M-11-14 C-18-36 -14-50 -7-50 C0-50 0-34 -3-14Z" fill="#fffafd" ' + so + '/>' +
        '<path d="M3-14 C2-34 6-50 13-48 C20-46 18-32 9-12Z" fill="#fffafd" ' + so + '/>' +
        '<path d="M-8-20 C-11-34 -9-42 -7-42 C-4-42 -4-32 -5-20Z M6-20 C6-32 9-40 11-39 C14-38 12-30 8-19Z" fill="#ffc2de"/>' +
        '<ellipse cx="0" cy="2" rx="20" ry="17" fill="#fffafd" ' + so + '/>' +
        '<circle cx="-7" cy="0" r="2.6" fill="' + INK + '"/><circle cx="7" cy="0" r="2.6" fill="' + INK + '"/>' +
        '<path d="M-2 6 h4 l-2 2.5Z" fill="#ff4fa3"/><circle cx="-12" cy="7" r="3.5" fill="#ffc2de"/><circle cx="12" cy="7" r="3.5" fill="#ffc2de"/>';
    },
    rocket: function () {
      return '<path d="M0-30 C12-20 13 0 8 12 H-8 C-13 0 -12-20 0-30Z" fill="#fffafd" ' + so + '/>' +
        '<circle cy="-8" r="5.5" fill="#2fd6d0" ' + so + '/>' +
        '<path d="M-9 2 L-18 14 L-8 12Z M9 2 L18 14 L8 12Z" fill="#ff4fa3" ' + so + '/>' +
        '<path class="flame" d="M-5 13 C-5 22 0 28 0 28 C0 28 5 22 5 13Z" fill="#d4ff00" ' + so + '/>';
    },
    books: function () {
      return '<rect x="-26" y="-12" width="52" height="16" rx="3" fill="#2fd6d0" ' + so + '/>' +
        '<rect x="-21" y="-27" width="44" height="15" rx="3" fill="#ff4fa3" ' + so + '/>' +
        '<path d="M-18-8 H18 M-13-22 H17" stroke="#fffafd" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M10-27 V-17 L14-20 L18-17 V-27" fill="#d4ff00" ' + so + '/>' +
        '<path d="M-14-27 L0-38 L14-27 Z" fill="' + INK + '"/><path d="M-20-33 L0-41 L20-33 L0-27Z" fill="' + INK + '" ' + so + '/><path d="M14-31 V-22" stroke="#d4ff00" stroke-width="3" stroke-linecap="round"/>';
    },
    shop: function () {
      var sc = '';
      for (var i = 0; i < 4; i++) sc += '<path d="M' + (-28 + i * 14) + ' -26 h14 v6 a7 7 0 0 1 -14 0Z" fill="' + (i % 2 ? '#fffafd' : '#ff4fa3') + '" ' + so + '/>';
      return '<rect x="-24" y="-20" width="48" height="26" rx="2" fill="#fffafd" ' + so + '/>' +
        '<rect x="-14" y="-12" width="12" height="18" rx="2" fill="#2fd6d0" ' + so + '/>' +
        '<circle cx="11" cy="-6" r="6" fill="#d4ff00" ' + so + '/>' +
        '<path d="M-30-26 L-24-40 H24 L30-26Z" fill="#ff4fa3" ' + so + '/>' + sc;
    }
  };

  /* Each planet's own look. Colours are the logo's four: pink, cyan, lime and ink, with their tints. */
  var looks = {
    home: { base: '#ff4fa3', shade: '#e8338b', hi: '#ffc2de', ring: '#2fd6d0', tilt: -16 },
    brightloom: { base: '#d4ff00', shade: '#afd600', hi: '#f6ffcc', ring: null },
    sparkle: { base: '#ffb3dc', shade: '#ff86c4', hi: '#ffe8f4', ring: '#d4ff00', tilt: 14 },
    ffccbc: { base: '#2fd6d0', shade: '#1db6b0', hi: '#c9fbf8', ring: null },
    fdio: { base: '#fffafd', shade: '#ffd6ea', hi: '#ffffff', ring: null },
    kk: { base: '#b9f3ef', shade: '#86e3dd', hi: '#ecfffd', ring: null },
    fashion: { base: '#ffb3dc', shade: '#ff86c4', hi: '#ffe8f4', ring: '#d4ff00', art: true },
    tykes: { base: '#fffafd', shade: '#2a103022', hi: '#ffffff', ring: null },
    news: { base: '#d4ff00', shade: '#afd600', hi: '#f6ffcc', ring: null },
    media: { base: '#ff4fa3', shade: '#e8338b', hi: '#ffc2de', ring: null }
  };
  /* Media: the "On air" concept she picked Dec 23, a little retro TV sitting on top (drawn for a planet of radius 62).
     The other two concepts (Mic check, Film reel) are kept as alternates outside the site. */
  function tv() {
    return '<rect x="-34" y="-26" width="68" height="52" rx="10" fill="' + INK + '" transform="translate(4 5)"/>' +
      '<rect x="-34" y="-26" width="68" height="52" rx="10" fill="#fffafd" ' + so + '/>' +
      '<rect x="-26" y="-18" width="44" height="36" rx="6" fill="#2fd6d0" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M-10 -8 L8 0 L-10 8Z" fill="#ff4fa3" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="27" cy="-8" r="3.5" fill="#ff4fa3"/><circle cx="27" cy="4" r="3.5" fill="#d4ff00" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M-14 -26 L-24 -42 M14 -26 L24 -42" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="-24" cy="-43" r="4" fill="#d4ff00" stroke="' + INK + '" stroke-width="3"/><circle cx="24" cy="-43" r="4" fill="#ff4fa3" stroke="' + INK + '" stroke-width="3"/>';
  }
  /* Patch Notes: the pink satellite from the approved concept (drawn for a planet of radius 70). */
  function satellite() {
    return '<path d="M-26 -30 A40 40 0 0 1 26 -30" fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-15 -19 A24 24 0 0 1 15 -19" fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-46" y="-8" width="26" height="18" rx="3" fill="#2fd6d0" ' + so + '/><rect x="20" y="-8" width="26" height="18" rx="3" fill="#2fd6d0" ' + so + '/>' +
      '<path d="M-20 1 H-12 M12 1 H20" stroke="' + INK + '" stroke-width="4.5"/>' +
      '<rect x="-12" y="-12" width="24" height="26" rx="6" fill="#ff4fa3" ' + so + '/>' +
      '<path d="M0 -12 V-20" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cy="-22" r="4" fill="#fffafd" stroke="' + INK + '" stroke-width="3"/><circle cy="1" r="4" fill="#fffafd"/>';
  }

  var ICONS = (typeof MDW_ICONS !== 'undefined') ? MDW_ICONS : (typeof require === 'function' ? require('./icons.gen.js') : {});
  var uid = 0;
  /* An approved icon, scaled so 58 units in its art become `size`. */
  function icon(name, size, key) {
    return '<g transform="scale(' + f(size / 58) + ')">' + String(ICONS[name] || '').replace(/__K__/g, key) + '</g>';
  }

  function planet(id, r, opts) {
    opts = opts || {};
    if (id === 'fashion') {
      var k = (opts.key || '') + '-f' + (uid++);
      var sv = icon('fashionPlanet', r, k), ex = '';
      if (!opts.small) {
        ex = '<g class="orbit"><g transform="translate(' + f(-r * 1.55) + ' ' + f(-r * 0.95) + ') rotate(-12)">' + icon('jacket', r * 0.64, k + 'j') + '</g></g>' +
          '<g class="orbit slow"><g transform="translate(' + f(r * 1.7) + ' ' + f(r * 0.15) + ') rotate(16)">' + icon('lipstick', r * 0.56, k + 'l') + '</g></g>';
      }
      return { defs: '', svg: sv + ex };
    }
    var c = looks[id], defs = '', back = '', front = '', inner = '', top = '', mid = '', extra = '';
    if (c.ring) { var rg = ring('rg-' + id + (opts.key || ''), r, c.ring, c.tilt); defs += rg.defs; back = rg.back; front = rg.front; }
    if (id !== 'home' && id !== 'sparkle' && id !== 'tykes') {
      inner += '<g fill="' + c.shade + '" opacity=".75"><circle cx="' + f(0.38 * r) + '" cy="' + f(0.12 * r) + '" r="' + f(0.13 * r) + '"/><circle cx="' + f(-0.3 * r) + '" cy="' + f(0.42 * r) + '" r="' + f(0.09 * r) + '"/><circle cx="' + f(0.08 * r) + '" cy="' + f(0.52 * r) + '" r="' + f(0.06 * r) + '"/><circle cx="' + f(-0.55 * r) + '" cy="' + f(0.05 * r) + '" r="' + f(0.06 * r) + '"/></g>';
    }
    if (id === 'home') {
      mid = '<path d="' + 'M' + f(-0.293 * r) + ' ' + f(0.517 * r) + ' V' + f(0.138 * r) + ' A' + f(0.293 * r) + ' ' + f(0.293 * r) + ' 0 0 1 ' + f(0.293 * r) + ' ' + f(0.138 * r) + ' V' + f(0.517 * r) + 'Z" fill="#fffafd" ' + so + '/>' +
        '<path d="' + 'M' + f(-0.172 * r) + ' ' + f(0.517 * r) + ' V' + f(0.155 * r) + ' A' + f(0.172 * r) + ' ' + f(0.172 * r) + ' 0 0 1 ' + f(0.172 * r) + ' ' + f(0.155 * r) + ' V' + f(0.517 * r) + 'Z" fill="#d4ff00"/>';
    }
    if (id === 'brightloom') {
      var s = r / 58 * 1.25;
      top = onTop(r, -34, s, bits.tree()) + onTop(r, -12, s, bits.cottage('#2fd6d0')) + onTop(r, 14, s * 0.9, bits.lantern()) + onTop(r, 34, s * 0.85, bits.cottage('#ff4fa3'));
    }
    if (id === 'sparkle') {
      defs += '<clipPath id="cp-sp' + (opts.key || '') + '"><circle r="' + f(r) + '"/></clipPath>';
      var z = 'M' + f(-r) + ' ' + f(-0.05 * r);
      for (var i = 0; i < 8; i++) z += ' L' + f(-r + (i + 0.5) * r / 4) + ' ' + f((i % 2 ? -0.05 : -0.25) * r);
      z += ' L' + f(r) + ' ' + f(-0.05 * r);
      inner = '<g clip-path="url(#cp-sp' + (opts.key || '') + ')"><path d="' + z + '" fill="none" stroke="#2fd6d0" stroke-width="' + f(0.16 * r) + '" stroke-linejoin="round"/>' +
        '<circle cx="' + f(-0.5 * r) + '" cy="' + f(0.35 * r) + '" r="' + f(0.07 * r) + '" fill="#d4ff00"/><circle cx="' + f(0.1 * r) + '" cy="' + f(0.5 * r) + '" r="' + f(0.06 * r) + '" fill="#fffafd"/><circle cx="' + f(0.45 * r) + '" cy="' + f(0.25 * r) + '" r="' + f(0.07 * r) + '" fill="#d4ff00"/></g>';
      if (!opts.small) {
        extra = '<g class="orbit"><g transform="translate(' + f(r * 1.55) + ' ' + f(-r * 0.75) + ') rotate(18)">' +
          '<path d="M5-16 V-26" fill="none" ' + so + '/><circle cx="5" cy="-27" r="3" fill="#d4ff00" ' + so + '/>' +
          '<rect x="-9" y="-16" width="18" height="30" rx="5" fill="#2fd6d0" ' + so + '/>' +
          '<rect x="-5" y="-11" width="10" height="9" rx="2" fill="#d4ff00"/>' +
          '<path d="M-4 3 h8 M-4 8 h8" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/></g></g>';
      }
    }
    if (id === 'ffccbc') {
      var s2 = r / 52;
      top = onTop(r, -20, s2, bits.tent()) + onTop(r, 24, s2 * 0.9, bits.fire());
    }
    if (id === 'tykes') {
      var ck = 'cp-ty' + (opts.key || '') + (uid++);
      defs += '<clipPath id="' + ck + '"><circle r="' + f(r) + '"/></clipPath>';
      inner = '<g clip-path="url(#' + ck + ')">' +
        '<rect x="' + f(-r) + '" y="' + f(-r) + '" width="' + f(2 * r) + '" height="' + f(0.62 * r) + '" fill="#ffc2de"/>' +
        '<rect x="' + f(-r) + '" y="' + f(-0.38 * r) + '" width="' + f(2 * r) + '" height="' + f(0.5 * r) + '" fill="#b9f3ef"/>' +
        '<rect x="' + f(-r) + '" y="' + f(0.12 * r) + '" width="' + f(2 * r) + '" height="' + f(0.46 * r) + '" fill="#efff99"/>' +
        '<g fill="#fffafd"><circle cx="' + f(-0.45 * r) + '" cy="' + f(-0.62 * r) + '" r="' + f(0.07 * r) + '"/><circle cx="' + f(0.3 * r) + '" cy="' + f(-0.7 * r) + '" r="' + f(0.06 * r) + '"/><circle cx="' + f(0.55 * r) + '" cy="' + f(-0.12 * r) + '" r="' + f(0.07 * r) + '"/><circle cx="' + f(-0.6 * r) + '" cy="' + f(0.32 * r) + '" r="' + f(0.07 * r) + '"/><circle cx="' + f(0.1 * r) + '" cy="' + f(0.36 * r) + '" r="' + f(0.06 * r) + '"/></g></g>';
      var s5 = r / 52;
      top = onTop(r, -8, s5, bits.blocks());
      if (!opts.small) {
        extra = '<g class="orbit"><g transform="translate(' + f(-r * 1.55) + ' ' + f(-r * 0.75) + ') rotate(-10) scale(' + f(s5 * 0.95) + ')">' + bits.bunny() + '</g></g>' +
          '<g class="orbit slow"><g transform="translate(' + f(r * 1.6) + ' ' + f(r * 0.1) + ') rotate(24) scale(' + f(s5 * 0.95) + ')">' + bits.rocket() + '</g></g>';
      }
    }
    if (id === 'fdio') {
      var s3 = r / 52;
      top = onTop(r, 0, s3 * 1.05, bits.books());
      if (!opts.small) extra = '<g class="orbit slow"><g transform="translate(' + f(-r * 1.45) + ' ' + f(r * 0.35) + ') rotate(-10) scale(' + f(s3 * 0.62) + ')">' + bits.terminal() + '</g></g>';
    }
    if (id === 'kk') {
      var s4 = r / 48;
      top = onTop(r, 0, s4, bits.shop()) + (opts.small ? '' : '<path class="twinkle" transform="translate(' + f(r * 0.95) + ' ' + f(-r * 0.95) + ') rotate(-12)" d="M0 8 C-14-2 -8-14 0-7 C8-14 14-2 0 8Z" fill="#ff4fa3" ' + so + '/>');
    }
    if (id === 'media') {
      var k6 = r / 62;
      extra += '<g transform="translate(' + f(0.1 * r) + ' ' + f(-1.26 * r) + ') rotate(-6) scale(' + f(k6) + ')">' + tv() + '</g>';
    }
    if (id === 'news') {
      var k7 = r / 70;
      extra += '<g transform="translate(' + f(0.83 * r) + ' ' + f(-0.8 * r) + ') rotate(-30) scale(' + f(k7) + ')">' + satellite() + '</g>';
    }
    return { defs: defs, svg: back + body(r, c, inner) + mid + front + top + extra };
  }

  /* A small standalone planet for cards and the project sheet. */
  function thumb(id, size) {
    var r = id === 'home' || looks[id].ring ? 30 : 34, key = '-t' + Math.random().toString(36).slice(2, 7);
    var p = planet(id, r, { small: true, key: key });
    return '<svg class="thumb" viewBox="-60 -62 120 112" width="' + size + '" height="' + f(size * 112 / 120) + '" aria-hidden="true"><defs>' + p.defs + '</defs>' + p.svg + '</svg>';
  }


  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); };

  /* The universe map: the home planet in the middle, each project a planet around it. */
  function map(P, lay) {
    lay = lay || {};
    P = P.map(function (p) { var o = {}; for (var k in p) o[k] = p[k]; var L = lay[p.id]; if (L) { o.x = L[0]; o.y = L[1]; o.r = L[2]; } return o; });
    var fs = lay.fs || 25;
    var defs = '', out = '';
    var home = P.filter(function (p) { return p.id === 'home'; })[0];
    // warp lanes from home to each planet
    out += '<g class="lanes" fill="none" stroke-width="4" stroke-dasharray="1 13" stroke-linecap="round">';
    P.forEach(function (p) {
      if (p.id === 'home') return;
      var mx = (home.x + p.x) / 2, my = (home.y + p.y) / 2 + (p.y < home.y ? -30 : 30);
      out += '<path d="M' + home.x + ' ' + home.y + ' Q' + f(mx) + ' ' + f(my) + ' ' + p.x + ' ' + p.y + '"/>';
    });
    out += '</g>';
    // sparkles and dust
    var sp = lay.sp || [[70, 60, 12, '#d4ff00'], [360, 70, 9, '#2fd6d0'], [610, 48, 11, '#d4ff00'], [945, 80, 10, '#ff4fa3'], [40, 300, 9, '#2fd6d0'], [965, 290, 11, '#d4ff00'], [140, 690, 9, '#ff4fa3'], [905, 700, 10, '#2fd6d0'], [395, 330, 7, '#d4ff00'], [640, 215, 7, '#2fd6d0'], [640, 760, 8, '#d4ff00']];
    out += '<g class="sparks">' + sp.map(function (a, i) { return star(a[0], a[1], a[2], a[3], 'tw tw' + (i % 3)); }).join('') + '</g>';
    var dots = lay.dots || [[150, 110], [420, 150], [900, 250], [60, 560], [950, 560], [560, 120], [270, 320], [720, 330], [420, 740], [110, 250], [705, 80], [880, 760]];
    out += '<g class="dust">' + dots.map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="3"/>'; }).join('') + '</g>';
    var cls = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    P.forEach(function (p, i) {
      var pl = planet(p.id, p.r, { key: '-m' });
      defs += pl.defs;
      var ly = p.r + (p.id === 'home' || looks[p.id].ring ? 40 : 34);
      out += '<g class="pl ' + cls[i % 8] + '" data-id="' + p.id + '" tabindex="0" role="button" aria-label="' + esc(p.aria || ('Open ' + p.name)) + '">' +
        '<g transform="translate(' + p.x + ' ' + p.y + ')">' +
        '<circle class="hit" r="' + f(p.r + 46) + '" cy="10"/>' +
        '<g class="bob">' + pl.svg + '</g>' +
        '<text class="lab" y="' + ly + '" text-anchor="middle" font-family="Fredoka, Nunito, system-ui, sans-serif" font-weight="600" font-size="' + fs + '" fill="#fff" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round" paint-order="stroke">' + esc(p.short || p.name) + '</text>' +
        (p.stat ? '<g class="pill" transform="translate(0 ' + (ly + 24) + ')"><rect x="-64" y="-13" width="128" height="24" rx="12" fill="' + p.pill + '" stroke="' + INK + '" stroke-width="2.5"/><text class="tagl" y="4" text-anchor="middle">' + esc(p.stat) + '</text></g>' : '') +
        '</g></g>';
    });
    return { defs: defs, svg: out };
  }

  return { star: star, planet: planet, thumb: thumb, map: map, looks: looks, INK: INK };
})();
if (typeof module !== 'undefined') module.exports = MDW_ART;
