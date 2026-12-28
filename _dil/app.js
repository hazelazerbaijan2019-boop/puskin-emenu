/* Puşkin Restoran e-menyusu. Data menu.js-dən gəlir (tools/build.py), burada yalnız görünüş var. */
(function () {
  'use strict';
  var M = window.MENU, WA = '994555454004';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var calm = !document.documentElement.classList.contains('mv');
  var money = function (v) { v = Math.round(v * 100) / 100; return (Number.isInteger(v) ? v : v.toFixed(2)) + ' ₼'; };
  var fold = function (s) { return String(s).toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/sh/g, 's').replace(/ch/g, 'c').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9а-я.]+/g, ' ').trim(); };
  var src = function (im, small) { return 'img/' + (im.big ? 'p/' : 'm/') + im.p + (small || !im.big ? '-s' : '') + '.webp?v=62'; };
  var low = function (it) { return it.v ? Math.min.apply(null, it.v.map(function (v) { return v[1]; })) : it.pr; };
  var priceT = function (it) { return money(low(it)) + (it.v && it.v.some(function (v) { return v[1] !== low(it); }) ? '-dan' : ''); };
  var vsub = function (it) {
    if (!it.v) return '';
    var same = it.v.every(function (v) { return v[1] === it.v[0][1]; });
    return it.v.map(function (v) { return v[0] + (same ? '' : ' ' + money(v[1]).replace(' ₼', '')); }).join(same ? ', ' : ' · ');
  };
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';

  /* ---------- menyu ---------- */
  var ALL = [], ORD = ['doner', 'firin', 'isti', 'sorba', 'seher', 'sirin', 'icki'];
  M.groups.sort(function (a, b) { return ORD.indexOf(a.id) - ORD.indexOf(b.id); });
  /* FY: yeməyin fotodakı hündürlüyü. Kart fotonu yeməyin üstündə kəsir */
  var FY = { '20260126': .68, '20260201': .7, '20260209-1': .42, '20260211-2': .67, '20260215': .72, '20260223': .42, '20260316': .52, '20260318-2': .63, '20260403': .45, '20260424': .6, '20260426': .45, '20260506-3': .7, '20260514': .68, '20260610': .62, '20260615': .48, '20260705': .7, '20260725': .56, '20260729': .72, '20260812': .5, '20260819': .75, '20260821': .4, '20260910': .68, '20260923': .68, '20261011': .62, '20261116': .45, '20261129': .62, '20261215': .44, '20261217': .74, '20261009': .62, c33: .67, c7: .62, '20260829': .6, '20261104': .55, '20260612': .55 };
  /* a: qutunun hündürlük/en nisbəti. Yeməyin mərkəzi qutunun ortasına düşür */
  function pos(im, a) { var f = FY[im.p] || .55, v = 1.32 / a; return v <= 1.02 ? 50 : Math.round(Math.max(0, Math.min(1, (f * v - .5) / (v - 1))) * 100); }
  function sset(m) { return src(m, 1) + ' 640w,' + src(m).replace('.webp', '-m.webp') + ' 1000w,' + src(m) + ' 1600w'; }
  function pic(m, big) { return '<span class="ph"><img src="' + src(m, 1) + '" srcset="' + sset(m) + '" sizes="' + (big ? '(min-width:900px) 50vw,100vw' : '(min-width:900px) 25vw,56vw') + '" alt="" loading="lazy" decoding="async" style="--y:' + pos(m, big ? .95 : 1.12) + '%;--yw:' + pos(m, big ? .5 : 1.12) + '%"></span>'; }
  function tile(o, big, r) { return '<article class="ti' + (big ? ' big' : r ? ' rt' : '') + '"><button class="t" type="button" ' + o.act + '>' + pic(o.im, big) + '<span class="m"><span class="n">' + esc(o.n) + '</span>' + (o.d ? '<span class="d">' + esc(o.d) + '</span>' : '') + '<span class="pr">' + o.pr + '</span></span></button>' + o.add + '</article>'; }
  /* iri foto, sonra cütlər; tək qalan yenə iri */
  function reel(a) {
    var h = '', k = 0; if (!a.length) return h;
    if (a.length !== 2) h += tile(a[k++], 1);
    while (k < a.length) { if (a.length - k === 1) h += tile(a[k++], 1); else h += tile(a[k++]) + tile(a[k++], 0, 1); }
    return '<div class="reel">' + h + '</div>';
  }
  function itTile(i) { var it = ALL[i].it; return { n: it.n, d: it.d || vsub(it), pr: priceT(it), im: it.img, act: 'data-i="' + i + '"', add: addB(i) }; }
  function addB(i) { return '<button class="add" type="button" data-add="' + i + '" aria-label="Siyahıma əlavə et: ' + esc(ALL[i].it.n) + '">' + PLUS + '</button>'; }
  function row(i, bare) {
    var it = ALL[i].it, d = [it.d, vsub(it)].filter(Boolean).join(' ');
    return '<div class="row"><button class="t" type="button" data-i="' + i + '"><span class="m"><span class="n">' + esc(it.n) + '</span>' + (d ? '<span class="d">' + esc(d) + '</span>' : '') + '</span>' + (bare ? '<span class="vh">' + priceT(it) + '</span>' : '<span class="pr">' + priceT(it) + '</span>') + '</button>' + addB(i) + '</div>';
  }
  /* eyni qiymətdən 3 və çoxdursa, qiymət bir dəfə iri yazılır, altında adlar */
  function lists(a) {
    var by = {}, out = '', done = [];
    a.forEach(function (i) { var it = ALL[i].it; if (!it.v) (by[it.pr] = by[it.pr] || []).push(i); });
    Object.keys(by).filter(function (p) { return by[p].length > 2; }).sort(function (x, y) { return by[y].length - by[x].length || x - y; }).forEach(function (p) {
      done = done.concat(by[p]); out += '<div class="grp"><p class="g-h"><b>' + money(+p) + '</b><span>hər biri</span></p><div class="rows">' + by[p].map(function (i) { return row(i, 1); }).join('') + '</div></div>';
    });
    var one = a.filter(function (i) { return done.indexOf(i) < 0; });
    return { h: out + (one.length ? '<div class="rows solo">' + one.map(function (i) { return row(i); }).join('') + '</div>' : ''), idx: done.concat(one) };
  }
  function section(g, s, k) {
    s.id = g.id + '-' + k; s.idx = [];
    s.items.forEach(function (it) { s.idx.push(ALL.push({ it: it, s: s, g: g }) - 1); });
    var seen = {}, ph = s.idx.filter(function (i) { var m = ALL[i].it.img; return m && m.big && HIDE.indexOf(m.p) < 0 && !seen[m.p] && (seen[m.p] = 1); });
    var li = lists(s.idx.filter(function (i) { return ph.indexOf(i) < 0; }));
    s.idx = ph.concat(li.idx);
    return '<section class="sec" id="' + s.id + '">' + (s.name === g.name ? '' : '<h3>' + esc(s.name) + (s.note ? '<small>' + esc(s.note) + '</small>' : '') + '</h3>') + reel(ph.map(itTile)) + li.h + '</section>';
  }
  var HIDE = ['c42', 'c152', 'c33']; /* boş masalı və ya təkrar foto: məhsul siyahıda qalır */
  var ISK = M.doner.map(function (f) { return f.n; }).indexOf('İskəndər');
  /* dönər növləri: fotolular lent, qalanı siyahı; İskəndərin öz videosu var */
  function forms() {
    var o = M.doner.map(function (f, k) { return { k: k, n: f.n, im: f.imgE || f.img, pr: money(f.m.t.pr[0]) + '-dan', act: 'data-form="' + k + '"', add: '<button class="add" type="button" data-form="' + k + '" aria-label="Yığ: ' + esc(f.n) + '">' + PLUS + '</button>' }; }).filter(function (x) { return x.k !== ISK; });
    var ord = ['Lavaş', 'Çörək', 'Tombik'], r = function (x) { var j = ord.indexOf(x.n); return j < 0 ? 9 : j; };
    return '<section class="sec forms">' + reel(o.filter(function (x) { return x.im; }).sort(function (x, y) { return r(x) - r(y); })) + '<div class="rows solo">' + o.filter(function (x) { return !x.im; }).map(function (x) {
      return '<div class="row"><button class="t" type="button" ' + x.act + '><span class="m"><span class="n">' + esc(x.n) + '</span></span><span class="pr">' + x.pr + '</span></button>' + x.add + '</div>'; }).join('') + '</div></section>';
  }
  function story() {
    return '<section class="story" aria-label="İskəndər necə hazırlanır">' + [['et', 'Ət bıçaqdan düşür', 'Qızarmış çörəyin və qatığın yanına.'], ['sous', 'Bibər və sous', 'Qırmızı sous ətin üstünə tökülür.'], ['qapaq', 'İskəndər', 'Mis qapaq masada açılır.']].map(function (x, k) {
      return '<article class="lay"><video muted loop playsinline preload="none" poster="v/' + x[0] + '.webp?v=62" data-v="v/' + x[0] + '.mp4?v=62" aria-hidden="true"></video><div class="ly"><h3>' + x[1] + '</h3><p>' + x[2] + '</p>' + (k === 2 ? '<p class="hb"><button class="btn" type="button" data-form="' + ISK + '">Yığ, ' + money(M.doner[ISK].m.t.pr[0]) + '-dan</button></p>' : '') + '</div></article>'; }).join('') + '</section>';
  }
  function builder() {
    var seg = function (id, name, h) { return '<fieldset class="b-c"><legend>' + name + '</legend><div class="seg" id="' + id + '">' + h + '</div></fieldset>'; };
    return '<button type="button" class="x" data-x aria-label="Bağla">×</button><div class="b-im" id="bIm"></div><div class="b-f"><h2>Öz dönərini yığ</h2>' +
      seg('bF', 'Nədə', M.doner.map(function (f, k) { return '<button type="button" data-f="' + k + '">' + esc(f.n) + '</button>'; }).join('')) +
      seg('bM', 'Hansı ətlə', [['t', 'Toyuq'], ['e', 'Ət'], ['q', 'Qarışıq']].map(function (m) { return '<button type="button" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('')) +
      seg('bS', 'Ölçü', SZ.map(function (n, k) { return '<button type="button" data-s="' + k + '">' + n + '<small></small></button>'; }).join('')) +
      '</div><div class="s-f"><span class="b-tag"><span id="bN"></span><span class="pr" id="bP" aria-live="polite"></span></span><button class="btn" id="bA" type="button">Əlavə et</button></div>';
  }
  var SZ = ['Sadə', 'Orta', 'Böyük'], MT = { t: 'toyuq', e: 'ət', q: 'qarışıq' };
  var TTL = { firin: 'Fırın' };
  $('#menu').innerHTML = M.groups.map(function (g) {
    var t = TTL[g.id] || g.name;
    return '<section class="world w-' + g.id + '" id="g-' + g.id + '" data-g="' + g.id + '"><div class="open"><img src="' + src(g.img, 1) + '" srcset="' + sset(g.img) + '" sizes="(min-width:900px) 100vw,150vw" style="--y:' + pos(g.img, 1.1) + '%;--yw:' + pos(g.img, .5) + '%" alt="" loading="lazy" decoding="async"><div class="ot"><h2 class="cut" data-t="' + esc(t) + '">' + esc(t) + '</h2><p>' + esc(g.line) + '</p></div></div>' +
      (g.id === 'doner' ? forms() + story() : '') + g.secs.map(function (s, k) { return section(g, s, k); }).join('') + '</section>';
  }).join('');
  $('#qur').innerHTML = builder();
  $('#tabs').innerHTML = '<b class="pill"></b>' + M.groups.map(function (g) { return '<a href="#g-' + g.id + '">' + esc(g.tab) + '</a>'; }).join('');

  /* ---------- açıqdır? (08:00–01:00, Bakı) ---------- */
  var hr = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', hour: '2-digit', hour12: false }).format(new Date()) % 24;
  $('#now').textContent = hr >= 8 || hr < 1 ? 'İndi açıqdır, 01:00-dək.' : 'İndi bağlıdır, 08:00-da açılır.';
  /* Yeni il qatı: restoranın öz bayram şəkli, 10 yanvardan sonra özü çıxır */
  var now = new Date(), ny = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 10);
  if (ny) { $('#endImg').src = 'img/p/20261215.webp'; $('#endImg').alt = 'Şaxta baba əlində Puşkin Restoranın çantası ilə'; $('.end h2').textContent = 'Yeni il süfrəsi bizdən'; }

  /* ---------- dönər seçicisi ---------- */
  var b = { f: 0, m: 'e', s: 1 }, GEN = { p: '20260302', big: true };
  function bDraw() {
    var f = M.doner[b.f]; if (!f.m[b.m]) b.m = f.m.t ? 't' : 'e';
    var im = (b.m === 'e' && f.imgE) || f.img || GEN, u = src(im), box = $('#bIm'), cur = $('img:not(.off)', box);
    if (!cur || cur.getAttribute('src') !== u) {
      var n = new Image(); n.className = 'off'; n.alt = ''; n.src = u; box.insertBefore(n, box.firstChild);
      var show = function () { n.classList.remove('off'); if (cur) { cur.classList.add('off'); setTimeout(function () { cur.remove(); }, 380); } };
      n.decode ? n.decode().then(show, show) : show(); cur && $$('img.off', box).slice(1).forEach(function (o) { if (o !== n && o !== cur) o.remove(); });
    }
    $('#bN').textContent = f.n + ', ' + MT[b.m] + ', ' + SZ[b.s].toLowerCase(); var bp = $('#bP'), np = money(f.m[b.m].pr[b.s]); if (bp.textContent !== np) { bp.textContent = np; bp.classList.remove('tick'); void bp.offsetWidth; bp.classList.add('tick'); }
    $$('#bF button').forEach(function (x, k) { x.setAttribute('aria-pressed', k === b.f); });
    $$('#bM button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.m === b.m); x.disabled = !f.m[x.dataset.m]; });
    $$('#bS button').forEach(function (x, k) { x.setAttribute('aria-pressed', k === b.s); $('small', x).textContent = money(f.m[b.m].pr[k]); });
  }
  $('#qur').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.f) b.f = +t.dataset.f; else if (t.dataset.m) b.m = t.dataset.m; else if (t.dataset.s) b.s = +t.dataset.s;
    else if (t.id === 'bA') { var f = M.doner[b.f]; put('Dönər: ' + f.n.toLowerCase() + ', ' + MT[b.m], SZ[b.s], f.m[b.m].pr[b.s], 1); fly($('#bIm img:not(.off)')); return closeD(); }
    bDraw();
  });
  bDraw();
  function openForm(k, m) { b.f = +k; if (m) b.m = m; bDraw(); openD($('#qurD')); $('#qur').scrollTop = 0; var s = $('#bF'), x = s.children[b.f]; s.scrollLeft = x.offsetLeft - 18; }

  /* ---------- siyahı ---------- */
  var L = []; try { L = JSON.parse(localStorage.getItem('puskin')) || []; } catch (e) {}
  var toastT;
  function save() {
    try { localStorage.setItem('puskin', JSON.stringify(L)); } catch (e) {}
    var n = L.reduce(function (a, x) { return a + x.q; }, 0), c = $('#cnt'); $('#dList').hidden = !n; document.body.classList.toggle('has', !!n); c.textContent = n; $('#sum').textContent = money(total()); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
  }
  function put(n, v, pr, q) {
    var o = L.filter(function (x) { return x.n === n && x.v === v; })[0]; if (o) { o.q += q; o.pr = pr; } else L.push({ n: n, v: v, pr: pr, q: q });
    save(); if (navigator.vibrate) navigator.vibrate(8);
    var t = $('#toast'); t.textContent = 'Siyahınıza əlavə olundu'; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 1500);
  }
  var total = function () { return L.reduce(function (a, x) { return a + x.q * x.pr; }, 0); };
  function drawList() {
    var txt = 'Salam! Sifariş vermək istəyirəm:\n' + L.map(function (x) { return x.q + ' × ' + x.n + (x.v ? ' (' + x.v + ')' : '') + ' – ' + money(x.q * x.pr); }).join('\n') + '\nCəmi: ' + money(total());
    $('#liIn').innerHTML = '<div class="li-h"><h2>Siyahım</h2><button type="button" class="x" data-x aria-label="Bağla">×</button></div>' + (!L.length ? '<p class="none">Hələ boşdur. Yeməyin yanındakı + düyməsinə toxunun, sonra siyahını ofisianta göstərin və ya WhatsApp ilə göndərin.</p>' :
      L.map(function (x, k) { return '<div class="li"><span class="m"><span class="n">' + esc(x.n) + '</span><small>' + esc(x.v ? x.v + ', ' : '') + money(x.pr) + '</small></span><span class="qt"><button type="button" data-q="-1" data-k="' + k + '" aria-label="Azalt">−</button><span>' + x.q + '</span><button type="button" data-q="1" data-k="' + k + '" aria-label="Artır">+</button></span></div>'; }).join('') +
      '<p class="sum"><span>Cəmi</span>' + money(total()) + '</p><div class="li-b"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(txt) + '">WhatsApp ilə sifariş et</a><p>Restorandasınızsa, bu ekranı ofisianta göstərin.</p><button type="button" class="clr" data-clr>Siyahını təmizlə</button></div>');
  }
  $('#list').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.q) { var x = L[+t.dataset.k]; x.q += +t.dataset.q; if (x.q < 1) L.splice(+t.dataset.k, 1); save(); drawList(); }
    if ('clr' in t.dataset) { L = []; save(); drawList(); }
  });

  /* ---------- pəncərələr: telefonun geri düyməsi bağlayır ---------- */
  var cur = null, after = null, closing = false; /* closing: iki sürətli toxunuş saytdan çıxarmasın */
  function openD(d) { if (cur) { cur.close(); cur = d; } else { cur = d; history.pushState({ d: 1 }, ''); } document.documentElement.style.overflow = 'hidden'; if (lenis) lenis.stop(); d.showModal(); }
  function closeD(fn) { if (!cur) return fn && fn(); if (closing) return; closing = true; after = fn || null; history.back(); }
  addEventListener('popstate', function () { closing = false; if (cur) { cur.close(); cur = null; } document.documentElement.style.overflow = ''; if (lenis) lenis.start(); var f = after; after = null; if (f) requestAnimationFrame(f); });
  $$('dialog').forEach(function (d) {
    d.addEventListener('cancel', function (e) { e.preventDefault(); closeD(); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) closeD(); });
  });

  /* ---------- məhsul ---------- */
  var st = {};
  function fill(i, dir) {
    var e = ALL[i], it = e.it, sb = e.s.idx, k = sb.indexOf(i), im = it.img; st = { i: i, v: 0, q: 1, g: [] };
    var pic = !im ? '' : im.big ? '<div class="s-im"><img src="' + src(im) + '" alt="' + esc(it.n) + '"></div>' : '<div class="s-pl' + (e.g.id === 'icki' ? ' dr' : '') + '"><img src="' + src(im) + '" alt="' + esc(it.n) + '"></div>';
    $('#shIn').innerHTML = '<button type="button" class="x" data-x aria-label="Bağla">×</button><div id="shM">' + pic + '<div class="s-b' + (im ? '' : ' s-n') + '"><h2>' + esc(it.n) + '</h2>' + (it.d ? '<p class="d">' + esc(it.d) + '</p>' : '') +
      (it.v ? '<fieldset class="opt"><legend>Seçim</legend>' + it.v.map(function (v, j) { return '<button type="button" data-v="' + j + '"><span>' + esc(v[0]) + '</span><b>' + money(v[1]) + '</b></button>'; }).join('') + '</fieldset>' : '') +
      (it.q ? '<fieldset class="opt q"><legend>Qarnir, 3-dək seçin</legend>' + M.qarnir.map(function (g) { return '<button type="button" data-g="' + g + '" aria-pressed="false">' + g + '</button>'; }).join('') + '</fieldset>' : '') + '</div>' +
      '<div class="s-nv">' + (sb[k - 1] != null ? '<button type="button" data-to="' + sb[k - 1] + '">← ' + esc(ALL[sb[k - 1]].it.n) + '</button>' : '') + (sb[k + 1] != null ? '<button type="button" data-to="' + sb[k + 1] + '">' + esc(ALL[sb[k + 1]].it.n) + ' →</button>' : '') + '</div></div>' +
      '<div class="s-f"><span class="qt"><button type="button" data-n="-1" aria-label="Azalt">−</button><span id="sQ">1</span><button type="button" data-n="1" aria-label="Artır">+</button></span><button type="button" class="btn" data-put></button></div>';
    $('#shIn').scrollTop = 0; upd();
    if (dir && !calm) $('#shM').animate([{ transform: 'translateX(' + dir * 60 + 'px)', opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function upd() {
    var it = ALL[st.i].it, pr = it.v ? it.v[st.v][1] : it.pr;
    $$('#sheet [data-v]').forEach(function (x, k) { x.setAttribute('aria-pressed', k === st.v); }); $$('#sheet [data-g]').forEach(function (x) { x.setAttribute('aria-pressed', st.g.indexOf(x.dataset.g) > -1); });
    $('#sQ').textContent = st.q; $('#sheet [data-put]').textContent = 'Əlavə et, ' + money(pr * st.q);
  }
  function step(d) { var sb = ALL[st.i].s.idx, j = sb[sb.indexOf(st.i) + d]; if (j != null) fill(j, d); }
  $('#sheet').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return; var D = t.dataset, it = ALL[st.i].it;
    if (D.v) st.v = +D.v; else if (D.n) st.q = Math.max(1, st.q + +D.n);
    else if (D.g) { var k = st.g.indexOf(D.g); if (k > -1) st.g.splice(k, 1); else { st.g.push(D.g); if (st.g.length > 3) st.g.shift(); } }
    else if (D.to) return fill(+D.to, ALL[st.i].s.idx.indexOf(+D.to) > ALL[st.i].s.idx.indexOf(st.i) ? 1 : -1);
    else if ('put' in D) { put(it.n, [it.v ? it.v[st.v][0] : '', st.g.join(', ')].filter(Boolean).join(', '), it.v ? it.v[st.v][1] : it.pr, st.q); fly($('#shIn img')); return closeD(); }
    else return; upd();
  });
  (function () { var x0, y0, el = $('#shIn'); el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1); }, { passive: true }); })();
  addEventListener('keydown', function (e) { if (cur && cur.id === 'sheet' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1); });

  /* ---------- bölmələr və axtarış ---------- */
  var AL = { sup: 'sorba', kofe: 'qehve', cola: 'coca', durum: 'lavas', borsc: 'bors', kola: 'coca', 'кола': 'coca', doner: 'doner', 'денер': 'донер', beer: 'xirdalan', pive: 'efes', 'пиво': 'efes' };
  /* az, en və ru adlar; dil.js sonra yüklənir, ona görə indeks ilk axtarışda qurulur */
  var IDX;
  function index() {
    IDX = ALL.map(function (e, i) { return { i: i, n: fold(DIL.all(e.it.n)), all: fold([DIL.all(e.it.n), e.it.o, DIL.all(e.s.name), DIL.all(e.it.d), DIL.all(vsub(e.it))].join(' ')) }; });
    var DI = []; M.doner.forEach(function (f, k) { Object.keys(f.m).forEach(function (m) { var n = 'dönər ' + f.n + ' ' + MT[m] + ' ' + DIL.all('Dönər: ' + f.n.toLowerCase() + ', ' + MT[m]); DI.push({ f: k, m: m, n: fold(n), all: fold(n + ' ' + f.m[m].o) }); }); });
    IDX = DI.concat(IDX);
  }
  function hits(v) {
    var w = fold(v).split(' ').filter(Boolean).map(function (t) { return AL[t] || t; }), f = w.join(' '); if (!f) return null; if (!IDX) index();
    var rk = function (o) { return o.n.indexOf(f) === 0 ? 0 : (' ' + o.n).indexOf(' ' + f) > -1 ? 1 : w.every(function (t) { return o.n.indexOf(t) > -1; }) ? 2 : 3; };
    return IDX.filter(function (o) { return w.every(function (t) { return (' ' + o.all).indexOf(' ' + t) > -1 || t.length > 3 && o.all.indexOf(t) > -1; }); }).sort(function (a, b) { return rk(a) - rk(b); });
  }
  function drawNav() {
    var r = hits($('#q').value), h;
    if (!r) h = '<div class="nv">' + M.groups.map(function (g) { return '<h3><a href="#g-' + g.id + '">' + esc(g.name) + '</a></h3>' + (g.id === 'doner' ? '<button type="button" class="s" data-bf="0">Öz dönərini yığ</button>' : '') + g.secs.map(function (s) { return '<a class="s" href="#' + s.id + '">' + esc(s.name) + '</a>'; }).join(''); }).join('') + '<h3><a href="#elaqe">Çatdırılma və əlaqə</a></h3></div>';
    else if (!r.length) h = '<p class="none">«' + esc($('#q').value) + '» tapılmadı. Başqa sözlə yoxlayın: dolma, pide, künəfə.</p>';
    else h = '<p class="found">' + r.length + ' nəticə</p><div class="res">' + r.map(function (o) {
      if (o.f != null) { var f = M.doner[o.f], im = (o.m === 'e' && f.imgE) || f.img; return '<button class="t" type="button" data-bf="' + o.f + '" data-bm="' + o.m + '">' + (im ? '<img src="' + src(im, 1) + '" alt="" loading="lazy">' : '') + '<span class="m"><span class="n">' + f.n + ', ' + MT[o.m] + '</span><small>Dönər, 3 ölçü</small></span><span class="pr">' + money(f.m[o.m].pr[0]) + '-dan</span></button>'; }
      var e = ALL[o.i]; return '<button class="t" type="button" data-ri="' + o.i + '">' + (e.it.img ? '<img src="' + src(e.it.img, 1) + '" alt="" loading="lazy">' : '') + '<span class="m"><span class="n">' + esc(e.it.n) + '</span><small>' + esc(e.s.name) + '</small></span><span class="pr">' + priceT(e.it) + '</span></button>';
    }).join('') + '</div>';
    $('#navB').innerHTML = h;
  }
  /* rəvan scroll (kompüterdə təkər; telefonda barmaq öz axarındadır). Uzaq bölməyə: yaxına keçib oradan sürüşür */
  var lenis = !calm && window.Lenis ? new Lenis({ lerp: .1, autoRaf: true }) : null;
  function jump(id) {
    var el = document.getElementById(id); if (!el) return;
    var at = function () { return el.getBoundingClientRect().top + scrollY - $('#bar').offsetHeight; }, y = at(), far = innerHeight * .9;
    if (!lenis) return scrollTo({ top: y, behavior: 'instant' });
    if (Math.abs(y - scrollY) > far) lenis.scrollTo(y > scrollY ? y - far : y + far, { immediate: true, force: true });
    requestAnimationFrame(function () { lenis.scrollTo(at(), { duration: .95, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, force: true }); });
  }
  function openNav(s) { $('#q').value = ''; drawNav(); openD($('#nav')); $('#nav .in').scrollTop = 0; if (s) $('#q').focus(); else $('#nav .x').focus(); }
  $('#q').addEventListener('input', drawNav); $('#qf').addEventListener('submit', function (e) { e.preventDefault(); $('#q').blur(); });
  $('#navB').addEventListener('click', function (e) {
    var r = e.target.closest('[data-ri]'), f = e.target.closest('[data-bf]');
    if (r) { fill(+r.dataset.ri); openD($('#sheet')); }
    if (f) openForm(f.dataset.bf, f.dataset.bm);
  });
  $('#dQ').addEventListener('click', function () { openNav(true); }); $('#dList').addEventListener('click', function () { drawList(); openD($('#list')); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); var id = a.getAttribute('href').slice(1); return cur ? closeD(function () { jump(id); }) : jump(id); }
    var fm = e.target.closest('[data-form]'); if (fm) return openForm(fm.dataset.form);
    var p = e.target.closest('[data-add]'); if (p) { var i = +p.dataset.add, it = ALL[i].it; if (it.v || it.q) { fill(i); return openD($('#sheet')); } put(it.n, '', it.pr, 1); return fly($('img', p.closest('article') || p)); }
    var t = e.target.closest('#menu [data-i]'); if (t) { fill(+t.dataset.i); openD($('#sheet')); }
  });
  /* zolaqda cari bölmə */
  var tabs = $('#tabs'), pill = $('.pill'), io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { var a = $('a[href="#' + x.target.id + '"]', tabs); x.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    mark();
  }, { rootMargin: '-30% 0px -69% 0px' });
  function mark() {
    var a = $('[aria-current]', tabs); pill.style.opacity = a ? 1 : 0; if (!a) return;
    pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: a.offsetLeft - 12, behavior: calm ? 'instant' : 'smooth' });
  }
  $$('.world').forEach(function (x) { io.observe(x); });
  /* dil dəyişəndə (dil.js resize göndərir): kəsik başlığın surəti və zolaqdakı nişan */
  var hl = 'az'; addEventListener('resize', function () { if (!window.DIL || DIL.l === hl) return; hl = DIL.l; $$('.cut').forEach(function (x) { x.dataset.t = x.textContent; }); mark(); });
  /* ---------- hərəkət ---------- */
  /* yemək «+»-dan siyahı zolağına uçur */
  function fly(im) {
    if (calm || !im || im.tagName !== 'IMG') return;
    var a = im.getBoundingClientRect(), z = Math.min(a.width, a.height, 150), d = $('#dList').getBoundingClientRect(), n = new Image();
    n.src = im.currentSrc || im.src; n.className = 'fly'; n.alt = ''; n.style.cssText = 'width:' + z + 'px;height:' + z + 'px;left:' + (a.left + (a.width - z) / 2) + 'px;top:' + (a.top + (a.height - z) / 2) + 'px;object-position:' + im.style.objectPosition;
    document.body.appendChild(n);
    var x = d.left + 110 - (a.left + a.width / 2), y = innerHeight - 44 - (a.top + a.height / 2);
    n.animate([{ transform: 'none' }, { transform: 'translate(' + x * .35 + 'px,' + (y * .35 - 90) + 'px) scale(.8) rotate(50deg)', offset: .4 }, { transform: 'translate(' + x + 'px,' + y + 'px) scale(.16) rotate(200deg)' }], { duration: 750, easing: 'cubic-bezier(.45,.05,.6,1)' }).onfinish = function () { n.remove(); };
  }
  /* video yalnız ekranda olanda yüklənir və işləyir; «hərəkəti azalt» və «data qənaəti»ndə poster qalır */
  var eco = navigator.connection && navigator.connection.saveData;
  if (!calm && !eco) {
    var vio = new IntersectionObserver(function (en) { en.forEach(function (x) { var v = x.target; if (x.isIntersecting) { if (!v.src) v.src = v.dataset.v; var p = v.play(); p && p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '10% 0px' });
    $$('video[data-v]').forEach(function (v) { vio.observe(v); });
  }
  if (!calm) {
    var ly = scrollY, lt = 0, fast = false; /* sürətli sürüşdürmədə kartlar animasiyasız açılır */
    addEventListener('scroll', function (e) { var dt = e.timeStamp - lt; if (dt > 60) { fast = dt < 400 && Math.abs(scrollY - ly) / dt > 1.6; lt = e.timeStamp; ly = scrollY; } }, { passive: true });
    var up = new IntersectionObserver(function (en) {
      var n = 0; en.forEach(function (x) { if (!x.isIntersecting && x.boundingClientRect.top > 0) return; var t = x.target; up.unobserve(t); if (fast) return t.classList.remove('wait'); t.style.setProperty('--dl', Math.min(n++, 5) * .07 + 's'); t.classList.add('go'); t.classList.remove('wait'); setTimeout(function () { t.classList.remove('go'); }, 1400); });
    }, { rootMargin: '0px 0px -7% 0px' });
    $$('.sec h3,.ti,.g-h,.open h2,.open p,.end-t>*').forEach(function (x) { x.classList.add('wait'); up.observe(x); });
    if (ny) { var sn = document.createElement('div'); sn.className = 'snow'; for (var q = 0; q < 26; q++) { var z = 3 + q % 5 * 1.6; sn.innerHTML += '<i style="left:' + (q * 37 % 100) + '%;width:' + z + 'px;height:' + z + 'px;opacity:' + (.45 + q % 4 * .15) + ';animation-duration:' + (15 - z) + 's;animation-delay:-' + (q * 1.7 % 12) + 's"></i>'; } $('.end').appendChild(sn); }
    var live = new IntersectionObserver(function (en) { en.forEach(function (x) { x.target.classList.toggle('on', x.isIntersecting); }); });
    live.observe($('.end'));
  }
  if (L.length) save();
  history.scrollRestoration = 'manual'; if (location.hash) jump(location.hash.slice(1));
  window.__P = { ALL: ALL, hits: hits, L: function () { return L; } };
})();
