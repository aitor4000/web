/* Lector RSVP de aitorrioja.com (MIT). Mejora progresiva: sin JavaScript el lector no se muestra
   y el resto de la página no cambia. El texto no sale del navegador; en localStorage solo se guardan
   velocidad, tamaño, pausas y colores. Marcado en layouts/_partials/lector.html. */
(() => {
  'use strict';
  const root = document.querySelector('[data-rsvp]');
  const i18n = document.getElementById('rsvp-i18n');
  if (!root || !i18n) return;
  const T = JSON.parse(i18n.textContent);
  const q = k => root.querySelector('[data-k="' + k + '"]');
  const S = {
    get(k, d) { try { const v = localStorage.getItem('rsvp.' + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('rsvp.' + k, v); } catch (e) { /* almacenamiento no disponible */ } }
  };
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const el = {};
  ['stage', 'word', 'hint', 'prog', 'pos', 'eta', 'ctx', 'play', 'back', 'fwd', 'restart',
   'wpm', 'wpmO', 'fs', 'fsO', 'smart', 'txt', 'load', 'clear', 'count'].forEach(k => { el[k] = q(k); });
  const st = { toks: [], i: 0, playing: false, timer: 0, ramp: 0, src: null };
  const END = /[.!?…][«»"”'’)\]]*$/;
  const PAUSE = /[,;:][«»"”'’)\]]*$/;
  const WORDCH = /[\p{L}\p{N}]/u;

  function tokenize(t) {
    const out = [];
    t.replace(/\r/g, '').split(/\n\s*\n/).forEach(par => {
      const ws = par.split(/\s+/).filter(Boolean);
      ws.forEach((w, k) => out.push({ w, para: k === ws.length - 1 }));
    });
    out.forEach(o => { o.end = END.test(o.w) || o.para; o.comma = PAUSE.test(o.w); });
    return out;
  }

  /* Punto de fijación: algo a la izquierda del centro, según la longitud de la palabra sin puntuación. */
  function pivot(w) {
    const ch = Array.from(w);
    let a = 0, b = ch.length - 1;
    while (a < b && !WORDCH.test(ch[a])) a++;
    while (b > a && !WORDCH.test(ch[b])) b--;
    const n = b - a + 1;
    const k = n <= 1 ? 0 : n <= 5 ? 1 : n <= 9 ? 2 : n <= 13 ? 3 : 4;
    const p = Math.min(a + k, ch.length - 1);
    return [ch.slice(0, p).join(''), ch[p] || '', ch.slice(p + 1).join('')];
  }

  const wpm = () => +el.wpm.value;

  function show() {
    const n = st.toks.length, t = st.toks[st.i];
    const [l, p, r] = t ? pivot(t.w) : ['', '·', ''];
    el.word.children[0].textContent = l;
    el.word.children[1].textContent = p;
    el.word.children[2].textContent = r;
    el.prog.max = Math.max(0, n - 1);
    el.prog.value = st.i;
    const pos = fmt(T.pos, { n: n ? st.i + 1 : 0, total: n });
    el.pos.textContent = pos;
    el.prog.setAttribute('aria-valuetext', pos);
    const rem = Math.round(Math.max(0, n - st.i - 1) * 60 / wpm());
    el.eta.textContent = fmt(T.eta, { t: Math.floor(rem / 60) + ':' + String(rem % 60).padStart(2, '0') });
  }

  function delay(t) {
    let f = 1;
    if (el.smart.checked) {
      const len = Array.from(t.w).length;
      if (len > 8) f += Math.min(0.6, (len - 8) * 0.08);
      if (t.para) f += 1.6; else if (t.end) f += 1.2; else if (t.comma) f += 0.6;
      if (st.ramp < 8) f *= 1 + (8 - st.ramp) / 8 * 0.8;
    }
    return 60000 / wpm() * f;
  }

  function hint(s) { el.hint.textContent = s; }

  function tick() {
    if (!st.playing) return;
    show();
    st.timer = setTimeout(() => {
      st.ramp++;
      if (st.i >= st.toks.length - 1) { pause(); hint(T.hintEnd); return; }
      st.i++;
      tick();
    }, delay(st.toks[st.i]));
  }

  function setPlayLabel() {
    el.play.textContent = st.playing ? T.pause : T.play;
    el.stage.setAttribute('aria-label', st.playing ? T.stagePause : T.stagePlay);
  }

  function play() {
    if (el.txt && el.txt.value !== st.src) load(el.txt.value);
    if (!st.toks.length) { hint(T.hintEmpty); if (el.txt) el.txt.focus(); return; }
    if (st.i >= st.toks.length - 1) st.i = 0;
    st.playing = true; st.ramp = 0;
    el.ctx.hidden = true; hint('');
    setPlayLabel(); tick();
  }

  function pause() {
    st.playing = false; clearTimeout(st.timer);
    setPlayLabel();
    if (st.toks.length) { hint(T.hintPaused); context(); }
  }

  const toggle = () => (st.playing ? pause() : play());

  function sentStart(i) { while (i > 0 && !st.toks[i - 1].end) i--; return i; }

  function seek(i) {
    if (!st.toks.length) return;
    st.i = Math.max(0, Math.min(st.toks.length - 1, i));
    st.ramp = 0; show();
    if (st.playing) { clearTimeout(st.timer); tick(); } else context();
  }

  function back() { const s = sentStart(st.i); seek(st.i - s > 1 ? s : sentStart(Math.max(0, s - 1))); }
  function fwd() { let i = st.i; while (i < st.toks.length - 1 && !st.toks[i].end) i++; seek(i + 1); }

  /* Al pausar: frase anterior y actual completas, cada palabra es un botón para volver a ella. */
  function context() {
    const a = sentStart(st.i), from = a > 0 ? sentStart(a - 1) : a;
    let b = st.i;
    while (b < st.toks.length - 1 && !st.toks[b].end) b++;
    el.ctx.replaceChildren();
    for (let k = from; k <= b; k++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = st.toks[k].w;
      btn.dataset.i = k;
      if (k === st.i) btn.setAttribute('aria-current', 'true');
      el.ctx.append(btn, ' ');
    }
    el.ctx.hidden = false;
  }

  function count() {
    if (!el.count) return;
    const n = st.toks.length;
    el.count.textContent = n ? fmt(T.count, { total: n, min: Math.max(1, Math.ceil(n / wpm())), wpm: wpm() }) : '';
  }

  function load(text) {
    pause();
    st.src = text;
    st.toks = tokenize(text.trim());
    st.i = 0;
    el.ctx.hidden = true;
    hint(st.toks.length ? T.hintStart : T.hintEmpty);
    show(); count();
  }

  /* Texto de un artículo: título, entradilla y bloques del cuerpo, un párrafo por bloque. */
  function fromArticle(sel) {
    const a = document.querySelector(sel);
    if (!a) return '';
    const parts = [];
    a.querySelectorAll('h1, .lead, .e-content :is(h2, h3, h4, p, li)').forEach(n => {
      if (n.closest('pre')) return;
      if (n.matches('li') && n.querySelector(':scope > p')) return;
      const c = n.cloneNode(true);
      c.querySelectorAll('ul, ol').forEach(x => x.remove());
      const t = c.textContent.replace(/\s+/g, ' ').trim();
      if (t) parts.push(t);
    });
    return parts.join('\n\n');
  }

  function setPal(input) {
    if (!input) return;
    input.checked = true;
    root.style.setProperty('--sbg', input.dataset.b);
    root.style.setProperty('--sink', input.dataset.i);
    root.style.setProperty('--spiv', input.dataset.p);
    S.set('pal', input.value);
  }
  function setFs() { const v = el.fs.value; root.style.setProperty('--fs-r', v + 'px'); el.fsO.textContent = v + ' px'; S.set('fs', v); }
  function setW() { el.wpmO.textContent = wpm() + ' ' + T.wpm; S.set('wpm', wpm()); show(); count(); }

  el.stage.addEventListener('click', toggle);
  el.play.addEventListener('click', toggle);
  el.back.addEventListener('click', back);
  el.fwd.addEventListener('click', fwd);
  el.restart.addEventListener('click', () => seek(0));
  el.prog.addEventListener('input', () => seek(+el.prog.value));
  el.ctx.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) seek(+b.dataset.i); });
  el.wpm.addEventListener('input', setW);
  el.fs.addEventListener('input', setFs);
  el.smart.addEventListener('change', () => S.set('smart', el.smart.checked ? '1' : '0'));
  root.addEventListener('change', e => { if (e.target.name === 'rsvp-pal') setPal(e.target); });
  if (el.load) el.load.addEventListener('click', () => { load(el.txt.value); el.stage.focus(); });
  if (el.clear) el.clear.addEventListener('click', () => { el.txt.value = ''; load(''); el.txt.focus(); });

  /* Atajos solo con el foco dentro del lector (WCAG 2.1.4). Espacio sobre un botón conserva su acción nativa. */
  root.addEventListener('keydown', e => {
    if (e.target.closest('textarea, input, select')) return;
    if (e.key === ' ' && e.target.closest('button')) return;
    const k = e.key;
    if (k === ' ') toggle();
    else if (k === 'ArrowLeft') back();
    else if (k === 'ArrowRight') fwd();
    else if (k === 'ArrowUp' || k === 'ArrowDown') { el.wpm.value = wpm() + (k === 'ArrowUp' ? 25 : -25); setW(); }
    else return;
    e.preventDefault();
  });

  el.wpm.value = S.get('wpm', el.wpm.value);
  el.fs.value = S.get('fs', el.fs.value);
  el.smart.checked = S.get('smart', '1') === '1';
  setPal(root.querySelector('input[name="rsvp-pal"][value="' + S.get('pal', 'web') + '"]') || root.querySelector('input[name="rsvp-pal"]'));
  setFs(); setW(); setPlayLabel();
  root.hidden = false;

  /* Dentro de un artículo: el lector va en un <dialog> que abre el botón de la cabecera. */
  const dlg = root.closest('dialog');
  if (dlg && root.dataset.from) {
    document.querySelectorAll('[data-rsvp-open]').forEach(b => {
      const wrap = b.closest('[hidden]');
      if (wrap) wrap.hidden = false;
      b.addEventListener('click', () => {
        if (!st.toks.length) load(fromArticle(root.dataset.from));
        dlg.showModal();
        el.stage.focus();
      });
    });
    dlg.addEventListener('close', pause);
  } else {
    load(el.txt ? el.txt.value : '');
  }
})();
