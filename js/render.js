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
  function habitsWord(n) {
    n = Number(n) || 0;
    if (n === 1) return 'عادة واحدة';
    if (n === 2) return 'عادتان';
    if (n >= 3 && n <= 10) return num(n) + ' عادات';
    return num(n) + ' عادة';
  }
  function habitsUnit(n) {
    n = Number(n) || 0;
    if (n === 2) return 'عادتين';
    if (n >= 3 && n <= 10) return 'عادات';
    return 'عادة';
  }
  function daysWord(n) {
    n = Number(n) || 0;
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومان';
    if (n >= 3 && n <= 10) return num(n) + ' أيام';
    return num(n) + ' يومًا';
  }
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
    else if (p.done === 0) { headline = 'يوم جديد، بداية جديدة'; sub = `عندك ${habitsWord(p.total)} مستنية النهارده. ابدأ بأسهلها.`; }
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
        if (s > 0) metaBits.push(`<span class="flame">🔥 ${daysWord(s)}</span>`);
        if (h.type === 'count') metaBits.push(`<span>${num(Math.max(0, c))} / ${num(target)} ${esc(h.unit || '')}</span>`);
        if (skipped) metaBits.push('<span>تم التخطي بعذر</span>');
        if (stt === 'shielded') metaBits.push('<span>🛡️ محمي بالدرع</span>');
        if (h.reminder) metaBits.push(`<span>⏰ ${num(h.reminder)}</span>`);
        const wp = S.weeklyProgress(h, 0);
        if (wp) metaBits.push(`<span class="wk-goal" style="color:${wp.met ? 'var(--brand)' : 'var(--muted)'}">🎯 ${num(wp.done)}/${num(wp.goal)} الأسبوع ده${wp.met ? ' ✓' : ''}</span>`);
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

    // تحدي شخصي (self challenge)
    let pcCard = '';
    const pcActive = S.personalActive();
    const pcAny = st.personal;
    const activeHabits = st.habits.filter(h => !h.archivedAt);
    if (pcActive) {
      const pr = S.personalProgress(pcActive);
      const ph = S.habitById(pcActive.habitId);
      const canCheck = ph && !ph.archivedAt && !pr.doneToday;
      pcCard = `<section class="section">
        <div class="card" style="background:radial-gradient(120% 120% at 100% 0%, var(--brand-soft), transparent 55%),linear-gradient(160deg,var(--card-3),var(--card))">
          <div class="section-head" style="margin-bottom:10px"><h2>🎯 تحدي شخصي · ${num(pr.days)} يوم</h2><span class="hint">باقي ${num(pr.left)} يوم</span></div>
          <div style="display:flex;align-items:center;gap:12px">
            <div class="ring-wrap" style="width:58px;height:58px">${ring(pr.pct, 58, 6)}<div class="ring-txt"><b style="font-size:13px">${num(pct(pr.pct))}%</b></div></div>
            <div style="flex:1;min-width:0">
              <div style="font-size:14px;font-weight:800">${esc(pr.icon)} ${esc(pr.habitName)}</div>
              <div class="card-sub">أكملت ${num(pr.done)} من ${num(pr.days)} يوم · بينتهي ${fmtDate(pr.endDate)}</div>
              <div class="mini-bar" style="margin-top:8px"><i style="width:${Math.max(2, pct(pr.pct))}%"></i></div>
            </div>
          </div>
          <div class="btn-row" style="margin-top:12px">
            ${pr.doneToday ? '<button class="btn sm" disabled>✓ اتحسب النهارده</button>'
              : canCheck ? '<button class="btn sm primary" data-act="pc-check">✓ خلّصت النهارده</button>' : ''}
            <button class="btn sm ghost" data-act="pc-end">إنهاء</button>
          </div>
        </div>
      </section>`;
    } else if (pcAny && (pcAny.status === 'done' || pcAny.status === 'failed')) {
      const pr = S.personalProgress(pcAny);
      const ok = pcAny.status === 'done';
      pcCard = `<section class="section">
        <div class="card" style="text-align:center">
          <div style="font-size:28px">${ok ? '🎉' : '⏳'}</div>
          <div style="font-size:14.5px;font-weight:900;margin-top:4px">${ok
            ? `خلصت التحدي الشخصي · ${num(pr.days)} يوم على ${esc(pr.habitName)}`
            : `التحدي الشخصي انتهى — ${esc(pr.habitName)}: ${num(pr.done)} من ${num(pr.days)} يوم`}</div>
          <div class="card-sub" style="margin-top:4px">${ok
            ? `${num(pr.done)} يوم كامل من ${num(pr.days)} — +${num(D.PERSONAL_BONUS.xp)} نقطة و +${num(D.PERSONAL_BONUS.coins)} عملة`
            : 'مفيش مشكلة، كل محاولة بتقرّبك. ابدأ تحدي جديد بمدة أقصر.'}</div>
          <div class="btn-row" style="margin-top:12px;justify-content:center">
            <button class="btn sm primary" data-act="pc-start">تحدي جديد</button>
            <button class="btn sm ghost" data-act="pc-dismiss">تم</button>
          </div>
        </div>
      </section>`;
    } else if (activeHabits.length) {
      pcCard = `<section class="section">
        <div class="card" style="display:flex;align-items:center;gap:12px">
          <div style="font-size:24px">🎯</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:800">تحدي شخصي</div>
            <div class="card-sub">اختار عادة والتزم بيها كل يوم — ${num(7)} أو ${num(21)} أو ${num(30)} يوم</div>
          </div>
          <button class="btn sm" data-act="pc-start">ابدأ</button>
        </div>
      </section>`;
    }

    const bk = S.backupStatus();
    const showInstall = isToday && !st.profile.installHide && !(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    const quickActs = isToday ? `<div class="quick-acts">
        <button class="qa primary" data-act="share-week"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 15v3a2 2 0 002 2h10a2 2 0 002-2v-3"/></svg>شارك تقدّمك</button>
        ${showInstall ? `<button class="qa" data-act="install"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>ثبّت التطبيق</button>` : ''}
      </div>` : '';

    return `
      ${quickActs}
      <section class="hero">
        <div class="hero-top">
          <div class="ring-wrap">${ring(p.pct, 104, 9)}<div class="ring-txt"><b>${num(pct(p.pct))}%</b><span>${num(p.done)} من ${num(p.total)}</span></div></div>
          <div class="hero-copy">
            <div class="kicker">${isToday ? 'النهارده' : 'مراجعة يوم سابق'}${S.boostActive && S.boostActive() ? ' <span style="white-space:nowrap;margin-inline-start:6px">⚡ نقاط مضاعفة ×2</span>' : ''}</div>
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

      ${isToday ? pcCard : ''}

      ${isToday && bk.show ? `<section class="section">
        <div class="card" style="display:flex;align-items:flex-start;gap:10px;border-color:var(--gold)">
          <div style="font-size:22px">⚠️</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:800;color:var(--gold-ink)">${bk.never ? 'مفيش نسخة احتياطية لسه' : 'آخر نسخة احتياطية كانت قبل ' + num(bk.days) + ' يوم'}</div>
            <div class="card-sub">${bk.never ? 'بياناتك على جهازك بس. نزّل ملف واحفظه في مكان آمن.' : 'عدّت أكتر من ' + num(7) + ' أيام. نزّل نسخة النهارده عشان ما تخسرهاش.'}${bk.autoDays >= 0 ? ' وفيه نسخة تلقائية قبل ' + num(bk.autoDays) + ' يوم جوه التطبيق.' : ''}</div>
            <div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap">
              <button class="btn sm primary" data-act="export">نزّل نسخة</button>
              <button class="btn sm" data-act="auto-backups">النسخ التلقائية</button>
            </div>
          </div>
          <button class="icon-btn" data-act="backup-snooze" aria-label="ذكّرني بكرة">✕</button>
        </div>
      </section>` : ''}

      ${isToday && !bk.show && st.habits.length ? `<div class="card-sub" style="display:flex;align-items:center;gap:8px;justify-content:center;margin:2px 0 10px;flex-wrap:wrap">
        <span>💾 ${bk.never ? 'مفيش نسخة احتياطية لسه' : (bk.days === 0 ? 'آخر نسخة النهارده' : 'آخر نسخة قبل ' + num(bk.days) + ' يوم')}</span>
        <button class="btn sm" data-act="export">حفظ نسخة</button>
        <button class="btn sm" data-act="import">استرجاع</button>
      </div>` : ''}

      <section class="section">
        <div class="section-head"><h2>عادات ${isToday ? 'النهارده' : 'هذا اليوم'}</h2>
          <span class="hint" style="display:flex;align-items:center;gap:8px">${num(habits.length)} عادة
            ${isToday && p.total > p.done ? `<button class="btn sm primary" data-act="check-all" aria-label="علّم على كل العادات المتبقية">✓ الكل</button>` : ''}
            <button class="btn sm ghost" data-act="calendar" aria-label="تقويم الشهر" style="padding:4px 9px;font-size:11.5px">📅 الشهر</button>
          </span>
        </div>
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
        <div class="habit-main" data-detail="${h.id}" role="button" tabindex="0" aria-label="تفاصيل ${esc(h.name)}">
          <div class="habit-name"><span class="nm">${esc(h.name)}</span></div>
          <div class="habit-meta"><span>${esc(bits.join(' · '))}</span>${S.noteOn(S.today(), h.id) ? '<span class="flame" style="color:var(--brand)" title="عندك ملاحظة النهارده">📝</span>' : ''}${s ? `<span class="flame">🔥 ${num(s)}</span>` : ''}</div>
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

  /* ---------------- habit detail ---------------- */
  R.habitBody = function (h) {
    const s = S.habitStats(h);
    const notes = S.notesFor(h.id, 10);
    const cells = s.series.map(x => {
      let cls = '';
      if (!x.sch) cls = 'off';
      else if (x.st === 'done' || x.st === 'shielded') cls = 'l4';
      else if (x.st === 'skipped') cls = 'sk';
      else if (x.st === 'partial') cls = 'l2';
      return `<div class="hm ${cls} ${x.k === S.today() ? 'today' : ''}" title="${num(x.k)}"></div>`;
    }).join('');
    const wdBars = S.DAY_NAMES.map((d, i) => {
      const p = s.wdt[i] ? s.wd[i] / s.wdt[i] : 0;
      return `<div class="wd"><span class="wd-l">${S.DAY_SHORT[i]}</span><span class="wd-b"><i style="width:${Math.round(p * 100)}%"></i></span><span class="wd-n">${num(Math.round(p * 100))}%</span></div>`;
    }).join('');
    const daysTxt = (!h.days || h.days === 'all') ? 'كل يوم' : h.days.map(d => S.DAY_NAMES[d]).join('، ');
    return `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px">
        <div class="habit-ico" style="background:${h.color}22;border-color:${h.color}44;width:52px;height:52px;font-size:24px">${h.icon}</div>
        <div style="flex:1;min-width:0">
          <h3 style="margin:0">${esc(h.name)}</h3>
          <div class="msub" style="margin:2px 0 0">${esc(daysTxt)} · ${(D.DIFFICULTY[h.difficulty] || D.DIFFICULTY[1]).label}${h.reminder ? ' · ⏰ ' + num(h.reminder) : ''}</div>
        </div>
      </div>
      <div class="grid2" style="margin-top:14px">
        <div class="metric"><span class="ico">🔥</span><b>${num(s.current)}</b><span>سلسلة حالية</span></div>
        <div class="metric"><span class="ico">🏅</span><b>${num(s.best)}</b><span>أطول سلسلة</span></div>
        <div class="metric"><span class="ico">✅</span><b>${num(s.allTime)}</b><span>مرة مكتملة</span></div>
        <div class="metric"><span class="ico">📊</span><b>${num(Math.round(s.rate * 100))}%</b><span>آخر ${num(12)} أسبوع</span></div>
      </div>
      <div class="card pad-sm" style="margin-top:12px">
        <div class="heatmap">${cells}</div>
        <div class="legend"><span>أقل</span><i class="hm"></i><i class="hm l2"></i><i class="hm l4"></i><i class="hm sk"></i><span>بعذر</span></div>
      </div>
      <div class="card pad-sm" style="margin-top:10px">
        <div class="card-sub" style="margin-bottom:8px">أيام الأسبوع الأقوى</div>
        ${wdBars}
      </div>
      <div class="card pad-sm" style="margin-top:10px">
        <div class="card-sub" style="margin-bottom:8px">📝 ملاحظاتي ${notes.length ? '· ' + num(S.notesCount(h.id)) : ''}</div>
        <textarea id="nt-box" class="input" maxlength="500" placeholder="إيه اللي ساعدك النهارده؟ أو إيه اللي عطّلك؟">${esc(S.noteOn(S.today(), h.id))}</textarea>
        <button class="btn primary block" id="nt-save" style="margin-top:8px">حفظ ملاحظة اليوم</button>
        ${notes.length ? `<div class="nt-list">${notes.map(n => `<div class="nt-row"><div class="nt-d">${num(fmtDate(n.date))}</div><div class="nt-t">${esc(n.text)}</div><button class="nt-x" data-ntdel="${n.date}" aria-label="حذف الملاحظة">✕</button></div>`).join('')}</div>` : '<p class="msub" style="margin:10px 0 0">لسه مفيش ملاحظات. اكتب أول واحدة فوق.</p>'}
      </div>`;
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

    const wk = S.weekStats(0), lw = S.weekStats(1);
    const delta = Math.round((wk.pct - lw.pct) * 100);
    const deltaTxt = lw.total === 0 ? 'أول أسبوع ليك' : (delta > 0 ? `+${num(delta)}% عن الأسبوع اللي فات` : delta < 0 ? `${num(delta)}% عن الأسبوع اللي فات` : 'زي الأسبوع اللي فات');
    const bestDayName = wk.bestDay ? S.DAY_NAMES[S.parseKey(wk.bestDay).getDay()] : '—';

    // مقارنة الأسبوع الحالي باللي فات — نفس المقاييس جنب بعض
    const hasLast = lw.total > 0;
    const deltaChip = (label, diff, suffix) => {
      const up = diff > 0, flat = diff === 0;
      const color = flat ? 'var(--muted)' : up ? 'var(--brand-ink)' : 'var(--down)';
      const arrow = flat ? '•' : up ? '▲' : '▼';
      const val = `${up ? '+' : ''}${num(diff)}${suffix || ''}`;
      return `<div style="background:var(--card-3);border:1px solid ${flat ? 'var(--line)' : (up ? 'rgba(31,208,166,.35)' : 'rgba(255,138,101,.35)')};border-radius:12px;padding:7px 4px;text-align:center">
        <div style="font-size:10px;color:var(--muted);font-weight:700;white-space:nowrap">${label}</div>
        <div style="font-size:12.5px;font-weight:800;color:${color};margin-top:3px;white-space:nowrap">${arrow} ${flat ? 'ثابت' : `<span dir="ltr" style="unicode-bidi:isolate">${val}</span>`}</div>
      </div>`;
    };
    const compareRows = `
      <div style="margin-top:12px">
        <div class="wd"><span class="wd-l" style="width:62px;white-space:nowrap">الأسبوع ده</span><span class="wd-b"><i style="width:${Math.max(2, pct(wk.pct))}%"></i></span><span class="wd-n">${num(pct(wk.pct))}%</span></div>
        ${hasLast ? `<div class="wd"><span class="wd-l" style="width:62px;white-space:nowrap">اللي فات</span><span class="wd-b"><i style="width:${Math.max(2, pct(lw.pct))}%;background:rgba(255,255,255,.28)"></i></span><span class="wd-n">${num(pct(lw.pct))}%</span></div>` : ''}
      </div>
      ${hasLast ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">
        ${deltaChip('نسبة الإنجاز', Math.round((wk.pct - lw.pct) * 100), '%')}
        ${deltaChip('عادات مكتملة', wk.done - lw.done, '')}
        ${deltaChip('أيام كاملة', wk.perfect - lw.perfect, '')}
      </div>` : '<div class="card-sub" style="margin-top:8px">مفيش أسبوع سابق للمقارنة — من الأسبوع الجاي هتشوف مقارنة.</div>'}`;
    const hasWeekData = wk.done > 0 && !!wk.bestDay;
    const review = wk.total === 0 || wk.done === 0
      ? 'لسه مفيش بيانات الأسبوع ده. أول ما تسجّل عادة هتلاقي هنا أفضل يوم ونسبتك.'
      : wk.pct >= 0.9 ? 'أسبوع ممتاز! ثبّت على نفس الإيقاع.'
      : wk.pct >= 0.9 ? 'أسبوع ممتاز! ثبّت على نفس الإيقاع.'
      : wk.pct >= 0.7 ? 'أسبوع كويس. لو كمّلت يومين كمان، تبقى من أفضل أسابيعك.'
      : wk.pct >= 0.4 ? 'في تقدّم، بس الأسبوع ده كان متذبذب. اختار عادة واحدة والتزم بيها كل يوم.'
      : 'أسبوع صعب، وده طبيعي. ابدأ بكرة بعادة واحدة صغيرة بدل ما تحاول تعمل كل حاجة.';

    return `
      <section class="section" style="margin-top:10px">
        <div class="card">
          <div class="section-head" style="margin-bottom:6px"><h2>مراجعة الأسبوع</h2><span class="hint">${fmtDate(wk.start)} → ${fmtDate(wk.end)}</span></div>
          <div style="display:flex;align-items:center;gap:14px">
            <div class="ring-wrap" style="width:64px;height:64px">${ring(wk.pct, 64, 6)}<div class="ring-txt"><b style="font-size:15px">${num(pct(wk.pct))}%</b></div></div>
            <div style="flex:1;min-width:0">
              <div style="font-size:13.5px;font-weight:800">${num(wk.done)} من ${num(wk.total)} ${habitsUnit(wk.total)}</div>
              <div class="card-sub">${deltaTxt}</div>
            </div>
            <div style="text-align:center"><b style="font-size:16px">${num(wk.perfect)}</b><div class="card-sub">${wk.perfect === 1 ? 'يوم كامل' : 'أيام كاملة'}</div></div>
          </div>
          ${compareRows}
          <div class="card-sub" style="margin-top:10px;line-height:1.6">${hasWeekData ? `أفضل يوم: <b>${esc(bestDayName)}</b> · ` : ''}${esc(review)}</div>
          <div class="btn-row" style="margin-top:12px">
            <button class="btn sm" data-act="week-review">📊 مراجعة الأسبوع اللي فات</button>
            <button class="btn sm" data-act="share-week">📸 صورة آخر ${num(7)} أيام</button>
            <button class="btn sm" data-act="share-month">🗓️ صورة آخر ${num(30)} يوم</button>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="card">
          <div class="section-head" style="margin-bottom:6px"><h2>إمتى بتخلّص عاداتك؟</h2><span class="hint">${num(s.timeTotal)} إتمام</span></div>
          ${(() => {
            const buckets = [
              { k: 'morning', l: 'صباح' },
              { k: 'noon', l: 'ظهر' },
              { k: 'evening', l: 'مساء' },
              { k: 'night', l: 'ليل' }
            ];
            if (!s.timeTotal) return '<p class="msub" style="margin:4px 0 0">لسه مفيش بيانات كفاية. كل ما تخلّص عادة بنسجّل وقتها، وبعد شوية هتعرف أفضل وقت ليك.</p>';
            const best = buckets.slice().sort((a, b) => (s.times[b.k] || 0) - (s.times[a.k] || 0))[0];
            const bars = buckets.map(b => {
              const v = s.times[b.k] || 0;
              const p = s.timeTotal ? v / s.timeTotal : 0;
              return `<div class="wd"><span class="wd-l">${b.l}</span><span class="wd-b"><i style="width:${Math.round(p * 100)}%"></i></span><span class="wd-n">${num(Math.round(p * 100))}%</span></div>`;
            }).join('');
            return bars + `<div class="card-sub" style="margin-top:8px">أغلب إنجازك بيحصل في وقت ال${best.l} — جرّب تحطّ العادات الصعبة في الوقت ده.</div>`;
          })()}
        </div>
      </section>

      <section class="section">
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
            <button class="btn sm gold" data-act="buy-shield">🛡️ درع بـ ${num(D.SHIELD_COST)} 🪙</button>
            <button class="btn sm" data-act="buy-boost">⚡ مضاعف نقاط بـ ${num(D.BOOST_COST)} 🪙</button>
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
          <div class="metric"><span class="ico">🏅</span><b>${num(Object.keys(st.badges).length)}</b><span>وسم مفتوح</span></div>
          <div class="metric"><span class="ico">🏆</span><b>${num(s.perfectWeeks)}</b><span>أسبوع مثالي</span></div>
          <div class="metric"><span class="ico">⏱️</span><b>${num(s.focusMinutes)}</b><span>دقيقة تركيز</span></div>
          <div class="metric"><span class="ico">🎧</span><b>${num(s.focusSessions)}</b><span>جلسة تركيز</span></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>خريطة الالتزام</h2><span class="hint">آخر ${num(12)} أسبوع</span></div>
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
        <div class="section-head"><h2>تفاصيل كل عادة</h2><span class="hint">آخر ${num(30)} يوم</span></div>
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
        <button class="btn primary" style="flex:1" data-act="share-card">📸 بطاقة مشاركة</button>
        <button class="btn" data-act="share-progress">📤 شارك نص</button>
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

    const sn = S.seasonInfo();
    const seasonCard = `<section class="section" style="margin-top:10px">
        <div class="card" style="background:radial-gradient(120% 120% at 100% 0%, var(--brand-soft), transparent 55%),linear-gradient(160deg,var(--card-3),var(--card))">
          <div class="section-head" style="margin-bottom:8px"><h2>${sn.icon} موسم ${esc(sn.name)}</h2><span class="hint">باقي ${num(sn.left)} يوم</span></div>
          <div class="card-sub">${num(sn.days)} يوم نشاط · ${num(sn.perfect)} يوم مثالي · من ${fmtDate(sn.startKey)} لـ ${fmtDate(sn.endKey)}</div>
          <div class="mini-bar" style="margin-top:10px"><i style="width:${Math.max(2, pct(sn.pct))}%"></i></div>
          <div class="card-sub" style="margin-top:6px">عدّى ${num(sn.elapsedPct)}% من الموسم · أوسمة الموسم بتتحسب على الأيام النشطة فيه</div>
        </div>
      </section>`;

    return `
      ${seasonCard}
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
        ${(() => {
          const my = S.challengeProgress(c.habit, c.start);
          return `<div style="margin-top:10px">
            <div class="card-sub" style="display:flex;justify-content:space-between"><span>تقدّمك: ${num(my.done)} من ${num(c.days)} يوم</span><span>${my.habit ? '' : 'العادة مش في قائمتك'}</span></div>
            <div class="mini-bar" style="margin-top:6px"><i style="width:${pct(Math.min(1, my.done / (c.days || 7)))}%"></i></div>
          </div>`;
        })()}
        <div class="btn-row" style="margin-top:12px">
          <button class="btn sm primary" data-share-chal="${c.id}">📤 ابعت التحدي</button>
          <button class="btn sm" data-submit-own="${c.id}">📨 سجّل نتيجتك</button>
          <button class="btn sm" data-copy-chal="${c.id}">🔗 انسخ اللينك</button>
          <button class="btn sm" data-chal-img="${c.id}">🖼️ صورة النتيجة</button>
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
              <button class="chip on" data-days="7">${num(7)} أيام</button>
              <button class="chip" data-days="14">${num(14)} يوم</button>
              <button class="chip" data-days="30">${num(30)} يوم</button>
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
    const notif = (function () {
      const supported = 'Notification' in window;
      const perm = supported ? Notification.permission : 'unsupported';
      const on = supported && perm === 'granted';
      const line = !supported ? 'المتصفح ده مش بيدعم الإشعارات — التذكير جوه التطبيق بس.'
        : on ? 'الإشعارات شغالة — التذكير بيوصلك بره التطبيق كمان.'
        : perm === 'denied' ? 'المتصفح رافض الإشعارات. التذكير جوه التطبيق بس لحد ما تفتحها.'
        : 'لسه مطلبتش الإذن — دوس تحت عشان تسمح بالإشعارات.';
      return { supported: supported, perm: perm, on: on, line: line };
    })();
    const ab = S.autoBackups();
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
            <div class="txt"><b>التذكير اليومي</b><span>تنبيه واحد في اليوم بالعادات اللي لسه ما اتعملتش</span></div>
            <button class="switch ${p.reminders ? 'on' : ''}" data-toggle="reminders" aria-label="التذكير اليومي" aria-pressed="${p.reminders}"><i></i></button>
          </div>
          <div class="switchrow">
            <div class="txt"><b>وقت التذكير</b><span>هيوصلك تنبيه بالعادات المتبقية</span></div>
            <input class="input" id="set-reminder" type="time" value="${p.reminderTime}" style="width:120px;flex:none" />
          </div>
          <div class="switchrow">
            <div class="txt"><b>ساعات هادية</b><span>مفيش تنبيهات في الفترة دي (بالليل)</span></div>
            <button class="switch ${p.quiet ? 'on' : ''}" data-toggle="quiet" aria-label="ساعات هادية" aria-pressed="${p.quiet}"><i></i></button>
          </div>
          ${p.quiet ? `<div class="switchrow">
            <div class="txt"><b>من — لـ</b><span>التنبيهات بتتوقف في الفترة دي</span></div>
            <div style="display:flex;gap:8px;flex:none">
              <input class="input" id="set-quiet-from" type="time" value="${p.quietFrom || '23:00'}" style="width:104px" aria-label="من" />
              <input class="input" id="set-quiet-to" type="time" value="${p.quietTo || '07:00'}" style="width:104px" aria-label="لـ" />
            </div>
          </div>` : ''}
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
          <div class="divider"></div>
          <div class="switchrow" style="align-items:flex-start">
            <div class="txt"><b>إذن الإشعارات</b><span>${notif.line}</span></div>
            <span style="flex:none;font-size:11.5px;font-weight:800;padding:4px 9px;border-radius:999px;background:${notif.on ? 'var(--brand-soft)' : notif.perm === 'denied' ? 'var(--danger-soft)' : 'var(--line)'};color:${notif.on ? 'var(--brand-ink)' : notif.perm === 'denied' ? 'var(--danger)' : 'var(--muted)'}">${notif.on ? 'مفعّل' : notif.perm === 'denied' ? 'مقفول' : notif.perm === 'unsupported' ? 'مش مدعوم' : 'مش مفعّل'}</span>
          </div>
          ${notif.on
            ? `<button class="btn block" data-act="test-notify">🔔 جرّب تنبيه دلوقتي</button>`
            : notif.supported
              ? `<button class="btn primary block" data-act="notify-request">${notif.perm === 'denied' ? '🔓 إزاي أرجّع الإذن' : '🔔 فعّل الإشعارات'}</button>`
              : ''}
          <p class="hintline" style="margin:10px 0 0">التذكير بيوصلك والتطبيق مقفول على أندرويد (كروم) بعد ما تثبّت التطبيق وتستخدمه كام يوم. على الآيفون لازم التطبيق يبقى مفتوح. وفي الحالتين فيه تذكير جوه التطبيق.</p>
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
            <span class="si">💾</span><span class="st"><b>تصدير نسخة احتياطية</b><span>${(() => { const b = S.backupStatus(); return b.never ? 'لسه معملتش نسخة — بياناتك على جهازك بس' : (b.days === 0 ? 'آخر نسخة النهارده' : 'آخر نسخة قبل ' + num(b.days) + ' يوم' + (b.overdue ? ' ⚠️' : '')); })()}</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="auto-backups">
            <span class="si">🗂️</span><span class="st"><b>النسخ التلقائية</b><span>${ab.length ? 'آخر نسخة تلقائية قبل ' + num(Math.max(0, S.backupStatus().autoDays)) + ' يوم · ' + num(ab.length) + ' نسخ محفوظة' : 'بتتعمل لوحدها كل أسبوع وتتحفظ جوه التطبيق'}</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="export-csv">
            <span class="si">📄</span><span class="st"><b>تصدير CSV</b><span>سجل كل عادة يوم بيوم — يفتح في إكسل وشيتس</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="import-csv">
            <span class="si">📊</span><span class="st"><b>استيراد CSV</b><span>يرجّع سجلك من ملف إكسل/شيتس</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="import">
            <span class="si">📥</span><span class="st"><b>استيراد نسخة</b><span>استرجع بياناتك من ملف</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="sync-export">
            <span class="si">🔑</span><span class="st"><b>رمز المزامنة</b><span>انسخ بياناتك كلها كرمز نصي تنقله لجهاز تاني</span></span><span class="arrow">›</span>
          </button>
          <button class="sec-item" data-act="sync-import">
            <span class="si">🔓</span><span class="st"><b>استعادة من رمز</b><span>الصق رمز المزامنة عشان ترجّع بياناتك هنا</span></span><span class="arrow">›</span>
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
          <div class="card-title">عاداتي — الإصدار 1.1</div>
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
          <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;margin:0 auto">
            <path d="M12 21v-9" />
            <path d="M12 12c0-4 3.2-7 8-7 0 4.8-3.2 7-8 7z" />
            <path d="M12 15c-4 0-7-2.6-7-6.5 4.4 0 7 2.6 7 6.5z" />
          </svg>
          <div class="title" style="font-size:24px;margin-top:8px">أهلًا بك في عاداتي</div>
          <div class="desc" style="margin-top:6px">تتبّع عاداتك، اكسب مستويات وأوسمة، وتحدّى أصحابك. كل ده على جهازك، بدون حساب.</div>
        </div>
      </section>
      <section class="section" style="margin-top:0">
        <button class="btn primary block" style="padding:15px;font-size:15.5px" data-act="quick-start"><span style="display:inline-flex;align-items:center;justify-content:center;gap:9px">ابدأ دلوقتي — عادة واحدة وبس<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg></span></button>
        <div class="hintline" style="text-align:center;margin-top:8px">مش محتاج اسم ولا حساب. علّم على العادة النهارده وسلسلتك تبدأ.</div>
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
        <button class="btn block" style="margin-top:16px" data-act="finish-welcome">أو اختار عاداتك بنفسك وابدأ</button>
        <button class="btn ghost block" style="margin-top:8px" data-act="skip-welcome">ابدأ بدون عادات دلوقتي</button>
        <button class="btn block" style="margin-top:8px" data-act="try-demo">👀 جرّب التطبيق الأول ببيانات تجريبية</button>
        <button class="btn block" style="margin-top:8px" data-act="import">📥 عندي نسخة احتياطية، استرجعها</button>
        <div class="footnote">مفيش تسجيل ولا بريد. بياناتك على جهازك بس.</div>
      </section>`;
  };

  window.R = R;
  window.U = { num, esc, pct, ring };
})();
