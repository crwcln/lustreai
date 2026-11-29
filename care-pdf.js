/* Customer care guides: per-service aftercare PDFs, generated entirely in the browser (no libraries, no network).
   makeCarePdf({client, vehicle, services:['full',...], serviceNames:{full:'Full exterior detail'}, date:'2026-11-27',
                 products, dry, wash, biz:{name,phone}, note,
                 font:'helvetica'|'times'|'courier', headingFont, fontSize:10,
                 brand:{logo,header,accent,positive,negative,warning,ink,muted,line,card,tagline,footer}}) → Uint8Array */

(function (root) {
'use strict';
/* ---------- content: same structure for every service, different words ---------- */
const CARE = {
  full: {
    defaults: { dry: '24–48 hours', wash: '7 days' },
    first: ['Your first {dry}', ['Keep the car dry and, if you can, parked in a garage or shade. Rain and sprinklers are the main thing to avoid while protection cures.', 'Do not wash the car for {wash}. If it needs a rinse, use plain water only.', 'Remove bird droppings, tree sap and bug splatter right away: soak with plenty of water, then lift off gently with a soft microfiber. Never scrub or wipe dry.', 'Avoid dusty roads, construction sites and freshly cut grass for the first few days if you can.']],
    dos: ['Hand wash with a pH-neutral car shampoo', 'Use two buckets and a clean wash mitt', 'Rinse the whole car first so loose dirt is gone before you touch the paint', 'Dry with a plush microfiber towel or a leaf blower', 'Park in shade or a garage when possible', 'Use a maintenance spray only if I recommended one'],
    donts: ['Use an automatic car wash with brushes', 'Use dish soap, household cleaners or harsh degreasers', 'Wash in direct sun or on hot panels', 'Wipe dust off dry paint', 'Aim a pressure washer close to edges, trim or emblems', 'Use a towel that has touched the ground'],
    schedule: [['Every 1–2 weeks', 'Rinse and hand wash, then dry with clean microfiber.'], ['Every 3–6 months', 'Maintenance wash with decontamination if the paint feels rough. Ask me about a booster or topper.'], ['Once a year', 'Paint check and protection top-up. Book a maintenance detail.'], ['Right away', 'Bird droppings, sap, bugs and brake dust: flush and remove.']],
    call: ['You see hazing, streaks or high spots in the coating or sealant', 'Water spots that do not rinse off', 'A new scratch, chip or mark you want me to look at']
  },
  paintCorrect: {
    defaults: { dry: '24 hours', wash: '7 days' },
    first: ['Your paint was polished: protect the finish', ['Polishing removes swirls and scratches. How long the shine lasts depends on the protection applied afterward and how the car is washed.', 'Keep the car dry for {dry}. Do not wash it for {wash}.', 'Park in a garage or shade when you can. Hot sun on fresh paint is hard on any new protection.', 'Rinse off bird droppings and sap quickly with lots of water. Do not wipe them dry.']],
    dos: ['Wash by hand with a pH-neutral shampoo and a clean mitt', 'Rinse thoroughly before touching the paint', 'Use separate towels for paint, wheels and glass', 'Dry gently with plush microfiber, folding it often', 'Top up protection with the product I recommend'],
    donts: ['Use automatic washes with brushes (they put swirls back)', 'Dry wipe dust or pollen off the paint', 'Use paper towels or old bath towels on paint', 'Wash in direct sun', 'Use polish, compound or “cleaner wax” yourself'],
    schedule: [['Every 1–2 weeks', 'Hand wash with the two-bucket method and dry with clean microfiber.'], ['Every 3 months', 'Add a maintenance spray or topper if I recommended one.'], ['Every 6–12 months', 'Book a paint check. I can refresh the finish before swirls build up.']],
    call: ['New swirls or scratches appear soon after washing', 'The paint looks hazy or dull in sunlight', 'You are not sure how to wash it safely']
  },
  intDetail: {
    defaults: { dry: '24 hours', wash: '' },
    first: ['Your first {dry}', ['Leather and dash treatments can feel slightly slick while they absorb. Avoid wiping them and avoid wet or dye-heavy clothes (dark denim) for the first day.', 'Leave a window cracked on dry days to let any damp spots finish drying.', 'Avoid food and drinks in the car for the first day if possible.', 'Keep sunscreen and hand lotion off the leather and steering wheel.']],
    dos: ['Vacuum weekly, including under the seats', 'Dust with a dry microfiber or soft brush', 'Blot spills right away with a clean cloth', 'Clean screens with a barely damp microfiber (never spray the screen)', 'Condition leather every 3–6 months', 'Use a sunshade to protect the dash'],
    donts: ['Use household cleaners, bleach or ammonia', 'Soak seats, carpet or leather', 'Scrub stains hard', 'Let hand sanitizer sit on plastic or leather', 'Use greasy dressings on the steering wheel or pedals', 'Leave wet towels or gym bags in the car'],
    schedule: [['Weekly', 'Vacuum floors and seats. Wipe touch points with a dry or barely damp microfiber.'], ['Monthly', 'Wipe all surfaces with an interior-safe cleaner.'], ['Every 3–6 months', 'Condition leather and refresh protectant on plastics.'], ['Once or twice a year', 'Professional interior detail.']],
    call: ['A stain comes back or spreads', 'An odor does not go away after a couple of days', 'Leather feels sticky or looks blotchy']
  },
  intDeep: {
    defaults: { dry: '12–24 hours', wash: '' },
    first: ['Drying: your first {dry}', ['Carpets and seats may feel damp. Run the fan with the windows cracked on a dry day to speed drying.', 'Sit on a towel if seats are still damp, and put floor mats back only when they are fully dry.', 'A mild clean smell is normal and fades in a day or two.', 'A stain that seems to reappear (wicking as the fabric dries) is normal. Blot it and let me know if it stays.']],
    dos: ['Blot new spills quickly with a clean cloth', 'Vacuum weekly', 'Keep the cabin ventilated for the first day', 'Use floor mats and keep drinks in cup holders with lids', 'Treat fresh stains promptly with an interior spot cleaner'],
    donts: ['Rub stains: it pushes them deeper', 'Soak the seats with water', 'Close up a damp car in humid weather', 'Cover odors with heavy air fresheners', 'Use bleach or strong household chemicals'],
    schedule: [['Weekly', 'Vacuum seats and carpet.'], ['Right away', 'Blot spills. The sooner they are treated, the better they come out.'], ['Every 3–6 months', 'Light interior refresh.'], ['Every 6–12 months', 'Deep clean again if you have kids, pets or heavy use.']],
    call: ['A damp or musty smell lasts more than 48 hours', 'A spot comes back after it has fully dried', 'Fabric feels stiff or shows rings']
  },
  trim: {
    defaults: { dry: '24 hours', wash: '2–3 days' },
    first: ['Keep trim dry for {dry}', ['Do not touch, rub or lean on the treated trim while it cures.', 'Keep the car out of rain and sprinklers for {dry}. Do not wash it for {wash}.', 'Be careful with tire dressing and sprays near the trim so they do not overspray onto it.', 'Parking in shade keeps the new finish from fading as quickly.']],
    dos: ['Wash gently with a soft mitt and a pH-neutral shampoo', 'Rinse, then pat dry with a soft towel', 'Park in shade or a garage when you can', 'Reapply a trim protectant when I recommend it', 'Keep road film from building up on the trim'],
    donts: ['Scrub with stiff brushes or strong degreasers', 'Use greasy dressings that attract dust', 'Aim a pressure washer close to trim edges', 'Rub the trim dry hard', 'Let dressings or cleaners dry on the finish'],
    schedule: [['Every wash', 'Wipe the trim gently and rinse well.'], ['Every 3 months', 'Check for fading or dry spots, especially on sun-facing trim.'], ['As the product needs', 'Reapply protectant. Ask me how long the product I used should last.']],
    call: ['Streaks or blotchy areas appear', 'Color rubs off on your hands or clothes after the cure time', 'The trim fades faster than expected']
  },
  headlight: {
    defaults: { dry: '24 hours', wash: '7 days' },
    first: ['Protect the new finish: first {dry}', ['Keep the headlights dry for {dry}. Avoid rain and sprinklers if possible.', 'Do not use a pressure washer or brushes near the headlights for {wash}.', 'Park out of direct sun while the protective layer cures.', 'Never wipe a dry lens. Dust can scratch it.']],
    dos: ['Wash by hand with a soft microfiber', 'Flush off bugs and road tar gently with water first', 'Park in shade or a garage', 'Look over the lenses every few months', 'Top up UV protection as I recommend'],
    donts: ['Use automatic washes with brushes', 'Use abrasive polish, compound or sandpaper on the lenses', 'Use solvents (acetone, brake cleaner, thinner)', 'Wipe dust off a dry lens', 'Leave bug splatter on the lenses'],
    schedule: [['Every wash', 'Check the lens and rinse off bugs and tar.'], ['Every 3–6 months', 'Apply a UV protectant or spray sealant if I recommended one.'], ['Once a year', 'Check for yellowing, haze or peeling. Sun and climate affect how long it lasts.']],
    call: ['Haze or yellowing returns quickly', 'The protective layer peels or looks cloudy', 'You see moisture inside the lens (this is a seal issue, not a surface one)']
  },
  wash: {
    defaults: { dry: '24–48 hours', wash: '2–3 days' },
    first: ['Keep the shine going: first {wash}', ['If I applied a sealant or wax, keep the car dry for {dry} and out of the sprinkler zone.', 'Wait {wash} before washing again so the protection can settle.', 'Rinse off bird droppings, sap and bugs right away with plenty of water.', 'Park in shade when you can.']],
    dos: ['Wash every 1–2 weeks with a pH-neutral shampoo', 'Rinse first, then wash from the top down', 'Dry with clean microfiber or a leaf blower', 'Use a spray sealant as a drying aid if I recommended one', 'Dress tires after they are fully dry'],
    donts: ['Use automatic washes with brushes', 'Use dish soap or household cleaners', 'Wash in direct sun or on hot panels', 'Use ammonia cleaner on tinted windows', 'Let contaminants bake on the paint'],
    schedule: [['Every 1–2 weeks', 'Hand wash and dry.'], ['Monthly', 'Add a spray sealant or booster.'], ['Every 3–6 months', 'Maintenance detail to keep protection fresh.']],
    call: ['The paint feels rough after washing', 'Water stops beading much sooner than expected', 'You see marks that do not wash off']
  },
  engine: {
    defaults: { dry: '', wash: '' },
    first: ['Your first drive', ['Some residual moisture in the engine bay is normal. A little steam or a light smell on the first drive should fade quickly.', 'Drive normally and let the engine warm up fully.', 'Watch for warning lights, rough running or hard starting in the first days. If you notice any, call me right away.', 'Dressing on plastics may feel slightly tacky for a few hours.']],
    dos: ['Check oil and coolant levels monthly', 'Look under the hood for new leaks (a clean bay makes them easy to spot)', 'Wipe light dust with a dry microfiber when the engine is cool', 'Keep the hood closed in heavy rain', 'Re-clean the bay on schedule'],
    donts: ['Pressure wash the engine bay yourself', 'Spray water on a hot engine', 'Put greasy dressings on belts or pulleys', 'Use harsh solvents on hoses and wiring', 'Ignore a new warning light'],
    schedule: [['Monthly', 'Check fluid levels and look for leaks.'], ['Every 6–12 months', 'Engine bay refresh, depending on how dirty it gets.'], ['Any time', 'Call me if you see fluid leaking or smell burning oil or coolant.']],
    call: ['A warning light, misfire or rough idle shows up after the service', 'You see a new fluid leak', 'The engine is hard to start']
  }
};
const careDefaults = mode => ({ dry: (CARE[mode] || CARE.full).defaults.dry, wash: (CARE[mode] || CARE.full).defaults.wash });

/* ---------- fonts (base-14 PDF fonts, with metrics so wrapping matches the page) ---------- */
const PDF_FONTS = {
  helvetica: {
    label: 'Helvetica (clean, modern)', pdf: 'Helvetica', bold: 'Helvetica-Bold',
    r: [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584],
    b: [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584],
    special: { 0x91: 222, 0x92: 222, 0x93: 333, 0x94: 333, 0x95: 350, 0x96: 556, 0x97: 1000, 0x85: 1000, 0xB0: 400, 0xD7: 584, 0xA9: 737 }
  },
  times: {
    label: 'Times (classic serif)', pdf: 'Times-Roman', bold: 'Times-Bold',
    r: [250, 333, 408, 500, 500, 833, 778, 180, 333, 333, 500, 564, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 278, 278, 564, 564, 564, 444, 921, 722, 667, 667, 722, 611, 556, 722, 722, 333, 389, 722, 611, 889, 722, 722, 556, 722, 667, 556, 611, 722, 722, 944, 722, 722, 611, 333, 278, 333, 469, 500, 333, 444, 500, 444, 500, 444, 333, 500, 500, 278, 278, 500, 278, 833, 500, 500, 500, 500, 333, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541],
    b: [250, 333, 555, 500, 500, 1000, 833, 278, 333, 333, 500, 570, 250, 333, 250, 278, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 333, 333, 570, 570, 570, 500, 930, 722, 667, 722, 722, 667, 611, 778, 778, 389, 500, 778, 667, 944, 722, 778, 611, 778, 722, 667, 600, 722, 667, 944, 667, 667, 611, 333, 278, 333, 570, 500, 333, 500, 500, 444, 500, 500, 278, 500, 500, 222, 222, 500, 222, 833, 500, 500, 500, 500, 500, 389, 278, 500, 500, 722, 500, 500, 444, 480, 200, 480, 541],
    special: { 0x91: 333, 0x92: 333, 0x93: 444, 0x94: 444, 0x95: 350, 0x96: 500, 0x97: 1000, 0x85: 1000, 0xB0: 400, 0xD7: 564, 0xA9: 760 }
  },
  courier: {
    label: 'Courier (monospaced)', pdf: 'Courier', bold: 'Courier-Bold',
    r: Array(95).fill(600), b: Array(95).fill(600), special: null
  }
};
const PDF_FONT_IDS = Object.keys(PDF_FONTS);
const DEFAULT_BRAND = {
  font: 'helvetica', headingFont: 'helvetica', fontSize: 10,
  header: '#f5f5f7', accent: '#0071e3', positive: '#248a3d', negative: '#d70015', warning: '#a2845e',
  ink: '#1d1d1f', muted: '#6e6e73', line: '#d2d2d7', card: '#f5f5f7',
  tagline: 'CARE GUIDE',
  footer: 'General care guidance. If your detailer gave you product-specific instructions, follow those first.'
};
const PDF_PALETTES = {
  slate: { n: 'Slate', header: '#f5f5f7', accent: '#0071e3', positive: '#248a3d', negative: '#d70015', warning: '#a2845e' },
  graphite: { n: 'Graphite', header: '#111315', accent: '#4b5563', positive: '#3f6212', negative: '#9f1239', warning: '#92400e' },
  ocean: { n: 'Ocean', header: '#0d2836', accent: '#0e7490', positive: '#047857', negative: '#b91c1c', warning: '#a16207' },
  plum: { n: 'Plum', header: '#241426', accent: '#9333ea', positive: '#15803d', negative: '#be123c', warning: '#c2410c' }
};

const _W1252 = { 8364: 0x80, 8218: 0x82, 402: 0x83, 8222: 0x84, 8230: 0x85, 8224: 0x86, 8225: 0x87, 710: 0x88, 8240: 0x89, 352: 0x8A, 8249: 0x8B, 338: 0x8C, 381: 0x8E, 8216: 0x91, 8217: 0x92, 8220: 0x93, 8221: 0x94, 8226: 0x95, 8211: 0x96, 8212: 0x97, 732: 0x98, 8482: 0x99, 353: 0x9A, 8250: 0x9B, 339: 0x9C, 382: 0x9E, 376: 0x9F };
function _enc(s) {            // → string of WinAnsi byte values (unsupported characters become "?")
  let o = '';
  for (const ch of String(s ?? '')) {
    const c = ch.codePointAt(0);
    if (c === 10 || c === 13 || c === 9) o += ' ';
    else if (c >= 32 && c < 127) o += ch;
    else if (c >= 0xA0 && c <= 0xFF) o += ch;
    else if (_W1252[c]) o += String.fromCharCode(_W1252[c]);
    else o += '?';
  }
  return o;
}
function _w(s, size, bold, fontId) {
  const f = PDF_FONTS[fontId] || PDF_FONTS.helvetica, t = bold ? f.b : f.r; let n = 0;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); n += c >= 32 && c < 127 ? t[c - 32] : (f.special?.[c] ?? (fontId === 'courier' ? 600 : 500)); }
  return n * size / 1000;
}
function _wrap(str, size, bold, width, fontId) {
  const fs = fontId || 'helvetica', words = _enc(str).split(/ +/).filter(Boolean), lines = []; let cur = '';
  for (let w of words) {
    while (_w(w, size, bold, fs) > width) {
      let k = w.length; while (k > 1 && _w(w.slice(0, k), size, bold, fs) > width) k--;
      if (cur) { lines.push(cur); cur = ''; }
      lines.push(w.slice(0, k)); w = w.slice(k);
    }
    const t = cur ? cur + ' ' + w : w;
    if (_w(t, size, bold, fs) <= width) cur = t; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}
const _track = s => String(s ?? '').toUpperCase().split('').join(' ').replace(/\s{3,}/g, '  ');

/* ---------- brand colors, fonts and logo ---------- */
function _rgb(hex, fallback) {
  const s = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!s) return fallback.slice();
  const h = s[1].length === 3 ? s[1].split('').map(c => c + c).join('') : s[1];
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
}
const _mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function _on(c) { const l = .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; return l > .46 ? [.09, .11, .13] : [1, 1, 1]; }
function _palette(brand) {
  const b = { ...DEFAULT_BRAND, ...(brand || {}) }, f = k => _rgb(b[k], _rgb(DEFAULT_BRAND[k], [0, 0, 0]));
  const header = f('header'), accent = f('accent'), positive = f('positive'), negative = f('negative'), warning = f('warning');
  return {
    header, headerText: _on(header), accent, accentText: _on(accent), accentSoft: _mix(accent, [1, 1, 1], .9),
    ink: f('ink'), muted: f('muted'), line: f('line'), card: f('card'),
    cardHi: _mix(f('card'), [1, 1, 1], .62), cardEdge: _mix(f('line'), f('card'), .35),
    positive, positiveSoft: _mix(positive, [1, 1, 1], .92),
    negative, negativeSoft: _mix(negative, [1, 1, 1], .93),
    warning, warningSoft: _mix(warning, [1, 1, 1], .9),
    tagline: String(b.tagline || DEFAULT_BRAND.tagline).slice(0, 40),
    footer: String(b.footer ?? DEFAULT_BRAND.footer).slice(0, 260)
  };
}
const _b64 = s => typeof atob === 'function' ? atob(s) : (typeof Buffer !== 'undefined' ? Buffer.from(s, 'base64').toString('binary') : '');
function _jpeg(data) {
  if (data.length < 4 || data.charCodeAt(0) !== 0xFF || data.charCodeAt(1) !== 0xD8) return null;
  let i = 2;
  while (i < data.length - 9) {
    if (data.charCodeAt(i) !== 0xFF) { i++; continue; }
    while (data.charCodeAt(i) === 0xFF) i++;
    const m = data.charCodeAt(i++);
    if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) continue;
    if (m === 0xD9) return null;
    const len = (data.charCodeAt(i) << 8) | data.charCodeAt(i + 1);
    if (len < 2) return null;
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
      const h = (data.charCodeAt(i + 3) << 8) | data.charCodeAt(i + 4), w = (data.charCodeAt(i + 5) << 8) | data.charCodeAt(i + 6);
      return w > 0 && h > 0 ? { w, h, data } : null;
    }
    i += len;
  }
  return null;
}
function _logo(o, brand) {
  const src = brand.logo || o.logo || o.biz?.logo;
  if (typeof src !== 'string' || !src.trim()) return null;
  let s = src.trim();
  if (/^data:/i.test(s)) {
    if (!/^data:image\/jpe?g;base64/i.test(s)) return null;
    s = s.slice(s.indexOf(',') + 1);
  }
  s = s.replace(/\s+/g, '');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(s)) return null;
  return _jpeg(_b64(s));
}

