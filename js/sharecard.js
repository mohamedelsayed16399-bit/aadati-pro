/* ============================================================
   عاداتي — بطاقة مشاركة (صورة PNG تُرسم على الجهاز)
   ============================================================ */
(function () {
  const S = window.Store;
  const D = window.DATA;
  const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const num = v => {
    const s = String(v);
    return S.state.profile.digits === 'arabic' ? s.replace(/[0-9]/g, d => AR[+d]) : s;
  };
  const FONT = '"SF Arabic","Noto Sans Arabic","Noto Kufi Arabic","Geeza Pro","Segoe UI",Tahoma,Arial,sans-serif';
  // رابط التطبيق في آخر البطاقة — اللي يشوف الصورة يقدر يفتح التطبيق
  const APP_URL = 'mohamedelsayed16399-bit.github.io/aadati-pro';
  function drawUrl(ctx, W, y) {
    ctx.save();
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(127,240,211,.70)';
    ctx.font = '700 26px ' + FONT;
    ctx.fillText(APP_URL, W / 2, y);
    ctx.restore();
  }
  const dayWord = n => (n === 1 ? 'يوم' : n === 2 ? 'يومان' : n <= 10 ? 'أيام' : 'يوم');

  function habitsUnit(n) {
    n = Number(n) || 0;
    if (n >= 3 && n <= 10) return 'عادات';
    return 'عادة';
  }
  // يصغّر الخط لحد ما النص يدخل جوه العرض المتاح
  function fitText(ctx, text, maxW, size, weight, font) {
    let sz = size;
    do {
      ctx.font = weight + ' ' + sz + 'px ' + font;
      if (ctx.measureText(text).width <= maxW) return sz;
      sz -= 2;
    } while (sz > 18);
    return sz;
  }
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function stats() {
    const st = S.state;
    const s = S.computeStats();
    const li = S.levelInfo(st.xp);
    const p = S.dayProgress(S.today());
    return { st, s, li, p };
  }

  function draw() {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const { st, s, li, p } = stats();

    // background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0e1f26');
    bg.addColorStop(0.55, '#0a1418');
    bg.addColorStop(1, '#081013');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.78, H * 0.08, 0, W * 0.78, H * 0.08, W * 1.05);
    glow.addColorStop(0, 'rgba(31,208,166,.42)');
    glow.addColorStop(0.5, 'rgba(31,208,166,.10)');
    glow.addColorStop(1, 'rgba(31,208,166,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W * 0.12, H * 0.95, 0, W * 0.12, H * 0.95, W * 0.8);
    glow2.addColorStop(0, 'rgba(245,196,81,.16)');
    glow2.addColorStop(1, 'rgba(245,196,81,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // header
    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText('تطبيق عاداتي · النهارده', W / 2, 96);

    ctx.fillStyle = '#f5c451';
    ctx.font = '700 30px ' + FONT;
    const d = new Date();
    ctx.fillText(num(d.getDate()) + ' ' + S.MONTHS[d.getMonth()] + ' ' + num(d.getFullYear()), W / 2, 146);

    // ring
    const cx = W / 2, cy = 430, r = 208, lw = 26;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.10)';
    ctx.lineWidth = lw;
    ctx.stroke();

    const start = -Math.PI / 2;
    const end = start + Math.PI * 2 * Math.max(0.001, Math.min(1, p.pct));
    const ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ringGrad.addColorStop(0, '#1fd0a6');
    ringGrad.addColorStop(1, '#0f9f7d');
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 118px ' + FONT;
    ctx.fillText(num(Math.round(p.pct * 100)) + '%', cx, cy - 14);

    ctx.fillStyle = 'rgba(255,255,255,.60)';
    const sub = 'عادات النهارده · ' + num(p.done) + ' من ' + num(p.total);
    const innerW = 2 * Math.sqrt(Math.pow(r - lw, 2) - Math.pow(82, 2)) - 26;
    fitText(ctx, sub, innerW, 34, '600', FONT);
    ctx.fillText(sub, cx, cy + 82);

    // name + level
    const name = (st.profile.name || 'صديقي').slice(0, 22);
    ctx.fillStyle = '#ffffff';
    fitText(ctx, name, W - 180, 78, '700', FONT);
    ctx.fillText(name, W / 2, 726);

    // level pill
    const pillW = 420, pillH = 84;
    const px = (W - pillW) / 2, py = 782;
    roundRect(ctx, px, py, pillW, pillH, 42);
    ctx.fillStyle = 'rgba(31,208,166,.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(31,208,166,.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#7ff0d3';
    ctx.font = '800 38px ' + FONT;
    ctx.fillText('المستوى ' + num(li.level) + ' · ' + li.title, W / 2, py + pillH / 2 + 2);

    // stats row
    const boxes = [
      { v: num(s.bestStreak), l: 'أطول سلسلة' },
      { v: num(s.totalDone), l: 'عادة مكتملة' },
      { v: num(Object.keys(st.badges).length), l: 'وسم مفتوح' }
    ];
    const bw = 292, bh = 158, gap = 26;
    const totalW = bw * 3 + gap * 2;
    let bx = (W - totalW) / 2;
    const by = 930;
    boxes.forEach(b => {
      roundRect(ctx, bx, by, bw, bh, 28);
      ctx.fillStyle = 'rgba(255,255,255,.055)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.09)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 62px ' + FONT;
      ctx.fillText(b.v, bx + bw / 2, by + 62);
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.font = '600 28px ' + FONT;
      ctx.fillText(b.l, bx + bw / 2, by + 116);
      bx += bw + gap;
    });

    // quote
    const quotes = D.QUOTES;
    const q = quotes[(new Date().getDate() + quotes.length) % quotes.length];
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.font = '600 30px ' + FONT;
    wrapText(ctx, q, W / 2, 1148, W - 190, 46, 2);

    // footer
    ctx.fillStyle = 'rgba(255,255,255,.34)';
    ctx.font = '600 27px ' + FONT;
    ctx.fillText('عاداتي — عاداتك على جهازك، بدون حساب', W / 2, 1276);
    drawUrl(ctx, W, 1318);

    return c;
  }

  function drawWeek(offset) {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const st = S.state;
    const s = S.computeStats();
    // rolling window: last 7 days ending today
    const endK = S.today();
    const startK = S.dkey(S.addDays(new Date(), -6));
    const startD = S.parseKey(startK), endD = S.parseKey(endK);
    let done = 0, total = 0, perfect = 0, bestDay = null, bestPct = -1;
    for (let i = 0; i < 7; i++) {
      const k = S.dkey(S.addDays(startD, i));
      const pr = S.dayProgress(k);
      done += pr.done; total += pr.total;
      if (pr.total > 0 && pr.done >= pr.total) perfect++;
      if (pr.total > 0 && pr.pct > bestPct) { bestPct = pr.pct; bestDay = k; }
    }
    const wk = { start: startK, end: endK, done, total, perfect, bestDay, pct: total ? done / total : 0 };

    // background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0e1f26');
    bg.addColorStop(0.55, '#0a1418');
    bg.addColorStop(1, '#081013');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.8, H * 0.06, 0, W * 0.8, H * 0.06, W);
    glow.addColorStop(0, 'rgba(31,208,166,.40)');
    glow.addColorStop(0.5, 'rgba(31,208,166,.09)');
    glow.addColorStop(1, 'rgba(31,208,166,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // header
    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText('تطبيق عاداتي · ملخص الأسبوع', W / 2, 92);

    ctx.fillStyle = '#f5c451';
    ctx.font = '700 30px ' + FONT;
    ctx.fillText(num(startD.getDate()) + ' ' + S.MONTHS[startD.getMonth()] + ' — ' + num(endD.getDate()) + ' ' + S.MONTHS[endD.getMonth()], W / 2, 142);

    // ring
    const cx = W / 2, cy = 392, r = 160, lw = 24;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.10)';
    ctx.lineWidth = lw;
    ctx.stroke();
    const startA = -Math.PI / 2;
    const endA = startA + Math.PI * 2 * Math.max(0.001, Math.min(1, wk.pct));
    const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    rg.addColorStop(0, '#1fd0a6');
    rg.addColorStop(1, '#0f9f7d');
    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, endA);
    ctx.strokeStyle = rg;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();

    // النسبة دي نسبة آخر 7 أيام — مكتوبة صريح جوه الحلقة
    ctx.fillStyle = 'rgba(127,240,211,.85)';
    ctx.font = '700 27px ' + FONT;
    ctx.fillText('آخر ' + num(7) + ' أيام', cx, cy - 108);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 100px ' + FONT;
    ctx.fillText(num(Math.round(wk.pct * 100)) + '%', cx, cy - 12);
    ctx.fillStyle = 'rgba(255,255,255,.60)';
    ctx.font = '600 32px ' + FONT;
    ctx.fillText(num(wk.done) + ' من ' + num(wk.total) + ' ' + habitsUnit(wk.total), cx, cy + 70);

    // 7 day bars
    const barW = 76, gap = 34, maxH = 150;
    const totalW = barW * 7 + gap * 6;
    const bx0 = (W - totalW) / 2;
    const baseY = 760;
    const order = [];
    const labels = [];
    for (let i = 0; i < 7; i++) order.push(S.dkey(S.addDays(startD, i)));
    order.forEach((k, idx) => {
      const bx = bx0 + (6 - idx) * (barW + gap); // RTL: الأقدم يمين، النهارده شمال
      const p = S.dayProgress(k);
      const future = k > S.today();
      const hgt = future || !p.total ? 14 : Math.max(16, Math.round(maxH * (p.done / p.total)));
      // track
      roundRect(ctx, bx, baseY - maxH, barW, maxH, 20);
      ctx.fillStyle = 'rgba(255,255,255,.07)';
      ctx.fill();
      // fill
      roundRect(ctx, bx, baseY - hgt, barW, hgt, 20);
      const g2 = ctx.createLinearGradient(0, baseY - hgt, 0, baseY);
      g2.addColorStop(0, '#2ee6a8');
      g2.addColorStop(1, '#12a883');
      ctx.fillStyle = future ? 'rgba(255,255,255,.08)' : g2;
      ctx.fill();
      // day letter (drawn after everything so nothing can cover it)
      const dn = S.DAY_NAMES[S.parseKey(k).getDay()];
      labels.push({ t: dn.replace('ال', ''), x: bx + barW / 2, today: k === S.today() });
    });

    // stat boxes
    const boxes = [
      { v: wk.total ? num(wk.perfect) : '—', l: wk.perfect === 1 ? 'يوم كامل' : 'أيام كاملة' },
      { v: bestPct >= 0 ? num(Math.round(bestPct * 100)) + '%' : '—', l: 'أعلى نسبة' },
      { v: num(s.bestStreak), l: 'أطول سلسلة' }
    ];
    const bw = 300, bh = 140, bgap = 24;
    let bxx = (W - (bw * 3 + bgap * 2)) / 2;
    const byy = 848;
    boxes.forEach(b => {
      roundRect(ctx, bxx, byy, bw, bh, 26);
      ctx.fillStyle = 'rgba(255,255,255,.055)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.09)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 52px ' + FONT;
      ctx.fillText(b.v, bxx + bw / 2, byy + 56);
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.font = '600 26px ' + FONT;
      ctx.fillText(b.l, bxx + bw / 2, byy + 104);
      bxx += bw + bgap;
    });

    // top habits of the week
    const rows = [];
    st.habits.filter(h => !h.archivedAt).forEach(h => {
      let d = 0, t = 0;
      order.forEach(k => {
        if (k > S.today()) return;
        if (!S.scheduledOn(h, k)) return;
        t++;
        const stt = S.statusOn(k, h);
        if (stt === 'done' || stt === 'shielded') d++;
      });
      if (t) rows.push({ h, d, t, pct: d / t });
    });
    rows.sort((a, b) => b.pct - a.pct || b.d - a.d);
    const top = rows.slice(0, 3);
    if (top.length) {
      let ry = 1030;
      ctx.textAlign = 'right';
      top.forEach(r => {
        ctx.fillStyle = 'rgba(255,255,255,.82)';
        ctx.font = '700 28px ' + FONT;
        const label = r.h.name.length > 22 ? r.h.name.slice(0, 21) + '…' : r.h.name;
        ctx.fillText(r.h.icon + ' ' + label, W - 96, ry);
        ctx.fillStyle = 'rgba(255,255,255,.5)';
        ctx.font = '600 26px ' + FONT;
        ctx.textAlign = 'left';
        ctx.fillText(num(Math.round(r.pct * 100)) + '%', 96, ry);
        ctx.textAlign = 'right';
        // bar
        roundRect(ctx, 96, ry + 18, W - 192, 10, 5);
        ctx.fillStyle = 'rgba(255,255,255,.08)';
        ctx.fill();
        roundRect(ctx, 96 + (W - 192) * (1 - r.pct), ry + 18, (W - 192) * r.pct, 10, 5);
        ctx.fillStyle = '#2ee6a8';
        ctx.fill();
        ry += 62;
      });
      ctx.textAlign = 'center';
    }

    if (!top.length) {
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.font = '600 30px ' + FONT;
      ctx.fillText('لسه مفيش عادات متسجلة — ابدأ عادة واحدة وارجع تشارك', W / 2, 1105);
    }

    // day letters last
    ctx.textBaseline = 'middle';
    labels.forEach(l => {
      ctx.fillStyle = l.today ? '#7ff0d3' : 'rgba(255,255,255,.55)';
      ctx.font = (l.today ? '800 ' : '600 ') + '28px ' + FONT;
      ctx.fillText(l.t, l.x, baseY + 34);
    });

    // name + level — نفس اللي في بطاقة اليوم
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 36px ' + FONT;
    ctx.fillText((st.profile.name || 'صديقي').slice(0, 22), W / 2, 1214);
    ctx.fillStyle = '#7ff0d3';
    ctx.font = '700 28px ' + FONT;
    ctx.fillText('المستوى ' + num(S.levelInfo(st.xp).level) + ' · ' + S.levelInfo(st.xp).title, W / 2, 1256);

    // footer
    ctx.fillStyle = 'rgba(255,255,255,.34)';
    ctx.font = '600 27px ' + FONT;
    ctx.fillText('عاداتي — عاداتك على جهازك، بدون حساب', W / 2, 1300);
    drawUrl(ctx, W, 1334);

    return c;
  }

  function drawMonth() {
    const W = 1080, H = 1350, N = 30;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const st = S.state, s = S.computeStats();
    const endK = S.today();
    const startD = S.addDays(new Date(), -(N - 1));
    const keys = [];
    for (let i = 0; i < N; i++) keys.push(S.dkey(S.addDays(startD, i)));
    let done = 0, total = 0, perfect = 0, active = 0;
    keys.forEach(k => {
      const pr = S.dayProgress(k);
      done += pr.done; total += pr.total;
      if (pr.total > 0 && pr.done >= pr.total) perfect++;
      if (pr.done > 0) active++;
    });
    const pctAll = total ? done / total : 0;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0e1f26'); bg.addColorStop(0.55, '#0a1418'); bg.addColorStop(1, '#081013');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.2, H * 0.06, 0, W * 0.2, H * 0.06, W);
    glow.addColorStop(0, 'rgba(245,196,81,.30)'); glow.addColorStop(0.5, 'rgba(245,196,81,.07)'); glow.addColorStop(1, 'rgba(245,196,81,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText('تطبيق عاداتي · ملخص الشهر', W / 2, 92);
    const sd = S.parseKey(keys[0]), ed = S.parseKey(endK);
    ctx.fillStyle = '#f5c451';
    ctx.font = '700 30px ' + FONT;
    ctx.fillText(num(sd.getDate()) + ' ' + S.MONTHS[sd.getMonth()] + ' — ' + num(ed.getDate()) + ' ' + S.MONTHS[ed.getMonth()], W / 2, 142);

    // big percent + لافتة النطاق
    ctx.fillStyle = 'rgba(127,240,211,.85)';
    ctx.font = '700 28px ' + FONT;
    ctx.fillText('آخر ' + num(30) + ' يوم', W / 2, 190);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 130px ' + FONT;
    ctx.fillText(num(Math.round(pctAll * 100)) + '%', W / 2, 292);
    ctx.fillStyle = 'rgba(255,255,255,.60)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText(num(done) + ' من ' + num(total) + ' ' + habitsUnit(total) + ' اتعملت', W / 2, 380);

    // 30-day heatmap, 10 columns x 3 rows (rows run right to left)
    const cols = 10, cell = 78, cg = 14;
    const gw = cols * cell + (cols - 1) * cg;
    const gx0 = (W - gw) / 2, gy0 = 430;
    keys.forEach((k, i) => {
      const row = Math.floor(i / cols), col = i % cols;
      const x = gx0 + (cols - 1 - col) * (cell + cg), y = gy0 + row * (cell + cg);
      const pr = S.dayProgress(k);
      const f = pr.total ? pr.done / pr.total : 0;
      roundRect(ctx, x, y, cell, cell, 18);
      ctx.fillStyle = !pr.total ? 'rgba(255,255,255,.04)' : f === 0 ? 'rgba(255,255,255,.07)' : 'rgba(46,230,168,' + (0.25 + 0.75 * f).toFixed(2) + ')';
      ctx.fill();
      if (k === endK) { ctx.strokeStyle = '#f5c451'; ctx.lineWidth = 4; ctx.stroke(); }
      ctx.fillStyle = f >= 0.6 ? '#06231b' : 'rgba(255,255,255,.55)';
      ctx.font = '700 26px ' + FONT;
      ctx.fillText(num(S.parseKey(k).getDate()), x + cell / 2, y + cell / 2 + 1);
    });

    const boxes = [
      { v: total ? num(perfect) : '—', l: perfect === 1 ? 'يوم كامل' : 'أيام كاملة' },
      { v: total ? num(active) : '—', l: 'يوم نشط' },
      { v: num(s.bestStreak), l: 'أطول سلسلة' }
    ];
    const bw = 300, bh = 140, bgap = 24, byy = 790;
    let bxx = (W - (bw * 3 + bgap * 2)) / 2;
    boxes.forEach(b => {
      roundRect(ctx, bxx, byy, bw, bh, 26);
      ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = '900 52px ' + FONT;
      ctx.fillText(b.v, bxx + bw / 2, byy + 56);
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.font = '600 26px ' + FONT;
      ctx.fillText(b.l, bxx + bw / 2, byy + 104);
      bxx += bw + bgap;
    });

    const rows = [];
    st.habits.filter(h => !h.archivedAt).forEach(h => {
      let d = 0, t = 0;
      keys.forEach(k => {
        if (!S.scheduledOn(h, k)) return;
        t++;
        const stt = S.statusOn(k, h);
        if (stt === 'done' || stt === 'shielded') d++;
      });
      if (t) rows.push({ h, d, t, pct: d / t });
    });
    rows.sort((a, b) => b.pct - a.pct || b.d - a.d);
    let ry = 1010;
    ctx.textAlign = 'right';
    rows.slice(0, 3).forEach(r => {
      ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.font = '700 28px ' + FONT;
      const label = r.h.name.length > 22 ? r.h.name.slice(0, 21) + '…' : r.h.name;
      ctx.fillText(r.h.icon + ' ' + label, W - 96, ry);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.font = '600 26px ' + FONT;
      ctx.textAlign = 'left';
      ctx.fillText(num(Math.round(r.pct * 100)) + '%', 96, ry);
      ctx.textAlign = 'right';
      roundRect(ctx, 96, ry + 18, W - 192, 10, 5);
      ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
      roundRect(ctx, 96 + (W - 192) * (1 - r.pct), ry + 18, (W - 192) * r.pct, 10, 5);
      ctx.fillStyle = '#2ee6a8'; ctx.fill();
      ry += 62;
    });
    ctx.textAlign = 'center';
    if (!rows.length) {
      ctx.fillStyle = 'rgba(255,255,255,.45)';
      ctx.font = '600 30px ' + FONT;
      ctx.fillText('لسه مفيش عادات متسجلة — ابدأ عادة واحدة وارجع تشارك', W / 2, 1090);
    }
    // name + level
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 36px ' + FONT;
    ctx.fillText((st.profile.name || 'صديقي').slice(0, 22), W / 2, 1200);
    ctx.fillStyle = '#7ff0d3';
    ctx.font = '700 28px ' + FONT;
    ctx.fillText('المستوى ' + num(S.levelInfo(st.xp).level) + ' · ' + S.levelInfo(st.xp).title, W / 2, 1242);

    ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.font = '600 27px ' + FONT;
    ctx.fillText('عاداتي — عاداتك على جهازك، بدون حساب', W / 2, 1296);
    drawUrl(ctx, W, 1330);
    return c;
  }

  function drawChallenge(c) {
    const W = 1080, H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const st = S.state;
    const pr = S.challengeProgress(c.habit, c.start);
    const days = Math.max(1, c.days || 7);
    const done = Math.min(pr.done || 0, days);
    const ratio = Math.min(1, done / days);
    const rows = ((st.challenges.board || {})[c.id] || []).slice().sort((a, b) => (b.score || 0) - (a.score || 0));
    const myRow = rows.find(r => r.me);
    const rank = myRow ? rows.indexOf(myRow) + 1 : 0;
    const habit = st.habits.find(h => h.name === c.habit && !h.archivedAt);
    const streak = habit ? S.streakOf(habit) : 0;
    const startD = S.parseKey(c.start);
    const name = (st.profile.name || 'صديقي').slice(0, 22);

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0e1f26');
    bg.addColorStop(0.55, '#0a1418');
    bg.addColorStop(1, '#081013');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.5, H * 0.16, 0, W * 0.5, H * 0.16, W * 0.95);
    glow.addColorStop(0, 'rgba(31,208,166,.34)');
    glow.addColorStop(0.55, 'rgba(31,208,166,.08)');
    glow.addColorStop(1, 'rgba(31,208,166,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText('تطبيق عاداتي · تحدي شخصي', W / 2, 92);

    ctx.fillStyle = '#f5c451';
    ctx.font = '700 29px ' + FONT;
    ctx.fillText('بدأ ' + num(startD.getDate()) + ' ' + S.MONTHS[startD.getMonth()] + ' · ' + num(days) + ' ' + dayWord(days), W / 2, 142);

    // challenge name
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 62px ' + FONT;
    wrapText(ctx, c.habit || 'تحدي', W / 2, 250, W - 200, 78, 2);

    // ring
    const cx = W / 2, cy = 560, r = 186, lw = 26;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.10)';
    ctx.lineWidth = lw;
    ctx.stroke();
    const a0 = -Math.PI / 2;
    const a1 = a0 + Math.PI * 2 * Math.max(0.001, ratio);
    const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    rg.addColorStop(0, '#1fd0a6');
    rg.addColorStop(1, '#0f9f7d');
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.strokeStyle = rg;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 112px ' + FONT;
    ctx.fillText(num(done), cx, cy - 18);
    ctx.fillStyle = 'rgba(255,255,255,.60)';
    ctx.font = '600 32px ' + FONT;
    ctx.fillText('من ' + num(days) + ' ' + dayWord(days), cx, cy + 78);

    ctx.fillStyle = '#7ff0d3';
    ctx.font = '800 44px ' + FONT;
    ctx.fillText(num(Math.round(ratio * 100)) + '% مكتمل', W / 2, 810);

    // stat boxes
    const boxes = [
      { v: num(done), l: 'أيام اكتملت' },
      { v: num(days - done), l: 'أيام باقية' },
      { v: streak > 0 ? num(streak) : '—', l: 'سلسلة العادة' }
    ];
    const bw = 292, bh = 150, gap = 26;
    const totalW = bw * 3 + gap * 2;
    let bx = (W - totalW) / 2;
    const by = 880;
    boxes.forEach(b => {
      roundRect(ctx, bx, by, bw, bh, 26);
      ctx.fillStyle = 'rgba(255,255,255,.055)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.09)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 58px ' + FONT;
      ctx.fillText(b.v, bx + bw / 2, by + 58);
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.font = '600 26px ' + FONT;
      ctx.fillText(b.l, bx + bw / 2, by + 110);
      bx += bw + gap;
    });

    // name + rank
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px ' + FONT;
    ctx.fillText(name, W / 2, 1130);

    ctx.fillStyle = 'rgba(255,255,255,.62)';
    ctx.font = '600 30px ' + FONT;
    const rankLine = rank > 0
      ? 'ترتيبك ' + num(rank) + ' من ' + num(rows.length) + ' في لوحة المتصدرين'
      : 'سجّل نتيجتك عشان تظهر في لوحة المتصدرين';
    ctx.fillText(rankLine, W / 2, 1192);

    ctx.fillStyle = 'rgba(255,255,255,.34)';
    ctx.font = '600 27px ' + FONT;
    ctx.fillText('عاداتي — عاداتك على جهازك، بدون حساب', W / 2, 1288);
    drawUrl(ctx, W, 1326);

    return canvas;
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text).split(' ');
    let line = '', lines = [];
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else line = test;
    }
    if (line) lines.push(line);
    lines = lines.slice(0, maxLines || 3);
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  }

  function toBlob(canvas) {
    return new Promise(res => {
      if (canvas.toBlob) canvas.toBlob(b => res(b), 'image/png');
      else {
        const data = canvas.toDataURL('image/png');
        const bin = atob(data.split(',')[1]);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        res(new Blob([arr], { type: 'image/png' }));
      }
    });
  }

  window.ShareCard = { draw, drawWeek, drawMonth, drawChallenge, toBlob };
})();
