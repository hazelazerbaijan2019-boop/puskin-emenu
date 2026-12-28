/* Dil qatı: az mətn saytda olduğu kimi qalır, bu fayl ekrandakı yazını en/ru ilə əvəz edir.
   Lüğət: tercume.js → window.TERCUME = { t: { 'az mətn': ['en', 'ru'] }, r: [[/regex/, 'en $1', 'ru $1']] } ($1 də tərcümə olunur) */
(function () {
  'use strict';
  var W = window.TERCUME, KEY = 'dil', AT = ['placeholder', 'aria-label', 'alt', 'title'], old = new WeakMap(), oldA = new WeakMap(), miss = {}, html = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang'), L = 'az';
  try { L = localStorage.getItem(KEY) || 'az'; } catch (e) {}
  if (/^(az|en|ru)$/.test(q || '')) L = q;
  if (!/^(az|en|ru)$/.test(L)) L = 'az';
  function tr(s, l) {
    if (l === 'az') return s;
    var k = s.replace(/\s+/g, ' ').trim(), j = l === 'ru' ? 1 : 0, i, m, x = W.t.hasOwnProperty(k) ? W.t[k] : null; if (!k) return s;
    if (x) return s.replace(s.trim(), function () { return x[j]; });
    for (i = 0; i < W.r.length; i++) if ((m = k.match(W.r[i][0]))) return s.replace(s.trim(), function () { return W.r[i][j + 1].replace(/\$(\d)/g, function (_, n) { return tr(m[n] || '', l); }); });
    if (/[a-zəğıöüşç]{2}/i.test(k)) miss[k] = 1;
    return s;
  }
  function node(n) {
    var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || p.closest('[data-dil-yox]')) return;
    var a = old.has(n) ? old.get(n) : n.nodeValue; if (!a.trim()) return; old.set(n, a);
    var v = tr(a, L); if (n.nodeValue !== v) n.nodeValue = v;
    /* siyahını kassir oxuyur: tərcümənin altında azərbaycanca ad qalır */
    if (p.matches('#list .li .n')) { if (v !== a) p.dataset.az = a; else p.removeAttribute('data-az'); }
  }
  function attr(e) {
    if (e.closest('[data-dil-yox]')) return;
    AT.forEach(function (k) {
      if (!e.hasAttribute(k)) return; var o = oldA.get(e) || {}; if (!(k in o)) { o[k] = e.getAttribute(k); oldA.set(e, o); }
      var v = tr(o[k], L); if (e.getAttribute(k) !== v) e.setAttribute(k, v);
    });
  }
  function walk(r) {
    if (r.nodeType === 3) return node(r); if (r.nodeType !== 1 || r.closest('[data-dil-yox]')) return;
    attr(r); r.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(attr);
    var w = document.createTreeWalker(r, 4), n; while ((n = w.nextNode())) node(n);
  }
  var title = document.title;
  function set(l) {
    L = l; try { localStorage.setItem(KEY, l); } catch (e) {}
    html.lang = l; document.title = tr(title, l); walk(document.body);
    document.querySelectorAll('[data-dil]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.dil === l); });
    dispatchEvent(new Event('resize'));
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dil]'); if (b) { e.preventDefault(); set(b.dataset.dil); } });
  new MutationObserver(function (ms) { if (L !== 'az') ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.isConnected) walk(n); }); }); }).observe(document.body, { childList: true, subtree: true });
  window.DIL = { set: set, get l() { return L; }, tr: function (s) { return tr(String(s || ''), L); }, all: function (s) { s = String(s || ''); return s ? s + ' ' + tr(s, 'en') + ' ' + tr(s, 'ru') : ''; }, miss: miss };
  set(L);
})();