/* ---------- tiny PDF builder ---------- */
const PW = 612, PH = 792, M = 52, CW = PW - M * 2;
const _f = n => (Math.round(n * 100) / 100).toString();
const _esc = s => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

class Doc {
  constructor(opt) {
    this.o = opt; this.C = opt.palette; this.font = opt.font; this.headFont = opt.headFont;
    this.bodySize = opt.bodySize; this.pages = []; this.cur = null; this.y = 0; this.n = 0;
    this.compact = false; this.label = ''; this.logo = null; this.logoId = 0;
  }
  get s() { return this.cur; }
  get top() { return this.compact ? 64 : 110; }
  get bottom() { return PH - 66; }
  page(compact, label) {
    if (label) this.label = label;
    this.cur = []; this.pages.push(this.cur); this.n++; this.compact = !!compact;
    this.rect(0, 0, PW, PH, [1, 1, 1]);
    if (!this.compact) this.hero(); else this.bar(this.label);
  }
  col(c, stroke) { this.cur.push(`${c.map(_f).join(' ')} ${stroke ? 'RG' : 'rg'}`); }
  rect(x, y, w, h, fill, r = 0, stroke) {
    const Y = PH - y - h; const p = this.cur;
    if (fill) this.col(fill);
    if (stroke) { this.col(stroke, true); p.push('0.8 w'); }
    if (r <= 0) p.push(`${_f(x)} ${_f(Y)} ${_f(w)} ${_f(h)} re`);
    else { const k = r * .5523; p.push(`${_f(x + r)} ${_f(Y)} m ${_f(x + w - r)} ${_f(Y)} l ${_f(x + w - r + k)} ${_f(Y)} ${_f(x + w)} ${_f(Y + r - k)} ${_f(x + w)} ${_f(Y + r)} c ${_f(x + w)} ${_f(Y + h - r)} l ${_f(x + w)} ${_f(Y + h - r + k)} ${_f(x + w - r + k)} ${_f(Y + h)} ${_f(x + w - r)} ${_f(Y + h)} c ${_f(x + r)} ${_f(Y + h)} l ${_f(x + r - k)} ${_f(Y + h)} ${_f(x)} ${_f(Y + h - r + k)} ${_f(x)} ${_f(Y + h - r)} c ${_f(x)} ${_f(Y + r)} l ${_f(x)} ${_f(Y + r - k)} ${_f(x + r - k)} ${_f(Y)} ${_f(x + r)} ${_f(Y)} c h`); }
    p.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
  }
  line(x1, y1, x2, y2, c, w = .8) { this.col(c, true); this.cur.push(`${_f(w)} w ${_f(x1)} ${_f(PH - y1)} m ${_f(x2)} ${_f(PH - y2)} l S`); }
  circle(cx, cy, r, fill, stroke, lw = 1) {
    const k = r * .5523, X = cx, Y = PH - cy, p = this.cur;
    if (fill) this.col(fill); if (stroke) { this.col(stroke, true); p.push(`${_f(lw)} w`); }
    p.push(`${_f(X + r)} ${_f(Y)} m ${_f(X + r)} ${_f(Y + k)} ${_f(X + k)} ${_f(Y + r)} ${_f(X)} ${_f(Y + r)} c ${_f(X - k)} ${_f(Y + r)} ${_f(X - r)} ${_f(Y + k)} ${_f(X - r)} ${_f(Y)} c ${_f(X - r)} ${_f(Y - k)} ${_f(X - r)} ${_f(Y - r)} ${_f(X)} ${_f(Y - r)} c ${_f(X + k)} ${_f(Y - r)} ${_f(X + r)} ${_f(Y - k)} ${_f(X + r)} ${_f(Y)} c h`);
    p.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
  }
  image(id, x, y, w, h) { this.cur.push(`q ${_f(w)} 0 0 ${_f(h)} ${_f(x)} ${_f(PH - y - h)} cm /Im1 Do Q`); }
  card(x, y, w, h, fill, r = 14) {
    const C = this.C, k = Math.min(r, h / 2);
    this.rect(x, y + 2, w, h, _mix(C.line, [1, 1, 1], .62), k);
    this.rect(x, y, w, h, fill, k, C.cardEdge);
    this.line(x + k, y + 1, x + w - k, y + 1, C.cardHi, 1);
  }
  tracked(s, x, y, size, col, align) { this.txt(_enc(_track(s)), x, y, size, true, col, align, true, false); }
  /* draws one line of text; y is the baseline measured from the top */
  txt(s, x, y, size, bold, col, align, pre, head) {
    if (!pre) s = _enc(s); const fs = head ? this.headFont : this.font;
    const w = _w(s, size, bold, fs);
    if (align === 'r') x -= w; else if (align === 'c') x -= w / 2;
    this.col(col); this.cur.push(`BT /${head ? (bold ? 'F4' : 'F3') : (bold ? 'F2' : 'F1')} ${_f(size)} Tf ${_f(x)} ${_f(PH - y)} Td (${_esc(s)}) Tj ET`);
  }
  fitOne(s, x, y, width, size, bold, col, align, head, min = 6) {
    const fs = head ? this.headFont : this.font; let t = _enc(s), sz = size;
    while (_w(t, sz, bold, fs) > width && sz > min) sz -= .5;
    if (_w(t, sz, bold, fs) > width) {
      let k = t.length; while (k > 1 && _w(t.slice(0, k - 1) + '...', sz, bold, fs) > width) k--;
      t = t.slice(0, k - 1) + '...';
    }
    this.txt(t, x, y, sz, bold, col, align, true, head);
  }
  write(s, x, y, width, size, bold, col, lead, head, align = 'l') {
    const fs = head ? this.headFont : this.font, lines = _wrap(s, size, bold, width, fs);
    lines.forEach((l, i) => this.txt(l, x, y + i * lead, size, bold, col, align, true, head));
    return lines.length;
  }
  need(h) { if (this.y + h > this.bottom) this.page(true, this.label); }

