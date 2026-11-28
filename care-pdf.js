/* Lustre care guides: per-service aftercare PDFs, generated entirely in the browser (no libraries, no network).
   makeCarePdf({client, vehicle, services:['full',...], serviceNames:{full:'Full exterior detail'}, date:'2026-11-27',
                products, dry, wash, biz:{name,phone}, note}) → Uint8Array (a valid PDF) */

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

/* ---------- Helvetica metrics (units per 1000) ---------- */
const _W = {
  r: [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584],
  b: [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584]
};
const _W1252 = { 8364: 0x80, 8218: 0x82, 402: 0x83, 8222: 0x84, 8230: 0x85, 8224: 0x86, 8225: 0x87, 710: 0x88, 8240: 0x89, 352: 0x8A, 8249: 0x8B, 338: 0x8C, 381: 0x8E, 8216: 0x91, 8217: 0x92, 8220: 0x93, 8221: 0x94, 8226: 0x95, 8211: 0x96, 8212: 0x97, 732: 0x98, 8482: 0x99, 353: 0x9A, 8250: 0x9B, 339: 0x9C, 382: 0x9E, 376: 0x9F };
const _SPECIAL = { 0x91: 222, 0x92: 222, 0x93: 333, 0x94: 333, 0x95: 350, 0x96: 556, 0x97: 1000, 0x85: 1000, 0xB0: 400, 0xD7: 584, 0xA9: 737 };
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
function _w(s, size, bold) {
  const t = bold ? _W.b : _W.r; let n = 0;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); n += c >= 32 && c < 127 ? t[c - 32] : (_SPECIAL[c] ?? 556); }
  return n * size / 1000;
}
function _wrap(str, size, bold, width) {
  const words = _enc(str).split(/ +/).filter(Boolean), lines = []; let cur = '';
  for (let w of words) {
    while (_w(w, size, bold) > width) {                     // very long word: hard-split
      let k = w.length; while (k > 1 && _w(w.slice(0, k), size, bold) > width) k--;
      if (cur) { lines.push(cur); cur = ''; }
      lines.push(w.slice(0, k)); w = w.slice(k);
    }
    const t = cur ? cur + ' ' + w : w;
    if (_w(t, size, bold) <= width) cur = t; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

/* ---------- tiny PDF builder ---------- */
const PW = 612, PH = 792, M = 44, CW = PW - M * 2;
const C = { ink: [.078, .09, .106], gray: [.36, .4, .43], line: [.85, .875, .86], card: [.953, .96, .957], grn: [.09, .64, .33], grnBg: [.918, .973, .945], red: [.84, .27, .23], redBg: [.99, .925, .918], amb: [.78, .48, .04], ambBg: [1, .957, .878], white: [1, 1, 1], dark: [.078, .09, .106], neon: [.239, 1, .522] };
const _f = n => (Math.round(n * 100) / 100).toString();
const _esc = s => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

class Doc {
  constructor(opt) { this.o = opt; this.pages = []; this.cur = null; this.y = 0; this.n = 0; }
  get s() { return this.cur; }
  page(compact, label) {
    this.cur = []; this.pages.push(this.cur); this.n++;
    if (!compact) this.hero(); else this.bar(label);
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
    p.push(`${_f(X + r)} ${_f(Y)} m ${_f(X + r)} ${_f(Y + k)} ${_f(X + k)} ${_f(Y + r)} ${_f(X)} ${_f(Y + r)} c ${_f(X - k)} ${_f(Y + r)} ${_f(X - r)} ${_f(Y + k)} ${_f(X - r)} ${_f(Y)} c ${_f(X - r)} ${_f(Y - k)} ${_f(X - k)} ${_f(Y - r)} ${_f(X)} ${_f(Y - r)} c ${_f(X + k)} ${_f(Y - r)} ${_f(X + r)} ${_f(Y - k)} ${_f(X + r)} ${_f(Y)} c h`);
    p.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
  }
  arc(cx, cy, r, a0, a1, c, w) {
    this.col(c, true); const p = this.cur; p.push(`${_f(w)} w 1 J 1 j`);
    const steps = Math.max(6, Math.round(Math.abs(a1 - a0) / 6));
    for (let i = 0; i <= steps; i++) { const a = (a0 + (a1 - a0) * i / steps) * Math.PI / 180; p.push(`${_f(cx + r * Math.cos(a))} ${_f(PH - (cy + r * Math.sin(a)))} ${i ? 'l' : 'm'}`); }
    p.push('S 0 J 0 j');
  }
  /* draws one line of text; y is the baseline measured from the top */
  txt(s, x, y, size, bold, col, align, pre) {
    if (!pre) s = _enc(s); const w = _w(s, size, bold);
    if (align === 'r') x -= w; else if (align === 'c') x -= w / 2;
    this.col(col); this.cur.push(`BT /${bold ? 'F2' : 'F1'} ${_f(size)} Tf ${_f(x)} ${_f(PH - y)} Td (${_esc(s)}) Tj ET`);
  }
  para(str, x, y, width, size, bold, col, lead) {
    const ls = _wrap(str, size, bold, width); ls.forEach((l, i) => this.txt(l, x, y + i * lead, size, bold, col, 'l', true)); return ls.length;
  }
  need(h) { if (this.y + h > PH - 62) this.page(true, this.label); }

  mark(x, y, s) {        // Lustre mark, drawn as vectors
    const cx = x + s / 2, cy = y + s / 2;
    this.circle(cx, cy, s / 2, [.11, .13, .12], C.neon, 1);
    this.arc(cx, cy, s * .34, 160, 270, C.neon, s * .09); this.arc(cx, cy, s * .22, 160, 270, [.7, 1, .82], s * .035);
    this.circle(cx + s * .22, cy + s * .22, s * .045, [.8, 1, .88]);
  }
  hero() {
    const o = this.o; this.rect(0, 0, PW, 84, C.dark);
    this.rect(0, 84, PW, 3, C.neon);
    this.mark(M, 22, 40);
    this.txt(o.biz.name || 'Your detailer', M + 54, 46, 19, true, C.white);
    this.txt('CARE GUIDE', M + 54, 64, 9, true, C.neon);
    this.txt(o.dateText, PW - M, 46, 10, false, [.82, .86, .84], 'r');
    if (o.biz.phone) this.txt(o.biz.phone, PW - M, 62, 10, true, C.white, 'r');
    this.y = 110;
  }
  bar(label) {
    this.rect(0, 0, PW, 34, C.dark); this.rect(0, 34, PW, 2, C.neon);
    this.txt(this.o.biz.name || 'Your detailer', M, 22, 10.5, true, C.white);
    this.txt(label || '', PW - M, 22, 10, false, [.82, .86, .84], 'r'); this.y = 62;
  }
  footer(i, total) {
    this.cur = this.pages[i]; const o = this.o;
    this.line(M, PH - 44, PW - M, PH - 44, C.line);
    this.txt([o.biz.name, o.biz.phone].filter(Boolean).join('  ·  ') || 'Care guide', M, PH - 30, 8.5, true, C.gray);
    this.txt(`Page ${i + 1} of ${total}`, PW - M, PH - 30, 8.5, false, C.gray, 'r');
    this.txt('General care guidance. If your detailer gave you product-specific instructions, follow those first. Prepared with Lustre.', PW / 2, PH - 17, 7, false, [.55, .59, .58], 'c');
  }

  /* ----- blocks ----- */
  heading(t, col = C.ink) { this.need(34); this.txt(t, M, this.y + 12, 13, true, col); this.y += 24; }
  box(title, items, bg, accent, titleCol, bullet) {
    const pad = 12, w = CW, tw = w - pad * 2 - 14, size = 10, lead = 13.6;
    const lines = items.map(t => _wrap(t, size, false, tw)), h = pad * 2 + 18 + lines.reduce((a, l) => a + l.length * lead + 5, 0) - 5;
    this.need(h + 12);
    this.rect(M, this.y, w, h, bg, 8); this.rect(M, this.y + 6, 4, h - 12, accent, 2);
    this.txt(title, M + pad + 4, this.y + pad + 11, 12, true, titleCol); let y = this.y + pad + 32;
    lines.forEach(ls => { this.circle(M + pad + 7, y - 3.5, 2, accent); ls.forEach((l, i) => this.txt(l, M + pad + 17, y + i * lead, size, false, C.ink, 'l', true)); y += ls.length * lead + 5; });
    this.y += h + 12;
  }
  columns(dos, donts) {
    const gap = 14, cw = (CW - gap) / 2, tw = cw - 30, size = 10, lead = 13.6;
    const ld = dos.map(t => _wrap(t, size, false, tw)), ln = donts.map(t => _wrap(t, size, false, tw));
    const hh = a => a.reduce((s, l) => s + l.length * lead + 5, 0) + 6, h = 30 + Math.max(hh(ld), hh(ln));
    this.need(h + 12); const y0 = this.y;
    [[0, 'DO', C.grn, C.grnBg, ld], [1, 'DON\u2019T', C.red, C.redBg, ln]].forEach(([k, label, col, bg, ls]) => {
      const x = M + k * (cw + gap);
      this.rect(x, y0, cw, h, bg, 8); this.rect(x, y0, cw, 24, col, 8); this.rect(x, y0 + 12, cw, 12, col);
      this.txt(label, x + 14, y0 + 16.5, 10.5, true, C.white);
      let y = y0 + 44;
      ls.forEach(l => { this.circle(x + 15, y - 3.5, 2, col); l.forEach((s, i) => this.txt(s, x + 25, y + i * lead, size, false, C.ink, 'l', true)); y += l.length * lead + 5; });
    });
    this.y += h + 12;
  }
  table(rows, title) {
    const c1 = 112, size = 10, lead = 13.6, pad = 8, w2 = CW - c1 - pad * 3;
    const total = 22 + rows.reduce((a, [x, y]) => a + Math.max(_wrap(x, size, true, c1 - pad).length, _wrap(y, size, false, w2).length) * lead + pad * 2, 0);
    this.need(34 + total + 18); if (title) this.heading(title); this.rect(M, this.y, CW, 22, C.dark, 6); this.rect(M, this.y + 10, CW, 12, C.dark);
    this.txt('WHEN', M + pad, this.y + 14.5, 8.5, true, C.white); this.txt('WHAT TO DO', M + c1 + pad * 2, this.y + 14.5, 8.5, true, C.white); this.y += 22;
    rows.forEach(([a, b], i) => {
      const l1 = _wrap(a, size, true, c1 - pad), l2 = _wrap(b, size, false, w2), h = Math.max(l1.length, l2.length) * lead + pad * 2;
      this.need(h); if (i % 2 === 0) this.rect(M, this.y, CW, h, C.card);
      l1.forEach((s, k) => this.txt(s, M + pad, this.y + pad + 10 + k * lead, size, true, C.ink, 'l', true));
      l2.forEach((s, k) => this.txt(s, M + c1 + pad * 2, this.y + pad + 10 + k * lead, size, false, C.ink, 'l', true));
      this.y += h;
    });
    this.line(M, this.y, M + CW, this.y, C.line); this.y += 18;
  }
  customerCard() {
    const o = this.o, items = [['PREPARED FOR', o.client || '—'], ['VEHICLE', o.vehicle || '—'], ['SERVICE', o.serviceText], ['DATE', o.dateText]];
    if (o.products) items.push(['PRODUCTS USED', o.products]);
    if (o.biz.name) items.push(['DETAILER', [o.biz.name, o.biz.phone].filter(Boolean).join('  ·  ')]);
    const cw = (CW - 52) / 2, rows = []; for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
    const hs = rows.map(r => Math.max(...r.map(([, v]) => _wrap(v, 11, true, cw).length)) * 14 + 26), h = hs.reduce((a, b) => a + b, 0) + 14;
    this.need(h + 10); this.rect(M, this.y, CW, h, C.card, 8, C.line); let y = this.y + 10;
    rows.forEach((r, ri) => { r.forEach(([k, v], ci) => { const x = M + 18 + ci * (cw + 16); this.txt(k, x, y + 12, 7.5, true, C.gray); _wrap(v, 11, true, cw).forEach((l, i) => this.txt(l, x, y + 26 + i * 14, 11, true, C.ink, 'l', true)); }); y += hs[ri]; });
    this.y += h + 18;
  }
}

function makeCarePdf(o) {
  const services = (o.services && o.services.length ? o.services : ['full']).filter(k => CARE[k]);
  const names = services.map(k => (o.serviceNames && o.serviceNames[k]) || k);
  const d = o.date ? new Date(o.date + 'T12:00:00') : new Date();
  const dateText = isNaN(d) ? '' : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const sub = (s, mode) => String(s).replace(/\{dry\}/g, (o.dry || (CARE[mode].defaults.dry) || 'the time I told you')).replace(/\{wash\}/g, (o.wash || CARE[mode].defaults.wash || 'the time I told you'));
  const O = { ...o, biz: o.biz || {}, dateText, serviceText: names.join(' + ') };
  const doc = new Doc(O); doc.label = names.join(' + ');
  doc.page(false);
  doc.txt('Care guide for your ' + (o.vehicle || 'vehicle'), M, doc.y + 18, 21, true, C.ink); doc.y += 28;
  doc.txt(names.join('  +  '), M, doc.y + 8, 12, true, C.grn); doc.y += 22;
  doc.customerCard();
  if (o.note && o.note.trim()) doc.box('A note from ' + (O.biz.name || 'your detailer'), [o.note.trim()], C.ambBg, C.amb, C.amb);
  services.forEach((mode, si) => {
    const c = CARE[mode];
    if (si > 0) { doc.label = names[si]; doc.page(true, names[si]); }
    if (services.length > 1) { doc.heading(names[si], C.grn); }
    doc.box(sub(c.first[0], mode), c.first[1].map(t => sub(t, mode)), C.grnBg, C.grn, C.ink);
    doc.columns(c.dos, c.donts);
    doc.table(c.schedule, 'Keeping it looking its best');
    doc.box('Call or text me if…', c.call, C.ambBg, C.amb, C.ink);
  });
  doc.pages.forEach((_, i) => doc.footer(i, doc.pages.length));

  /* assemble PDF bytes */
  const out = []; const off = []; let len = 0;
  const put = s => { out.push(s); len += s.length; };
  const obj = (n, body) => { off[n] = len; put(`${n} 0 obj\n${body}\nendobj\n`); };
  put('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  const N = doc.pages.length, pageIds = doc.pages.map((_, i) => 6 + i * 2);
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Kids [${pageIds.map(i => i + ' 0 R').join(' ')}] /Count ${N} >>`);
  obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  obj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  obj(5, `<< /Title (${_esc(_enc('Care guide - ' + (o.vehicle || 'vehicle') + ' - ' + names.join(' + ')))}) /Creator (Lustre) /Producer (Lustre) >>`);
  doc.pages.forEach((p, i) => {
    const stream = p.join('\n');
    obj(pageIds[i], `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${pageIds[i] + 1} 0 R >>`);
    obj(pageIds[i] + 1, `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });
  const total = 6 + N * 2, xref = len;
  put(`xref\n0 ${total}\n0000000000 65535 f \n`);
  for (let i = 1; i < total; i++) put(String(off[i]).padStart(10, '0') + ' 00000 n \n');
  put(`trailer\n<< /Size ${total} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const s = out.join(''), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255;
  return b;
}
root.makeCarePdf = makeCarePdf; root.CARE = CARE; root.careDefaults = careDefaults;
if (typeof module !== 'undefined') module.exports = { makeCarePdf, CARE, careDefaults };
})(typeof window !== 'undefined' ? window : globalThis);
