/* The MetaDevWorld planet in 3D: a pink planet with its cyan ring and lime door,
   floating behind the page. If the browser can't draw it, the flat logo stays. */
(() => {
  const slot = document.querySelector('.planet');
  if (!slot) return;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return;

  const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const PINK = hex('#ff4fa3'), CYAN = hex('#2fd6d0'), LIME = hex('#d4ff00'), INK = hex('#2a1030'), CREAM = hex('#fffafd');

  /* shapes */
  function sphere(r, lat, lon) {
    const p = [], n = [], idx = [];
    for (let i = 0; i <= lat; i++) {
      const th = i * Math.PI / lat;
      for (let j = 0; j <= lon; j++) {
        const ph = j * 2 * Math.PI / lon, x = Math.sin(th) * Math.cos(ph), y = Math.cos(th), z = Math.sin(th) * Math.sin(ph);
        p.push(x * r, y * r, z * r); n.push(x, y, z);
      }
    }
    for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
      const a = i * (lon + 1) + j, b = a + lon + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    return { p, n, idx };
  }
  function torus(R, r, seg, tube) {
    const p = [], n = [], idx = [];
    for (let i = 0; i <= seg; i++) {
      const u = i * 2 * Math.PI / seg;
      for (let j = 0; j <= tube; j++) {
        const v = j * 2 * Math.PI / tube, cx = Math.cos(u), cz = Math.sin(u);
        const nx = Math.cos(v) * cx, ny = Math.sin(v), nz = Math.cos(v) * cz;
        p.push((R + r * Math.cos(v)) * cx, r * Math.sin(v) * 0.55, (R + r * Math.cos(v)) * cz); n.push(nx, ny, nz);
      }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < tube; j++) {
      const a = i * (tube + 1) + j, b = a + tube + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    return { p, n, idx };
  }
  /* a rounded door: an arch-shaped slab standing out from the planet's surface */
  function door(w, h, d, seg) {
    const outline = [];
    outline.push([-w / 2, -h / 2]);
    outline.push([w / 2, -h / 2]);
    for (let i = 0; i <= seg; i++) { const a = i * Math.PI / seg; outline.push([Math.cos(a) * w / 2, h / 2 - w / 2 + Math.sin(a) * w / 2]); }
    const p = [], n = [], idx = [];
    const front = outline.length;
    outline.forEach(([x, y]) => { p.push(x, y, d); n.push(0, 0, 1); });
    outline.forEach(([x, y]) => { p.push(x, y, 0); n.push(0, 0, -1); });
    for (let i = 1; i < front - 1; i++) { idx.push(0, i, i + 1); idx.push(front, front + i + 1, front + i); }
    for (let i = 0; i < front; i++) {
      const [x0, y0] = outline[i], [x1, y1] = outline[(i + 1) % front], base = p.length / 3;
      const ex = y1 - y0, ey = -(x1 - x0), l = Math.hypot(ex, ey) || 1;
      [[x0, y0, d], [x1, y1, d], [x1, y1, 0], [x0, y0, 0]].forEach(v => { p.push(...v); n.push(ex / l, ey / l, 0); });
      idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
    }
    return { p, n, idx };
  }

  /* drawing */
  const vs = `attribute vec3 pos; attribute vec3 nor; uniform mat4 model, view; uniform float grow;
    varying vec3 vN; void main(){ vN = mat3(model) * nor; gl_Position = view * model * vec4(pos + nor * grow, 1.0); }`;
  const fs = `precision mediump float; varying vec3 vN; uniform vec3 color; uniform float plain;
    void main(){ if (plain > 0.5) { gl_FragColor = vec4(color, 1.0); return; }
      vec3 n = normalize(vN); float d = dot(n, normalize(vec3(-0.45, 0.6, 0.66)));
      vec3 c = d > 0.95 ? mix(color, vec3(1.0), 0.45) : d > 0.25 ? color : d > -0.25 ? color * 0.86 : color * 0.72;
      gl_FragColor = vec4(c, 1.0); }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const loc = n => gl.getUniformLocation(prog, n), aPos = gl.getAttribLocation(prog, 'pos'), aNor = gl.getAttribLocation(prog, 'nor');
  const U = { model: loc('model'), view: loc('view'), grow: loc('grow'), color: loc('color'), plain: loc('plain') };
  const upload = m => {
    const b = k => { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m[k]), gl.STATIC_DRAW); return buf; };
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW);
    return { p: b('p'), n: b('n'), ib, count: m.idx.length };
  };
  const planet = upload(sphere(1, 28, 40)), ring = upload(torus(1.62, 0.13, 72, 14));
  const frame = upload(door(0.5, 0.62, 0.08, 12)), inner = upload(door(0.32, 0.44, 0.1, 12));

  /* matrices (column-major) */
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const I = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const T = (x, y, z) => { const m = I(); m[12] = x; m[13] = y; m[14] = z; return m; };
  const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
  const RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
  const RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
  const persp = (f, asp, n, fr) => { const t = 1 / Math.tan(f / 2); return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0]; };

  function draw(mesh, model, color, outline) {
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.p); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.n); gl.vertexAttribPointer(aNor, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(aNor);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ib);
    gl.uniformMatrix4fv(U.model, false, model);
    /* ink outline: the shape drawn slightly bigger, inside out, in ink */
    gl.cullFace(gl.FRONT); gl.uniform1f(U.grow, outline); gl.uniform3fv(U.color, INK); gl.uniform1f(U.plain, 1);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
    gl.cullFace(gl.BACK); gl.uniform1f(U.grow, 0); gl.uniform3fv(U.color, color); gl.uniform1f(U.plain, 0);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  /* place the canvas behind the page, centred on the flat planet's spot */
  canvas.className = 'planet3d'; canvas.setAttribute('aria-hidden', 'true');
  slot.parentNode.insertBefore(canvas, slot);
  document.body.classList.add('has-3d');
  const mark = document.querySelector('.lockup');
  if (mark) mark.src = new URL('metadevworld-wordmark.svg', (document.currentScript && document.currentScript.src) || location.href).href;   /* found beside this file, wherever the page sits */
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function size() {
    canvas.style.top = (slot.offsetTop + slot.offsetHeight / 2 - canvas.offsetHeight / 2) + 'px';
    const dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function render(t) {
    const s = t / 1000;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    const view = mul(persp(0.62, canvas.width / canvas.height, 0.1, 50), T(0, 0, -7.2));
    gl.uniformMatrix4fv(U.view, false, view);
    const body = mul(T(0, Math.sin(s * 1.1) * 0.12, 0), mul(RZ(Math.sin(s * 0.7) * 0.06), RY(Math.sin(s * 0.45) * 0.55)));
    draw(planet, body, PINK, 0.045);
    const doorAt = mul(body, mul(RX(0.42), T(0, 0, 0.97)));
    draw(frame, doorAt, CREAM, 0.03);
    draw(inner, mul(doorAt, T(0, -0.05, 0.02)), LIME, 0.0);
    const tilt = mul(T(0, Math.sin(s * 1.1) * 0.12, 0), mul(RZ(-0.28 + Math.sin(s * 0.6) * 0.04), mul(RX(0.32), RY(s * 0.35))));
    draw(ring, tilt, CYAN, 0.035);
  }
  let raf = 0;
  const loop = t => { render(t); raf = requestAnimationFrame(loop); };
  function start() { cancelAnimationFrame(raf); size(); if (still.matches) render(0); else raf = requestAnimationFrame(loop); }
  addEventListener('resize', start);
  still.addEventListener?.('change', start);
  start();
})();