  hero() {
    const o = this.o, C = this.C;
    this.rect(0, 0, PW, 84, C.header); this.line(0, 84, PW, 84, C.cardEdge, 1); this.rect(0, 85, PW, 2, C.accent);
    let nameX = M;
    if (this.logo) {
      const h = 38, w = Math.min(104, h * this.logo.w / this.logo.h);
      this.image(this.logoId, M, 23, w, h); nameX = M + w + 14;
    } else {
      const initials = String(o.biz.name || 'Your detailer').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase() || 'YD';
      this.circle(M + 19, 42, 19, C.accent);
      this.fitOne(initials, M + 19, 47, 30, 11.5, true, C.accentText, 'c', true, 9);
      nameX = M + 48;
    }
    const rightW = 154, avail = Math.max(120, PW - M - rightW - nameX - 12);
    const biz = [o.biz.name || 'Your detailer', o.biz.phone].filter(Boolean).join('  ·  ');
    this.fitOne(biz, nameX, 41, avail, 17, true, C.headerText, 'l', true, 9);
    this.tracked(C.tagline, nameX, 61, 7.5, C.muted, 'l');
    this.tracked('PREPARED', PW - M - rightW, 39, 7.5, C.muted, 'l');
    this.fitOne(o.dateText, PW - M, 61, rightW, 10.5, false, C.headerText, 'r', false, 7);
    this.y = 110;
  }
  bar(label) {
    const C = this.C, rightW = 170;
    this.rect(0, 0, PW, 36, C.header); this.line(0, 36, PW, 36, C.cardEdge, 1); this.rect(0, 37, PW, 2, C.accent);
    const biz = [this.o.biz.name || 'Your detailer', this.o.biz.phone].filter(Boolean).join('  ·  ');
    this.fitOne(biz, M, 23, PW - M * 2 - rightW - 12, 10.5, true, C.headerText, 'l', true, 8);
    this.fitOne(label || '', PW - M, 23, rightW, 9.5, false, C.muted, 'r', false, 7);
    this.y = 64;
  }
  footer(i, total) {
    this.cur = this.pages[i]; const C = this.C, o = this.o;
    this.line(M, PH - 48, PW - M, PH - 48, C.line);
    this.fitOne([o.biz.name, o.biz.phone].filter(Boolean).join('  ·  ') || 'Care guide', M, PH - 33, CW * .65, 8, true, C.muted, 'l', false, 7);
    this.fitOne(`Page ${i + 1} of ${total}`, PW - M, PH - 33, 90, 8, false, C.muted, 'r', false, 7);
    this.fitOne(C.footer, PW / 2, PH - 19, CW, 7, false, _mix(C.muted, [1, 1, 1], .25), 'c', false, 5.5);
  }

