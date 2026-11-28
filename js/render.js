/* ============================================================
   عاداتي — الواجهات (HTML لكل شاشة)
   ============================================================ */
(function () {
  const S = window.Store;
  const D = window.DATA;
  const R = {};

  const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function num(x) {
    const s = String(x);
    if (S.state.profile.digits === 'arabic') return s.replace(/[0-9]/g, d => AR_DIGITS[+d]);
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function pct(x) { return Math.round(x * 100); }
  function fmtDate(k) {
    if (!k) return '';
    const d = S.parseKey(k);
    return num(d.getDate()) + ' ' + S.MONTHS[d.getMonth()];
  }

  function ring(p, size, stroke, color) {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const off = c * (1 - Math.max(0, Math.min(1, p)));
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color || 'var(--brand)'}" stroke-width="${stroke}"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"
        style="transition:stroke-dashoffset .6s cubic-bezier(.2,.7,.3,1)"/>
    </svg>`;
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'سهران؟';
    if (h < 12) return 'صباح الخير';
    if (h < 17) return 'نهارك سعيد';
    if (h < 21) return 'مساء الخير';
    return 'مساء الخير';
  }

  function todayXp(dateStr) {
    let xp = 0;
    const row = S.state.log[dateStr] || {};
    S.state.habits.forEach(h => {
      if (!S.scheduledOn(h, dateStr)) return;
      const v = row[h.id];
      if (v > 0 && v >= (h.target || 1)) xp += (D.DIFFICULTY[h.difficulty] || D.DIFFICULTY[1]).xp;
    });
    if (S.state.bonuses[dateStr]) xp += D.PERFECT_BONUS.xp;
    return xp;
  }

  function maxCurrentStreak() {
    let m = 0;
    S.state.habits.forEach(h => { m = Math.max(m, S.streakOf(h)); });
    return m;
  }

  /* ---------------- top bar ---------------- */
  R.topbar = function () {
    const st = S.state, li = S.levelInfo(st.xp);
    const name = st.profile.name ? esc(st.profile.name) : 'صديقي';
    return `
      <div class="tb-row">
        <div class="tb-hello">
          <div class="h1">${greeting()}، ${name} 👋</div>
          <div class="sub">${S.DAY_NAMES[new Date().getDay()]} ${num(new Date().getDate())} ${S.MONTHS[new Date().getMonth()]}</div>
        </div>
        <button class="lvl-chip" data-nav="#/stats" aria-label="مستواك ${num(li.level)} ${li.title}">
          <span class="lvl-ring">${ring(li.pct, 30, 3)}<span class="num">${num(li.level)}</span></span>
          <span class="lvl-meta"><b>${li.title}</b><span>${num(li.remain)} نقطة للمستوى ${num(li.level + 1)}</span></span>
        </button>
        <div class="coin-chip" title="عملاتك">🪙 ${num(st.coins)}</div>
      </div>`;
  };

  /* ---------------- tabs ---------------- */
  const TABS = [
    { id: 'today', label: 'اليوم', icon: '🏠' },
    { id: 'habits', label: 'عاداتي', icon: '📋' },
    { id: 'stats', label: 'إحصائياتي', icon: '📊' },
    { id: 'challenge', label: 'التحدي', icon: '🤝' },
    { id: 'settings', label: 'الإعدادات', icon: '⚙️' }
  ];
  R.tabs = function (active) {
    return TABS.map(t => `
      <button class="tab ${t.id === active ? 'on' : ''}" data-nav="#/${t.id}" aria-current="${t.id === active ? 'page' : 'false'}">
        <span class="ti">${t.icon}</span><span>${t.label}</span>
      </button>`).join('');
  };

  /* ---------------- today ---------------- */
  R.today = function (opts) {
    const st = S.state;
    const sel = (opts && opts.date) || S.today();
    const isToday = sel === S.today();
    const p = S.dayProgress(sel);
    const habits = st.habits.filter(h => !h.archivedAt && S.scheduledOn(h, sel));
    const li = S.levelInfo(st.xp);
    const streak = maxCurrentStreak();
    const xp = todayXp(sel);
    const quote = D.QUOTES[(new Date().getDate() + new Date().getMonth()) % D.QUOTES.length];

    let headline, sub;
    if (!p.total) { headline = 'ابدأ أول عادة'; sub = 'اختر عادة صغيرة تكرّرها كل يوم، وستبني الفارق خلال أسابيع.'; }
    else if (p.done === 0) { headline = 'يوم جديد، بداية جديدة'; sub = `عندك ${num(p.total)} عادات مستنية النهارده. ابدأ بأسهلها.`; }
    else if (p.done < p.total) { headline = 'كمّل، إنت قريب'; sub = `خلّصت ${num(p.done)} من ${num(p.total)}. فاضل ${num(p.total - p.done)} بس.`; }
    else { headline = 'يوم كامل! 🎉'; sub = 'كل عادات النهارده اتعملت. سلسلتك في أمان.'; }

    // date strip: last 7 days
    let strip = '';
    for (let i = 6; i >= 0; i--) {
      const d = S.addDays(new Date(), -i);
      const k = S.dkey(d);
      const pr = S.dayProgress(k);
      strip += `<button class="daycell ${k === sel ? 'sel' : ''} ${k === S.today() ? 'today' : ''} ${pr.done ? 'has' : ''}"
        data-day="${k}" aria-label="${S.DAY_NAMES[d.getDay()]} ${num(d.getDate())}">
        <span class="dw">${S.DAY_SHORT[d.getDay()]}</span><span class="dn">${num(d.getDate())}</span><span class="dot"></span>
      </button>`;
    }

    let list = '';
    if (!habits.length) {
      list = `<div class="empty"><span class="ei">🌱</span><b>مفيش عادات في هذا اليوم</b>
        <p>ابدأ بعادة واحدة صغيرة. الاستمرار أهم من الكمية.</p>
        <button class="btn primary" data-act="add-habit">+ أضف عادة</button></div>`;
    } else {
      list = habits.map(h => {
        const c = S.countOn(sel, h.id);
        const stt = S.statusOn(sel, h);
        const target = h.target || 1;
        const done = stt === 'done' || stt === 'shielded';
        const skipped = stt === 'skipped';
        const s = S.streakOf(h);
        const prog = skipped ? 0 : Math.min(1, Math.max(0, c) / target);
        const metaBits = [];
        if (s > 0) metaBits.push(`<span class="flame">🔥 ${num(s)} ${s === 1 ? 'يوم' : 'أيام'}</span>`);
        if (h.type === 'count') metaBits.push(`<span>${num(Math.max(0, c))} / ${num(target)} ${esc(h.unit || '')}</span>`);
        if (skipped) metaBits.push('<span>تم التخطي بعذر</span>');
        if (stt === 'shielded') metaBits.push('<span>🛡️ محمي بالدرع</span>');
        if (h.reminder) metaBits.push(`<span>⏰ ${num(h.reminder)}</span>`);
        return `<div class="habit ${done ? 'done' : ''} ${skipped ? 'skipped' : ''}" data-habit="${h.id}">
          <div class="habit-ico" style="background:${h.color}22;border-color:${h.color}44">${h.icon}</div>
          <div class="habit-main">
            <div class="habit-name"><span class="nm">${esc(h.name)}</span>${h.difficulty === 3 ? '<span title="صعب">💪</span>' : ''}</div>
            <div class="habit-meta">${metaBits.join('')}</div>
            ${h.type === 'count' && !done ? `<div class="mini-bar"><i style="width:${pct(prog)}%"></i></div>` : ''}
          </div>
          <button class="icon-btn" data-menu="${h.id}" aria-label="خيارات ${esc(h.name)}">⋮</button>
          <button class="check ${done ? 'on' : ''}" data-check="${h.id}" data-date="${sel}"
            aria-label="${done ? 'إلغاء' : 'إتمام'} ${esc(h.name)}" aria-pressed="${done}">
            ${done ? '✓' : (h.type === 'count' ? '+' : '')}
          </button>
        </div>`;
      }).join('');
    }

    return `
      <section class="hero">
        <div class="hero-top">
          <div class="ring-wrap">${ring(p.pct, 104, 9)}<div class="ring-txt"><b>${num(pct(p.pct))}%</b><span>${num(p.done)} من ${num(p.total)}</span></div></div>
          <div class="hero-copy">
            <div class="kicker">${isToday ? 'النهارده' : 'مراجعة يوم سابق'}</div>
            <div class="title">${headline}</div>
            <div class="desc">${sub}</div>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-pill"><b>🔥 ${num(streak)}</b><span>أطول سلسلة حالية</span></div>
          <div class="stat-pill"><b>⚡ ${num(xp)}</b><span>نقاط اليوم</span></div>
          <div class="stat-pill"><b>🛡️ ${num(st.shields)}</b><span>دروع الحماية</span></div>
        </div>
      </section>

      <div class="datestrip" role="tablist" aria-label="أيام الأسبوع">${strip}</div>

      <section class="section">
        <div class="section-head"><h2>عادات ${isToday ? 'النهارده' : 'هذا اليوم'}</h2><span class="hint">${num(habits.length)} عادة</span></div>
        ${list}
      </section>

      <section class="section">
        <div class="quote">${esc(quote)}</div>
      </section>

      <div class="footnote">مستواك ${num(li.level)} · ${li.title} · ${num(li.into)} / ${num(li.span)} نقطة</div>
    `;
  };

  /* ---------------- habits ---------------- */
  R.habits = function () {
    const st = S.state;
    const active = st.habits.filter(h => !h.archivedAt);
    const archived = st.habits.filter(h => h.archivedAt);

    const row = (h, i, total) => {
      const s = S.streakOf(h);
      const daysTxt = (!h.days || h.days === 'all') ? 'كل يوم' : h.days.map(d => S.DAY_SHORT[d]).join(' ');
      const bits = [daysTxt];
      if (h.type === 'count') bits.push(`${num(h.target)} ${esc(h.unit || '')}`);
      bits.push((D.DIFFICULTY[h.difficulty] || D.DIFFICULTY[1]).label);
      if (h.reminder) bits.push('⏰ ' + num(h.reminder));
      return `<div class="habit" data-habit="${h.id}">
        <div class="habit-ico" style="background:${h.color}22;border-color:${h.color}44">${h.icon}</div>
        <div class="habit-main">
          <div class="habit-name"><span class="nm">${esc(h.name)}</span></div>
          <div class="habit-meta"><span>${esc(bits.join(' · '))}</span>${s ? `<span class="flame">🔥 ${num(s)}</span>` : ''}</div>
        </div>
        <div class="habit-actions">
          <button class="icon-btn" data-move="${h.id}" data-dir="-1" aria-label="لأعلى" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button class="icon-btn" data-move="${h.id}" data-dir="1" aria-label="لأسفل" ${i === total - 1 ? 'disabled' : ''}>↓</button>
          <button class="icon-btn" data-edit="${h.id}" aria-label="تعديل ${esc(h.name)}">✏️</button>
        </div>
      </div>`;
    };

    const tpl = D.TEMPLATES.map((t, i) => `<button class="chip sm" data-tpl="${i}">${t.icon} ${esc(t.name)}</button>`).join('');

    return `
      <section class="section" style="margin-top:10px">
        <div class="section-head"><h2>عاداتك (${num(active.length)})</h2>
          <span class="hint"><button class="btn sm primary" data-act="add-habit">+ عادة جديدة</button></span></div>
        ${active.length ? active.map((h, i) => row(h, i, active.length)).join('') :
          `<div class="empty"><span class="ei">📋</span><b>لسه مفيش عادات</b><p>اختار من القوالب الجاهزة تحت أو أضف عادة من عندك.</p>
           <button class="btn primary" data-act="add-habit">+ أضف عادة</button></div>`}
      </section>

      <section class="section">
        <div class="section-head"><h2>قوالب جاهزة</h2><span class="hint">دوسة واحدة تضيفها</span></div>
        <div class="chips">${tpl}</div>
      </section>

      ${archived.length ? `<section class="section">
        <div class="section-head"><h2>مؤرشفة (${num(archived.length)})</h2></div>
        ${archived.map(h => `<div class="habit off">
          <div class="habit-ico">${h.icon}</div>
          <div class="habit-main"><div class="habit-name"><span class="nm">${esc(h.name)}</span></div>
          <div class="habit-meta"><span>مؤرشفة</span></div></div>
          <button class="btn sm" data-unarchive="${h.id}">إرجاع</button>
        </div>`).join('')}
      </section>` : ''}

      <div class="footnote">العادات المؤرشفة بتختفي من يومك لكن تاريخها محفوظ.</div>
    `;
  };

  /* ---------------- stats ---------------- */
  R.stats = function () {
    const st = S.state;
    const s = S.computeStats();
    const li = S.levelInfo(st.xp);

    // heatmap: last 84 days, aligned to Saturday columns
    const end = new Date();
    let start = S.addDays(end, -83);
    while (start.getDay() !== 6) start = S.addDays(start, -1);
    let cells = '', cursor = new Date(start), guard = 0;
    while (cursor <= end && guard++ < 120) {
      const k = S.dkey(cursor);
      const p = S.dayProgress(k);
      const lv = p.total === 0 ? 0 : p.done === 0 ? 0 : p.done >= p.total ? 4 : p.done / p.total > .6 ? 3 : p.done / p.total > .3 ? 2 : 1;
      cells += `<div class="hm ${lv ? 'l' + lv : ''} ${k === S.today() ? 'today' : ''}" title="${num(k)} — ${num(p.done)}/${num(p.total)}"></div>`;
      cursor = S.addDays(cursor, 1);
    }

    // weekly bars: last 8 weeks
    let bars = '';
    for (let w = 7; w >= 0; w--) {
      let done = 0, total = 0;
      for (let d = 0; d < 7; d++) {
        const day = S.addDays(new Date(), -(w * 7 + (6 - d)));
        const k = S.dkey(day);
        if (k > S.today()) continue;
        const p = S.dayProgress(k);
        done += p.done; total += p.total;
      }
      const p = total ? done / total : 0;
      bars += `<div class="bar ${w === 0 ? 'cur' : ''}"><i style="height:${Math.max(3, pct(p))}%"></i><span>${w === 0 ? 'الحالي' : '−' + num(w)}</span></div>`;
    }

    const rows = st.habits.filter(h => !h.archivedAt).map(h => {
      let d = 0, t = 0;
      for (let i = 0; i < 30; i++) {
        const k = S.dkey(S.addDays(new Date(), -i));
        if (!S.scheduledOn(h, k)) continue;
        t++;
        const stt = S.statusOn(k, h);
        if (stt === 'done' || stt === 'shielded') d++;
      }
      let totalDone = 0;
      Object.keys(st.log).forEach(k => {
        const v = st.log[k][h.id];
        if (v > 0 && v >= (h.target || 1)) totalDone++;
      });
      return `<tr>
        <td><span class="nm">${h.icon} ${esc(h.name)}</span></td>
        <td class="num">${num(S.streakOf(h))}</td>
        <td class="num">${num(t ? Math.round((d / t) * 100) : 0)}%</td>
        <td class="num">${num(totalDone)}</td>
      </tr>`;
    }).join('');

    const badgePreview = D.BADGES.slice(0, 6).map(b => {
      const on = !!st.badges[b.id];
      return `<button class="badge ${on ? 'on' : ''} ${b.tier === 'epic' ? 'epic' : ''}" data-badge="${b.id}">
        <span class="bi">${b.icon}</span><span class="bn">${esc(b.name)}</span>
        <span class="bp">${on ? 'مفتوح' : 'مقفول'}</span></button>`;
    }).join('');

    return `
      <section class="section" style="margin-top:10px">
        <div class="card" style="background:radial-gradient(120% 120% at 0% 0%, var(--brand-soft), transparent 60%),linear-gradient(160deg,var(--card-3),var(--card))">
          <div style="display:flex;align-items:center;gap:14px">
            <div class="ring-wrap" style="width:72px;height:72px">${ring(li.pct, 72, 7)}<div class="ring-txt"><b style="font-size:17px">${num(li.level)}</b></div></div>
            <div style="flex:1;min-width:0">
              <div class="card-sub">مستواك الحالي</div>
              <div style="font-size:18px;font-weight:900">${li.title}</div>
              <div class="card-sub">${num(li.into)} / ${num(li.span)} نقطة · باقي ${num(li.remain)} للمستوى ${num(li.level + 1)}</div>
            </div>
          </div>
          <div class="btn-row" style="margin-top:14px">
            <button class="btn sm gold" data-act="buy-shield">🛡️ اشتري درع بـ ${num(D.SHIELD_COST)} 🪙</button>
            <button class="btn sm" data-nav="#/badges">🏅 كل الأوسمة</button>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="grid2">
          <div class="metric"><span class="ico">✅</span><b>${num(s.totalDone)}</b><span>عادة مكتملة</span></div>
          <div class="metric"><span class="ico">🔥</span><b>${num(s.bestStreak)}</b><span>أطول سلسلة</span></div>
          <div class="metric"><span class="ico">☀️</span><b>${num(s.perfectDays)}</b><span>يوم مثالي</span></div>
          <div class="metric"><span class="ico">📅</span><b>${num(s.activeDays)}</b><span>يوم فيه إنجاز</span></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>خريطة الالتزام</h2><span class="hint">آخر ١٢ أسبوع</span></div>
        <div class="card pad-sm">
          <div class="heatmap">${cells}</div>
          <div class="legend"><span>أقل</span><i class="hm"></i><i class="hm l1"></i><i class="hm l2"></i><i class="hm l3"></i><i class="hm l4"></i><span>أكثر</span></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>نسبة الالتزام الأسبوعية</h2></div>
        <div class="card pad-sm"><div class="bars">${bars}</div></div>
      </section>

      ${rows ? `<section class="section">
        <div class="section-head"><h2>تفاصيل كل عادة</h2><span class="hint">آخر ٣٠ يوم</span></div>
        <div class="card pad-sm"><table class="htable">
          <thead><tr><th>العادة</th><th>سلسلة</th><th>نسبة</th><th>مرات</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
      </section>` : ''}

      <section class="section">
        <div class="section-head"><h2>أوسمة حديثة</h2><span class="hint"><button class="btn sm ghost" data-nav="#/badges">الكل ›</button></span></div>
        <div class="badge-grid">${badgePreview}</div>
      </section>

      <div class="btn-row" style="margin-top:18px">
        <button class="btn block" data-act="share-progress">📤 شارك تقدّمك</button>
      </div>
      <div class="footnote">كل الأرقام محسوبة على جهازك من سجلّك، مفيش سيرفر.</div>
    `;
  };

  /* ---------------- badges ---------------- */
  R.badges = function (filter) {
    const st = S.state;
    const s = S.computeStats();
    filter = filter || 'all';
    const list = D.BADGES.filter(b => filter === 'all' ? true : filter === 'on' ? !!st.badges[b.id] : !st.badges[b.id]);
    const unlocked = D.BADGES.filter(b => st.badges[b.id]).length;

    const cards = list.map(b => {
      const on = !!st.badges[b.id];
      const val = Math.min(s[b.metric] || 0, b.goal);
      const p = on ? 1 : (s[b.metric] || 0) / b.goal;
      return `<button class="badge ${on ? 'on' : ''} ${b.tier === 'epic' ? 'epic' : ''}" data-badge="${b.id}">
        <span class="bi">${b.icon}</span><span class="bn">${esc(b.name)}</span>
        <span class="bp">${on ? 'مفتوح ✓' : `${num(val)} / ${num(b.goal)}`}</span>
        ${on ? '' : `<span class="prog"><i style="width:${pct(Math.min(1, p))}%"></i></span>`}
      </button>`;
    }).join('');

    return `
      <section class="section" style="margin-top:10px">
        <div class="card" style="text-align:center">
          <div style="font-size:30px">🏅</div>
          <div style="font-size:20px;font-weight:900;margin-top:4px">${num(unlocked)} من ${num(D.BADGES.length)}</div>
          <div class="card-sub">كل وسم بيفتح لما توصل لهدفه، ويفضل معاك للأبد.</div>
        </div>
      </section>
      <div class="chips" style="margin-top:14px">
        <button class="chip ${filter === 'all' ? 'on' : ''}" data-bfilter="all">الكل</button>
        <button class="chip ${filter === 'on' ? 'on' : ''}" data-bfilter="on">مفتوحة</button>
        <button class="chip ${filter === 'off' ? 'on' : ''}" data-bfilter="off">مقفولة</button>
      </div>
      <section class="section"><div class="badge-grid">${cards || '<div class="empty"><span class="ei">🔍</span><b>مفيش نتائج</b></div>'}</div></section>
      <div class="footnote">الأوسمة بتتفتح تلقائيًا بعد أي إنجاز. مفيش شراء ولا إعلانات.</div>
    `;
  };

  /* ---------------- challenge ---------------- */
  R.challenge = function () {
    const st = S.state;
    const created = (st.challenges.created || []).slice().reverse();
    const joined = (st.challenges.joined || []).slice().reverse();
    const habitOpts = st.habits.filter(h => !h.archivedAt).map(h => `<option value="${esc(h.name)}">${esc(h.name)}</option>`).join('');

    const createdCards = created.map(c => {
      const rows = (st.challenges.board[c.id] || []).slice().sort((a, b) => b.score - a.score);
      const board = rows.length ? rows.map((r, i) => `
        <div class="rank ${i === 0 ? 'first' : ''}">
          <span class="pos">${i === 0 ? '🥇' : num(i + 1)}</span>
          <span class="nm">${esc(r.name)}${r.me ? ' (أنت)' : ''}</span>
          <span class="sc">${num(r.score)} <small>نقطة</small></span>
        </div>`).join('') : `<div class="card-sub" style="padding:6px 0">لسه محدش بعت نتيجته. ابعت اللينك لأصحابك.</div>`;
      return `<div class="chal-card" style="margin-bottom:12px">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="habit-ico" style="background:var(--brand-soft)">${c.icon || '🤝'}</div>
          <div style="flex:1;min-width:0">
            <div style="font-weight:900;font-size:15px">${esc(c.habit)}</div>
            <div class="card-sub">${num(c.days)} يوم · بدأ ${fmtDate(c.start)}</div>
          </div>
        </div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn sm primary" data-share-chal="${c.id}">📤 ابعت التحدي</button>
          <button class="btn sm" data-copy-chal="${c.id}">🔗 انسخ اللينك</button>
        </div>
        <div class="divider" style="margin:12px 0"></div>
        <div class="card-sub" style="margin-bottom:6px">لوحة المتصدرين</div>
        ${board}
      </div>`;
    }).join('');

    const joinedCards = joined.map(j => {
      const h = st.habits.find(x => x.id === j.habitId);
      const done = h ? countChallengeDone(h, j.start) : 0;
      const days = j.days || 7;
      return `<div class="card" style="margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="habit-ico">${j.icon || '🥊'}</div>
          <div style="flex:1;min-width:0">
            <div style="font-weight:800;font-size:14px">${esc(j.habit)}</div>
            <div class="card-sub">تحدي من ${esc(j.from)} · ${num(days)} يوم</div>
          </div>
          <div style="text-align:center"><b style="font-size:18px">${num(done)}</b><div class="card-sub">من ${num(days)}</div></div>
        </div>
        <div class="mini-bar" style="margin-top:10px"><i style="width:${pct(Math.min(1, done / days))}%"></i></div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn sm primary" data-send-result="${j.id}">📨 ابعت نتيجتك</button>
          <button class="btn sm" data-nav="#/today">سجّل النهارده</button>
        </div>
      </div>`;
    }).join('');

    return `
      <section class="section" style="margin-top:10px">
        <div class="chal-card">
          <div style="font-size:15px;font-weight:900">تحدّي الأصدقاء 🤝</div>
          <div class="card-sub" style="margin-top:4px">اعمل تحدي عادة، ابعت اللينك لأصحابك على واتساب، وكل واحد يسجّل من جهازه. اللي يجمع أكتر نقاط يكسب.</div>
          <div class="field" style="margin-top:14px">
            <label for="ch-name">اسم التحدي</label>
            <input class="input" id="ch-name" list="habit-names" placeholder="مثال: 7 أيام قراءة" maxlength="60" />
            <datalist id="habit-names">${habitOpts}</datalist>
          </div>
          <div class="field">
            <label>المدة</label>
            <div class="chips" id="ch-days">
              <button class="chip on" data-days="7">٧ أيام</button>
              <button class="chip" data-days="14">١٤ يوم</button>
              <button class="chip" data-days="30">٣٠ يوم</button>
            </div>
          </div>
          <button class="btn primary block" data-act="create-challenge">أنشئ التحدي وابعت اللينك</button>
        </div>
      </section>

      ${createdCards ? `<section class="section"><div class="section-head"><h2>تحدياتك</h2><span class="hint">${num(created.length)} تحدي</span></div>${createdCards}</section>` : ''}
      ${joinedCards ? `<section class="section"><div class="section-head"><h2>تحديات انضممت لها</h2></div>${joinedCards}</section>` : ''}
      ${(!createdCards && !joinedCards) ? `<section class="section"><div class="empty"><span class="ei">🥊</span><b>ابدأ أول تحدي</b><p>التحدي مع صديق بيرفع الالتزام أكتر من أي تذكير.</p></div></section>` : ''}

      <div class="footnote">التحديات بتشتغل باللينك نفسه، بدون حساب ولا سيرفر، فمحدش يقدر يشوف بياناتك غير اللي إنت بتبعته.</div>
    `;
  };

  function countChallengeDone(habit, start) {
    let done = 0;
    const s = S.parseKey(start || S.today());
    for (let i = 0; i < 400; i++) {
      const k = S.dkey(S.addDays(s, i));
      if (k > S.today()) break;
      const st = S.statusOn(k, habit);
      if (st === 'done' || st === 'shielded') done++;
    }
    return done;
  }

  /* ---------------- join (challenge landing) ---------------- */
  R.join = function (payload, error) {
    if (error) {
      return `<section class="section" style="margin-top:24px"><div class="empty">
        <span class="ei">😕</span><b>اللينك مش مظبوط</b><p>${esc(error)}</p>
        <button class="btn primary" data-nav="#/today">افتح التطبيق</button></div></section>`;
    }
    const p = payload;
    const st = S.state;
    const already = (st.challenges.joined || []).find(j => j.id === p.id);
    const myHabit = already ? st.habits.find(h => h.id === already.habitId) : null;
    const done = myHabit ? countChallengeDone(myHabit, p.start) : 0;
    return `
      <section class="section" style="margin-top:16px">
        <div class="chal-card" style="text-align:center;padding:24px 16px">
          <div style="font-size:46px">${p.icon || '🤝'}</div>
          <div class="card-sub" style="margin-top:6px">${esc(p.from)} تحدّاك</div>
          <div style="font-size:22px;font-weight:900;margin:6px 0">${esc(p.habit)}</div>
          <div class="card-sub">${num(p.days)} يوم · ابدأ من ${fmtDate(p.start)}</div>
          <div class="divider"></div>
          ${already ? `
            <div style="font-size:14px;font-weight:800">إنت داخل التحدي بالفعل 👌</div>
            <div class="card-sub" style="margin:6px 0 14px">سجّلت ${num(done)} من ${num(p.days)} يوم</div>
            <div class="btn-row">
              <button class="btn primary" data-nav="#/today">سجّل النهارده</button>
              <button class="btn" data-send-result="${already.id}">📨 ابعت نتيجتك</button>
            </div>`
          : `
            <div class="card-sub" style="margin-bottom:14px">لو قبلت، هنضيف العادة على جهازك وتقدر تسجّل كل يوم. مفيش حساب ولا بيانات بتطلع منك.</div>
            <button class="btn primary block" data-accept-chal="1">✅ اقبل التحدي وابدأ</button>`}
        </div>
      </section>
      <div class="footnote">التحدي محفوظ في اللينك نفسه، والتطبيق بيشتغل من غير إنترنت.</div>`;
  };

  /* ---------------- settings ---------------- */
  R.settings = function () {
    const p = S.state.profile;
    const st = S.state;
    const installable = !!window.__installPrompt;
    return `
      <section class="section" style="margin-top:10px">
        <div class="card">
          <div class="field">
            <label for="set-name">اسمك</label>
            <input class="input" id="set-name" value="${esc(p.name)}" maxlength="30" placeholder="اسمك اللي يظهر في التحديات" />
          </div>
          <div class="field" style="margin-bottom:0">
            <label>المظهر</label>
            <div class="seg" id="set-theme">
              <button data-set-theme="dark" class="${p.theme === 'dark' ? 'on' : ''}">داكن</button>
              <button data-set-theme="light" class="${p.theme === 'light' ? 'on' : ''}">فاتح</button>
              <button data-set-theme="auto" class="${p.theme === 'auto' ? 'on' : ''}">تلقائي</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="card">
          <div class="switchrow">
            <div class="txt"><b>التنبيهات</b><span>تذكير يومي بالعادات اللي لسه ما اتعملتش</span></div>
            <button class="switch ${p.reminders ? 'on' : ''}" data-toggle="reminders" aria-label="التنبيهات" aria-pressed="${p.reminders}"><i></i></button>
          </div>
          <div class="switchrow">
            <div class="txt"><b>وقت التذكير</b><span>هيوصلك تنبيه بالعادات المتبقية</span></div>
            <input class="input" id="set-reminder" type="time" value="${p.reminderTime}" style="width:120px;flex:none" />
          </div>
          <div class="switchrow">
            <div class="txt"><b>الأصوات</b><span>نغمة قصيرة عند إتمام عادة</span></div>
            <button class="switch ${p.sound ? 'on' : ''}" data-toggle="sound" aria-label="الأصوات" aria-pressed="${p.sound}"><i></i></button>
          </div>
          <div class="switchrow">
            <div class="txt"><b>الاهتزاز</b><span>على الموبايل عند الإتمام</span></div>
            <button class="switch ${p.haptics ? 'on' : ''}" data-toggle="haptics" aria-label="الاهتزاز" aria-pressed="${p.haptics}"><i></i></button>
          </div>
          <div class="switchrow">
            <div class="txt"><b>أرقام عربية</b><span>عرض ١٢٣ بدل 123</span></div>
            <button class="switch ${p.digits === 'arabic' ? 'on' : ''}" data-toggle="digits" aria-label="أرقام عربية" aria-pressed="${p.digits === 'arabic'}"><i></i></button>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>التطبيق</h2></div>
        <div class="sec-list">
          <button class="sec-item" data-act="install">
            <span class="si">📲</span>
            <span class="st"><b>ثبّت التطبيق على الشاشة</b><span>${installable ? 'جاهز للتثبيت الآن' : 'يفتح كتطبيق مستقل ويشتغل أوفلاين'}</span></span>
            <span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="export">
            <span class="si">💾</span><span class="st"><b>تصدير نسخة احتياطية</b><span>ملف JSON فيه كل بياناتك</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="import">
            <span class="si">📥</span><span class="st"><b>استيراد نسخة</b><span>استرجع بياناتك من ملف</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="demo">
            <span class="si">🧪</span><span class="st"><b>تجربة سريعة ببيانات تجريبية</b><span>تشوف الشكل الكامل قبل ما تبدأ</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="reset">
            <span class="si">🗑️</span><span class="st"><b>مسح كل البيانات</b><span>يرجّع التطبيق من الأول</span></span><span class="arrow">›</span>
          </button>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>عن التطبيق</h2></div>
        <div class="card">
          <div class="card-title">عاداتي — الإصدار 1.0</div>
          <div class="card-sub" style="margin-top:6px;line-height:1.7">
            تطبيق عربي لتتبّع العادات، مبني ليكون سريع وخفيف ويشتغل بدون إنترنت وبدون حساب.
            كل بياناتك محفوظة على جهازك فقط (localStorage)، ومفيش أي إرسال لأي سيرفر.
            التصدير والاستيراد هما طريقتك لنقل البيانات بين الأجهزة.
          </div>
          <div class="divider"></div>
          <div class="card-sub">عدد عاداتك: ${num(st.habits.length)} · سجلّك فيه ${num(Object.keys(st.log).length)} يوم</div>
        </div>
      </section>
      <div class="footnote">صُنع ليكون مجاني بالكامل، بدون إعلانات ولا اشتراكات.</div>`;
  };

  /* ---------------- welcome / onboarding ---------------- */
  R.welcome = function () {
    const tpl = D.TEMPLATES.slice(0, 12).map((t, i) => `<button class="chip" data-wtpl="${i}">${t.icon} ${esc(t.name)}</button>`).join('');
    return `
      <section class="section" style="margin-top:8px">
        <div class="hero" style="text-align:center;padding:26px 18px">
          <div style="font-size:48px">🌱</div>
          <div class="title" style="font-size:24px;margin-top:8px">أهلًا بك في عاداتي</div>
          <div class="desc" style="margin-top:6px">تتبّع عاداتك، اكسب مستويات وأوسمة، وتحدّى أصحابك. كل ده على جهازك، بدون حساب.</div>
        </div>
      </section>
      <section class="section">
        <div class="card">
          <div class="field">
            <label for="w-name">اسمك (اختياري)</label>
            <input class="input" id="w-name" placeholder="مثال: محمد" maxlength="30" />
          </div>
          <div class="field">
            <label>اختار عادات تبدأ بيها</label>
            <div class="chips" id="w-tpl">${tpl}</div>
            <div class="hintline">دوس على اللي تحبه. تقدر تضيف أو تغيّر أي حاجة بعدين.</div>
          </div>
          <div class="field" style="margin-bottom:0">
            <label for="w-time">وقت التذكير اليومي</label>
            <input class="input" id="w-time" type="time" value="20:00" />
          </div>
        </div>
        <button class="btn primary block" style="margin-top:16px" data-act="finish-welcome">يلا نبدأ 🚀</button>
        <button class="btn ghost block" style="margin-top:8px" data-act="skip-welcome">ابدأ بدون عادات دلوقتي</button>
        <div class="footnote">مفيش تسجيل ولا بريد. بياناتك على جهازك بس.</div>
      </section>`;
  };

  window.R = R;
  window.U = { num, esc, pct, ring };
})();
