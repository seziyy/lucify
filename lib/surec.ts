// @ts-nocheck
/* Süreç section: the reference code from docs/LUCIFY-SUREC.md, unchanged. Import only on the client, inside an effect. */
(function () {
  'use strict';
  // How a project is made. The steps are one sequence, so they are numbered. flow: a diagram in FLOW.
  var STEPS = [
    { id: 'literatur', flow: 'read', name: { tr: 'Literatür taraması', en: 'Literature review' }, title: { tr: ['Önce ne yapılmış,', 'ona bakıyoruz.'], en: ['First we look at', 'what exists.'] },
      text: { tr: 'Makaleleri, açık kaynak repoları ve benzer projeleri tarıyoruz. Neyin çözüldüğünü, neyin eksik kaldığını görünce yapacağımız iş netleşiyor.', en: 'We go through papers, open-source repos and similar projects. Once we see what is solved and what is missing, the work becomes clear.' },
      out: { tr: ['1 soru', 'net ve cevabı aranabilir'], en: ['1 question', 'clear enough to answer'] }, note: { tr: 'örnek: MIV Blockspace · Category Labs’ın spam MEV makalesi', en: 'example: MIV Blockspace · Category Labs’ spam MEV paper' },
      fig: { tr: ['Tarama', 'Makale · repo · proje', 'tek soruya iniyor'], en: ['Review', 'Paper · repo · project', 'down to one question'] }, words: { tr: ['Makaleler', 'Repolar', 'Projeler', 'Soru'], en: ['Papers', 'Repos', 'Projects', 'Question'] } },
    { id: 'development', flow: 'build', name: { tr: 'Development', en: 'Development' }, title: { tr: ['Küçük parçalarla', 'kuruyoruz.'], en: ['We build it', 'in small parts.'] },
      text: { tr: 'İşi parçalara bölüyoruz ve her parçayı tek tek deniyoruz. Çalışan parça yerine oturuyor, bozulan geri dönüp düzeliyor.', en: 'We split the work into parts and test each one. A part that works goes into place, a part that breaks goes back to be fixed.' },
      out: { tr: ['1 demo', 'çalışan ilk sürüm'], en: ['1 demo', 'a first version that works'] }, note: { tr: 'örnek: tespit hattı · SpamOracle · API · panel', en: 'example: detection pipeline · SpamOracle · API · dashboard' },
      fig: { tr: ['Kurulum', 'Parça · test', 'bozulan geri dönüyor'], en: ['Assembly', 'Part · test', 'broken parts go back'] }, words: { tr: ['Kontrat', 'API', 'Arayüz', 'Test', 'Demo', 'Düzelt'], en: ['Contract', 'API', 'Interface', 'Test', 'Demo', 'Fix'] } },
    { id: 'branding', flow: 'brand', name: { tr: 'Branding', en: 'Branding' }, title: { tr: ['Herkesin anlayacağı', 'hale getiriyoruz.'], en: ['We make it', 'easy to understand.'] },
      text: { tr: 'Projeye isim, renk ve görsel bir dil veriyoruz. Ne işe yaradığı ilk bakışta anlaşılsın istiyoruz.', en: 'We give the project a name, colors and a visual language. What it does should be clear at first sight.' },
      out: { tr: ['1 dil', 'isim, renk ve demo aynı'], en: ['1 language', 'for name, color and demo'] }, note: { tr: 'örnek: bu sitede blok rengi, kimin yaptığını söylüyor', en: 'example: on this site a block’s color says who made it' },
      fig: { tr: ['Kimlik', 'Tek proje', 'her yerde aynı dil'], en: ['Identity', 'One project', 'same language everywhere'] }, words: { tr: ['Proje', 'İsim', 'Renk', 'Demo'], en: ['Project', 'Name', 'Color', 'Demo'] } }
  ];
  var T = {
    tr: { process: 'Süreç', prA: 'Süreç.', prB: 'Bir fikri nasıl projeye çeviriyoruz.', one: 'Tek proje', illus: 'temsili', fig: 'Şekil' },
    en: { process: 'Process', prA: 'Process.', prB: 'How we turn an idea into a project.', one: 'One project', illus: 'illustrative', fig: 'Fig' }
  };
  var COL = { bg: '#0c0a10', panel: '#16131c', white: '#e6e3ec', grey: '#8f8a99', dim: '#4b4558', hale: '#b9a5f2', omer: '#6d3fe0' };
  function mix(a, b, k) {
    var r = '#'; for (var i = 1; i < 7; i += 2) { var x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16); r += ('0' + Math.round(x + (y - x) * k).toString(16)).slice(-2); } return r;
  }
  var FONT = '"Spline Sans Mono", ui-monospace, monospace';
  function ease(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
  function near(x, c, r) { return Math.max(0, 1 - Math.abs(x - c) / r); }
  /* Flow diagrams for the process steps: flat isometric blocks, curved paths, small blocks travelling on them.
     Drawn on a 560 x 300 sheet that scales to the panel; words keep their size. */
  function up(s, l) { return s.toLocaleUpperCase(l === 'tr' ? 'tr' : 'en'); } // never CSS: it breaks Turkish i
  function Sheet(ctx, w, h, l, left) {
    var S = Math.min(w / 560, h / 300), ox = (w - 560 * S) / 2 + (left && w < 440 ? 14 : 0), oy = (h - 300 * S) / 2, R = .577, small = w < 440;
    function X(x) { return ox + x * S; } function Y(y) { return oy + y * S; }
    function poly(q, fill, c, lw) { ctx.beginPath(); q.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (c) { ctx.strokeStyle = c; ctx.lineWidth = lw || 1.1; ctx.stroke(); } }
    var me = {
      box: function (x, y, a, d, o) { // x, y: middle of the top face; a: half its width; d: height
        o = o || {}; var k = o.k == null ? 1 : o.k, b = a * R, c = o.c || COL.white, s = o.solid, A = s === 'both' ? COL.hale : s, B = s === 'both' ? COL.omer : s;
        function f(col, sh) { return s ? mix(COL.panel, mix(col, COL.bg, sh), k) : COL.panel; } ctx.setLineDash(o.dash ? [4, 4] : []); if (o.open) { f = function () { return null; }; }
        poly([[x - a, y], [x, y + b], [x, y + b + d], [x - a, y + d]], f(A, .26), c); poly([[x + a, y], [x, y + b], [x, y + b + d], [x + a, y + d]], f(B, s === 'both' ? .12 : .5), c);
        poly([[x - a, y], [x, y - b], [x + a, y], [x, y + b]], f(A, 0), null); if (s === 'both' && !o.open) poly([[x, y - b], [x + a, y], [x, y + b]], f(COL.omer, 0), null); poly([[x - a, y], [x, y - b], [x + a, y], [x, y + b]], null, c); ctx.setLineDash([]);
      },
      // a point on a face that lies flat: u, v from -1 to 1
      at: function (x, y, a, u, v) { return [x + (u - v) * a / 2, y + (u + v) * a * R / 2]; },
      flat: function (x, y, a, u0, v0, u1, v1, fill, c) { poly([me.at(x, y, a, u0, v0), me.at(x, y, a, u1, v0), me.at(x, y, a, u1, v1), me.at(x, y, a, u0, v1)], fill, c); },
      curve: function (p, o) { o = o || {}; ctx.beginPath(); ctx.moveTo(X(p[0][0]), Y(p[0][1])); ctx.bezierCurveTo(X(p[1][0]), Y(p[1][1]), X(p[2][0]), Y(p[2][1]), X(p[3][0]), Y(p[3][1])); ctx.strokeStyle = o.c || COL.dim; ctx.lineWidth = 1.1; ctx.setLineDash(o.dash ? [4, 4] : []); ctx.stroke(); ctx.setLineDash([]); },
      on: function (p, u) { var v = 1 - u; return [0, 1].map(function (i) { return v * v * v * p[0][i] + 3 * v * v * u * p[1][i] + 3 * v * u * u * p[2][i] + u * u * u * p[3][i]; }); },
      rule: function (x, y0, y1, c) { ctx.beginPath(); ctx.moveTo(X(x), Y(y0)); ctx.lineTo(X(x), Y(y1)); ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.stroke(); },
      dot: function (x, y, c) { ctx.beginPath(); ctx.arc(X(x), Y(y), 3, 0, 7); ctx.fillStyle = c; ctx.fill(); },
      word: function (s, x, y, c, al) { ctx.font = (small ? 11 : 12) + 'px ' + FONT; ctx.textAlign = al || 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = small ? '0px' : '.6px'; ctx.fillStyle = c || COL.grey; ctx.fillText(up(s, l), X(x), Y(y)); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; }
    };
    return me;
  }
  function through(a, b) { return [a, [a[0] + (b[0] - a[0]) * .5, a[1]], [a[0] + (b[0] - a[0]) * .5, b[1]], b]; }
  var FLOW = {
    read: function (g, t, W) { // three kinds of sources run into one question
      var Q = [432, 128], k = (t / 8) % 1, got = 0, ys = [52, 142, 232];
      var ps = ys.map(function (y) { return through([176, y + 6], [Q[0] - 50, Q[1] + 24]); }); ps.forEach(function (p) { g.curve(p); });
      ys.forEach(function (y, i) {
        for (var j = [3, 4, 2][i]; j >= 0; j--) g.box(138 + (j % 2 ? 2 : -1), y + j * 7, 36, 4, { c: j ? COL.grey : COL.white });
        if (i === 0) [-.5, -.1, .3].forEach(function (v, n) { g.flat(138 - 1, y, 36, -.6, v, n === 2 ? .1 : .6, v + .12, COL.white); });
        if (i === 1) { g.flat(137, y, 36, -.6, -.6, -.1, -.1, null, COL.white); g.flat(137, y, 36, .1, .1, .6, .6, null, COL.white); g.flat(137, y, 36, -.35, .1, -.1, .6, null, COL.grey); }
        if (i === 2) { g.flat(137, y, 36, -.6, -.6, .6, -.2, COL.white); g.flat(137, y, 36, -.6, 0, .6, .6, null, COL.white); }
        g.word(W[i], 90, y + 10, COL.white, 'right');
        for (var n = 0; n < 2; n++) { var u = (k * 1 + i * .17 + n * .5) % 1; if (u < .97) { var q = g.on(ps[i], u); g.box(q[0], q[1] - 5, 8, 9, { c: COL.white, solid: u > .55 ? (i === 1 ? COL.omer : COL.hale) : null, k: ease((u - .55) * 4) }); } }
      });
      got = .55 + .45 * Math.sin(t * 1.3); g.box(Q[0], Q[1], 50, 46, { solid: 'both', k: .45 + .4 * got }); g.box(Q[0], Q[1] - 18, 66, 80, { open: 1, dash: 1, c: COL.grey });
      g.word(W[3], Q[0], 254, COL.white);
    },
    build: function (g, t, W) { // each part passes a test; one fails, goes back and returns
      var D = [446, 120], k = (t / 9) % 1, ys = [232, 142, 52], gate = 284, col = ['hale', 'omer', 'both'];
      var ins = ys.map(function (y) { return through([160, y + 12], [gate, y + 12]); }), outs = ys.map(function (y, i) { return through([gate, y + 12], [D[0] - 56, 178 - i * 22]); });
      ins.concat(outs).forEach(function (p) { g.curve(p); });
      var back = [[gate, 154], [gate - 20, 196], [184, 200], [160, 168]]; g.curve(back, { dash: 1, c: COL.grey });
      var done = [0, 0, 0];
      ys.forEach(function (y, i) {
        var c = i === 2 ? 'both' : COL[col[i]], s = [.0, .12, .2][i], ok, pos, lit = 0;
        g.box(122, y, 36, 14, { c: COL.white }); if (i === 0) { g.flat(122, y, 36, -.45, -.45, .45, .45, null, COL.grey); g.flat(122, y, 36, -.15, -.15, .15, .15, COL.white); } if (i === 1) [-.5, -.1, .3].forEach(function (v) { g.flat(122, y, 36, -.55, v, .55, v + .16, null, COL.grey); }); if (i === 2) { g.flat(122, y, 36, -.6, -.6, .6, -.25, COL.white); g.flat(122, y, 36, -.6, -.05, -.05, .6, null, COL.grey); g.flat(122, y, 36, .15, -.05, .6, .6, null, COL.grey); }
        g.word(W[i], 76, y + 12, COL.white, 'right');
        var a, b; // the middle part breaks once
        if (i === 1) { a = (k - s) / .14; b = (k - s - .3) / .14; if (a > 0 && a < 1) pos = g.on(ins[1], a); else if ((k - s - .14) / .16 > 0 && (k - s - .14) / .16 < 1) pos = g.on(back, (k - s - .14) / .16); else if (b > 0 && b < 1) pos = g.on(ins[1], b); ok = (k - s - .44) / .14; }
        else { a = (k - s) / .16; if (a > 0 && a < 1) pos = g.on(ins[i], a); ok = (k - s - .16) / .16; }
        if (ok > 0 && ok < 1) { pos = g.on(outs[i], ok); lit = 1; } done[i] = ease((ok - 1) * 6) * (1 - ease((k - .95) * 20));
        var pass = ok > -.15 && ok < 1.2, fail = i === 1 && k - s > .13 && k - s < .3, gc = pass ? (i === 1 ? COL.omer : COL.hale) : fail ? COL.grey : COL.white;
        g.rule(gate, y - 18, y + 40, fail ? COL.grey : COL.white); g.dot(gate, y - 18, gc); g.dot(gate, y + 11, gc);
        if (pos) g.box(pos[0], pos[1] - 5, 8, 9, { c: COL.white, solid: lit ? c : null });
      });
      g.word(W[3], gate, 24, COL.grey); g.word(W[5], 226, 216, COL.grey);
      [0, 1, 2].forEach(function (i) { var y = 160 - i * 30, a = 54 - i * 5; g.box(D[0], y, a, 20, { c: done[i] > .1 ? COL.white : COL.dim, solid: i === 2 ? 'both' : COL[col[i]], k: done[i] }); });
      g.word(W[4], D[0], 254, COL.white);
    },
    brand: function (g, t, W) { // one project speaks the same language in three places
      var P0 = [116, 124], k = (t / 8) % 1, ys = [52, 142, 232], x = 424;
      var ps = ys.map(function (y) { return through([P0[0] + 48, P0[1] + 26], [x - 40, y + 8]); }); ps.forEach(function (p) { g.curve(p); });
      ps.forEach(function (p, i) { for (var n = 0; n < 2; n++) { var u = (k + i * .17 + n * .5) % 1; if (u > .04) { var q = g.on(p, u); g.box(q[0], q[1] - 5, 8, 9, { c: COL.white, solid: 'both' }); } } });
      g.box(P0[0], P0[1], 48, 48, { solid: 'both' }); g.word(W[0], P0[0], 248, COL.white);
      ys.forEach(function (y, i) {
        var hit = Math.max(near((k + i * .17) % 1, 1, .16), near((k + i * .17 + .5) % 1, 1, .16), near((k + i * .17) % 1, 0, .12), near((k + i * .17 + .5) % 1, 0, .12)), c = COL.white;
        if (i === 1) [COL.hale, COL.omer, COL.white].forEach(function (col, j) { g.box(x - 22 + j * 22, y - 12 + j * 12 - j * 6, 17, 12 + j * 7, { c: c, solid: col, k: .55 + .45 * hit }); });
        else g.box(x, y, 38, 12, { c: c });
        if (i === 0) { g.flat(x, y, 38, -.6, -.5, .35, -.2, COL.white); g.flat(x, y, 38, -.6, .05, .6, .2, COL.grey); g.flat(x, y, 38, -.6, .4, .1, .55, COL.grey); }
        if (i === 2) { g.flat(x, y, 38, -.7, -.7, .7, .7, null, COL.grey); g.flat(x, y, 38, -.7, -.7, .7, -.4, hit > .2 ? COL.hale : COL.white); g.flat(x, y, 38, -.5, -.15, 0, .5, hit > .2 ? COL.omer : null, COL.white); }
        g.word(W[i + 1], x + 52, y + 10, COL.white, 'left');
      });
    }
  };
  function mountFlow(c) {
    var l = c.closest('[lang]').lang;
    View(c, function (ctx, w, h, t, v) { var s = STEPS[+c.dataset.flow]; FLOW[s.flow](Sheet(ctx, w, h, l, s.flow !== 'brand'), t + 2.6, s.words[l]); }, {});
  }
  /* View: one canvas. Draws only while it is on screen; dragging turns it. */
  var views = [], still = false, raf = 0, t0 = performance.now(), held = 0, rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  function calm() { return still || rm.matches; }
  function clock() { return calm() ? held : (held = (performance.now() - t0) / 1000); }
  function tick() { raf = 0; var any = false; views = views.filter(function (v) { return v.c.isConnected || !v.seen; }); views.forEach(function (v) { if (v.on) { v.draw(); any = any || !calm() || v.busy; } }); if (any) raf = requestAnimationFrame(tick); }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }
  rm.addEventListener('change', function () { t0 = performance.now() - held * 1000; wake(); });
  function View(c, draw, o) {
    var v = { c: c, on: false, turn: 0, busy: false, seen: false }, ctx = c.getContext('2d'), w = 0, h = 0, vel = 0, drag = null, moved = 0;
    function size() { var r = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
    v.draw = function () { if (!w) size(); if (!drag) { v.turn += vel; vel *= .93; } if (!o.busy) v.busy = Math.abs(vel) > .0004 || !!drag; ctx.clearRect(0, 0, w, h); draw(ctx, w, h, clock(), v); };
    new ResizeObserver(function () { size(); v.draw(); }).observe(c);
    new IntersectionObserver(function (e) { v.on = e[e.length - 1].isIntersecting; v.seen = true; if (v.on) wake(); }, { rootMargin: '80px' }).observe(c);
    c.addEventListener('pointerdown', function (e) { drag = e.clientX; moved = 0; c.setPointerCapture(e.pointerId); wake(); });
    c.addEventListener('pointermove', function (e) { if (drag === null) { if (o.move) o.move(e, v); return; } var d = (e.clientX - drag) / 160; moved += Math.abs(e.clientX - drag); drag = e.clientX; v.turn += d; vel = calm() ? 0 : d * .6; wake(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function (e) { if (n === 'pointerup' && moved < 6 && drag !== null && o.press) o.press(e, v); drag = null; wake(); }); });
    views.push(v); return v;
  }
  function steps(l) { // the left side and the rail stay put while the steps scroll past
    var t = T[l], N = STEPS.length; function two(n) { return (n < 10 ? '0' : '') + n; }
    return '<section class="process" id="surec"><div class="w"><div class="sec-h"><h2><span>' + t.prA + '</span><span class="mut">' + t.prB + '</span></h2></div><div class="flow"><div class="stick"><p class="lab"><span>' + up(t.one, l) + '</span><span>' + t.illus + '</span></p><div class="prog">' +
      STEPS.map(function (s, i) { return '<span><i></i>' + up(s.name[l], i ? 'en' : l) + '</span>'; }).join('') + '</div><div class="sheet"><b></b><b></b><b></b><b></b>' +
      STEPS.map(function (s, i) { return '<figure><figcaption class="lab"><span>' + up(t.fig + ' 1.' + (i + 1), l) + '</span><span>' + up(s.fig[l][0], l) + '</span></figcaption><div class="view"><canvas data-flow="' + i + '" aria-hidden="true"></canvas></div><p class="lab"><span>' + up(s.fig[l][1], l) + '</span><span>' + up(s.fig[l][2], l) + '</span></p></figure>'; }).join('') +
      '</div></div><div class="railbox"><nav class="rail" aria-label="' + t.process + '"><i><u></u></i>' + STEPS.map(function (s, i) { return '<button type="button" data-step="' + i + '" aria-label="' + s.name[l] + '"></button>'; }).join('') + '</nav></div><ol class="steps">' +
      STEPS.map(function (s, i) { return '<li class="step" id="' + s.id + '"><p class="num">' + two(i + 1) + '<span> / ' + two(N) + '</span></p><h3><span class="vh">' + s.name[l] + ': </span>' + s.title[l][0] + '<br>' + s.title[l][1] + '</h3><p class="tx">' + s.text[l] + '</p><div class="res"><p><strong>' + s.out[l][0] + '</strong> <span>' + up(s.out[l][1], l) + '</span></p><p class="nt">' + s.note[l] + '</p></div></li>'; }).join('') + '</ol></div></div></section>';
  }
  function setStep(root, n, far) {
    var st = root.querySelector('.flow'); if (!st) return;
    if (far != null) st.style.setProperty('--far', far.toFixed(4)); if (st.dataset.n === String(n)) return; st.dataset.n = n;
    ['.prog>span', '.rail button', '.step', '.sheet figure'].forEach(function (q) { st.querySelectorAll(q).forEach(function (e, i) { e.classList.toggle('done', i < n); e.classList.toggle('now', i === n); if (e.dataset.step) { if (i === n) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); } }); }); wake();
  }
  function readStep(root, box) { // which step is at the reading line, and how far along the whole sequence we are
    var el = root.querySelectorAll('.step'); if (!el.length) return;
    var r = box ? box.getBoundingClientRect() : { top: 0, height: innerHeight }, wide = r.height && (box ? box.clientWidth : innerWidth) > 860, y = r.top + r.height * (wide ? .5 : .7), m = Array.prototype.map.call(el, function (e) { var b = e.getBoundingClientRect(); return b.top + b.height / 2; });
    var far = (y - m[0]) / (m[m.length - 1] - m[0]); far = Math.max(0, Math.min(1, far)); setStep(root, Math.round(far * (m.length - 1)), far);
  }

  // Surec.mount(element, 'tr' or 'en'). Call it again with the other language to switch. Surec.pause(true) stops the diagrams.
  var bound = false, at = null;
  function mount(el, l) {
    at = el; el.lang = l || 'tr'; el.classList.add('lucify'); el.innerHTML = steps(el.lang);
    el.querySelectorAll('canvas[data-flow]').forEach(mountFlow); readStep(el);
    if (!el.dataset.bound) { el.dataset.bound = 1; el.addEventListener('click', function (e) { var n = e.target.closest('[data-step]'); if (n) el.querySelectorAll('.step')[n.dataset.step].scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); }); }
    if (!bound) { bound = true; addEventListener('scroll', function () { readStep(at); }, { passive: true }); addEventListener('resize', function () { readStep(at); }); }
  }
  window.Surec = { mount: mount, pause: function (on) { still = on; if (!on) t0 = performance.now() - held * 1000; wake(); } };
})();
export {};