  /* ----- blocks: every block flows onto another page instead of running off the bottom ----- */
  heading(t, col) {
    const C = this.C, size = 17, lead = 21, lines = _wrap(t, size, true, CW, this.headFont), h = lines.length * lead;
    this.need(h + 34);
    this.rect(M, this.y + 4, 18, 2, col || C.accent, 1);
    lines.forEach((l, i) => this.txt(l, M, this.y + 27 + i * lead, size, true, C.ink, 'l', true, true));
    this.y += h + 34;
    return h + 34;
  }
  box(title, items, bg, accent, titleCol) {
    const C = this.C, size = this.bodySize, lead = size * 1.45, pad = 18, w = CW;
    const list = (items || []).map(t => _wrap(String(t ?? ''), size, false, w - pad * 2 - 20, this.font));
    let idx = 0, li = 0, part = 0, guard = 0;
    while (idx < list.length || (part === 0 && !list.length)) {
      if (++guard > 500) break;
      const tl = _wrap(part ? title + ' (continued)' : title, 12, true, w - pad * 2 - 18, this.headFont);
      const headH = tl.length * 16 + 14;
      if (this.y + pad * 2 + headH + lead + 10 > this.bottom) this.page(true, this.label);
      const avail = this.bottom - this.y - pad * 2 - headH;
      const rows = []; let contentH = 0;
      outer: while (idx < list.length) {
        const lines = list[idx];
        if (li >= lines.length) { idx++; li = 0; if (contentH + 6 <= avail) { rows.push({ gap: 6 }); contentH += 6; } continue; }
        if (contentH + lead > avail) break outer;
        rows.push({ text: lines[li], start: li === 0 }); contentH += lead; li++;
      }
      const h = pad * 2 + headH + contentH;
      this.card(M, this.y, w, h, bg, 10);
      this.rect(M + pad, this.y + 16, 18, 2, accent, 1);
      tl.forEach((l, i) => this.txt(l, M + pad, this.y + pad + 13 + i * 16, 12, true, titleCol, 'l', true, true));
      let ty = this.y + pad + headH + 8;
      rows.forEach(r => {
        if (r.gap) { ty += r.gap; return; }
        if (r.start) this.circle(M + pad + 3, ty - 3.2, 1.6, accent);
        this.txt(r.text, M + pad + 16, ty, size, false, C.ink, 'l', true, false); ty += lead;
      });
      this.y += h + 16;
      if (idx >= list.length) break;
      part++;
    }
  }
  columns(dos, donts) {
    const C = this.C, size = this.bodySize, lead = size * 1.45, gap = 18, cw = (CW - gap) / 2, tw = cw - 34;
    const rows = [];
    for (let i = 0; i < Math.max(dos.length, donts.length); i++) {
      const l = _wrap(dos[i] || '', size, false, tw, this.font), r = _wrap(donts[i] || '', size, false, tw, this.font);
      rows.push({ l, r, h: Math.max(l.length, r.length) * lead + 10 });
    }
    let idx = 0, part = 0, guard = 0;
    while (idx < rows.length) {
      if (++guard > 500) break;
      const headH = 34;
      if (this.y + headH + 22 + rows[idx].h + 10 > this.bottom) this.page(true, this.label);
      const avail = this.bottom - this.y - headH - 22 - 10, take = []; let hh = 0;
      while (idx < rows.length && hh + rows[idx].h <= avail) { hh += rows[idx].h; take.push(rows[idx]); idx++; }
      if (!take.length) { this.page(true, this.label); continue; }
      const h = headH + 22 + hh, y0 = this.y;
      [[0, 'DO', C.positive, take.map(r => r.l)], [1, 'DON\u2019T', C.negative, take.map(r => r.r)]].forEach(([k, label, col, all]) => {
        const x = M + k * (cw + gap);
        this.card(x, y0, cw, h, [1, 1, 1], 10);
        this.rect(x + 12, y0, cw - 24, 2, col, 1);
        this.circle(x + 17, y0 + 21, 2.4, col);
        this.tracked(part ? label + ' (continued)' : label, x + 27, y0 + 25, 9, col, 'l');
        let ty = y0 + headH + 14;
        all.forEach((lines, j) => {
          if (!lines.length) return;
          if (j) this.line(x + 16, ty - 9, x + cw - 16, ty - 9, C.line, .6);
          lines.forEach(s => { this.txt(s, x + 17, ty, size, false, C.ink, 'l', true, false); ty += lead; });
          ty += 10;
        });
      });
      this.y += h + 16;
      if (idx < rows.length) part++;
    }
  }
  table(rows, title) {
    const C = this.C, size = this.bodySize, lead = size * 1.45, pad = 10, c1 = 116, w2 = CW - c1 - pad * 3;
    const rs = rows.map(([a, b]) => {
      const l = _wrap(a, size, true, c1 - pad * 2, this.font), r = _wrap(b, size, false, w2, this.font);
      return { l, r, h: Math.max(l.length, r.length) * lead + 16 };
    });
    let idx = 0, first = true, guard = 0;
    while (idx < rs.length) {
      if (++guard > 500) break;
      const headH = 28, minRows = Math.min(2, rs.length);
      const th = first && title ? _wrap(title, 17, true, CW, this.headFont).length * 21 + 34 : 0;
      let fit = 0, fh = 0;
      const preAvail = this.bottom - this.y - th - headH - 14;
      while (idx + fit < rs.length && fh + rs[idx + fit].h <= preAvail) { fh += rs[idx + fit].h; fit++; }
      if (fit < minRows && idx + fit < rs.length) this.page(true, this.label);
      if (first && title) this.heading(title);
      const avail = this.bottom - this.y - headH - 14, take = []; let hh = 0;
      while (idx < rs.length && hh + rs[idx].h <= avail) { hh += rs[idx].h; take.push(rs[idx]); idx++; }
      if (!take.length) { this.page(true, this.label); continue; }
      const y0 = this.y, h = headH + hh;
      this.card(M, y0, CW, h, [1, 1, 1], 10);
      this.rect(M, y0, CW, headH, C.cardHi, 10);
      this.line(M, y0 + headH, M + CW, y0 + headH, C.cardEdge, 1);
      this.tracked('WHEN', M + pad, y0 + 18, 7.5, C.muted, 'l');
      this.tracked('WHAT TO DO', M + c1 + pad, y0 + 18, 7.5, C.muted, 'l');
      let ry = y0 + headH;
      take.forEach((r, i) => {
        if (i) this.line(M, ry, M + CW, ry, C.line, .6);
        r.l.forEach((s, k) => this.txt(s, M + pad, ry + 12 + k * lead, size, true, C.ink, 'l', true, true));
        r.r.forEach((s, k) => this.txt(s, M + c1 + pad, ry + 12 + k * lead, size, false, C.ink, 'l', true, false));
        ry += r.h;
      });
      this.y = y0 + h + 16;
      first = false;
    }
  }
  customerCard() {
    const o = this.o, C = this.C;
    const items = [['PREPARED FOR', o.client || 'Not provided'], ['VEHICLE', o.vehicle || 'Not provided'], ['SERVICE', o.serviceText], ['DATE', o.dateText]];
    if (o.products) items.push(['PRODUCTS USED', o.products]);
    if (o.biz.name) items.push(['DETAILER', [o.biz.name, o.biz.phone].filter(Boolean).join('  ·  ')]);
    const size = 11, lead = 14, pad = 18, gutter = 24, colW = (CW - pad * 2 - gutter) / 2;
    const maxLines = Math.max(1, Math.floor((this.bottom - Math.max(this.top, 64) - 52) / lead));
    const fields = [];
    for (const [key, value] of items) {
      const lines = _wrap(value, size, true, colW, this.headFont);
      const all = lines.length ? lines : [''];
      for (let i = 0; i < all.length; i += maxLines) fields.push({ key: key + (i ? ' (cont.)' : ''), lines: all.slice(i, i + maxLines), h: 38 + all.slice(i, i + maxLines).length * lead });
    }
    const rows = [];
    for (let i = 0; i < fields.length; i += 2) rows.push({ fields: fields.slice(i, i + 2), h: Math.max(...fields.slice(i, i + 2).map(f => f.h)) });
    let idx = 0, guard = 0;
    while (idx < rows.length) {
      if (++guard > 500) break;
      if (this.y + rows[idx].h > this.bottom) this.page(true, this.label);
      const y0 = this.y, take = []; let h = 0;
      while (idx < rows.length && h + rows[idx].h <= this.bottom - y0) { h += rows[idx].h; take.push(rows[idx]); idx++; }
      if (!take.length) { this.page(true, this.label); continue; }
      this.card(M, y0, CW, h, C.card, 10);
      let ry = y0;
      take.forEach((row, j) => {
        if (j) this.line(M + pad, ry, M + CW - pad, ry, C.line, .7);
        row.fields.forEach((f, k) => {
          const x = M + pad + k * (colW + gutter);
          this.tracked(f.key, x, ry + 17, 7.5, C.muted, 'l');
          f.lines.forEach((l, n) => this.txt(l, x, ry + 36 + n * lead, size, true, C.ink, 'l', true, true));
        });
        if (row.fields.length === 2) this.line(M + pad + colW + gutter / 2, ry + 10, M + pad + colW + gutter / 2, ry + row.h - 10, C.line, .7);
        ry += row.h;
      });
      this.y = y0 + h + 16;
    }
  }
}

