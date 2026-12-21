// Jednoduchý kreslič grafů na <canvas>: funkce, posloupnosti, asymptoty, význačné body.
// Ovládání: Ctrl/⌘ + kolečko nebo tlačítka +/− = zoom, tažení = posun, dvojklik = původní pohled.
(function (g) {
  'use strict';

  function css(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function niceStep(span, target) {
    const raw = span / target;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }

  function fmt(v) {
    if (Math.abs(v) < 1e-12) return '0';
    const a = Math.abs(v);
    if (a >= 1e4 || a < 1e-3) return v.toExponential(1);
    return String(+v.toPrecision(4));
  }

  function safe(f, x) {
    try {
      const y = f(x);
      return typeof y === 'number' && isFinite(y) ? y : NaN;
    } catch (e) { return NaN; }
  }

  // Vrátí true, pokud mezi x0 a x1 leží nespojitost (skok nebo pól).
  function hasBreak(f, x0, y0, x1, y1, thr) {
    let a = x0, fa = y0, b = x1, fb = y1;
    for (let i = 0; i < 30; i++) {
      if (Math.abs(fb - fa) <= thr) return false;
      const m = (a + b) / 2, fm = safe(f, m);
      if (isNaN(fm)) return true;
      if (Math.abs(fm - fa) > Math.abs(fb - fm)) { b = m; fb = fm; } else { a = m; fa = fm; }
      if (b - a < 1e-12 * Math.max(1, Math.abs(a))) break;
    }
    return Math.abs(fb - fa) > thr;
  }

  class Plot {
    constructor(container, spec) {
      this.spec = spec;
      this.view0 = { x: spec.x.slice(), y: spec.y.slice() };
      this.view = { x: spec.x.slice(), y: spec.y.slice() };
      this.wrap = document.createElement('div');
      this.wrap.className = 'plot';
      if (spec.title) {
        const t = document.createElement('div');
        t.className = 'plot-title';
        t.innerHTML = spec.title;
        this.wrap.appendChild(t);
      }
      this.canvas = document.createElement('canvas');
      this.wrap.appendChild(this.canvas);
      this.info = document.createElement('div');
      this.info.className = 'plot-info';
      this.info.textContent = 'tažení = posun, Ctrl/⌘ + kolečko = zoom, dvojklik = reset';
      this.wrap.appendChild(this.info);
      const tools = document.createElement('div');
      tools.className = 'plot-tools';
      [['+', () => this.zoom(1 / 1.5)], ['−', () => this.zoom(1.5)], ['reset', () => { this.view = { x: this.view0.x.slice(), y: this.view0.y.slice() }; this.draw(); }]]
        .forEach(([l, fn]) => { const b = document.createElement('button'); b.textContent = l; b.onclick = fn; tools.appendChild(b); });
      this.wrap.appendChild(tools);
      this.legend = document.createElement('div');
      this.legend.className = 'plot-legend';
      this.wrap.appendChild(this.legend);
      if (spec.note) {
        const n = document.createElement('div');
        n.className = 'plot-note';
        n.innerHTML = spec.note;
        this.wrap.appendChild(n);
      }
      container.appendChild(this.wrap);
      this.buildLegend();
      if (g.renderMath) g.renderMath(this.wrap);
      this.bind();
      this.resize();
      this.ro = new ResizeObserver(() => {
        if (!this.wrap.isConnected) { this.ro.disconnect(); return; }
        this.resize();
      });
      this.ro.observe(this.wrap);
    }

    colors() {
      return [css('--c1'), css('--c2'), css('--c3'), css('--c4')];
    }

    buildLegend() {
      const s = this.spec, cols = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'], items = [];
      (s.fns || []).forEach((fn, i) => {
        if (fn.label) items.push([cols[(fn.color ?? i) % 4], fn.label, fn.dash]);
      });
      if (s.seq) items.push([cols[0], s.seq.label || 'a_n', false]);
      if ((s.asymptotes || []).length) items.push(['var(--asym)', 'asymptoty', true]);
      this.legend.innerHTML = items.map(([c, l, d]) =>
        `<span><i style="border-color:${c};border-top-style:${d ? 'dashed' : 'solid'}"></i>${l}</span>`).join('');
      if (g.renderMath) g.renderMath(this.legend);
    }

    resize() {
      const w = this.wrap.clientWidth;
      if (!w) return;
      const h = Math.max(240, Math.min(420, Math.round(w * 0.62)));
      const dpr = window.devicePixelRatio || 1;
      this.W = w; this.H = h;
      this.canvas.width = w * dpr; this.canvas.height = h * dpr;
      this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
      this.ctx = this.canvas.getContext('2d');
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.draw();
    }

    X(x) { const [a, b] = this.view.x; return (x - a) / (b - a) * this.W; }
    Y(y) { const [a, b] = this.view.y; return this.H - (y - a) / (b - a) * this.H; }
    invX(px) { const [a, b] = this.view.x; return a + px / this.W * (b - a); }
    invY(py) { const [a, b] = this.view.y; return a + (this.H - py) / this.H * (b - a); }

    draw(hover) {
      const c = this.ctx, s = this.spec, W = this.W, H = this.H;
      if (!c) return;
      const cols = this.colors();
      c.clearRect(0, 0, W, H);
      c.fillStyle = css('--plot-bg'); c.fillRect(0, 0, W, H);

      // mřížka a osy
      const [x0, x1] = this.view.x, [y0, y1] = this.view.y;
      const sx = niceStep(x1 - x0, W / 80), sy = niceStep(y1 - y0, H / 50);
      c.lineWidth = 1; c.strokeStyle = css('--grid'); c.fillStyle = css('--muted');
      c.font = '11px system-ui, sans-serif';
      c.beginPath();
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1 && x < x0 + 300 * sx; x += sx) { const p = Math.round(this.X(x)) + .5; c.moveTo(p, 0); c.lineTo(p, H); }
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 && y < y0 + 300 * sy; y += sy) { const p = Math.round(this.Y(y)) + .5; c.moveTo(0, p); c.lineTo(W, p); }
      c.stroke();
      c.strokeStyle = css('--axis'); c.beginPath();
      const ax = Math.min(Math.max(this.Y(0), 0), H), ay = Math.min(Math.max(this.X(0), 0), W);
      c.moveTo(0, Math.round(ax) + .5); c.lineTo(W, Math.round(ax) + .5);
      c.moveTo(Math.round(ay) + .5, 0); c.lineTo(Math.round(ay) + .5, H);
      c.stroke();
      c.textAlign = 'center'; c.textBaseline = 'top';
      for (let x = Math.ceil(x0 / sx) * sx; x <= x1 && x < x0 + 300 * sx; x += sx) {
        if (Math.abs(x) < sx / 2) continue;
        c.fillText(fmt(x), this.X(x), Math.min(ax + 3, H - 14));
      }
      c.textAlign = 'left'; c.textBaseline = 'middle';
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 && y < y0 + 300 * sy; y += sy) {
        if (Math.abs(y) < sy / 2) continue;
        c.fillText(fmt(y), Math.min(ay + 4, W - 40), this.Y(y));
      }

      // asymptoty a pomocné přímky
      c.save(); c.setLineDash([6, 5]); c.lineWidth = 1.4; c.strokeStyle = css('--asym');
      for (const a of s.asymptotes || []) {
        c.beginPath();
        if (a.x !== undefined) { c.moveTo(this.X(a.x), 0); c.lineTo(this.X(a.x), H); }
        else if (a.k !== undefined) { c.moveTo(0, this.Y(a.k * x0 + a.q)); c.lineTo(W, this.Y(a.k * x1 + a.q)); }
        else { c.moveTo(0, this.Y(a.y)); c.lineTo(W, this.Y(a.y)); }
        c.stroke();
      }
      c.strokeStyle = css('--c3');
      for (const l of s.hlines || []) {
        c.beginPath(); c.moveTo(0, this.Y(l.y)); c.lineTo(W, this.Y(l.y)); c.stroke();
        if (l.label) { c.fillStyle = css('--c3'); c.textAlign = 'right'; c.textBaseline = 'bottom'; c.fillText(l.label, W - 6, this.Y(l.y) - 3); }
      }
      for (const l of s.vlines || []) {
        c.beginPath(); c.moveTo(this.X(l.x), 0); c.lineTo(this.X(l.x), H); c.stroke();
        if (l.label) { c.fillStyle = css('--c3'); c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(l.label, this.X(l.x) + 4, 4); }
      }
      c.restore();

      // funkce
      const n = Math.round(W * 2), dx = (x1 - x0) / n, thr = (y1 - y0) * 0.08;
      (s.fns || []).forEach((fn, i) => {
        c.save();
        c.strokeStyle = cols[(fn.color ?? i) % 4]; c.lineWidth = fn.width || 2.2;
        if (fn.dash) c.setLineDash([7, 5]);
        const lo = fn.domain ? Math.max(fn.domain[0], x0) : x0;
        const hi = fn.domain ? Math.min(fn.domain[1], x1) : x1;
        c.beginPath();
        let pen = false, px = NaN, py = NaN;
        for (let k = 0; k <= n; k++) {
          let x = x0 + k * dx;
          if (x < lo || x > hi) { pen = false; continue; }
          const y = safe(fn.f, x);
          if (isNaN(y)) { pen = false; px = NaN; continue; }
          const yc = Math.max(y0 - 3 * (y1 - y0), Math.min(y1 + 3 * (y1 - y0), y));
          if (pen && !isNaN(py) && Math.abs(y - py) > thr && hasBreak(fn.f, px, py, x, y, thr)) pen = false;
          if (!pen) c.moveTo(this.X(x), this.Y(yc)); else c.lineTo(this.X(x), this.Y(yc));
          pen = true; px = x; py = y;
        }
        c.stroke();
        c.restore();
      });

      // posloupnost
      if (s.seq) {
        c.fillStyle = cols[0];
        const from = s.seq.from ?? 1, to = s.seq.to ?? 50;
        for (let k = from; k <= to; k++) {
          const y = safe(s.seq.a, k);
          if (isNaN(y)) continue;
          c.beginPath(); c.arc(this.X(k), this.Y(y), 2.8, 0, 2 * Math.PI); c.fill();
        }
      }

      // význačné body
      c.font = '12px system-ui, sans-serif';
      for (const p of s.points || []) {
        const X = this.X(p.x), Y = this.Y(p.y);
        c.beginPath(); c.arc(X, Y, 4.2, 0, 2 * Math.PI);
        c.lineWidth = 2; c.strokeStyle = css('--pt');
        if (p.open) { c.fillStyle = css('--plot-bg'); c.fill(); c.stroke(); }
        else { c.fillStyle = css('--pt'); c.fill(); }
        if (p.label) {
          c.fillStyle = css('--fg'); c.textBaseline = 'bottom';
          const right = X + 6 + c.measureText(p.label).width > W - 4;
          c.textAlign = right ? 'right' : 'left';
          c.fillText(p.label, right ? X - 6 : X + 6, Y - 4);
        }
      }

      // najetí myší
      if (hover) {
        const hx = this.invX(hover.px);
        c.save(); c.strokeStyle = css('--muted'); c.setLineDash([2, 3]);
        c.beginPath(); c.moveTo(hover.px, 0); c.lineTo(hover.px, H); c.stroke(); c.restore();
        let txt = 'x = ' + fmt(hx);
        if (s.seq) {
          const k = Math.round(hx), y = safe(s.seq.a, k);
          txt = 'n = ' + k + (isNaN(y) ? '' : ',  a_n = ' + y.toPrecision(6));
        } else {
          (s.fns || []).forEach((fn, i) => {
            const y = safe(fn.f, hx);
            if (isNaN(y)) return;
            c.beginPath(); c.fillStyle = cols[(fn.color ?? i) % 4];
            c.arc(hover.px, this.Y(y), 3.5, 0, 2 * Math.PI); c.fill();
            txt += ',  ' + (fn.plain || fn.label || 'y').replace(/\$/g, '') + ' = ' + y.toPrecision(5);
          });
        }
        this.info.textContent = txt;
      }
    }

    zoom(k, cx, cy) {
      if (cx === undefined) { cx = (this.view.x[0] + this.view.x[1]) / 2; cy = (this.view.y[0] + this.view.y[1]) / 2; }
      const wx = (this.view.x[1] - this.view.x[0]) * k, wy = (this.view.y[1] - this.view.y[0]) * k;
      if (wx < 1e-9 * Math.max(1, Math.abs(cx)) || wy < 1e-9 * Math.max(1, Math.abs(cy)) || wx > 1e9 || wy > 1e9) return;
      this.view.x = this.view.x.map(v => cx + (v - cx) * k);
      this.view.y = this.view.y.map(v => cy + (v - cy) * k);
      this.draw();
    }

    bind() {
      const cv = this.canvas;
      let drag = null;
      cv.addEventListener('mousemove', e => {
        const r = cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
        if (drag) {
          const dx = (px - drag.px) / this.W * (drag.v.x[1] - drag.v.x[0]);
          const dy = (py - drag.py) / this.H * (drag.v.y[1] - drag.v.y[0]);
          this.view.x = [drag.v.x[0] - dx, drag.v.x[1] - dx];
          this.view.y = [drag.v.y[0] + dy, drag.v.y[1] + dy];
        }
        this.draw({ px, py });
      });
      cv.addEventListener('mouseleave', () => { drag = null; this.draw(); });
      cv.addEventListener('mousedown', e => {
        const r = cv.getBoundingClientRect();
        drag = { px: e.clientX - r.left, py: e.clientY - r.top, v: { x: this.view.x.slice(), y: this.view.y.slice() } };
      });
      cv.addEventListener('mouseup', () => { drag = null; });
      // zoom jen s Ctrl/⌘ (nebo gestem na touchpadu), aby kolečko dál posouvalo stránku
      cv.addEventListener('wheel', e => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const r = cv.getBoundingClientRect();
        this.zoom(Math.exp(e.deltaY * 0.004), this.invX(e.clientX - r.left), this.invY(e.clientY - r.top));
      }, { passive: false });
      cv.addEventListener('dblclick', () => {
        this.view = { x: this.view0.x.slice(), y: this.view0.y.slice() };
        this.draw();
      });
    }
  }

  g.renderGraphs = function (container, graphs) {
    (graphs || []).forEach(spec => {
      try { new Plot(container, spec); }
      catch (e) { console.error('Graf se nepodařilo vykreslit', spec, e); }
    });
  };
  g.redrawAllPlots = function () {
    document.querySelectorAll('.plot canvas').forEach(cv => cv.dispatchEvent(new Event('mouseleave')));
  };
})(window);
