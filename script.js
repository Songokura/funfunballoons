(function () {
  'use strict';
  var D = document, html = D.documentElement;
  html.classList.add('js');
  function cssv(n, d) { var v = getComputedStyle(html).getPropertyValue(n).trim(); return v || d; }
  var RU = /* RU:START */{"meta.title": "Гелиевые шары в Алматы - сеты с ценой | Fun Fun Balloons", "meta.desc": "Гелиевые шары в Алматы: сеты на выписку, день рождения, гендер пати и hen party, коробка-сюрприз. Состав и цена на сайте, сборка день в день, гарантия 3 дня.", "js.occ.vypiska": "Выписка", "js.occ.birthday": "День рождения", "js.occ.gender": "Гендер пати", "js.occ.hen": "Hen party", "js.occ.box": "Коробка-сюрприз", "js.pal.sun": "Бордо и пудра", "js.pal.rose": "Розовый и молочный", "js.pal.sky": "Голубой и белый", "js.pal.lilac": "Сиреневый и пастель", "js.pal.noir": "Чёрный и хром", "js.pal.gender": "Голубые и розовые шары", "js.row.dec": "Убрать один: {n}", "js.row.inc": "Добавить один: {n}", "js.sum.exact": "{s} ₸", "js.sum.from": "от {s} ₸", "js.note.from": "Цена цифры, фигуры и большого шара зависит от размера и оформления. Итог менеджер подтвердит до оплаты.", "js.note.exact": "Сумма по прайсу без доставки.", "js.tag": "Сумма расчёта: {s}", "js.empty": "Добавьте шары, чтобы увидеть сумму.", "js.item.latex": "Латекс", "js.item.chrome": "Хром", "js.item.double": "Дабл-стафф", "js.item.confetti": "С конфетти", "js.item.pompon": "С помпончиками", "js.item.foil": "Фольга", "js.item.ceil_organza": "Шар под потолок, лента органза", "js.item.ceil_wavy": "Шар под потолок, волнистая лента", "js.item.ceil_chiffon": "Шар под потолок, шифоновая лента", "js.item.ceil_satin": "Шар под потолок, атласная лента", "js.item.ceil_shaped": "Шар под потолок, фигурная лента", "js.item.ceil_float": "Парящие шары", "js.item.bubble": "Bubble", "js.item.bubble_fill": "Bubble с любым наполнением", "js.item.giant_latex": "Гигант шар (латекс)", "js.item.giant_glass": "Стеклянный гигант", "js.item.bubble_balloons": "Bubble с шарами", "js.item.bubble_bows": "Bubble с бантиками", "js.item.figure": "Фигура", "js.item.digit": "Цифра", "js.item.figure_floor": "Фигура напольная", "js.item.figure_giant": "Фигура гигант", "js.item.gender": "Gender party", "js.item.hen": "Hen party", "js.item.figure_3photo": "Фигура с 3 фото", "js.item.figure_photo": "Фигура с фото", "js.item.giant_photo": "Гигант шар с фото", "js.item.bubble_photo": "Bubble с фото и наполнением", "js.item.std_figure_photo": "Стандартная фигура с фото", "js.item.ceil_photo": "Шар под потолок с фото", "js.item.box_40": "Коробка-сюрприз 40x40", "js.item.box_60": "Коробка-сюрприз 60x60", "js.item.box_70": "Коробка-сюрприз 70x70", "js.item.garland": "Гирлянда из фотографий", "js.wa.hello": "Здравствуйте! Хочу заказать шары.", "js.wa.occ": "Повод: {o}", "js.wa.age": ", возраст: {a}", "js.wa.colors": "Цвета: {p}", "js.wa.list": "Состав:", "js.wa.total": "Сумма по прайсу: {s}", "js.wa.text": "Надпись: {t}", "js.wa.date": "Дата праздника: {d}", "js.wa.card": "Здравствуйте! Хочу заказать: {n} - {p}.", "js.wa.ask": "Здравствуйте! Подскажите цену: {n}.", "js.wa.box": "Здравствуйте! Хочу заказать коробку-сюрприз {z} - {p}.", "js.wa.ceil": "Здравствуйте! Хочу заказать шары под потолок: {v}, {q} шт - {s}.", "js.wa.form": "Здравствуйте! Заявка с сайта.", "js.wa.name": "Имя: {v}", "js.wa.phone": "Телефон: {v}", "js.wa.calc": "Расчёт: {l}, сумма по прайсу {s}", "js.cat.count": "Показано: {n}", "js.cat.h.vypiska": "Шары на выписку", "js.cat.p.vypiska": "Оформляем выписку день в день: шары под потолок, фигуры, большой шар с надписью.", "js.cat.h.birthday": "Шары на день рождения", "js.cat.h.gender": "Шары на гендер пати", "js.cat.h.hen": "Шары на hen party", "js.cat.h.box": "Коробка-сюрприз", "js.box.count": "{n} из 40", "js.box.price": "Коробка {z} - {p}", "js.box.alt": "Коробка-сюрприз {z} с надписью «{t}»", "js.rib.organza": "Органза", "js.rib.wavy": "Волнистая", "js.rib.chiffon": "Шифоновая", "js.rib.satin": "Атласная", "js.rib.shaped": "Фигурная", "js.rib.float": "Парящие шары", "js.ceil.sum": "{q} x {p} = {s}", "js.ceil.alt": "Шары под потолком, лента: {v}", "js.incalc": "В расчёте: {q}", "js.price.add": "Добавить в расчёт: {n}", "js.garland.opt": "{n} фото - {s}", "js.form.calc": "К заявке приложим ваш расчёт: {s}.", "js.err.name": "Укажите имя.", "js.err.phone": "Укажите номер телефона.", "js.err.phone2": "Проверьте номер: нужно 11 цифр, например +7 747 234 85 80.", "js.err.date": "Выберите дату праздника.", "js.err.date2": "Эта дата уже прошла. Выберите сегодняшнюю или более позднюю.", "js.err.occ": "Выберите повод.", "pick.add": "Добавить: {n}", "kit.n": "Позиций: {n}", "kit.empty": "Добавьте позиции из прайса справа.", "kit.rm": "Убрать: {n}", "js.ceil.cap": "{v} · {q} шт", "form.edit": "Изменить расчёт", "price.close": "Свернуть прайс", "price.open": "Открыть весь прайс", "js.cat.h.akcii": "Сеты по акции", "js.cat.p.akcii": "Сеты по 9 490 ₸: надпись и транспортировочный пакет - в подарок. Сеты с персонажем - 9 000 и 10 000 ₸.", "js.cat.h.dop": "Дополнения к заказу", "js.cat.p.dop": "Хлопушки, свечи, надписи на стену, гирлянды и шары с вашими фото. Можно добавить к любому сету.", "btn.more": "Подробнее", "dlg.sost": "Состав", "dlg.desc": "Описание", "dlg.ask": "Цена - по запросу", "dlg.gift": "Надпись и транспортировочный пакет - в подарок", "dlg.unit": "{s} за штуку", "dlg.qty": "Количество", "dlg.add.h": "Дополнить заказ", "dlg.add": "Добавить", "dlg.total": "Итого", "dlg.total.add": "Дополнения", "dlg.c1": "Сборка день в день, гарантия на шары 3 дня", "dlg.c2": "Доставка по Алматы или самовывоз: проспект Райымбека, 255", "dlg.c3": "Оплата переводом, Kaspi Red и Kaspi рассрочка", "dlg.prev": "Предыдущее фото", "dlg.next": "Следующее фото", "dlg.ph": "Фото {n}", "js.wa.extra": "Дополнительно:", "js.wa.sum": "Итого: {s}", "js.item.popper": "Хлопушка", "js.item.candle": "Свеча-цифра", "js.item.banner": "Надпись на стену", "js.item.banner_p": "Надпись «Пинтерест» на стену", "dlg.unit.g": "{s} за фото"}/* RU:END */;
  var WA = 'https://wa.me/77472348580';
  var NB = '\u00A0';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DESK = window.matchMedia('(min-width: 1180px)');
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var VER = (function () { var s = (D.currentScript && D.currentScript.src) || ''; var m = s.match(/[?&]v=([^&]+)/); return m ? m[1] : ''; })();
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var gsap = window.gsap;

  /* ---------- языки ---------- */
  var lang = 'ru', DICT = { ru: RU }, h1split = null;
  function t(k, v) {
    var d = DICT[lang] || RU, s = d[k];
    if (s == null) s = RU[k];
    if (s == null) return k;
    if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  }
  function loadLang(l, cb) {
    if (l === 'ru' || DICT[l]) return cb(true);
    var g = l === 'kk' ? 'SITE_KK' : 'SITE_EN', s = D.createElement('script');
    s.src = 'assets/lang/' + l + '.js' + (VER ? '?v=' + VER : '');
    s.onload = function () { DICT[l] = window[g]; cb(!!DICT[l]); };
    s.onerror = function () { cb(false); };
    D.head.appendChild(s);
  }
  function setLang(l, save) {
    loadLang(l, function (ok) {
      lang = ok ? l : 'ru';
      if (save) { try { localStorage.setItem('ffb-lang', lang); } catch (e) {} }
      applyLang();
    });
  }
  function tr(k, ru) { if (lang === 'ru') return RU[k] != null ? RU[k] : ru; var v = DICT[lang][k]; return v != null ? v : ru; }
  function applyLang() {
    html.lang = lang;
    if (h1split) { try { h1split.revert(); } catch (e) {} h1split = null; }
    $$('[data-i18n]').forEach(function (el) {
      if (el._ru == null) el._ru = el.textContent;
      var v = tr(el.getAttribute('data-i18n'), el._ru);
      if (el.textContent !== v) el.textContent = v;
    });
    if (typeof fitH1 === 'function') setTimeout(fitH1, 0);
    $$('[data-i18n-attr]').forEach(function (el) {
      el._ruA = el._ruA || {};
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) {
        var a = p.split(':')[0], k = p.split(':')[1];
        if (el._ruA[a] == null) el._ruA[a] = el.getAttribute(a) || '';
        el.setAttribute(a, tr(k, el._ruA[a]));
      });
    });
    $$('.err').forEach(function (e) { if (e._k && e.textContent) e.textContent = t(e._k); });
    D.title = t('meta.title');
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    refresh(true);
    priceTg();
  }

  /* ---------- числа и деньги ---------- */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB); }
  function money(n, from) { return t(from ? 'js.sum.from' : 'js.sum.exact', { s: fmt(n) }); }
  function plain(s) { return s.replace(/\u00A0/g, ' '); }
  function waUrl(msg) { return WA + '?text=' + encodeURIComponent(plain(msg)); }

  /* ---------- прайс из разметки ---------- */
  var ITEMS = {}, ORDER = [];
  $$('[data-item]').forEach(function (el) {
    var k = el.getAttribute('data-item');
    ITEMS[k] = { price: +el.getAttribute('data-price'), from: el.getAttribute('data-from') === '1', max: +el.getAttribute('data-max'), thumb: el.getAttribute('data-thumb') || '', el: el };
    ORDER.push(k);
  });
  var GARLAND = [0, 7, 9, 15];
  function isBox(k) { return k.indexOf('box_') === 0; }

  /* ---------- состояние расчёта ---------- */
  var S = { occ: 'birthday', age: 7, pal: 'sun', items: {}, text: '', box: 60, custom: false };
  var CEIL = { type: 'ceil_organza', qty: 20 };
  function preset(occ, age) {
    if (occ === 'vypiska') return { giant_glass: 1, latex: 6 };
    if (occ === 'gender') return { gender: 1, latex: 6 };
    if (occ === 'hen') return { hen: 1, chrome: 6 };
    if (occ === 'box') { var o = { latex: 5 }; o['box_' + S.box] = 1; return o; }
    if (age <= 3) return { digit: 1, latex: 7 };
    if (age <= 9) return { digit: 1, figure: 1, latex: 9, foil: 1 };
    if (age <= 12) return { digit: 2, figure: 1, latex: 9, foil: 1 };
    if (age <= 17) return { digit: 2, latex: 10 };
    return { digit: 2, latex: 7, chrome: 3 };
  }
  function parsePreset(s) { var o = {}; (s || '').split(',').forEach(function (p) { var a = p.split(':'); if (a[0] && ITEMS[a[0]]) o[a[0]] = +a[1]; }); return o; }
  function rowSum(k) { return ITEMS[k].price * (S.items[k] || 0); }
  function total(items) {
    var sum = 0, from = false, n = 0; items = items || S.items;
    ORDER.forEach(function (k) { var q = items[k] || 0; if (q > 0) { sum += ITEMS[k].price * q; n += q; if (ITEMS[k].from) from = true; } });
    return { sum: sum, from: from, n: n };
  }
  var lastK = null;
  function setQty(k, q) {
    var it = ITEMS[k]; if (!it) return;
    if (q > (S.items[k] || 0)) lastK = k;
    q = clamp(q, 0, it.max);
    if (isBox(k) && q > 0) { ORDER.forEach(function (x) { if (isBox(x)) delete S.items[x]; }); S.box = +k.slice(4); syncBoxRadio(); }
    if (q > 0) S.items[k] = q; else delete S.items[k];
    S.custom = true;
    refresh();
  }
  function stepQty(k, d) {
    if (k === 'garland') { var i = GARLAND.indexOf(S.items.garland || 0); if (i < 0) i = 0; return setQty(k, GARLAND[clamp(i + d, 0, GARLAND.length - 1)]); }
    setQty(k, (S.items[k] || 0) + d);
  }
  function hasBox() { return ORDER.some(function (k) { return isBox(k) && S.items[k]; }); }

  /* ---------- цвет ---------- */
  function rgb(c) { c = c.replace('#', ''); if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2]; return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, k) { var x = rgb(a), y = rgb(b); return '#' + [0, 1, 2].map(function (i) { var v = Math.round(x[i] + (y[i] - x[i]) * k); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(c) { var x = rgb(c); return (x[0] * .299 + x[1] * .587 + x[2] * .114) / 255; }
  var INK = '#33101C', LINE = 'rgba(51,16,28,.42)';
  var PALS = {
    sun: { latex: ['#8A1A3C', '#F6BDC8', '#FFFFFF', '#C2415F', '#FBDFCB'], metal: ['gold'], digit: '#D98A9C', glass: '#FBE4E6', fig: ['#F6BDC8', '#8A1A3C'], rib: '#7E1737' },
    rose: { latex: ['#F5A8BB', '#FFE0E6', '#FFFFFF', '#EE86A1', '#FBF1EA'], metal: ['rose'], digit: '#F29DB2', glass: '#FDE8EC', fig: ['#F5A8BB', '#FFE0E6'], rib: '#C24D6E' },
    sky: { latex: ['#9DB8CC', '#4F6E86', '#F4EFE6', '#B7C0A6', '#DCE7EE'], metal: ['silver'], digit: '#8FAEC4', glass: '#DCE7EE', fig: ['#9DB8CC', '#F4EFE6'], rib: '#4F6E86' },
    lilac: { latex: ['#C3B5D6', '#F2C6B4', '#B7C6A8', '#EFE0B8', '#8E7BAA'], metal: ['gold'], digit: '#B6A6CC', glass: '#E6DEEE', fig: ['#F2C6B4', '#C3B5D6'], rib: '#8E7BAA' },
    noir: { latex: ['#2B2826', '#F4EEE4', '#8E8A86', '#45403C', '#D9B56A'], metal: ['gold', 'silver'], digit: '#D4A843', glass: '#E9DFCB', fig: ['#D9B56A', '#45403C'], rib: '#1E1B18' },
    gender: { latex: ['#9DB8CC', '#E5B3B8'], metal: ['silver'], digit: '#C3B5D6', glass: '#F4EAE0', fig: ['#9DB8CC', '#E5B3B8'], rib: '#8E8A86' }
  };
  var METAL = {
    gold: ['#FFF7D6', '#F2C95E', '#A9761B', '#F7DF9B', '#C79A34'],
    silver: ['#FFFFFF', '#D7DBE0', '#868D96', '#ECEFF2', '#A9B0B8'],
    rose: ['#FFEDE6', '#EDB3A4', '#B26C5E', '#F7D3C8', '#CB8878']
  };
  var defs = $('#defs'), made = {};
  function addDef(s) { var g = D.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = s; while (g.firstChild) defs.appendChild(g.firstChild); }
  function grad(kind, c) {
    var id = kind + '-' + c.replace('#', '');
    if (made[id]) return id; made[id] = 1;
    var s, m;
    if (kind === 'r') {
      s = '<radialGradient id="' + id + '" cx=".36" cy=".3" r=".86"><stop offset="0" stop-color="' + mix(c, '#ffffff', .6) + '"/><stop offset=".4" stop-color="' + c + '"/><stop offset=".84" stop-color="' + mix(c, '#3a1a0c', .24) + '"/><stop offset="1" stop-color="' + mix(c, '#ffffff', .1) + '"/></radialGradient>';
    } else if (kind === 'm') {
      m = METAL[c] || [mix(c, '#fff', .75), c, mix(c, '#20100a', .4), mix(c, '#fff', .5), mix(c, '#20100a', .15)];
      s = '<radialGradient id="' + id + '" cx=".34" cy=".28" r=".9"><stop offset="0" stop-color="' + m[0] + '"/><stop offset=".3" stop-color="' + m[1] + '"/><stop offset=".64" stop-color="' + m[2] + '"/><stop offset=".84" stop-color="' + m[3] + '"/><stop offset="1" stop-color="' + m[4] + '"/></radialGradient>';
    } else if (kind === 'f') {
      s = '<linearGradient id="' + id + '" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="' + mix(c, '#fff', .62) + '"/><stop offset=".32" stop-color="' + c + '"/><stop offset=".62" stop-color="' + mix(c, '#2a1408', .26) + '"/><stop offset=".8" stop-color="' + mix(c, '#fff', .34) + '"/><stop offset="1" stop-color="' + mix(c, '#2a1408', .12) + '"/></linearGradient>';
    } else if (kind === 'd') {
      s = '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="92" y2="150">' + [[0, '#fff', .7], [.16, '#fff', .1], [.3, (rgb(c)[0] > 225 ? '#B84A0A' : '#2a1408'), .22], [.42, '#fff', .55], [.56, '#fff', 0], [.72, (rgb(c)[0] > 225 ? '#B84A0A' : '#2a1408'), .26], [.86, '#fff', .45], [1, (rgb(c)[0] > 225 ? '#B84A0A' : '#2a1408'), .12]].map(function (q) { return '<stop offset="' + q[0] + '" stop-color="' + mix(c, q[1], q[2]) + '"/>'; }).join('') + '</linearGradient>';
    } else if (kind === 'd2') {
      s = '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="92" y2="150">' + [[0, '#fff', .35], [.22, '#fff', 0], [.46, '#fff', .42], [.64, (rgb(c)[0] > 225 ? '#B84A0A' : '#2a1408'), .05], [.82, '#fff', .24], [1, (rgb(c)[0] > 225 ? '#B84A0A' : '#2a1408'), .03]].map(function (q) { return '<stop offset="' + q[0] + '" stop-color="' + mix(c, q[1], q[2]) + '"/>'; }).join('') + '</linearGradient>';
    } else {
      s = '<radialGradient id="' + id + '" cx=".4" cy=".34" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".62" stop-color="' + mix(c, '#fff', .5) + '" stop-opacity=".3"/><stop offset="1" stop-color="' + c + '" stop-opacity=".72"/></radialGradient>';
    }
    addDef(s);
    return id;
  }

  /* ---------- рисунок: шары ---------- */
  function sp(d, k) { return d.replace(/-?\d*\.?\d+/g, function (n) { return ' ' + (+(n * k).toFixed(1)); }); }
  function rnd(seed) { var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var BODY = 'M0 1.25C-.33 1.05-1 .56-1-.2C-1-.85-.56-1.2 0-1.2C.56-1.2 1-.85 1-.2C1 .56.33 1.05 0 1.25Z';
  var KNOT = 'M-.1 1.22L.1 1.22L.15 1.43Q0 1.36-.15 1.43Z';
  var HL = 'M-.66-.4C-.63-.72-.45-.94-.2-1';
  var RIM = 'M.8.14C.72.56.46.88.2 1.02';
  var GBODY = 'M0 1.1C-.22 1.05-1 .62-1-.04C-1-.62-.56-1.04 0-1.04C.56-1.04 1-.62 1-.04C1 .62.22 1.05 0 1.1Z';
  var HEART = 'M0 1C-.36.7-1.05.25-1.05-.36C-1.05-.8-.72-1.04-.42-1.04C-.2-1.04-.05-.94 0-.74C.05-.94.2-1.04.42-1.04C.72-1.04 1.05-.8 1.05-.36C1.05.25.36.7 0 1Z';
  function shine(r, a) {
    return '<path d="' + sp(RIM, r) + '" fill="none" stroke="#fff" stroke-opacity="' + (a || .3) + '" stroke-width="' + (r * .07).toFixed(1) + '" stroke-linecap="round"/>' +
      '<path d="' + sp(HL, r) + '" fill="none" stroke="#fff" stroke-opacity=".92" stroke-width="' + (r * .1).toFixed(1) + '" stroke-linecap="round"/>' +
      '<circle cx="' + (-.7 * r).toFixed(1) + '" cy="' + (-.12 * r).toFixed(1) + '" r="' + (r * .055).toFixed(1) + '" fill="#fff" fill-opacity=".92"/>';
  }
  function dotsIn(r, cols, n, big, seed) {
    var s = '', i, a, d, x, y;
    for (i = 0; i < n; i++) {
      a = rnd(seed + i * 3.1) * 6.283; d = Math.sqrt(rnd(seed + i * 7.7)) * .74;
      x = Math.cos(a) * d * r; y = (Math.sin(a) * d * 1.06 - .08) * r;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * (big ? .085 : .05) * (.7 + rnd(seed + i) * .6)).toFixed(1) + '" fill="' + cols[i % cols.length] + '"/>';
    }
    return s;
  }
  function balloon(r, c, type, P, seed) {
    var fill, extra = '', kc;
    if (type === 'chrome') {
      fill = 'url(#' + grad('m', c) + ')'; kc = (METAL[c] || [0, 0, c])[2];
      extra = '<path d="' + sp('M-.56.5C-.2.82.3.8.62.42', r) + '" fill="none" stroke="' + (METAL[c] || ['#fff'])[0] + '" stroke-opacity=".5" stroke-width="' + (r * .07).toFixed(1) + '" stroke-linecap="round"/>';
    } else if (type === 'confetti' || type === 'pompon') {
      fill = 'url(#' + grad('g', '#F1E4CF') + ')'; kc = '#EFE3D0';
      extra = dotsIn(r, P.latex.slice(0, 3).concat(type === 'confetti' ? ['#D9B56A'] : []), type === 'confetti' ? 26 : 10, type === 'pompon', seed);
    } else {
      fill = 'url(#' + grad('r', c) + ')'; kc = mix(c, '#3a1a0c', .18);
      if (type === 'double') extra = '<path d="' + sp(BODY, r * .8) + '" fill="' + mix(c, '#3a1a0c', .16) + '" fill-opacity=".32" transform="translate(0 ' + (-r * .04).toFixed(1) + ')"/>';
    }
    return {
      h: '<path d="' + sp(KNOT, r) + '" fill="' + kc + '" stroke="' + LINE + '" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="' + sp(BODY, r) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round"/>' + extra + shine(r, type === 'chrome' ? .5 : .3),
      ax: 0, ay: 1.4 * r, e: [-r, -1.2 * r, r, 1.43 * r]
    };
  }
  function roundPoly(pts, f) {
    var n = pts.length, d = '', i, a, b, c, p1, p2;
    for (i = 0; i < n; i++) {
      a = pts[(i + n - 1) % n]; b = pts[i]; c = pts[(i + 1) % n];
      p1 = [b[0] + (a[0] - b[0]) * f, b[1] + (a[1] - b[1]) * f]; p2 = [b[0] + (c[0] - b[0]) * f, b[1] + (c[1] - b[1]) * f];
      d += (i ? 'L' : 'M') + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + 'Q' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d + 'Z';
  }
  function starPts(R, r) { var p = [], i, a; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; p.push([Math.cos(a) * (i % 2 ? r : R), Math.sin(a) * (i % 2 ? r : R)]); } return p; }
  function foilStar(r, c) {
    var R = r * 1.2, d = roundPoly(starPts(R, R * .52), .3), d2 = roundPoly(starPts(R * .84, R * .42), .3), cr = '', i, a;
    for (i = 0; i < 5; i++) { a = -Math.PI / 2 + (i * 2 + 1) * Math.PI / 5; cr += 'M' + (Math.cos(a) * R * .5).toFixed(1) + ' ' + (Math.sin(a) * R * .5).toFixed(1) + 'L' + (Math.cos(a) * R * .2).toFixed(1) + ' ' + (Math.sin(a) * R * .2).toFixed(1); }
    return {
      h: '<path d="' + d + '" fill="url(#' + grad('f', c) + ')" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="' + cr + '" fill="none" stroke="' + mix(c, '#2a1408', .3) + '" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="' + d2 + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round"/>' +
        '<path d="' + sp('M-.34-.3C-.28-.52-.16-.7-.04-.82', R) + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="' + (R * .07).toFixed(1) + '" stroke-linecap="round"/>',
      ax: 0, ay: R * .5, e: [-R, -R, R, R * .85]
    };
  }
  function foilHeart(r, c, photo) {
    var R = r * 1.08;
    return {
      h: '<path d="' + sp(HEART, R) + '" fill="url(#' + grad('f', c) + ')" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="' + sp(HEART, R * .84) + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round" transform="translate(0 ' + (-R * .02).toFixed(1) + ')"/>' +
        '<path d="' + sp('M0-.72L0-.4M-.1-.66L-.2-.44M.1-.66L.2-.44', R) + '" fill="none" stroke="' + mix(c, '#2a1408', .3) + '" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="' + sp('M-.82-.3C-.8-.6-.64-.8-.44-.84', R) + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="' + (R * .07).toFixed(1) + '" stroke-linecap="round"/>' + (photo ? photoFrame(R * .36, 0, -R * .1) : ''),
      ax: 0, ay: R, e: [-R * 1.05, -R * 1.05, R * 1.05, R]
    };
  }
  function photoFrame(w, x, y) {
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(-5)"><rect x="' + (-w).toFixed(1) + '" y="' + (-w * 1.15).toFixed(1) + '" width="' + (2 * w).toFixed(1) + '" height="' + (2.4 * w).toFixed(1) + '" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="' + (-w * .8).toFixed(1) + '" y="' + (-w * .95).toFixed(1) + '" width="' + (1.6 * w).toFixed(1) + '" height="' + (1.6 * w).toFixed(1) + '" fill="#E6D3C3"/>' +
      '<circle cx="0" cy="' + (-w * .35).toFixed(1) + '" r="' + (w * .3).toFixed(1) + '" fill="' + INK + '"/><path d="M' + (-w * .6).toFixed(1) + ' ' + (w * .65).toFixed(1) + 'Q0 ' + (-w * .25).toFixed(1) + ' ' + (w * .6).toFixed(1) + ' ' + (w * .65).toFixed(1) + 'Z" fill="' + INK + '"/></g>';
  }
  function bear(s) {
    var C = '#DDA468', cs = [[-.5, -.92, .27], [.5, -.92, .27], [-.62, .22, .24], [.62, .22, .24], [-.34, 1, .27], [.34, 1, .27], [0, .44, .6], [0, -.5, .62]], a = '', b = '';
    cs.forEach(function (c) {
      a += '<circle cx="' + (c[0] * s).toFixed(1) + '" cy="' + (c[1] * s).toFixed(1) + '" r="' + (c[2] * s).toFixed(1) + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="4.4"/>';
      b += '<circle cx="' + (c[0] * s).toFixed(1) + '" cy="' + (c[1] * s).toFixed(1) + '" r="' + (c[2] * s).toFixed(1) + '" fill="url(#' + grad('r', C) + ')"/>';
    });
    function el(x, y, rx, ry, f, o) { return '<ellipse cx="' + (x * s).toFixed(1) + '" cy="' + (y * s).toFixed(1) + '" rx="' + (rx * s).toFixed(1) + '" ry="' + (ry * s).toFixed(1) + '" fill="' + f + '"' + (o ? ' fill-opacity="' + o + '"' : '') + '/>'; }
    return {
      h: a + b + el(-.5, -.92, .13, .13, '#F3D9B4') + el(.5, -.92, .13, .13, '#F3D9B4') + el(0, .48, .34, .38, '#F3D9B4', .8) + el(0, -.36, .27, .2, '#F8E8CC') +
        el(0, -.44, .08, .055, INK) + el(-.25, -.62, .05, .06, INK) + el(.25, -.62, .05, .06, INK) + el(-.34, 1.02, .12, .1, '#F3D9B4') + el(.34, 1.02, .12, .1, '#F3D9B4') +
        '<path d="' + sp('M-.1-.32Q0-.22.1-.32', s) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="' + sp('M-.42-.78C-.36-.94-.22-1.04-.06-1.06', s) + '" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="' + (s * .06).toFixed(1) + '" stroke-linecap="round"/>',
      ax: 0, ay: 1.26 * s, e: [-.9 * s, -1.2 * s, .9 * s, 1.28 * s]
    };
  }
  function cake(s, c1, c2) {
    var cr = '#FFF6E2', h = '', i, x;
    function rect(x, y, w, hh, rx, f) { return '<rect x="' + (x * s).toFixed(1) + '" y="' + (y * s).toFixed(1) + '" width="' + (w * s).toFixed(1) + '" height="' + (hh * s).toFixed(1) + '" rx="' + (rx * s).toFixed(1) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>'; }
    for (i = -1; i <= 1; i++) {
      x = i * .3;
      h += rect(x - .05, -.74, .1, .42, .03, '#fff') + '<path d="' + sp('M0-.76C-.1-.86-.02-.96 0-1.04C.02-.96.1-.86 0-.76Z', s) + '" transform="translate(' + (x * s).toFixed(1) + ' 0)" fill="#FFC93A" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
    }
    h += '<ellipse cx="0" cy="' + (1.0 * s).toFixed(1) + '" rx="' + (.98 * s).toFixed(1) + '" ry="' + (.11 * s).toFixed(1) + '" fill="#fff" stroke="' + INK + '" stroke-width="2.2"/>';
    h += rect(-.82, .3, 1.64, .7, .14, 'url(#' + grad('f', c1) + ')');
    h += '<path d="' + sp('M-.82.46q.137.2.273 0t.273 0t.273 0t.273 0t.273 0t.275 0L.82.42Q.82.3.68.3L-.68.3Q-.82.3-.82.46Z', s) + '" fill="' + cr + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    h += rect(-.56, -.34, 1.12, .66, .12, 'url(#' + grad('f', c2) + ')');
    h += '<path d="' + sp('M-.56-.2q.14.18.28 0t.28 0t.28 0t.28 0L.56-.22Q.56-.34.44-.34L-.44-.34Q-.56-.34-.56-.2Z', s) + '" fill="' + cr + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    h += '<path d="' + sp('M-.7.62L-.7.86M-.44.05L-.44.2', s) + '" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="' + (s * .06).toFixed(1) + '" stroke-linecap="round"/>';
    return { h: h, ax: 0, ay: 1.1 * s, e: [-1 * s, -1.05 * s, 1 * s, 1.12 * s] };
  }
  var DIG = [
    'M50 24C30 24 22 50 22 75C22 100 30 126 50 126C70 126 78 100 78 75C78 50 70 24 50 24Z',
    'M34 48L56 24L56 127',
    'M24 50C24 16 78 16 77 50C76 72 42 96 24 126L79 126',
    'M25 38C40 16 77 22 75 47C74 64 58 72 47 73C63 74 79 84 77 103C75 131 37 134 23 112',
    'M64 127L64 24L21 97L82 97',
    'M75 24L34 24L28 72C42 59 79 63 79 94C79 129 37 134 23 112',
    'M70 27C42 25 22 60 22 92C22 114 35 127 50 127C66 127 78 114 78 98C78 81 66 70 50 70C36 70 25 79 22 92',
    'M23 24L78 24L45 127',
    'M50 73C32 73 27 59 27 48C27 32 38 23 50 23C62 23 73 32 73 48C73 59 68 73 50 73C30 73 22 88 22 101C22 118 35 127 50 127C65 127 78 118 78 101C78 88 70 73 50 73Z'
  ];
  var DIGAX = [0, 6, 2, 0, 14, 0, 0, -5, 0, 0];
  function digit(n, k, c) {
    var p = DIG[n === 9 ? 6 : n], rot = n === 9 ? ' transform="rotate(180 50 75)"' : '', c2 = mix(c, '#2a1408', .3), c1 = mix(c, '#ffffff', .6);
    function st(w, col, x) { return '<path d="' + p + '"' + rot + ' fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linejoin="round" ' + (x || 'stroke-linecap="round"') + '/>'; }
    return {
      h: '<g transform="scale(' + k.toFixed(3) + ') translate(-50 -75)">' + st(33, INK) + st(29, mix(c, '#2a1408', .34)) + st(26.5, 'url(#' + grad('d', c) + ')') +
        st(26.5, c2, 'stroke-dasharray=".9 10.5" stroke-opacity=".5"') +
        st(17, 'url(#' + grad('d2', c) + ')', 'stroke-linecap="round" stroke-opacity=".9"') +
        '<g transform="translate(-5.2 -5)">' + st(4.6, '#fff', 'stroke-linecap="round" stroke-opacity=".92" stroke-dasharray="26 20 5 60"') + '</g>' +
        '<g transform="translate(6.4 6.2)">' + st(2, '#fff', 'stroke-linecap="round" stroke-opacity=".5" stroke-dasharray="18 34"') + '</g></g>',
      ax: DIGAX[n] * k, ay: 67 * k, e: [-44 * k, -69 * k, 44 * k, 69 * k]
    };
  }
  function miniBow(x, y, s, c) {
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s + ')"><path d="M0 0C-10-9-17-4-13 3C-10 8-3 4 0 0C10-9 17-4 13 3C10 8 3 4 0 0Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/></g>';
  }
  function giant(R, kind, P, seed) {
    var glass = kind !== 'giant_latex', c = glass ? P.glass : P.latex[0], inner = '', fs = R * .3, f = 'font-family="Montserrat,sans-serif" font-weight="700" text-anchor="middle"', i, a;
    function tx(s, y, col, size) { return '<text x="0" y="' + (y * R).toFixed(1) + '" ' + f + ' font-size="' + (size || fs).toFixed(1) + '" fill="' + col + '">' + s + '</text>'; }
    if (kind === 'gender') inner = tx('Boy', -.28, '#2F8FD8') + tx('or', .0, INK, fs * .7) + tx('Girl', .36, '#E9668F');
    else if (kind === 'hen') inner = tx('Hen', -.12, INK) + tx('party', .22, INK) + '<path d="' + sp(HEART, R * .1) + '" transform="translate(0 ' + (R * .5).toFixed(1) + ')" fill="' + P.rib + '"/>';
    else if (kind === 'giant_glass') inner = '<path d="' + sp(HEART, R * .2) + '" transform="translate(0 ' + (-R * .12).toFixed(1) + ')" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="' + sp('M-.42.3q.07-.1.14 0t.14 0t.14 0t.14 0t.14 0t.14 0M-.26.48q.065-.09.13 0t.13 0t.13 0t.13 0', R) + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
    else if (kind === 'bubble_fill') inner = dotsIn(R, P.latex.slice(0, 3).concat(['#D9B56A']), 40, false, seed + 3);
    else if (kind === 'bubble_balloons') { for (i = 0; i < 6; i++) { a = i * 1.047 + .4; inner += '<circle cx="' + (Math.cos(a) * R * .42).toFixed(1) + '" cy="' + (Math.sin(a) * R * .4 + R * .1).toFixed(1) + '" r="' + (R * .2).toFixed(1) + '" fill="url(#' + grad('r', P.latex[i % P.latex.length]) + ')" stroke="' + INK + '" stroke-width="1.3"/>'; } }
    else if (kind === 'bubble_bows') { for (i = 0; i < 5; i++) { a = i * 1.257 + .2; inner += miniBow(Math.cos(a) * R * .5, Math.sin(a) * R * .46, 1, P.rib); } }
    else if (kind === 'giant_photo' || kind === 'bubble_photo') inner = (kind === 'bubble_photo' ? dotsIn(R, P.latex.slice(0, 3), 22, false, seed + 1) : '') + photoFrame(R * .3, 0, -R * .05);
    var fill = glass ? 'url(#' + grad('g', c) + ')' : 'url(#' + grad('r', c) + ')';
    return {
      h: '<path d="' + sp('M-.06 1.08L.06 1.08L.1 1.22Q0 1.17-.1 1.22Z', R) + '" fill="' + mix(c, '#3a1a0c', .15) + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        (glass ? '<path d="' + sp(GBODY, R) + '" fill="#FFFDF8" fill-opacity=".5"/>' : '') +
        '<path d="' + sp(GBODY, R) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + inner +
        '<path d="' + sp('M-.7-.3C-.66-.62-.46-.84-.2-.9', R) + '" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="' + (R * .065).toFixed(1) + '" stroke-linecap="round"/>' +
        '<circle cx="' + (-.74 * R).toFixed(1) + '" cy="' + (-.06 * R).toFixed(1) + '" r="' + (R * .035).toFixed(1) + '" fill="#fff"/>' +
        '<path d="' + sp('M.82.1C.74.5.5.8.24.94', R) + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="' + (R * .04).toFixed(1) + '" stroke-linecap="round"/>' +
        miniBow(0, R * 1.24, .8, P.rib),
      ax: 0, ay: 1.26 * R, e: [-R, -1.04 * R, R, 1.3 * R]
    };
  }
  function wrapLines(txt, max) {
    var w = String(txt).trim().split(/\s+/), L = [], c = '';
    w.forEach(function (x) { if (c && (c + ' ' + x).length > max) { L.push(c); c = x; } else c = c ? c + ' ' + x : x; });
    if (c) L.push(c);
    return L;
  }
  function boxShape(w, text, P) {
    var hh = w * .92, x0 = -w / 2, L = wrapLines(text || '', 12), maxLen = 1, fs, ty, s, i;
    L.forEach(function (l) { maxLen = Math.max(maxLen, l.length); });
    fs = Math.min(w * .86 / (maxLen * .62), hh * .62 / (Math.max(L.length, 1) * 1.18), w * .2);
    function flap(sx) {
      return '<path d="M' + (sx * w / 2).toFixed(1) + ' 0L' + (sx * (w / 2 + w * .34)).toFixed(1) + ' ' + (-w * .16).toFixed(1) + 'L' + (sx * (w / 2 + w * .3)).toFixed(1) + ' ' + (-w * .27).toFixed(1) + 'L' + (sx * (w / 2 - w * .06)).toFixed(1) + ' ' + (-w * .1).toFixed(1) + 'Z" fill="#F3E7D3" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    s = '<path d="M' + (x0 + w * .06).toFixed(1) + ' ' + (-w * .1).toFixed(1) + 'L' + (-x0 - w * .06).toFixed(1) + ' ' + (-w * .1).toFixed(1) + 'L' + (-x0).toFixed(1) + ' 0L' + x0.toFixed(1) + ' 0Z" fill="#CDBFA8" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + flap(-1) + flap(1) +
      '<rect x="' + x0.toFixed(1) + '" y="0" width="' + w.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="4" fill="#FFFBF3" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M' + (-x0 - w * .03 - 1).toFixed(1) + ' 3L' + (-x0 - w * .03 - 1).toFixed(1) + ' ' + (hh - 3).toFixed(1) + '" stroke="' + INK + '" stroke-opacity=".09" stroke-width="' + (w * .06).toFixed(1) + '"/>';
    [[-.36, .16, 0], [.34, .2, 1], [-.38, .8, 1], [.37, .78, 0], [0, .9, 0]].forEach(function (d) {
      s += '<path d="' + sp(HEART, w * .035) + '" transform="translate(' + (d[0] * w).toFixed(1) + ' ' + (d[1] * hh).toFixed(1) + ')" fill="' + (d[2] ? cssv('--hi1', '#F8D3D9') : cssv('--or', '#7E1737')) + '"/>';
    });
    ty = hh * .5 - (L.length - 1) * fs * .59 + fs * .34;
    for (i = 0; i < L.length; i++) s += '<text x="0" y="' + (ty + i * fs * 1.18).toFixed(1) + '" font-family="Montserrat,sans-serif" font-weight="600" font-size="' + fs.toFixed(1) + '" text-anchor="middle" fill="' + INK + '">' + esc(L[i]) + '</text>';
    return { h: s, ax: 0, ay: 0, e: [x0 - w * .36, -w * .28, -x0 + w * .36, hh] };
  }
  /* лента шара под потолок */
  function ribbon(type, x, y, len, c, P, seed) {
    var s = '', i, n, h, yy, a;
    if (type === 'ceil_satin') {
      s = '<path d="M' + x + ' ' + y + 'C' + (x + 4) + ' ' + (y + len * .3).toFixed(1) + ' ' + (x - 5) + ' ' + (y + len * .7).toFixed(1) + ' ' + (x + 3) + ' ' + (y + len).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + (x - 1) + ' ' + y + 'C' + (x + 3) + ' ' + (y + len * .3).toFixed(1) + ' ' + (x - 6) + ' ' + (y + len * .7).toFixed(1) + ' ' + (x + 2) + ' ' + (y + len).toFixed(1) + '" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>' + miniBow(x, y + 5, .7, c);
    } else if (type === 'ceil_organza') {
      n = Math.round(len / 26); h = len / n;
      for (i = 0; i < n; i++) { yy = y + i * h; a = (i % 2 ? 7 : 9); s += '<path d="M' + x + ' ' + yy.toFixed(1) + 'Q' + (x + a) + ' ' + (yy + h / 2).toFixed(1) + ' ' + x + ' ' + (yy + h).toFixed(1) + 'Q' + (x - a) + ' ' + (yy + h / 2).toFixed(1) + ' ' + x + ' ' + yy.toFixed(1) + 'Z" fill="#fff" fill-opacity="' + (i % 2 ? .5 : .78) + '" stroke="' + INK + '" stroke-opacity=".3" stroke-width="1"/>'; }
    } else if (type === 'ceil_wavy') {
      n = Math.round(len / 18); s = 'M' + x + ' ' + y + 'q6 ' + (len / n / 2).toFixed(1) + ' 0 ' + (len / n).toFixed(1);
      for (i = 1; i < n; i++) s += 't0 ' + (len / n).toFixed(1);
      s = '<path d="' + s + '" fill="none" stroke="' + c + '" stroke-width="3.2" stroke-linecap="round"/>';
    } else if (type === 'ceil_chiffon') {
      s = '<path d="M' + x + ' ' + y + 'C' + (x - 6) + ' ' + (y + len * .4).toFixed(1) + ' ' + (x - 2) + ' ' + (y + len * .7).toFixed(1) + ' ' + (x - 9) + ' ' + (y + len).toFixed(1) + 'M' + x + ' ' + y + 'C' + (x + 5) + ' ' + (y + len * .35).toFixed(1) + ' ' + (x + 1) + ' ' + (y + len * .6).toFixed(1) + ' ' + (x + 8) + ' ' + (y + len * .9).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>' + miniBow(x, y + 16, .62, c);
    } else if (type === 'ceil_shaped') {
      s = '<path d="M' + x + ' ' + y + 'L' + x + ' ' + (y + len).toFixed(1) + '" stroke="' + INK + '" stroke-opacity=".45" stroke-width="1"/>';
      for (yy = y + 14, i = 0; yy < y + len - 4; i++) { a = 4 + rnd(seed + i * 2.3) * 5.5; s += '<circle cx="' + x + '" cy="' + (yy + a).toFixed(1) + '" r="' + a.toFixed(1) + '" fill="' + P.latex[(i + Math.round(seed)) % P.latex.length] + '" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1"/>'; yy += a * 2 + 5; }
    } else {
      s = '<path d="M' + x + ' ' + y + 'q2 ' + (len / 2).toFixed(1) + ' 0 ' + len.toFixed(1) + '" fill="none" stroke="' + INK + '" stroke-opacity=".7" stroke-width="1.2"/>';
    }
    return s;
  }

  /* ---------- раскладка связки ---------- */
  var CLUSTER = ['latex', 'chrome', 'double', 'confetti', 'pompon', 'foil'];
  var GIANTS = ['giant_glass', 'gender', 'hen', 'giant_latex', 'bubble', 'bubble_fill', 'bubble_balloons', 'bubble_bows', 'giant_photo', 'bubble_photo'];
  var FIGS = ['figure', 'figure_floor', 'figure_giant', 'figure_3photo', 'figure_photo', 'std_figure_photo'];
  var CEILS = ['ceil_organza', 'ceil_wavy', 'ceil_chiffon', 'ceil_satin', 'ceil_shaped', 'ceil_float', 'ceil_photo'];
  var FIGSET = { birthday: ['cake', 'star', 'heart', 'bear'], vypiska: ['bear', 'heart', 'star'], hen: ['heart', 'star'], gender: ['heart', 'bear'], box: ['star', 'heart', 'bear'] };
  function clusterPts(n, R) {
    var p = [], i, c = 1.02 * R, r, a, mx = 0, my = 0;
    if (n === 1) return [[0, 0]];
    if (n === 2) return [[-.94 * R, -.1 * R], [.94 * R, .14 * R]];
    if (n === 3) return [[0, -.95 * R], [-.96 * R, .42 * R], [.96 * R, .5 * R]];
    for (i = 0; i < n; i++) { r = c * Math.sqrt(i + .62); a = i * 2.39996 + .9; p.push([r * Math.cos(a), r * Math.sin(a) * .98]); }
    p.forEach(function (q) { mx += q[0]; my += q[1]; });
    return p.map(function (q) { return [q[0] - mx / n, q[1] - my / n]; });
  }
  function layout(items, o) {
    var P = PALS[o.occ === 'gender' ? 'gender' : o.pal] || PALS.sun, R = 46, els = [], cl = [], cnt = {}, i, n, pts, used = {}, maxY = 0, halfW = 0, cy = 0;
    CLUSTER.forEach(function (k) { var q = items[k] || 0; for (i = 0; i < q; i++) cl.push({ k: k, i: i, f: (i + .5) / q }); });
    cl.sort(function (a, b) { return a.f - b.f || CLUSTER.indexOf(a.k) - CLUSTER.indexOf(b.k); });
    if (cl.length > 30) cl = cl.filter(function (c, j) { return Math.floor(j * 30 / cl.length) !== Math.floor((j - 1) * 30 / cl.length); });
    n = cl.length; pts = clusterPts(n, R);
    cl.forEach(function (c, j) {
      var x = pts[j][0], y = pts[j][1], col, best = null, bu = 1e9, near = {};
      if (c.k === 'chrome') col = P.metal[c.i % P.metal.length];
      else if (o.occ === 'gender') col = Math.abs(x) < 6 ? P.latex[j % 2] : (x < 0 ? P.latex[0] : P.latex[1]);
      else {
        for (i = 0; i < j; i++) if (cl[i].col && Math.abs(pts[i][0] - x) < 2.3 * R && Math.abs(pts[i][1] - y) < 2.3 * R) near[cl[i].col] = 1;
        P.latex.forEach(function (cc, ci) { var u = (used[cc] || 0) + (near[cc] ? 100 : 0) + ((ci + j) % P.latex.length) * .01; if (u < bu) { bu = u; best = cc; } });
        col = best; used[col] = (used[col] || 0) + 1; c.col = col;
      }
      c.x = x; c.y = y; c.c = col;
      maxY = Math.max(maxY, y); halfW = Math.max(halfW, Math.abs(x) + R);
    });
    var L = o.L == null ? 170 : o.L, Gy = (n ? maxY + 1.43 * R : R) + L;
    var order = cl.slice().sort(function (a, b) { return a.y - b.y; });
    order.forEach(function (c, j) {
      var seed = c.k.length * 13 + c.i * 7.3, rr = R * (c.k === 'foil' ? .95 : 1);
      els.push({
        id: c.k + '#' + c.i, up: 1.25 * R, sig: c.k + c.c, layer: j < order.length / 2 ? 1 : 2, rib: 1, x: c.x, y: c.y, rot: Math.atan2(c.x, Gy - c.y) * 28,
        make: (function (k, col, sd, r2) { return function () { return k === 'foil' ? foilStar(r2, col) : balloon(r2, col, k, P, sd); }; })(c.k, c.c, seed, rr)
      });
    });
    /* боковые: цифры слева, большой шар справа, фигуры туда, где свободнее */
    var xL = n ? -halfW - 8 : -4, xR = n ? halfW + 8 : 4, side = 0;
    function place(w, y, preferLeft) {
      var left = preferLeft == null ? (-xL <= xR) : preferLeft, x;
      if (left) { x = xL - w / 2; xL -= w + 8; } else { x = xR + w / 2; xR += w + 8; }
      return x;
    }
    var nd = Math.min(items.digit || 0, 2), ds = String(o.age || 7), k = 4.25 * R / 150, wd = 76 * k;
    if (nd) {
      while (ds.length < nd) ds += ds[ds.length - 1];
      ds = ds.slice(0, nd);
      for (i = nd - 1; i >= 0; i--) {
        (function (ch, idx) {
          var x = xL - wd / 2; xL -= wd * .9;
          els.push({ id: 'digit#' + idx, up: 2 * R, sig: 'd' + ch + P.digit, layer: 3, rib: 1, x: x, y: cy + .1 * R, rot: -2 + idx * 4, make: function () { return digit(+ch, k, P.digit); } });
        })(ds[i], i);
        side++;
      }
      xL -= 8;
    }
    GIANTS.forEach(function (g) {
      var q = Math.min(items[g] || 0, 2);
      for (i = 0; i < q && side < 6; i++, side++) {
        (function (g2, idx) {
          var Rg = 2.02 * R, x = place(2 * Rg, 0, n || nd ? false : null);
          els.push({ id: g2 + '#' + idx, up: 2.15 * R, sig: g2 + P.glass, layer: 3, rib: 1, x: x, y: cy - .55 * R - (idx ? .5 * R : 0), rot: x > 0 ? 3 : -3, make: function () { return giant(Rg, g2, P, idx); } });
        })(g, i);
      }
    });
    var fi = 0, fset = FIGSET[o.occ] || FIGSET.birthday;
    FIGS.forEach(function (f) {
      var q = Math.min(items[f] || 0, 3);
      for (i = 0; i < q && side < 6; i++, side++, fi++) {
        (function (f2, idx, v) {
          var big = f2 === 'figure_floor' || f2 === 'figure_giant', photo = f2.indexOf('photo') > 0, s = R * (big ? 1.65 : 1.22), x = place(2 * s, 0);
          if (photo) v = 'heart';
          els.push({
            id: f2 + '#' + idx, up: 1.3 * s, sig: f2 + v + P.fig[0], layer: 3, rib: 1, x: x, y: cy + (big ? .2 : .75) * R - (fi % 2) * .5 * R, rot: x > 0 ? 5 : -5,
            make: function () { return v === 'cake' ? cake(s, P.fig[0], P.fig[1]) : v === 'bear' ? bear(s * .95) : v === 'star' ? foilStar(s * .9, P.fig[0]) : foilHeart(s * .95, P.fig[fi % 2], photo); }
          });
        })(f, i, fset[fi % fset.length]);
      }
    });
    /* шары под потолок: ряд над связкой */
    var top = -1.3 * R, bx0 = xL, bx1 = xR;
    els.forEach(function (e) { top = Math.min(top, e.y - e.up); });
    var ce = [];
    CEILS.forEach(function (c) { var q = items[c] || 0; for (i = 0; i < q; i++) ce.push({ k: c, i: i }); });
    if (ce.length) {
      var m = Math.min(ce.length, 9), stp = Math.floor(ce.length / m), r3 = R * .62, cyc = top - r3 * (n ? .2 : 2);
      for (i = 0; i < m; i++) {
        (function (c, j) {
          var x = (j - (m - 1) / 2) * r3 * 2.25, col = P.latex[j % P.latex.length];
          els.push({ id: 'ceil#' + j, sig: c.k + col, layer: 0, rib: 0, x: x, y: cyc + (j % 2) * 6, rot: 0, make: function () { var b = balloon(r3, col, 'latex', P, j); b.h = ribbon(c.k === 'ceil_photo' ? 'ceil_satin' : c.k, 0, Math.round(r3 * 1.4), R * 1.5, mix(col, '#3a1a0c', .25), P, j) + b.h; return b; } });
          bx0 = Math.min(bx0, x - r3); bx1 = Math.max(bx1, x + r3);
        })(ce[i * stp], i);
      }
      top = cyc - r3 * 1.3;
    }
    var bw = 0, boxK = null;
    ORDER.forEach(function (b) { if (isBox(b) && items[b]) boxK = b; });
    if (boxK) {
      bw = { box_40: 150, box_60: 185, box_70: 215 }[boxK];
      els.push({ id: 'box', sig: boxK + (o.text || ''), layer: 2, rib: 0, front: 1, x: 0, y: Gy, rot: 0, make: function () { return boxShape(bw, o.text, P); } });
    }
    var gx = boxK ? 0 : Math.round((bx0 + bx1) / 2 * .9);
    var below = boxK ? bw * .92 + 8 : (o.noTag ? 62 : (o.tagRoom || 112));
    return {
      els: els, G: { x: gx, y: Gy }, bow: !boxK, P: P,
      tag: boxK ? { x: bw / 2 + bw * .2, y: Gy - bw * .14 } : { x: gx, y: Gy + 4 },
      b: { x0: Math.min(bx0, boxK ? -bw * .86 : -60) - 6, x1: Math.max(bx1, boxK ? bw * .86 + (o.noTag ? 0 : 60) : 60) + 6, y0: top, y1: Gy + below }
    };
  }
  function ribPath(x, y, rot, s, sh, G) {
    var a = rot * Math.PI / 180, kx = x + (sh.ax * Math.cos(a) - sh.ay * Math.sin(a)) * s, ky = y + (sh.ax * Math.sin(a) + sh.ay * Math.cos(a)) * s;
    return 'M' + kx.toFixed(1) + ' ' + ky.toFixed(1) + 'Q' + (kx + (G.x - kx) * .1).toFixed(1) + ' ' + (ky + (G.y - ky) * .64).toFixed(1) + ' ' + G.x.toFixed(1) + ' ' + G.y.toFixed(1);
  }
  function bowHTML(G) {
    return '<g transform="translate(' + G.x.toFixed(1) + ' ' + G.y.toFixed(1) + ')" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"><path d="M0 0c3 18-7 30-1 46s-5 24 1 38M0 0c-5 16 6 26-2 40s2 20-4 30M0 0c8 14 2 30 9 42"/>' +
      '<path d="M0 0C-16-15-30-6-22 5C-16 12-6 6 0 0C16-15 30-6 22 5C16 12 6 6 0 0" fill="#FBF6EE"/></g>';
  }
  var RIBA = 'fill="none" stroke="' + INK + '" stroke-opacity=".78" stroke-width="1.3" stroke-linecap="round"';
  function staticSVG(items, o) {
    var L = layout(items, o), b = L.b, p = 10, ribs = '', body = ['', '', '', ''], front = '';
    L.els.forEach(function (e) {
      var sh = e.make(), g = '<g transform="translate(' + e.x.toFixed(1) + ' ' + e.y.toFixed(1) + ') rotate(' + e.rot.toFixed(1) + ')">' + sh.h + '</g>';
      if (e.rib) ribs += '<path d="' + ribPath(e.x, e.y, e.rot, 1, sh, L.G) + '" ' + RIBA + '/>';
      if (e.front) front += g; else body[e.layer] += g;
    });
    return '<svg viewBox="' + [(b.x0 - p).toFixed(0), (b.y0 - p).toFixed(0), (b.x1 - b.x0 + 2 * p).toFixed(0), (b.y1 - b.y0 + 2 * p).toFixed(0)].join(' ') + '" aria-hidden="true" focusable="false">' +
      body[0] + ribs + body[3] + body[1] + body[2] + (L.bow ? bowHTML(L.G) : '') + front + '</svg>';
  }

  /* ---------- сцена героя: слои, пересборка ---------- */
  var sc = { el: $('#scene'), nodes: {}, cur: null, tw: null, fit: null };
  var NS = 'http://www.w3.org/2000/svg';
  function sceneBuild() {
    if (!sc.el) return;
    $$('svg', sc.el).forEach(function (s) { s.remove(); });
    sc.nodes = {}; sc.cur = null; sc.fit = null;
    sc.mob = !DESK.matches; sc.W = 720; sc.H = sc.mob ? 500 : 720;
    var tag = $('#tag'), i, s;
    sc.L = [];
    var bg = D.createElementNS(NS, 'svg');
    bg.setAttribute('viewBox', '0 0 ' + sc.W + ' ' + sc.H); bg.setAttribute('aria-hidden', 'true'); bg.setAttribute('class', 'sc-bg');
    bg.innerHTML = '<circle class="sc-disc" cx="' + sc.W / 2 + '" cy="' + (sc.mob ? sc.H * .5 : sc.H * .42) + '" r="' + (sc.mob ? 232 : 310) + '" fill="' + cssv('--disc', '#F8D3D9') + '"/><ellipse class="sc-sh" cx="' + sc.W / 2 + '" cy="' + (sc.H - 14) + '" rx="150" ry="9" fill="#1E1B18" fill-opacity=".09"/>';
    sc.el.insertBefore(bg, tag); sc.bg = bg;
    [0, 3, 1, 2].forEach(function (li) {
      s = D.createElementNS(NS, 'svg');
      s.setAttribute('viewBox', '0 0 ' + sc.W + ' ' + sc.H); s.setAttribute('aria-hidden', 'true');
      s.setAttribute('class', li ? 'ly ly-' + li : 'ly-0');
      s.innerHTML = '<g class="fit"><g class="ribs"></g><g class="its"></g><g class="top"></g></g>';
      sc.el.insertBefore(s, tag);
      sc.L[li] = { svg: s, fit: s.firstChild, ribs: s.firstChild.childNodes[0], its: s.firstChild.childNodes[1], top: s.firstChild.childNodes[2] };
    });
    sceneUpdate(!sc.built); sc.built = true;
  }
  function applyFit(f) {
    var tr = 'translate(' + f.tx.toFixed(1) + ' ' + f.ty.toFixed(1) + ') scale(' + f.s.toFixed(3) + ')';
    sc.L.forEach(function (l) { l.fit.setAttribute('transform', tr); });
    var st = sc.el.style;
    st.setProperty('--gx', ((f.tx + f.gx * f.s) / sc.W * 100).toFixed(2) + '%');
    st.setProperty('--gy', ((f.ty + f.gy * f.s) / sc.H * 100).toFixed(2) + '%');
    var sh = $('.sc-sh', sc.bg); if (sh) { sh.setAttribute('cx', (f.tx + f.gx * f.s).toFixed(1)); sh.setAttribute('rx', (150 * f.s).toFixed(1)); }
  }
  function applyNode(nd, G) {
    var s = nd.st;
    nd.g.setAttribute('transform', 'translate(' + s.x.toFixed(1) + ' ' + s.y.toFixed(1) + ') rotate(' + s.rot.toFixed(2) + ') scale(' + (s.s * s.p).toFixed(3) + ')');
    nd.g.style.opacity = s.o < 1 ? s.o.toFixed(2) : '';
    if (nd.rib) { nd.rib.setAttribute('d', ribPath(s.x, s.y, s.rot, s.s, nd.sh, G)); nd.rib.style.opacity = s.o < 1 ? s.o.toFixed(2) : ''; }
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function sceneUpdate(anim) {
    if (!sc.el || !sc.L) return;
    var L = layout(S.items, { occ: S.occ, pal: S.pal, age: S.age, text: S.text || boxPh(), L: sc.mob ? 54 : 125, tagRoom: sc.mob ? 128 : 118 });
    var b = L.b, p = sc.mob ? 10 : 20, bw = b.x1 - b.x0, bh = b.y1 - b.y0, s = Math.min((sc.W - 2 * p) / bw, (sc.H - 2 * p) / bh, sc.mob ? 1.3 : 1.42);
    var fit = { s: s, tx: sc.W / 2 - (b.x0 + b.x1) / 2 * s, ty: sc.H - p - b.y1 * s, gx: L.G.x, gy: L.G.y };
    var keep = {}, minX = 1e9, maxX = -1e9, tagEl = $('#tag');
    L.els.forEach(function (e) { minX = Math.min(minX, e.x); maxX = Math.max(maxX, e.x); });
    anim = !!(anim && gsap && !RM);
    if (sc.tw) { sc.tw.kill(); sc.tw = null; for (var id0 in sc.nodes) { var n0 = sc.nodes[id0]; if (n0.swap) { n0.swap(); n0.swap = null; } if (n0.dead) { killNode(id0); } } }
    L.els.forEach(function (e, idx) {
      var nd = sc.nodes[e.id], ly = sc.L[e.layer], sh;
      keep[e.id] = 1;
      if (nd && nd.layer !== e.layer) { killNode(e.id); nd = null; }
      if (!nd) {
        sh = e.make();
        nd = sc.nodes[e.id] = { g: D.createElementNS(NS, 'g'), sh: sh, sig: e.sig, layer: e.layer, isNew: true, st: { x: e.x * .3, y: L.G.y - 40, rot: 0, s: .15, o: 0, p: 1 } };
        nd.g.innerHTML = sh.h;
        if (e.rib) { nd.rib = D.createElementNS(NS, 'path'); 'fill|none|stroke|#1E1B18|stroke-opacity|.78|stroke-width|1.3|stroke-linecap|round'.split('|').forEach(function (v, i, a) { if (i % 2 === 0) nd.rib.setAttribute(v, a[i + 1]); }); ly.ribs.appendChild(nd.rib); }
        if (e.id === 'box') nd.st = { x: e.x, y: e.y + 30, rot: 0, s: .9, o: 0, p: 1 };
        if (e.layer === 0) nd.st = { x: e.x, y: e.y - 60, rot: 0, s: 1, o: 0, p: 1 };
      } else {
        nd.isNew = false;
        if (nd.sig !== e.sig) {
          nd.sig = e.sig;
          (function (nd2, mk) { nd2.swap = function () { nd2.sh = mk(); nd2.g.innerHTML = nd2.sh.h; }; })(nd, e.make);
          if (!anim) { nd.swap(); nd.swap = null; }
        }
      }
      (e.front ? ly.top : ly.its).appendChild(nd.g);
      nd.from = { x: nd.st.x, y: nd.st.y, rot: nd.st.rot, s: nd.st.s, o: nd.st.o };
      nd.to = { x: e.x, y: e.y, rot: e.rot, s: 1, o: 1 };
      nd.delay = (maxX > minX ? (e.x - minX) / (maxX - minX) : 0) * .22 + (nd.isNew ? .06 : 0);
      nd.dead = false;
    });
    for (var id in sc.nodes) if (!keep[id]) {
      var x = sc.nodes[id];
      if (!anim) { killNode(id); continue; }
      x.dead = true; x.from = { x: x.st.x, y: x.st.y, rot: x.st.rot, s: x.st.s, o: x.st.o }; x.to = { x: x.st.x + (x.st.x < 0 ? -30 : 30), y: x.st.y - 230, rot: x.st.rot * 2, s: x.st.s * .9, o: 0 }; x.delay = 0; x.isNew = false;
    }
    /* бант */
    var front = sc.L[2].top, bow = $('.bow', front);
    if (L.bow && !bow) { bow = D.createElementNS(NS, 'g'); bow.setAttribute('class', 'bow'); front.appendChild(bow); }
    if (bow) { if (L.bow) bow.innerHTML = bowHTML({ x: 0, y: 0 }); else { bow.remove(); bow = null; } }
    var fromFit = sc.fit || fit, fromG = sc.cur ? sc.cur.G : L.G, fromTag = sc.cur ? sc.cur.tag : L.tag;
    sc.cur = L;
    function frame(pr) {
      var eM = anim ? gsap.parseEase('power3.out') : null, eI = anim ? gsap.parseEase('back.out(1.6)') : null, k = anim ? eM(pr) : 1;
      var f = { s: lerp(fromFit.s, fit.s, k), tx: lerp(fromFit.tx, fit.tx, k), ty: lerp(fromFit.ty, fit.ty, k), gx: lerp(fromFit.gx, fit.gx, k), gy: lerp(fromFit.gy, fit.gy, k) };
      var G = { x: lerp(fromG.x, L.G.x, k), y: lerp(fromG.y, L.G.y, k) }, tg = { x: lerp(fromTag.x, L.tag.x, k), y: lerp(fromTag.y, L.tag.y, k) };
      sc.fit = f; applyFit(f);
      if (bow) bow.setAttribute('transform', 'translate(' + G.x.toFixed(1) + ' ' + G.y.toFixed(1) + ')');
      sc.el.style.setProperty('--tx', ((f.tx + tg.x * f.s) / sc.W * 100).toFixed(2) + '%');
      sc.el.style.setProperty('--ty', ((f.ty + tg.y * f.s) / sc.H * 100).toFixed(2) + '%');
      for (var id2 in sc.nodes) {
        var nd = sc.nodes[id2], lp = anim ? clamp((pr - nd.delay) / .72, 0, 1) : 1, e = anim ? (nd.isNew ? eI(lp) : eM(lp)) : 1, st = nd.st;
        st.x = lerp(nd.from.x, nd.to.x, e); st.y = lerp(nd.from.y, nd.to.y, e); st.rot = lerp(nd.from.rot, nd.to.rot, e); st.s = lerp(nd.from.s, nd.to.s, e);
        st.o = lerp(nd.from.o, nd.to.o, clamp(lp * 2.2, 0, 1));
        if (nd.pulse && anim) {
          if (lp < .3) st.p = 1 - .22 * (lp / .3);
          else { if (nd.swap) { nd.swap(); nd.swap = null; } st.p = .78 + .22 * eI((lp - .3) / .7); }
        } else st.p = 1;
        applyNode(nd, G);
      }
    }
    for (var id3 in sc.nodes) sc.nodes[id3].pulse = !!sc.nodes[id3].swap;
    if (anim) {
      var prx = { p: 0 };
      sc.tw = gsap.to(prx, { p: 1, duration: 1.15, ease: 'none', onUpdate: function () { frame(prx.p); }, onComplete: function () { sc.tw = null; for (var i4 in sc.nodes) if (sc.nodes[i4].dead) killNode(i4); } });
    } else frame(1);
    if (tagEl) {
      tagEl.hidden = !total().n;
      if (anim) { tagEl.classList.remove('swing'); void tagEl.offsetWidth; tagEl.classList.add('swing'); }
    }
  }
  function killNode(id) { var n = sc.nodes[id]; if (!n) return; n.g.remove(); if (n.rib) n.rib.remove(); delete sc.nodes[id]; }
  function boxPh() { return tr('box.ph', ($('#box-text') && $('#box-text')._ruA && $('#box-text')._ruA.placeholder) || ($('#box-text') ? $('#box-text').getAttribute('placeholder') : '')); }

  /* ---------- шары под потолок: рисунок ---------- */
  function ceilSVG(el) {
    var w = el.clientWidth || 1200, h = el.clientHeight || 320, H = 340, W = Math.round(H * w / h), type = CEIL.type, q = CEIL.qty, P = PALS[S.pal] || PALS.sun;
    var r = q > 36 ? 32 : 41, cols = Math.max(4, Math.floor((W - 30) / (r * 1.95))), rowsN = Math.min(3, Math.max(q > 7 ? 2 : 1, Math.ceil(q / (cols - 1)))), shown = Math.min(q, cols * rowsN), s = '', row, i, per, done = 0, items = [];
    var cs = P.latex;
    if (type === 'ceil_float') {
      per = Math.min(q, Math.floor((W - 40) / 70));
      for (i = 0; i < per; i++) {
        var fx = Math.round(W / 2 + (i - (per - 1) / 2) * Math.min(96, (W - 60) / per)), fy = 70 + Math.round(rnd(i * 3.7 + 1) * 120), b = balloon(24 + (i % 3) * 3, cs[i % cs.length], 'latex', P, i);
        s += ribbon('x', fx, fy + 36, H - 16 - fy - 36, INK, P, i) + '<ellipse cx="' + fx + '" cy="' + (H - 12) + '" rx="7" ry="4" fill="' + INK + '" fill-opacity=".75"/><g transform="translate(' + fx + ' ' + fy + ')">' + b.h + '</g>';
      }
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><rect x="0" y="' + (H - 12) + '" width="' + W + '" height="12" fill="#1E1B18" fill-opacity=".06"/>' + s + '</svg>';
    }
    for (row = rowsN - 1; row >= 0; row--) {
      per = Math.min(cols - 1, Math.ceil((shown - done) / (row + 1)));
      var sc2 = 1 - row * .17, stepX = Math.min(156, (W - 2 * r) / Math.max(per, 1)), g = '';
      for (i = 0; i < per; i++) {
        var x = Math.round(W / 2 + (i - (per - 1) / 2) * stepX + (rowsN > 1 ? (row % 2 ? stepX / 4 : -stepX / 4) : 0) + (rnd(i * 2.9 + row * 5) - .5) * 14), y = Math.round(6 + r * 1.2 * sc2 + row * 34 + rnd(i * 4.3 + row) * 9), col = cs[(i + row * 2) % cs.length], len = (H - y - r * 1.5 * sc2 - 14) * (.62 + rnd(i * 5.1 + row) * .36);
        g += ribbon(type, x, Math.round(y + r * 1.4 * sc2), len * sc2, type === 'ceil_organza' ? '#fff' : (S.pal === 'noir' ? INK : mix(col, '#3a1a0c', .22)), P, i + row * 9) +
          '<g transform="translate(' + x + ' ' + y + ') rotate(' + ((rnd(i * 6.1 + row) - .5) * 14).toFixed(1) + ') scale(' + sc2.toFixed(2) + ')">' + balloon(r, col, 'latex', P, i).h + '</g>';
      }
      items.push(g); done += per;
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMin meet" aria-hidden="true">' + items.join('') + '<path d="M0 3H' + W + '" stroke="' + INK + '" stroke-width="2.4"/></svg>';
  }

  /* ---------- вывод расчёта ---------- */
  var rowEls = {}, live;
  function itemName(k) { return t('js.item.' + k); }
  function renderRows() {
    var ul = $('#rows'); if (!ul) return;
    var keys = ORDER.filter(function (k) { return S.items[k] > 0; });
    Object.keys(rowEls).forEach(function (k) { if (!(S.items[k] > 0)) { rowEls[k].remove(); delete rowEls[k]; } });
    keys.forEach(function (k, i) {
      var r = rowEls[k], it = ITEMS[k], n = itemName(k), b;
      if (!r) {
        r = rowEls[k] = D.createElement('li'); r.className = 'crow new'; r.setAttribute('data-k', k);
        r.innerHTML = (it.thumb ? '<img src="assets/price/' + it.thumb + '.webp" width="38" height="38" alt="" loading="lazy">' : '<img src="assets/price/potolok-foto.webp" width="38" height="38" alt="" loading="lazy">') +
          '<span><span class="crow-n"></span><span class="crow-s"></span></span><span class="stepper"><button type="button" data-d="-1"><span aria-hidden="true">-</span></button><b></b><button type="button" data-d="1"><span aria-hidden="true">+</span></button></span>';
      } else r.classList.remove('new');
      $('.crow-n', r).textContent = n;
      $('.crow-s', r).textContent = money(rowSum(k), it.from);
      $('b', r).textContent = S.items[k];
      b = $$('button', r);
      b[0].setAttribute('aria-label', t('js.row.dec', { n: n })); b[1].setAttribute('aria-label', t('js.row.inc', { n: n }));
      if (ul.children[i] !== r) ul.insertBefore(r, ul.children[i] || null);
    });
    if (lastK && rowEls[lastK]) {
      var row = rowEls[lastK], ur = ul.getBoundingClientRect(), rr = row.getBoundingClientRect();
      if (rr.top < ur.top || rr.bottom > ur.bottom) ul.scrollTop += rr.top - ur.top - (ul.clientHeight - rr.height) / 2;
      row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash');
    }
    lastK = null;
  }
  /* ---------- подменю «добавить из прайса» ---------- */
  var pickBuilt = false, pickOpener = null;
  function buildPick() {
    var box = $('#pick-list'); if (!box) return;
    var h = '';
    $$('#price .pgroup').forEach(function (g) {
      var gt = $('.pgroup-b [data-i18n]', g), rows = $$('[data-item]', g); if (!rows.length) return;
      h += '<section class="pick-g"><h4 class="pick-gh" data-pk-gh="' + gt.getAttribute('data-i18n') + '"></h4><ul>';
      rows.forEach(function (r) {
        var k = r.getAttribute('data-item'), it = ITEMS[k];
        if (k === 'garland') {
          h += '<li class="pick-r pick-gar" data-pk="garland"><span class="pick-n"></span><span class="pick-o">' + GARLAND.slice(1).map(function (n) { return '<button type="button" class="chip" data-garland="' + n + '"></button>'; }).join('') + '</span></li>';
          return;
        }
        h += '<li class="pick-r" data-pk="' + k + '"><img src="assets/price/' + (it.thumb || 'potolok-foto') + '.webp" width="38" height="38" alt="" loading="lazy"><span class="pick-t"><span class="pick-n"></span><span class="pick-p"></span></span><span class="pick-c"></span></li>';
      });
      h += '</ul></section>';
    });
    box.innerHTML = h; pickBuilt = true;
  }
  var kitTimer = null;
  function renderKitArt() {
    var a = $('#kit-art'); if (!a) return;
    var sig = JSON.stringify(S.items) + S.pal + S.occ + S.age;
    if (a._sig === sig) return; a._sig = sig;
    a.innerHTML = total().n ? staticSVG(S.items, { occ: S.occ, pal: S.pal, age: S.age, text: S.text || '', L: 110, noTag: true }) : '';
    a.classList.remove('bump'); void a.offsetWidth; a.classList.add('bump');
  }
  function renderPick(langChanged) {
    var p = $('#pick'); if (!p || !p.open) return;
    if (!pickBuilt) buildPick();
    $$('[data-pk-gh]', p).forEach(function (e) { e.textContent = tr(e.getAttribute('data-pk-gh'), $('#price [data-i18n="' + e.getAttribute('data-pk-gh') + '"]').textContent); });
    $$('.pick-r', p).forEach(function (r) {
      var k = r.getAttribute('data-pk'), it = ITEMS[k], q = S.items[k] || 0, n = itemName(k), c = $('.pick-c', r);
      $('.pick-n', r).textContent = n;
      r.classList.toggle('has', q > 0);
      if (k === 'garland') { $$('[data-garland]', r).forEach(function (b) { var m = +b.getAttribute('data-garland'); b.textContent = t('js.garland.opt', { n: m, s: money(m * 500) }); b.setAttribute('aria-pressed', String(q === m)); }); return; }
      $('.pick-p', r).textContent = money(it.price, it.from);
      var want = q > 0 && it.max > 1 ? 'st' : (q > 0 ? 'one' : 'add');
      if (c._m !== want) {
        c._m = want;
        c.innerHTML = want === 'add' ? '<button type="button" class="padd" data-pk-d="1"><span aria-hidden="true">+</span></button>'
          : want === 'one' ? '<button type="button" class="pick-on" data-pk-d="-1"><span aria-hidden="true">✓</span></button>'
          : '<span class="stepper"><button type="button" data-pk-d="-1"><span aria-hidden="true">-</span></button><b></b><button type="button" data-pk-d="1"><span aria-hidden="true">+</span></button></span>';
      }
      var bs = $$('button', c), b = $('b', c);
      if (b) b.textContent = q;
      if (want === 'add') bs[0].setAttribute('aria-label', t('pick.add', { n: n }));
      else if (want === 'one') bs[0].setAttribute('aria-label', t('js.row.dec', { n: n }));
      else { bs[0].setAttribute('aria-label', t('js.row.dec', { n: n })); bs[1].setAttribute('aria-label', t('js.row.inc', { n: n })); }
    });
    var T = total(), keys = ORDER.filter(function (k) { return S.items[k] > 0; }), e;
    if ((e = $('#pick-sum'))) { var v = T.n ? money(T.sum, T.from) : '-'; if (e.textContent !== v) { e.textContent = v; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } }
    if ((e = $('#kit-n'))) e.textContent = keys.length ? t('kit.n', { n: keys.length }) : t('kit.empty');
    if ((e = $('#kit-sel'))) e.innerHTML = keys.map(function (k) { var n = itemName(k); return '<li><span>' + esc(n) + ' <b>× ' + S.items[k] + '</b></span><button type="button" data-kit-rm="' + k + '" aria-label="' + esc(t('kit.rm', { n: n })) + '"><span aria-hidden="true"></span></button></li>'; }).join('');
    if ((e = $('#kit-pal'))) {
      if (!e.children.length) e.innerHTML = $$('#pal .pal').map(function (b) { return '<button type="button" class="pal" data-kit-pal="' + b.getAttribute('data-pal') + '" aria-label="' + esc(b.getAttribute('aria-label')) + '">' + b.innerHTML + '</button>'; }).join('');
      e.hidden = S.occ === 'gender';
      $$('[data-kit-pal]', e).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kit-pal') === S.pal)); if (langChanged) b.setAttribute('aria-label', t('js.pal.' + b.getAttribute('data-kit-pal'))); });
    }
    clearTimeout(kitTimer); kitTimer = setTimeout(renderKitArt, 90);
  }
  function openPick() {
    var p = $('#pick'); if (!p || p.open) return;
    pickOpener = D.activeElement;
    var rec = $('.receipt');
    if (DESK.matches) { if (p.parentNode !== rec) rec.appendChild(p); p.classList.add('kit-mini'); p.show(); }
    else { if (p.parentNode !== D.body) D.body.appendChild(p); p.classList.remove('kit-mini'); p.showModal(); html.classList.add('pick-lock'); if (lenis) lenis.stop(); }
    renderPick(true); renderKitArt();
    $('#pick-list').scrollTop = 0;
  }
  function closePick() {
    var p = $('#pick'); if (!p || !p.open) return;
    if (p.close) p.close(); else p.removeAttribute('open');
  }
  (function () {
    var p = $('#pick'); if (!p) return;
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && p.open && p.classList.contains('kit-mini')) closePick(); });
    DESK.addEventListener && DESK.addEventListener('change', function () { closePick(); });
    p.addEventListener('close', function () { html.classList.remove('pick-lock'); if (lenis) lenis.start(); if (pickOpener && pickOpener.focus) pickOpener.focus({ preventScroll: true }); });
    p.addEventListener('click', function (e) { if (e.target === p) closePick(); });
  })();
  D.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('#pick-open'))) { e.preventDefault(); return openPick(); }
    if (e.target.closest('[data-pick-close]')) return closePick();
    if ($('#pick').open && $('#pick').classList.contains('kit-mini') && !e.target.closest('#pick')) closePick();
    if ((b = e.target.closest('[data-kit-rm]'))) return setQty(b.getAttribute('data-kit-rm'), 0);
    if ((b = e.target.closest('[data-kit-pal]'))) { S.pal = b.getAttribute('data-kit-pal'); return refresh(); }
    if ((b = e.target.closest('[data-pk-d]'))) { var k = b.closest('[data-pk]').getAttribute('data-pk'), d = +b.getAttribute('data-pk-d'); if (isBox(k)) return setQty(k, d > 0 ? 1 : 0); return stepQty(k, d); }
  });

  function calcMsg() {
    var T = total(), L = [t('js.wa.hello')], o;
    if (!T.n) return L[0];
    o = t('js.wa.occ', { o: t('js.occ.' + S.occ) }); if (S.occ === 'birthday') o += t('js.wa.age', { a: S.age });
    L.push(o);
    L.push(t('js.wa.colors', { p: t('js.pal.' + (S.occ === 'gender' ? 'gender' : S.pal)) }));
    L.push(t('js.wa.list'));
    ORDER.forEach(function (k) { if (S.items[k] > 0) L.push('- ' + itemName(k) + ' x ' + S.items[k] + ' - ' + money(rowSum(k), ITEMS[k].from)); });
    L.push(t('js.wa.total', { s: money(T.sum, T.from) }));
    if (S.text && hasBox()) L.push(t('js.wa.text', { t: S.text }));
    return L.join('\n');
  }
  function calcLine() { return ORDER.filter(function (k) { return S.items[k] > 0; }).map(function (k) { return itemName(k) + ' x ' + S.items[k]; }).join(', '); }
  var artTimer = null;
  function refresh(langChanged) {
    var T = total(), m = T.n ? money(T.sum, T.from) : '', e;
    renderRows(); renderPick(langChanged);
    if ((e = $('#calc-empty'))) e.hidden = !!T.n;
    if ((e = $('.total'))) e.hidden = !T.n;
    if ((e = $('#sum'))) e.textContent = m;
    if ((e = $('#sum-note'))) e.textContent = t(T.from ? 'js.note.from' : 'js.note.exact');
    if ((e = $('#tag-sum'))) e.textContent = m;
    if (live) live.textContent = T.n ? t('js.tag', { s: m }) : t('js.empty');
    if ((e = $('#bar-wa'))) e.innerHTML = '<b>WhatsApp</b>' + (T.n ? ' <small>' + esc(m) + '</small>' : '');
    if ((e = $('.form-edit'))) e.hidden = !T.n;
    if ((e = $('#form-calc'))) { e.hidden = !T.n; e.textContent = T.n ? t('js.form.calc', { s: m }) : ''; }
    /* управление */
    $$('#occ .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-occ') === S.occ)); });
    $$('#pal .pal').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pal') === S.pal)); });
    if ((e = $('#fld-age'))) e.hidden = S.occ !== 'birthday';
    if ((e = $('#pal'))) e.hidden = S.occ === 'gender';
    if ((e = $('#pal-name'))) e.textContent = t('js.pal.' + (S.occ === 'gender' ? 'gender' : S.pal));
    if ((e = $('#age')) && D.activeElement !== e) e.value = S.age;
    /* ссылки WhatsApp: адрес готов заранее */
    var hello = waUrl(t('js.wa.hello')), calc = waUrl(calcMsg());
    $$('[data-wa="hello"]').forEach(function (a) { a.href = hello; });
    $$('[data-wa="calc"]').forEach(function (a) { a.href = calc; });
    /* прайс */
    ORDER.forEach(function (k) {
      var it = ITEMS[k], row = it.el, q = S.items[k] || 0, pin = $('[data-pin]', row), add = $('[data-add]', row), pp = $('[data-pp]', row);
      row.classList.toggle('has', q > 0);
      if (pin) { pin.hidden = !q; pin.textContent = q ? t('js.incalc', { q: q }) : ''; }
      if (langChanged) { if (pp) pp.textContent = money(it.price, it.from); if (add) add.setAttribute('aria-label', t('js.price.add', { n: itemName(k) })); }
    });
    $$('[data-garland]').forEach(function (b) {
      var n = +b.getAttribute('data-garland');
      b.setAttribute('aria-pressed', String((S.items.garland || 0) === n));
      if (langChanged) b.textContent = t('js.garland.opt', { n: n, s: money(n * 500) });
    });
    if (langChanged) {
      $$('.card').forEach(function (c) {
        var a = $('a[data-wa="card"]', c), p = +c.getAttribute('data-price'), f = c.getAttribute('data-from') === '1', n = $('.card-title', c).textContent, pt = $('[data-ptag]', c);
        if (pt) pt.textContent = money(p, f);
        if (a) a.href = waUrl(p ? t('js.wa.card', { n: n, p: money(p, f) }) : t('js.wa.ask', { n: n }));
      });
      $$('.bsize').forEach(function (l) { var v = $('input', l).value, b = $('b', l); b.textContent = v + 'x' + v; if ((b = $('.bsize-pr', l))) b.textContent = money(ITEMS['box_' + v].price); });
      catApply();
    }
    renderBox(); renderCeil(langChanged);
    sceneUpdate(!langChanged);
    clearTimeout(artTimer);
    artTimer = setTimeout(function () { var fa = $('#form-art'); if (fa) fa.innerHTML = T.n ? staticSVG(S.items, { occ: S.occ, pal: S.pal, age: S.age, text: S.text || boxPh(), L: 110, noTag: true }) : ''; }, 260);
  }

  /* ---------- прайс под кнопкой ---------- */
  function priceTg(o) {
    var b = $('#price-tg'), f = $('#price'); if (!b || !f) return;
    if (o == null) o = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(o)); f.classList.toggle('open', o); $('span', b).textContent = t(o ? 'price.close' : 'price.open');
  }
  (function () {
    var b = $('#price-tg'); if (!b) return; priceTg(false);
    b.addEventListener('click', function () { var o = b.getAttribute('aria-expanded') !== 'true'; priceTg(o); if (!o) goTo('#prays'); });
  })();
  /* ---------- коробка ---------- */
  function syncBoxRadio() { $$('input[name="boxsize"]').forEach(function (r) { r.checked = +r.value === S.box; }); }
  function renderBox() {
    var art = $('#box-art'); if (!art) return;
    var z = S.box + 'x' + S.box, p = money(ITEMS['box_' + S.box].price), o = {}, txt = S.text || boxPh(), sig = [S.box, S.pal, txt, lang].join('|'), e;
    o['box_' + S.box] = 1; o.latex = 5;
    if (art._sig !== sig) { art._sig = sig; art.innerHTML = staticSVG(o, { occ: 'box', pal: S.pal, text: txt, L: 84, noTag: true }); }
    art.setAttribute('aria-label', t('js.box.alt', { z: z, t: txt }));
    if ((e = $('#box-count'))) e.textContent = t('js.box.count', { n: S.text.length });
    if ((e = $('#box-desc'))) { var sm = $('input[name="boxsize"][value="' + S.box + '"]'); sm = sm && sm.closest('.bsize').querySelector('small'); e.textContent = sm ? sm.textContent : ''; }
    if ((e = $('#box-price'))) e.textContent = t('js.box.price', { z: z, p: p });
    if ((e = $('#box-cta'))) e.href = waUrl(t('js.wa.box', { z: z, p: p }) + (S.text ? ' ' + t('js.wa.text', { t: S.text }) + '.' : ''));
  }
  /* ---------- потолок ---------- */
  function renderCeil(force) {
    var art = $('#ceil-art'); if (!art) return;
    var it = ITEMS[CEIL.type], v = t('js.rib.' + CEIL.type.slice(5)), sum = it.price * CEIL.qty, sig = [CEIL.type, CEIL.qty, S.pal, art.clientWidth].join('|'), e, q = S.items[CEIL.type] || 0;
    if (art._sig !== sig) { art._sig = sig; art.innerHTML = ceilSVG(art); }
    art.setAttribute('aria-label', t('js.ceil.alt', { v: v }));
    $$('.rib').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-rib') === CEIL.type)); if (force) $('.rib-p', b).textContent = money(ITEMS[b.getAttribute('data-rib')].price); });
    if ((e = $('#ceil-cap'))) e.textContent = t('js.ceil.cap', { v: v, q: CEIL.qty });
    if ((e = $('#ceil-sum'))) e.textContent = t('js.ceil.sum', { q: CEIL.qty, p: money(it.price), s: money(sum) });
    if ((e = $('#ceil-q')) && D.activeElement !== e) e.value = CEIL.qty;
    if ((e = $('#ceil-cta'))) e.href = waUrl(t('js.wa.ceil', { v: v, q: CEIL.qty, s: money(sum) }));
    if ((e = $('#ceil-in'))) { e.hidden = !q; e.textContent = q ? t('js.incalc', { q: q }) : ''; }
    if ((e = $('#ceil-dec'))) e.setAttribute('aria-label', t('js.row.dec', { n: v }));
    if ((e = $('#ceil-inc'))) e.setAttribute('aria-label', t('js.row.inc', { n: v }));
  }

  /* ---------- каталог ---------- */
  var CAT = { occ: 'all', age: 0 };
  function catApply() {
    var n = 0, e, lim = (window.matchMedia('(max-width: 759px)').matches ? 8 : window.matchMedia('(max-width: 1179px)').matches ? 12 : 16) * (1 + (CAT.more || 0)), hid = 0;
    $$('#cat-grid .card').forEach(function (c) {
      var ok = CAT.occ === 'all' || (' ' + c.getAttribute('data-occ') + ' ').indexOf(' ' + CAT.occ + ' ') >= 0;
      if (ok && CAT.occ === 'birthday' && CAT.age) ok = (' ' + (c.getAttribute('data-age') || '') + ' ').indexOf(' ' + CAT.age + ' ') >= 0;
      if (ok && n >= lim) { ok = false; hid++; }
      c.classList.toggle('out', !ok); if (ok) n++;
    });
    $$('#f-occ .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === CAT.occ)); });
    $$('#f-age .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-a') === CAT.age)); });
    if ((e = $('#f-age'))) e.hidden = CAT.occ !== 'birthday';
    if ((e = $('#cat-count'))) e.textContent = t('js.cat.count', { n: n + (hid ? ' / ' + (n + hid) : '') });
    if ((e = $('#cat-more'))) e.hidden = !hid;
    if ((e = $('#cat-reset'))) e.hidden = CAT.occ === 'all';
    if ((e = $('#cat-empty'))) e.hidden = n > 0;
    if ((e = $('#cat-sub'))) {
      e.hidden = CAT.occ === 'all';
      if (CAT.occ !== 'all') { $('#cat-sub-h').textContent = t('js.cat.h.' + CAT.occ); $('#cat-sub-p').textContent = { vypiska: 1, akcii: 1, dop: 1 }[CAT.occ] ? t('js.cat.p.' + CAT.occ) : ''; }
    }
    revealCheck();
  }
  function setFilter(occ, age) { CAT.occ = occ; CAT.age = age || 0; CAT.more = 0; catApply(); }

  /* ---------- появление блоков ---------- */
  var io = null;
  function show(el) { if (!el.classList.contains('in')) { el.classList.add('in'); if (io) io.unobserve(el); } }
  function revealCheck() {
    var vh = window.innerHeight;
    $$('.rv:not(.in)').forEach(function (el) { if (el.offsetParent === null) return; var r = el.getBoundingClientRect(); if (r.top < vh * .96) show(el); });
  }
  function initReveal() {
    var els = $$('.rv');
    if (RM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    els.forEach(function (el) { var p = el.parentNode, i = Array.prototype.indexOf.call(p.children, el); el.style.setProperty('--d', ((i % 4) * .07) + 's'); });
    io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting || x.boundingClientRect.top < 0) show(x.target); }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
    window.addEventListener('hashchange', function () { setTimeout(revealCheck, 60); });
    window.addEventListener('load', function () { setTimeout(revealCheck, 120); });
    var st; window.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(revealCheck, 180); }, { passive: true });
  }

  /* ---------- прокрутка ---------- */
  var lenis = null;
  function hdrH() { var h = $('#hdr'); return h ? h.offsetHeight : 0; }
  function goTo(target, instant) {
    var el = typeof target === 'string' ? $(target) : target; if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - hdrH() - 10;
    if (lenis && !instant) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: RM || instant ? 'auto' : 'smooth' });
    setTimeout(revealCheck, 700);
  }
  var HASHF = { '#vypiska': 'vypiska', '#den-rozhdeniya': 'birthday', '#gender-pati': 'gender', '#akcii': 'akcii', '#dopolneniya': 'dop' };
  function initScroll() {
    D.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href^="#"]'); if (!a) return;
      var h = a.getAttribute('href'); if (h.length < 2) return;
      var f = HASHF[h], hen = h === '#hen-party', el = f ? $('#katalog') : hen ? $('#raschet') : $(h); if (!el) return;
      ev.preventDefault(); closeMenu(); if (hen) setOcc('hen');
      if (f) setFilter(f, 0);
      if (history.pushState) history.pushState(null, '', h);
      goTo(el);
    });
    function fromHash() { var f = HASHF[location.hash]; if (location.hash === '#hen-party') { setOcc('hen'); setTimeout(function () { goTo('#raschet', true); }, 80); } if (f) { setFilter(f, 0); setTimeout(function () { goTo('#katalog', true); }, 80); } }
    window.addEventListener('hashchange', fromHash); fromHash();
    var hdr = $('#hdr');
    function onS() { if (hdr) hdr.classList.toggle('is-s', window.pageYOffset > 6); }
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }
  function initMotion() {
    if (window.Lenis && FINE && !RM) {
      lenis = new window.Lenis({ duration: 1.05, easing: function (x) { return 1 - Math.pow(1 - x, 4); }, smoothWheel: true });
      if (gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        gsap.ticker.add(function (tm) { lenis.raf(tm * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else { (function raf(tm) { lenis.raf(tm); requestAnimationFrame(raf); })(0); }
    }
    if (gsap && window.ScrollTrigger && !RM) {
      gsap.registerPlugin(window.ScrollTrigger);
      var mm = gsap.matchMedia();
      mm.add('(min-width: 1180px)', function () {
        gsap.to('.hero-scene', { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      });
    }
  }
  /* библиотеки прокрутки нужны только на компьютере */
  function loadMotion(cb) {
    var need = !RM && (FINE || DESK.matches), left = 3;
    if (!need) return cb();
    ['ScrollTrigger', 'SplitText', 'lenis'].forEach(function (n) {
      var s = D.createElement('script'); s.src = 'assets/vendor/' + n + '.min.js'; s.async = false;
      s.onload = s.onerror = function () { if (!--left) cb(); };
      D.head.appendChild(s);
    });
  }
  /* ---------- меню ---------- */
  function closeMenu() { var m = $('#mmenu'), b = $('#burger'); if (!m || m.hidden) return; m.hidden = true; b.setAttribute('aria-expanded', 'false'); D.body.classList.remove('menu-open'); D.body.style.overflow = ''; if (lenis) lenis.start(); }
  function initMenu() {
    var m = $('#mmenu'), b = $('#burger'); if (!m || !b) return;
    b.addEventListener('click', function () {
      if (!m.hidden) return closeMenu();
      m.hidden = false; b.setAttribute('aria-expanded', 'true'); D.body.classList.add('menu-open'); D.body.style.overflow = 'hidden'; if (lenis) lenis.stop();
    });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.matchMedia('(min-width: 1141px)').addEventListener('change', closeMenu);
  }
  /* ---------- ленты со стрелками ---------- */
  function initRail(box) {
    var rail = $('#' + box.getAttribute('data-for')); if (!rail) return;
    var p = $('.arr-p', box), n = $('.arr-n', box);
    function step() { var li = rail.children[0]; return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 16) : 300; }
    function upd() { var max = rail.scrollWidth - rail.clientWidth; p.disabled = rail.scrollLeft < 4; n.disabled = rail.scrollLeft > max - 4; p.hidden = n.hidden = max < 8; }
    p.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: RM ? 'auto' : 'smooth' }); });
    n.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: RM ? 'auto' : 'smooth' }); });
    rail.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); window.addEventListener('load', upd); upd();
  }
  /* ---------- окно кадра ---------- */
  var DLG = { card: null, gal: [], i: 0, add: {}, q: 1 }, EXTRAS = ['popper', 'candle', 'banner', 'banner_p', 'garland', 'ceil_photo'];
  function dlgStep(k, q, d) { if (k === 'garland') { var i = Math.max(GARLAND.indexOf(q), 0); return GARLAND[clamp(i + d, 0, GARLAND.length - 1)]; } return clamp(q + d, 0, ITEMS[k].max); }
  function dlgPhoto(i) {
    var n = DLG.gal.length, im = $('#dlg-img'); DLG.i = (i + n) % n;
    im.src = 'assets/photos/' + DLG.gal[DLG.i] + '.webp';
    im.alt = DLG.name + (n > 1 ? '. ' + t('dlg.ph', { n: DLG.i + 1 }) : '');
    $$('#dlg-th button').forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === DLG.i)); });
  }
  function dlgStepper(el, k, q, min) {
    var b = $$('button', el), n = itemName(k); $('b', el).textContent = q;
    b[0].setAttribute('aria-label', t('js.row.dec', { n: n })); b[1].setAttribute('aria-label', t('js.row.inc', { n: n }));
    b[0].disabled = q <= min; b[1].disabled = q >= ITEMS[k].max;
  }
  function dlgRender() {
    var c = DLG.card, u = DLG.unit, p = +c.getAttribute('data-price') * (u ? DLG.q : 1), f = c.getAttribute('data-from') === '1', L = [], sum = 0, from = f, e;
    if (u) dlgStepper($('#dlg-q .stepper'), u, DLG.q, u === 'garland' ? 7 : 1);
    $$('#dlg-add li').forEach(function (li) {
      var k = li.getAttribute('data-x'), q = DLG.add[k] || 0, st = $('.stepper', li), had = li.contains(D.activeElement);
      $('.stepper', li).hidden = !q; $('.dlg-plus', li).hidden = !!q; li.classList.toggle('has', q > 0);
      dlgStepper(st, k, q, 0);
      if (had && D.activeElement === D.body) $(q ? '[data-d="1"]' : '.dlg-plus', li).focus({ preventScroll: true });
      if (q) { sum += ITEMS[k].price * q; L.push('- ' + itemName(k) + ' x ' + q + ' - ' + money(ITEMS[k].price * q)); }
    });
    var nm = DLG.name + (u ? ' x ' + DLG.q : ''), msg = p ? t('js.wa.card', { n: nm, p: money(p, f) }) : t('js.wa.ask', { n: nm });
    if (L.length) { msg += '\n' + t('js.wa.extra') + '\n' + L.join('\n'); if (p) msg += '\n' + t('js.wa.sum', { s: money(p + sum, from) }); }
    $('#dlg-a').href = waUrl(msg);
    e = $('#dlg-sum'); e.hidden = !(p || sum);
    $('span', e).textContent = t(p ? 'dlg.total' : 'dlg.total.add'); $('b', e).textContent = money(p + sum, p && from);
  }
  function openCard(cid) {
    var c = $('#card-' + cid), d = $('#dlg'); if (!c || !d || d.open) return;
    var a = $('a[data-wa="card"]', c), p = +c.getAttribute('data-price'), f = c.getAttribute('data-from') === '1', u = c.getAttribute('data-unit') || '', comp = $('.card-comp', c).textContent, box = $('#dlg-th'), e;
    DLG.card = c; DLG.unit = u; DLG.q = u === 'garland' ? 7 : 1; DLG.add = {}; DLG.name = $('.card-title', c).textContent; DLG.gal = c.getAttribute('data-gal').split(' ');
    box.hidden = $('#dlg-prev').hidden = $('#dlg-next').hidden = DLG.gal.length < 2;
    box.innerHTML = DLG.gal.length < 2 ? '' : DLG.gal.map(function (g, i) { return '<button type="button" data-ph="' + i + '" aria-label="' + esc(t('dlg.ph', { n: i + 1 })) + '"><img src="assets/photos/' + g + '-720.webp" alt="" width="64" height="80"></button>'; }).join('');
    dlgPhoto(0);
    e = $('#dlg-lbl'); e.textContent = $('.lbl', c).textContent; e.className = $('.lbl', c).className;
    $('#dlg-h').textContent = DLG.name;
    $('#dlg-price').textContent = p ? (u ? t(u === 'garland' ? 'dlg.unit.g' : 'dlg.unit', { s: money(p) }) : money(p, f)) : t('dlg.ask');
    $('#dlg-price').classList.toggle('is-ask', !p);
    $('#dlg-gift').hidden = !c.getAttribute('data-gift');
    $('#dlg-sh').textContent = t(u ? 'dlg.desc' : 'dlg.sost');
    $('#dlg-p').innerHTML = (u ? [comp] : comp.split(/,\s+|\.\s+/)).map(function (x) { return '<li>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '</li>'; }).join('');
    $('#dlg-edit').hidden = !c.getAttribute('data-preset');
    $('#dlg-q').hidden = !u;
    $('#dlg-add').innerHTML = EXTRAS.filter(function (k) { return k !== u && ITEMS[k]; }).map(function (k) {
      return '<li data-x="' + k + '"><img src="assets/price/' + (ITEMS[k].thumb || 'girlyanda') + '.webp" width="56" height="56" alt=""><span class="dlg-xn"><b>' + esc(itemName(k)) + '</b><small>' + esc(t(k === 'garland' ? 'dlg.unit.g' : 'dlg.unit', { s: money(ITEMS[k].price) })) + '</small></span>' +
        '<button type="button" class="dlg-plus" aria-label="' + esc(t('pick.add', { n: itemName(k) })) + '">' + esc(t('dlg.add')) + '</button><span class="stepper" hidden><button type="button" data-d="-1"><span aria-hidden="true">-</span></button><b></b><button type="button" data-d="1"><span aria-hidden="true">+</span></button></span></li>';
    }).join('');
    $('#dlg-a-t').textContent = $('span', a).textContent;
    dlgRender();
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    d.scrollTop = 0; $('#dlg-t').scrollTop = 0;
    html.classList.add('pick-lock');
    if (lenis) lenis.stop();
    try { history.pushState({ dlg: 1 }, ''); } catch (x) {}
  }
  function openWork(b) {
    var d = $('#photo'), im = $('#photo-img'), i = $('img', b); if (!d || d.open) return;
    im.src = 'assets/photos/' + b.getAttribute('data-work') + '.webp'; im.alt = i.alt; $('#photo-t').textContent = i.alt;
    d.showModal(); html.classList.add('pick-lock'); if (lenis) lenis.stop();
  }
  function initDialog() {
    var d = $('#dlg'), ph = $('#photo'); if (!d) return;
    [d, ph].forEach(function (w) {
      w.setAttribute('data-lenis-prevent', '');
      $('.dlg-x', w).addEventListener('click', function () { w.close(); });
      w.addEventListener('click', function (e) { if (e.target === w) w.close(); });
      w.addEventListener('close', function () { html.classList.remove('pick-lock'); if (lenis) lenis.start(); });
    });
    /* «назад» на телефоне закрывает окно товара */
    d.addEventListener('close', function () { if (history.state && history.state.dlg) history.back(); if (DLG.then) { var f = DLG.then; DLG.then = null; setTimeout(f, 60); } });
    window.addEventListener('popstate', function () { if (d.open) d.close(); });
    d.addEventListener('keydown', function (e) { if (DLG.gal.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) dlgPhoto(DLG.i + (e.key === 'ArrowLeft' ? -1 : 1)); });
    $('#dlg-prev').addEventListener('click', function () { dlgPhoto(DLG.i - 1); });
    $('#dlg-next').addEventListener('click', function () { dlgPhoto(DLG.i + 1); });
    $('#dlg-edit').addEventListener('click', function () { var c = DLG.card; DLG.then = function () { editCard(c); }; d.close(); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'), li, k; if (!b) return;
      if (b.hasAttribute('data-ph')) return dlgPhoto(+b.getAttribute('data-ph'));
      if (b.closest('[data-dq]')) { k = dlgStep(DLG.unit, DLG.q, +b.getAttribute('data-d')); DLG.q = Math.max(k, DLG.unit === 'garland' ? 7 : 1); return dlgRender(); }
      if ((li = b.closest('[data-x]'))) { k = li.getAttribute('data-x'); DLG.add[k] = dlgStep(k, DLG.add[k] || 0, b.hasAttribute('data-d') ? +b.getAttribute('data-d') : 1); dlgRender(); }
    });
    D.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-open],[data-work]'); if (!b) return;
      if (b.hasAttribute('data-work')) openWork(b); else openCard(b.getAttribute('data-open'));
    });
  }
  function editCard(c) {
    var pr = parsePreset(c.getAttribute('data-preset')), pl = c.getAttribute('data-pal');
    S.occ = c.getAttribute('data-occ').split(' ')[0]; if (+c.getAttribute('data-setage')) S.age = +c.getAttribute('data-setage');
    if (pl && PALS[pl] && pl !== 'gender') S.pal = pl;
    S.items = pr; S.custom = true; refresh(); goTo(window.innerWidth < 1180 ? '.hero-scene' : '#raschet');
  }
  /* ---------- заявка ---------- */
  function initForm() {
    var f = $('#form'); if (!f) return;
    var today = new Date(), iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
    f.elements.date.min = iso;
    function err(name, key) { var i = f.elements[name], e = $('#e-' + (name === 'occasion' ? 'occ' : name)); e.textContent = key ? t(key) : ''; e._k = key || ''; i.setAttribute('aria-invalid', key ? 'true' : 'false'); return !key; }
    function check() {
      var v = f.elements, d = v.phone.value.replace(/\D/g, ''), ok = true, first = null;
      function e2(n, k) { if (!err(n, k)) { ok = false; first = first || v[n]; } }
      e2('name', v.name.value.trim() ? '' : 'js.err.name');
      e2('phone', !d.length ? 'js.err.phone' : (d.length !== 11 ? 'js.err.phone2' : ''));
      e2('date', !v.date.value ? 'js.err.date' : (v.date.value < iso ? 'js.err.date2' : ''));
      e2('occasion', v.occasion.value ? '' : 'js.err.occ');
      if (first) first.focus();
      return ok;
    }
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!check()) return;
      var v = f.elements, T = total(), dt = v.date.value.split('-').reverse().join('.'), occ = v.occasion.options[v.occasion.selectedIndex].textContent;
      var L = [t('js.wa.form'), t('js.wa.name', { v: v.name.value.trim() }), t('js.wa.phone', { v: v.phone.value.trim() }), t('js.wa.date', { d: dt }), t('js.wa.occ', { o: occ })];
      if (T.n) L.push(t('js.wa.calc', { l: calcLine(), s: money(T.sum, T.from) }));
      var url = waUrl(L.join('\n'));
      $('#form-open').href = url; $('#form-done').hidden = false;
      window.open(url, '_blank', 'noopener');
    });
    $$('.inp', f).forEach(function (i) { i.addEventListener('input', function () { var e = $('#e-' + (i.name === 'occasion' ? 'occ' : i.name)); if (e && e.textContent) { e.textContent = ''; i.setAttribute('aria-invalid', 'false'); } }); });
  }

  /* ---------- события расчёта ---------- */
  function setOcc(o) { S.occ = o; S.items = preset(o, S.age); S.custom = false; refresh(); }
  function setAge(a) {
    a = clamp(Math.round(a) || 1, 1, 99); S.age = a;
    if (!S.custom) S.items = preset('birthday', a);
    else if (S.items.digit) S.items.digit = a >= 10 ? 2 : 1;
    refresh();
  }
  function initCalc() {
    live = D.createElement('p'); live.className = 'sr'; live.setAttribute('aria-live', 'polite');
    var ht = $('.hero-text'); if (ht) ht.appendChild(live);
    var rows = $('#rows'); if (rows) rows.setAttribute('data-lenis-prevent', '');
    D.addEventListener('click', function (ev) {
      var e = ev.target.closest ? ev.target : ev.target.parentNode, b;
      if ((b = e.closest('#occ .chip'))) return setOcc(b.getAttribute('data-occ'));
      if ((b = e.closest('#pal .pal'))) { S.pal = b.getAttribute('data-pal'); return refresh(); }
      if ((b = e.closest('.crow button'))) return stepQty(b.closest('.crow').getAttribute('data-k'), +b.getAttribute('data-d'));
      if ((b = e.closest('#age-dec'))) return setAge(S.age - 1);
      if ((b = e.closest('#age-inc'))) return setAge(S.age + 1);
      if ((b = e.closest('#reset'))) { S.items = preset(S.occ, S.age); S.custom = false; return refresh(); }
      if ((b = e.closest('[data-add]'))) { var k = b.closest('[data-item]').getAttribute('data-item'); b.blur && 0; return setQty(k, isBox(k) ? 1 : (S.items[k] || 0) + 1); }
      if ((b = e.closest('[data-garland]'))) { var n = +b.getAttribute('data-garland'); return setQty('garland', (S.items.garland || 0) === n ? 0 : n); }
      if ((b = e.closest('#f-occ .chip'))) return setFilter(b.getAttribute('data-f'), 0);
      if ((b = e.closest('#f-age .chip'))) return setFilter(CAT.occ, +b.getAttribute('data-a'));
      if ((b = e.closest('#cat-more'))) { CAT.more = (CAT.more || 0) + 1; return catApply(); }
      if ((b = e.closest('.pgroup-b'))) { var pg = b.closest('.pgroup'), op = pg.classList.toggle('open'); return b.setAttribute('aria-expanded', String(op)); }
      if ((b = e.closest('#cat-reset'))) return setFilter('all', 0);
      if ((b = e.closest('.rib'))) { CEIL.type = b.getAttribute('data-rib'); return renderCeil(); }
      if ((b = e.closest('#ceil-dec'))) { CEIL.qty = clamp(CEIL.qty - 1, 1, 100); return renderCeil(); }
      if ((b = e.closest('#ceil-inc'))) { CEIL.qty = clamp(CEIL.qty + 1, 1, 100); return renderCeil(); }
      if ((b = e.closest('#ceil-add'))) return setQty(CEIL.type, CEIL.qty);
      if ((b = e.closest('.lang button'))) return setLang(b.getAttribute('data-lang'), true);
    });
    var age = $('#age');
    if (age) { age.addEventListener('input', function () { if (age.value !== '') setAge(+age.value); }); age.addEventListener('blur', function () { age.value = S.age; }); }
    var cq = $('#ceil-q');
    if (cq) { cq.addEventListener('input', function () { if (cq.value !== '') { CEIL.qty = clamp(Math.round(+cq.value) || 1, 1, 100); renderCeil(); } }); cq.addEventListener('blur', function () { cq.value = CEIL.qty; }); }
    var bt = $('#box-text');
    if (bt) bt.addEventListener('input', function () { S.text = bt.value.slice(0, 40); renderBox(); clearTimeout(bt._t); bt._t = setTimeout(function () { if (hasBox()) refresh(); }, 350); });
    $$('input[name="boxsize"]').forEach(function (r) {
      r.addEventListener('change', function () {
        S.box = +r.value;
        if (hasBox()) { ORDER.forEach(function (x) { if (isBox(x)) delete S.items[x]; }); S.items['box_' + S.box] = 1; refresh(); } else renderBox();
      });
    });
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { renderCeil(); }, 200); });
    DESK.addEventListener('change', sceneBuild);
  }
  /* заголовок на ПК - одной строкой во всю ширину колонки */
  function fitH1() {
    var h = $('#h1'); if (!h) return;
    h.style.fontSize = '';
    if (window.innerWidth < 1180) { h.classList.remove('h1-one'); return; }
    h.classList.add('h1-one');
    var fs = parseFloat(getComputedStyle(h).fontSize), w = h.parentElement.clientWidth, sw = h.getBoundingClientRect().width;
    if (!sw || !w) return;
    var nf = Math.min(fs * w / sw * .985, window.innerHeight * .074, 104);
    h.style.fontSize = Math.max(nf, 28).toFixed(1) + 'px';
  }
  window.ffbFitH1 = fitH1;
  (function () { var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fitH1, 120); }); if (D.fonts && D.fonts.ready) D.fonts.ready.then(fitH1); window.addEventListener('load', fitH1); })();
  function initHero() {
    if (sc.el && 'IntersectionObserver' in window && !RM) {
      new IntersectionObserver(function (en) { sc.el.classList.toggle('run', en[0].isIntersecting); }, { threshold: .05 }).observe(sc.el);
    }
    var h1 = $('#h1');
    function showH1() { html.classList.remove('pre'); }
    if (h1 && gsap && window.SplitText && !RM && DESK.matches && lang === 'ru') {
      var run = function () {
        showH1();
        try {
          fitH1();
          h1split = new window.SplitText($('.h1-a', h1), { type: 'words', wordsClass: 'h1w' });
          gsap.from(h1split.words, { yPercent: 70, opacity: 0, duration: .9, ease: 'power3.out', stagger: .045, onComplete: function () { if (h1split) { h1split.revert(); h1split = null; } } });
          gsap.from($('.h1-tag', h1), { opacity: 0, y: -26, rotation: -16, duration: 1.3, delay: .45, ease: 'elastic.out(1,.45)', clearProps: 'all' });
        } catch (e) {}
      };
      if (D.fonts && D.fonts.ready) D.fonts.ready.then(run); else run();
    } else showH1();
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { var a = $('#box-art'); if (a) { a._sig = ''; renderBox(); } });
  }

  /* ---------- старт ---------- */
  S.items = preset(S.occ, S.age);
  initCalc(); initMenu(); initDialog(); initForm();
  sceneBuild();
  refresh(true);
  initReveal(); initScroll(); $$('.arrows').forEach(initRail);
  var q = null, init = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (q === 'kk' || q === 'kz') init = 'kk'; else if (q === 'en') init = 'en'; else if (q === 'ru') init = 'ru';
  if (!init) { try { init = localStorage.getItem('ffb-lang'); } catch (e) {} }
  if (init === 'kk' || init === 'en') setLang(init, false);
  if (/[?&]font=/.test(location.search)) { var fd = D.createElement('script'); fd.src = 'assets/font-demo.js' + (VER ? '?v=' + VER : ''); D.head.appendChild(fd); }
  loadMotion(function () { initMotion(); initHero(); });
})();
