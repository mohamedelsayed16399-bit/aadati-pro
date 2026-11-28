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
  const FONT = '"Noto Kufi Arabic","Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif';

  function roundRect(ctx, x, y, w, h, r) {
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
    ctx.fillText('تطبيق عاداتي', W / 2, 96);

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
    ctx.font = '600 34px ' + FONT;
    ctx.fillText('عادات النهارده · ' + num(p.done) + ' من ' + num(p.total), cx, cy + 82);

    // name + level
    const name = (st.profile.name || 'صديقي').slice(0, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 62px ' + FONT;
    ctx.fillText(name, W / 2, 730);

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

    return c;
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

  window.ShareCard = { draw, toBlob };
})();