function makeCarePdf(o) {
  o = o || {};
  const services = (o.services && o.services.length ? o.services : ['full']).filter(k => CARE[k]);
  const names = services.map(k => (o.serviceNames && o.serviceNames[k]) || k);
  const d = o.date ? new Date(o.date + 'T12:00:00') : new Date();
  const dateText = isNaN(d) ? '' : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const sub = (s, mode) => String(s).replace(/\{dry\}/g, (o.dry || (CARE[mode].defaults.dry) || 'the agreed time')).replace(/\{wash\}/g, (o.wash || CARE[mode].defaults.wash || 'the agreed time'));
  const brandOpt = { ...(o.brand || o.branding || {}), ...(o.biz?.brand || {}) };
  const font = PDF_FONTS[o.font || o.fontFamily || o.bodyFont] ? (o.font || o.fontFamily || o.bodyFont) : 'helvetica';
  const headingFont = PDF_FONTS[o.headingFont] ? o.headingFont : font;
  const bodySize = Math.min(13, Math.max(8, Number(o.fontSize || o.textSize) || 10));
  const O = { ...o, biz: { ...(o.biz || {}) }, dateText, serviceText: names.join(' + '), palette: _palette(brandOpt), font, headFont: headingFont, bodySize };
  const doc = new Doc(O);
  doc.label = names.join(' + ');
  doc.logo = _logo(o, brandOpt);
  doc.page(false);
  const title = 'Care guide for your ' + (o.vehicle || 'vehicle');
  doc.tracked('CARE GUIDE', M, doc.y + 10, 7.5, O.palette.muted, 'l');
  doc.y += 30;
  doc.y += doc.write(title, M, doc.y + 28, CW, 28, true, O.palette.ink, 33, true) * 33 + 16;
  doc.line(M, doc.y - 10, M + CW, doc.y - 10, O.palette.line, .8);
  doc.y += 28;
  doc.tracked('SERVICES', M, doc.y + 9, 7.5, O.palette.muted, 'l');
  doc.rect(M, doc.y + 17, 18, 2, O.palette.accent, 1);
  doc.fitOne(names.join('  +  '), M + 24, doc.y + 21, CW - 24, 11.5, true, O.palette.accent, 'l', false, 8);
  doc.y += 42;
  doc.customerCard();
  if (o.note && o.note.trim()) doc.box('A note from ' + (O.biz.name || 'your detailer'), [o.note.trim()], O.palette.warningSoft, O.palette.warning, O.palette.warning);
  services.forEach((mode, si) => {
    const c = CARE[mode];
    doc.label = names[si];
    if (services.length > 1) { doc.page(true, names[si]); doc.heading(names[si], O.palette.accent); }
    doc.box(sub(c.first[0], mode), c.first[1].map(t => sub(t, mode)), O.palette.accentSoft, O.palette.accent, O.palette.ink);
    doc.columns(c.dos, c.donts);
    if (services.length > 1) doc.page(true, names[si]);
    doc.table(c.schedule, 'Keeping it looking its best');
    doc.box('Call or text me if…', c.call, O.palette.warningSoft, O.palette.warning, O.palette.ink);
  });
  doc.pages.forEach((_, i) => doc.footer(i, doc.pages.length));

  /* assemble PDF bytes */
  const out = []; const off = []; let len = 0;
  const put = s => { out.push(s); len += s.length; };
  const obj = (n, body) => { off[n] = len; put(`${n} 0 obj\n${body}\nendobj\n`); };
  put('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  const N = doc.pages.length, pageIds = doc.pages.map((_, i) => 8 + i * 2), imgId = 8 + N * 2;
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Kids [${pageIds.map(i => i + ' 0 R').join(' ')}] /Count ${N} >>`);
  const fontObj = (n, f, bold) => obj(n, `<< /Type /Font /Subtype /Type1 /BaseFont /${bold ? f.bold : f.pdf} /Encoding /WinAnsiEncoding >>`);
  fontObj(3, PDF_FONTS[font]); fontObj(4, PDF_FONTS[font], true);
  fontObj(5, PDF_FONTS[headingFont]); fontObj(6, PDF_FONTS[headingFont], true);
  const maker = String(O.biz.name || 'Care guide');
  obj(7, `<< /Title (${_esc(_enc('Care guide - ' + (o.vehicle || 'vehicle') + ' - ' + names.join(' + ')))}) /Creator (${_esc(_enc(maker))}) /Producer (${_esc(_enc(maker))}) >>`);
  doc.pages.forEach((p, i) => {
    const stream = p.join('\n');
    const xobj = i === 0 && doc.logo ? ` /XObject << /Im1 ${imgId} 0 R >>` : '';
    obj(pageIds[i], `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >>${xobj} >> /Contents ${pageIds[i] + 1} 0 R >>`);
    obj(pageIds[i] + 1, `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });
  if (doc.logo) obj(imgId, `<< /Type /XObject /Subtype /Image /Width ${doc.logo.w} /Height ${doc.logo.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${doc.logo.data.length} >>\nstream\n${doc.logo.data}\nendstream`);
  const total = 8 + N * 2 + (doc.logo ? 1 : 0), xref = len;
  put(`xref\n0 ${total}\n0000000000 65535 f \n`);
  for (let i = 1; i < total; i++) put(String(off[i] || 0).padStart(10, '0') + ' 00000 n \n');
  put(`trailer\n<< /Size ${total} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const s = out.join(''), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255;
  return b;
}
root.makeCarePdf = makeCarePdf; root.CARE = CARE; root.careDefaults = careDefaults;
root.PDF_FONTS = PDF_FONT_IDS; root.PDF_PALETTES = PDF_PALETTES; root.PDF_BRAND_DEFAULTS = DEFAULT_BRAND;
if (typeof module !== 'undefined') module.exports = { makeCarePdf, CARE, careDefaults, PDF_FONTS: PDF_FONT_IDS, PDF_PALETTES, PDF_BRAND_DEFAULTS: DEFAULT_BRAND };
})(typeof window !== 'undefined' ? window : globalThis);
