/* ============================================================
   عاداتي — التخزين والمنطق (بدون أي خادم)
   ============================================================ */
(function () {
  const KEY = 'aadati.v1';
  const BAK = 'aadati.bak.';
  const DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const DAY_SHORT = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  const pad = n => (n < 10 ? '0' + n : '' + n);
  const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseKey = k => { const p = String(k).split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const today = () => dkey(new Date());
  const addDays = (d, n) => { const x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; };
  const diffDays = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const uid = () => 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  function blank() {
    return {
      v: 1,
      profile: {
        name: '', createdAt: today(), theme: 'dark', digits: 'western', sound: true,
        haptics: true, onboarded: false, reminders: true, reminderTime: '20:00', weekStart: 6, lastReview: '', lastBackup: '', backupSnooze: '', lastAutoBackup: '',
        quiet: true, quietFrom: '23:00', quietTo: '07:00'
      },
      habits: [],
      log: {},
      xp: 0, coins: 0, shields: 0, coinsEarned: 0,
      bestStreak: 0, bestStreakDate: '',
      badges: {},
      notes: {},
      bonuses: {},
      counters: { early: 0, night: 0, comebacks: 0, weekendPerfect: 0, shieldsUsed: 0, personalCompleted: 0, focusSessions: 0, focusMinutes: 0, boosts: 0 },
      times: {},
      challenges: { created: [], joined: [], board: {} },
      personal: null,
      notified: {},
      lastDone: '',
      updatedAt: new Date().toISOString()
    };
  }

  function merge(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    const out = base;
    Object.keys(base).forEach(k => {
      if (saved[k] === undefined || saved[k] === null) return;
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        out[k] = merge(base[k], saved[k]);
      } else {
        out[k] = saved[k];
      }
    });
    // keep unknown extra keys (future versions)
    Object.keys(saved).forEach(k => { if (out[k] === undefined) out[k] = saved[k]; });
    return out;
  }

  function sanitizeHabits() {
    const D = window.DATA || {};
    const icons = Array.isArray(D.ICONS) ? D.ICONS : [];
    const colors = Array.isArray(D.COLORS) ? D.COLORS : [];
    if (!Array.isArray(state.habits)) { state.habits = []; return; }
    state.habits = state.habits.filter(h => h && typeof h === 'object').map(h => {
      h.name = String(h.name == null ? '' : h.name).slice(0, 200);
      h.unit = String(h.unit == null ? '' : h.unit).slice(0, 50);
      if (!icons.includes(h.icon)) h.icon = icons[0] || '⭐';
      if (!colors.includes(h.color) && !/^#[0-9a-fA-F]{6}$/.test(String(h.color || ''))) h.color = colors[0] || '#1fd0a6';
      return h;
    });
  }

  let state = blank();
  let storageOk = true;

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      state = raw ? merge(blank(), JSON.parse(raw)) : blank();
    } catch (e) {
      storageOk = false;
      state = blank();
    }
    sanitizeHabits();
    return state;
  }

  function save() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      const bk = BAK + today();
      if (!localStorage.getItem(bk)) {
        localStorage.setItem(bk, JSON.stringify(state));
        // keep only 3 newest backups
        const keys = Object.keys(localStorage).filter(k => k.indexOf(BAK) === 0).sort();
        while (keys.length > 3) { localStorage.removeItem(keys.shift()); }
      }
    } catch (e) { storageOk = false; }
  }

  /* ---------------- habits & days ---------------- */
  const habitById = id => state.habits.find(h => h.id === id);

  function scheduledOn(habit, dateStr) {
    if (habit.createdAt && dateStr < habit.createdAt) return false;
    if (habit.archivedAt && dateStr >= habit.archivedAt) return false;
    if (!habit.days || habit.days === 'all') return true;
    return habit.days.indexOf(parseKey(dateStr).getDay()) !== -1;
  }

  function countOn(dateStr, habitId) {
    const row = state.log[dateStr];
    if (!row) return 0;
    const v = row[habitId];
    return typeof v === 'number' ? v : 0;
  }

  function statusOn(dateStr, habit) {
    if (!scheduledOn(habit, dateStr)) return 'off';
    const v = countOn(dateStr, habit.id);
    if (v === -1) return 'skipped';
    if (v === -2) return 'shielded';
    const target = habit.target || 1;
    if (v >= target) return 'done';
    if (v > 0) return 'partial';
    return dateStr > today() ? 'future' : 'missed';
  }

  function dayProgress(dateStr) {
    let done = 0, total = 0, skipped = 0;
    state.habits.forEach(h => {
      if (!scheduledOn(h, dateStr)) return;
      const st = statusOn(dateStr, h);
      if (st === 'done' || st === 'shielded') done++;
      else if (st === 'skipped') { skipped++; }
      total++;
    });
    return { done, total: total - skipped, skipped, pct: total - skipped > 0 ? done / (total - skipped) : 0 };
  }

  function streakOf(habit) {
    let streak = 0, cursor = new Date();
    let todayCounts = scheduledOn(habit, dkey(cursor));
    // if today is scheduled and not done yet, the streak is still alive from yesterday
    if (todayCounts && statusOn(dkey(cursor), habit) !== 'done' && statusOn(dkey(cursor), habit) !== 'shielded') {
      cursor = addDays(cursor, -1);
    }
    for (let i = 0; i < 800; i++) {
      const k = dkey(cursor);
      if (k < (habit.createdAt || '2000-01-01')) break;
      if (!scheduledOn(habit, k)) { cursor = addDays(cursor, -1); continue; }
      const st = statusOn(k, habit);
      if (st === 'done' || st === 'shielded') { streak++; cursor = addDays(cursor, -1); continue; }
      if (st === 'skipped') { cursor = addDays(cursor, -1); continue; }
      break;
    }
    return streak;
  }

  /* ---------------- xp / levels ---------------- */
  function levelStart(n) { return Math.round(80 * Math.pow(n - 1, 1.5)); }
  function levelInfo(xp) {
    let level = 1;
    while (level < DATA.LEVELS.length && xp >= levelStart(level + 1)) level++;
    const cur = levelStart(level);
    const next = level < DATA.LEVELS.length ? levelStart(level + 1) : null;
    const span = next ? next - cur : 1;
    return {
      level, title: DATA.LEVELS[level - 1], cur, next, xp,
      into: xp - cur, span, pct: next ? clamp((xp - cur) / span, 0, 1) : 1,
      remain: next ? Math.max(0, next - xp) : 0
    };
  }

  /* ---------------- المواسم ---------------- */
  function seasonInfo(date) {
    const d = date || new Date();
    const md = (d.getMonth() + 1) * 100 + d.getDate();
    const list = DATA.SEASONS || [];
    const season = list.find(s => {
      const a = s.start[0] * 100 + s.start[1], b = s.end[0] * 100 + s.end[1];
      return a <= b ? (md >= a && md <= b) : (md >= a || md <= b);
    }) || list[0];
    if (!season) return { id: 'none', name: '—', icon: '📅', days: 0, perfect: 0, left: 0, total: 0, pct: 0, elapsedPct: 0, startKey: today(), endKey: today() };
    const a = season.start[0] * 100 + season.start[1];
    const startYear = md >= a ? d.getFullYear() : d.getFullYear() - 1;
    const start = new Date(startYear, season.start[0] - 1, season.start[1]);
    const endYear = (season.end[0] * 100 + season.end[1]) >= a ? startYear : startYear + 1;
    const end = new Date(endYear, season.end[0] - 1, season.end[1]);
    const startKey = dkey(start), endKey = dkey(end), nowKey = dkey(d);
    let days = 0;
    Object.keys(state.log).forEach(k => {
      if (k < startKey || k > endKey) return;
      const row = state.log[k] || {};
      if (Object.keys(row).some(h => row[h] > 0)) days++;
    });
    const perfect = Object.keys(state.bonuses || {}).filter(k => k >= startKey && k <= endKey).length;
    const total = Math.max(1, diffDays(startKey, endKey) + 1);
    const gone = Math.min(total, Math.max(0, diffDays(startKey, nowKey) + 1));
    return {
      id: season.id, name: season.name, icon: season.icon,
      days, perfect, total,
      left: Math.max(0, diffDays(nowKey, endKey)),
      pct: Math.min(1, days / total),
      elapsedPct: Math.min(100, Math.round((gone / total) * 100)),
      startKey, endKey
    };
  }

  /* ---------------- stats ---------------- */
  function computeStats() {
    let totalDone = 0, activeSet = {}, best = 0;
    Object.keys(state.log).forEach(k => {
      const row = state.log[k];
      Object.keys(row).forEach(hid => {
        const h = habitById(hid);
        if (!h) return;
        const v = row[hid];
        if (v > 0) { totalDone += v >= (h.target || 1) ? 1 : 0; activeSet[k] = 1; }
      });
    });
    state.habits.forEach(h => { best = Math.max(best, streakOf(h)); });
    if (best > (state.bestStreak || 0)) { state.bestStreak = best; }
    const perfectDays = Object.keys(state.bonuses).length;
    const li = levelInfo(state.xp);
    const board = state.challenges.board || {};
    let won = 0;
    Object.keys(board).forEach(cid => {
      const rows = board[cid] || [];
      if (!rows.length) return;
      const mine = rows.filter(r => r.me);
      if (!mine.length) return;
      const top = Math.max.apply(null, rows.map(r => r.score || 0));
      if (mine[0].score >= top && rows.length > 1) won++;
    });
    const times = state.times || {};
    const timeTotal = ['morning', 'noon', 'evening', 'night'].reduce((a, k) => a + (times[k] || 0), 0);
    let notesTotal = 0;
    Object.keys(state.notes || {}).forEach(d => { notesTotal += Object.keys(state.notes[d]).length; });
    return {
      notesTotal, times, timeTotal,
      totalDone, activeDays: Object.keys(activeSet).length, bestStreak: best,
      perfectDays, level: li.level, xp: state.xp, coins: state.coins,
      coinsEarned: state.coinsEarned, habitCount: state.habits.filter(h => !h.archivedAt).length,
      challengesCreated: (state.challenges.created || []).length,
      challengesJoined: (state.challenges.joined || []).length,
      challengesWon: won,
      earlyCount: state.counters.early || 0, nightCount: state.counters.night || 0,
      comebacks: state.counters.comebacks || 0,
      weekendPerfect: state.counters.weekendPerfect || 0,
      shieldsUsed: state.counters.shieldsUsed || 0,
      personalCompleted: state.counters.personalCompleted || 0,
      boosts: state.counters.boosts || 0,
      focusSessions: state.counters.focusSessions || 0,
      focusMinutes: state.counters.focusMinutes || 0,
      perfectWeeks: countPerfectWeeks(),
      seasonDays: (function () { try { return seasonInfo().days; } catch (e) { return 0; } })()
    };
  }

  function countPerfectWeeks() {
    // consecutive 7-day windows (Saturday start) where every day is perfect
    const days = Object.keys(state.bonuses).sort();
    if (!days.length) return 0;
    let weeks = 0, run = 0, prev = null;
    days.forEach(d => {
      const wd = parseKey(d).getDay();
      if (prev && diffDays(prev, d) === 1) { run++; } else { run = 1; }
      prev = d;
      if (run === 7) weeks++;
    });
    return weeks;
  }

  /* ---------------- mutations ---------------- */
  function checkBadges() {
    const st = computeStats();
    const unlocked = [];
    DATA.BADGES.forEach(b => {
      if (state.badges[b.id]) return;
      const val = st[b.metric] || 0;
      if (val >= b.goal) { state.badges[b.id] = today(); unlocked.push(b); }
    });
    return unlocked;
  }

  function logFocus(minutes) {
    const m = Math.max(1, Math.round(Number(minutes) || 0));
    state.counters.focusSessions = (state.counters.focusSessions || 0) + 1;
    state.counters.focusMinutes = (state.counters.focusMinutes || 0) + m;
    state.xp = (state.xp || 0) + 5;
    save();
    const badges = checkBadges();
    save();
    return { badges, sessions: state.counters.focusSessions, minutes: state.counters.focusMinutes };
  }

  function addXp(n) {
    // مضاعف النقاط: أي نقاط مكتسبة النهارده بتتضاعف
    if (n > 0 && state.boostDate && state.boostDate === dkey(new Date())) n = n * 2;
    const before = levelInfo(state.xp).level;
    state.xp = Math.max(0, state.xp + n);
    const after = levelInfo(state.xp).level;
    return { leveled: after > before, level: after };
  }

  function addCoins(n) {
    state.coins = Math.max(0, state.coins + n);
    if (n > 0) state.coinsEarned = (state.coinsEarned || 0) + n;
  }

  // returns {type:'done'|'undone'|'partial'|'skip', ...}
  function toggle(dateStr, habitId) {
    const h = habitById(habitId);
    if (!h) return { type: 'error' };
    const target = h.target || 1;
    const cur = countOn(dateStr, habitId);
    if (!state.log[dateStr]) state.log[dateStr] = {};
    const row = state.log[dateStr];
    const diff = DATA.DIFFICULTY[h.difficulty] || DATA.DIFFICULTY[1];
    const res = { type: 'done', habit: h };

    if (cur >= target) {
      // undo one step
      row[habitId] = target > 1 ? target - 1 : 0;
      addXp(-diff.xp);
      addCoins(-diff.coins);
      res.type = 'undone';
      if (row[habitId] === 0) delete row[habitId];
    } else if (cur === -1 || cur === -2) {
      row[habitId] = 1;
      addXp(diff.xp); addCoins(diff.coins);
      res.type = 'done';
    } else {
      const next = cur + 1;
      row[habitId] = next;
      res.type = next >= target ? 'done' : 'partial';
      res.count = next; res.target = target;
      if (next >= target) {
        addXp(diff.xp); addCoins(diff.coins);
        const hour = new Date().getHours();
        if (!state.times) state.times = {};
        const bucket = hour < 11 ? 'morning' : hour < 16 ? 'noon' : hour < 21 ? 'evening' : 'night';
        state.times[bucket] = (state.times[bucket] || 0) + 1;
        if (hour < 7) state.counters.early++;
        if (hour >= 23) state.counters.night++;
        const last = state.lastDone;
        if (last && diffDays(last, dateStr) >= 7) state.counters.comebacks++;
        if (dateStr >= state.lastDone) state.lastDone = dateStr;
      }
    }
    if (row[habitId] === 0) delete row[habitId];
    if (!Object.keys(row).length) delete state.log[dateStr];

    // perfect day bonus
    res.perfect = false;
    if (res.type === 'done' && !state.bonuses[dateStr]) {
      const p = dayProgress(dateStr);
      if (p.total > 0 && p.done >= p.total) {
        state.bonuses[dateStr] = true;
        addXp(DATA.PERFECT_BONUS.xp);
        addCoins(DATA.PERFECT_BONUS.coins);
        res.perfect = true;
        const wd = parseKey(dateStr).getDay();
        if (wd === 5 || wd === 6) state.counters.weekendPerfect++;
      }
    }
    res.personal = res.type === 'done' ? personalSync() : null;
    state.bestStreak = Math.max(state.bestStreak || 0, streakOf(h));
    const lvl = levelInfo(state.xp);
    res.badges = checkBadges();
    res.level = lvl;
    res.streak = streakOf(h);
    save();
    return res;
  }

  /* لقطة لحالة اليوم قبل التعديل — بتستخدمها زرار «تراجع» */
  function daySnapshot(dateStr) {
    return {
      date: dateStr,
      xp: state.xp, coins: state.coins, coinsEarned: state.coinsEarned, shields: state.shields || 0,
      row: state.log[dateStr] ? JSON.parse(JSON.stringify(state.log[dateStr])) : null,
      bonus: !!state.bonuses[dateStr],
      counters: Object.assign({}, state.counters),
      times: Object.assign({}, state.times || {}),
      lastDone: state.lastDone,
      badges: Object.assign({}, state.badges),
      personal: state.personal ? JSON.parse(JSON.stringify(state.personal)) : null,
      bestStreak: state.bestStreak || 0, bestStreakDate: state.bestStreakDate || ''
    };
  }

  function restoreSnapshot(s) {
    if (!s || !s.date) return false;
    state.xp = s.xp; state.coins = s.coins; state.coinsEarned = s.coinsEarned;
    if (typeof s.shields === 'number') state.shields = s.shields;
    if (s.row) state.log[s.date] = JSON.parse(JSON.stringify(s.row));
    else delete state.log[s.date];
    if (s.bonus) state.bonuses[s.date] = true; else delete state.bonuses[s.date];
    state.counters = Object.assign({}, s.counters);
    state.times = Object.assign({}, s.times);
    state.lastDone = s.lastDone;
    state.badges = Object.assign({}, s.badges);
    state.personal = s.personal ? JSON.parse(JSON.stringify(s.personal)) : null;
    state.bestStreak = s.bestStreak; state.bestStreakDate = s.bestStreakDate;
    save();
    return true;
  }

  function skip(dateStr, habitId) {
    const h = habitById(habitId);
    if (!h) return;
    if (!state.log[dateStr]) state.log[dateStr] = {};
    const cur = countOn(dateStr, habitId);
    state.log[dateStr][habitId] = cur === -1 ? 0 : -1;
    if (!state.log[dateStr][habitId]) delete state.log[dateStr][habitId];
    if (!Object.keys(state.log[dateStr]).length) delete state.log[dateStr];
    save();
  }

  function useShield(dateStr, habitId) {
    const h = habitById(habitId);
    if (!h || state.shields <= 0) return false;
    if (!state.log[dateStr]) state.log[dateStr] = {};
    state.log[dateStr][habitId] = -2;
    state.shields--;
    state.counters.shieldsUsed++;
    save();
    return true;
  }

  function boostActive() {
    return !!(state.boostDate && state.boostDate === dkey(new Date()));
  }

  function buyBoost() {
    if (boostActive()) return 'already';
    if (state.coins < DATA.BOOST_COST) return 'poor';
    state.coins -= DATA.BOOST_COST;
    state.boostDate = dkey(new Date());
    state.counters.boosts = (state.counters.boosts || 0) + 1;
    save();
    checkBadges();
    save();
    return 'ok';
  }

  function buyShield() {
    if (state.coins < DATA.SHIELD_COST) return false;
    state.coins -= DATA.SHIELD_COST;
    state.shields = (state.shields || 0) + 1;
    save();
    return true;
  }

  // auto-consume a shield for yesterday's single missed day
  function autoShield() {
    if (!state.shields) return [];
    const used = [];
    const y = dkey(addDays(new Date(), -1));
    state.habits.forEach(h => {
      if (!scheduledOn(h, y)) return;
      const st = statusOn(y, h);
      if (st !== 'missed') return;
      const before = streakOf(h);
      if (before < 2) return;
      if (useShield(y, h.id)) used.push(h.name);
    });
    if (used.length) save();
    return used;
  }

  function habitStats(h) {
    const series = [];
    let done = 0, total = 0, allTime = 0;
    const wd = [0, 0, 0, 0, 0, 0, 0], wdt = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 83; i >= 0; i--) {
      const d = addDays(new Date(), -i), k = dkey(d);
      const sch = scheduledOn(h, k);
      const st = sch ? statusOn(k, h) : 'off';
      if (sch) {
        total++;
        wdt[d.getDay()]++;
        if (st === 'done' || st === 'shielded') { done++; wd[d.getDay()]++; }
      }
      series.push({ k, st, sch });
    }
    Object.keys(state.log).forEach(k => {
      const v = state.log[k][h.id];
      if (v > 0 && v >= (h.target || 1)) allTime++;
    });
    let best = 0, run = 0;
    for (let i = 400; i >= 0; i--) {
      const k = dkey(addDays(new Date(), -i));
      if (k < (h.createdAt || '2000-01-01')) continue;
      if (!scheduledOn(h, k)) continue;
      const st = statusOn(k, h);
      if (st === 'done' || st === 'shielded') { run++; if (run > best) best = run; }
      else if (st === 'skipped') { /* skip keeps the run alive */ }
      else if (k <= today()) run = 0;
    }
    return {
      series, done, total, rate: total ? done / total : 0, wd, wdt,
      current: streakOf(h), best: Math.max(best, streakOf(h)), allTime
    };
  }

  // هدف أسبوعي اختياري لكل عادة (مثلا 3 مرات في الأسبوع). مفيش هدف = مفيش أي تغيير في الحساب.
  // ده عرض إضافي بس: السلاسل والنسب القديمة ما بتتأثرش.
  function weeklyGoalOf(habit) {
    const g = habit && Number(habit.weeklyGoal);
    return g >= 1 && g <= 7 ? Math.floor(g) : 0;
  }
  function weeklyProgress(habit, offset) {
    const goal = weeklyGoalOf(habit);
    if (!goal) return null;
    const r = weekRange(offset || 0);
    const start = parseKey(r.start);
    let done = 0;
    for (let i = 0; i < 7; i++) {
      const k = dkey(addDays(start, i));
      if (k > today()) break;
      const st = statusOn(k, habit);
      if (st === 'done' || st === 'shielded') done++;
    }
    return { done: done, goal: goal, met: done >= goal };
  }

  function weekRange(offset) {
    // week starts Saturday
    const now = new Date();
    const dow = now.getDay();
    const start = addDays(now, -((dow + 1) % 7) - offset * 7);
    return { start: dkey(start), end: dkey(addDays(start, 6)) };
  }

  function weekStats(offset) {
    const r = weekRange(offset || 0);
    let done = 0, total = 0, perfect = 0, bestDay = null, bestPct = -1;
    for (let i = 0; i < 7; i++) {
      const k = dkey(addDays(parseKey(r.start), i));
      if (k > today()) break;
      const p = dayProgress(k);
      done += p.done; total += p.total;
      if (p.total > 0 && p.done >= p.total) perfect++;
      if (p.total > 0 && p.pct > bestPct) { bestPct = p.pct; bestDay = k; }
    }
    return { ...r, done, total, perfect, bestDay, pct: total ? done / total : 0 };
  }

  function lastWeekSummary() {
    const r = weekRange(1);
    const s = weekStats(1);
    const rows = [];
    state.habits.forEach(h => {
      let d = 0, t = 0;
      for (let i = 0; i < 7; i++) {
        const k = dkey(addDays(parseKey(r.start), i));
        if (!scheduledOn(h, k)) continue;
        t++;
        const stt = statusOn(k, h);
        if (stt === 'done' || stt === 'shielded') d++;
      }
      if (t) rows.push({ id: h.id, name: h.name, icon: h.icon, done: d, total: t, pct: d / t });
    });
    rows.sort((a, b) => b.pct - a.pct || b.done - a.done);
    return {
      start: r.start, end: r.end, done: s.done, total: s.total, pct: s.pct, perfect: s.perfect,
      bestDay: s.bestDay || '',
      bestDayName: s.bestDay ? DAY_NAMES[parseKey(s.bestDay).getDay()] : '',
      top: rows.length ? rows[0] : null,
      weak: rows.length > 1 ? rows[rows.length - 1] : null,
      habitCount: rows.length
    };
  }

  /* ---------------- النسخة الاحتياطية ---------------- */
  const AUTO = 'aadati.auto.';
  const AUTO_KEEP = 4;

  function backupStatus() {
    const p = state.profile;
    const last = p.lastBackup || '';
    const days = last ? diffDays(last, today()) : -1;
    const logDays = Object.keys(state.log).length;
    const auto = p.lastAutoBackup || '';
    const autoDays = auto ? diffDays(auto, today()) : -1;
    // التنبيه بيتكرر كل يوم لو آخر نسخة يدوية عدّت ٧ أيام
    const snoozed = p.backupSnooze ? diffDays(p.backupSnooze, today()) < 1 : false;
    const overdue = logDays >= 2 && (days < 0 ? true : days >= 7);
    return {
      last: last, days: days, never: !last, logDays: logDays,
      auto: auto, autoDays: autoDays,
      overdue: overdue, due: overdue, snoozed: snoozed, show: overdue && !snoozed
    };
  }
  function markBackup() {
    state.profile.lastBackup = today();
    state.profile.backupSnooze = '';
    save();
  }
  function snoozeBackup() {
    state.profile.backupSnooze = today();
    save();
  }

  /* نسخة تلقائية كل أسبوع — جوه التطبيق، بدون ما المستخدم يعمل حاجة */
  function autoBackupTick() {
    try {
      const p = state.profile;
      const key = today();
      const last = p.lastAutoBackup || '';
      if (last && diffDays(last, key) < 7) return null;
      if (!Object.keys(state.log || {}).length && !state.habits.length) return null;
      const payload = JSON.stringify({ at: new Date().toISOString(), date: key, state: stateSnapshot() });
      let keys = Object.keys(localStorage).filter(k => k.indexOf(AUTO) === 0).sort();
      let saved = false;
      for (let i = 0; i < 4 && !saved; i++) {
        try { localStorage.setItem(AUTO + key, payload); saved = true; }
        catch (e) {
          // المساحة ضاقت — شيل الأقدم وجرّب تاني
          if (!keys.length) throw e;
          localStorage.removeItem(keys.shift());
        }
      }
      if (!saved) return null;
      keys = Object.keys(localStorage).filter(k => k.indexOf(AUTO) === 0).sort();
      while (keys.length > AUTO_KEEP) { localStorage.removeItem(keys.shift()); }
      p.lastAutoBackup = key;
      save();
      return { date: key };
    } catch (e) { return null; }
  }

  function autoBackups() {
    const out = [];
    try {
      Object.keys(localStorage).filter(k => k.indexOf(AUTO) === 0).sort().reverse().forEach(k => {
        try {
          const raw = localStorage.getItem(k);
          const o = JSON.parse(raw);
          const st = (o && o.state) || {};
          out.push({
            date: (o && o.date) || k.slice(AUTO.length),
            at: (o && o.at) || '',
            bytes: raw.length,
            size: raw.length < 1048576 ? Math.round(raw.length / 1024) + ' كيلو' : (raw.length / 1048576).toFixed(1) + ' ميجا',
            habits: (st.habits || []).length,
            days: Object.keys(st.log || {}).length
          });
        } catch (e) { /* نسخة تالفة — اتجاهلها */ }
      });
    } catch (e) {}
    return out;
  }

  function restoreAutoBackup(date) {
    try {
      const raw = localStorage.getItem(AUTO + date);
      if (!raw) return false;
      const o = JSON.parse(raw);
      return restoreState((o && o.state) || o);
    } catch (e) { return false; }
  }

  function addHabit(data) {
    const h = {
      id: uid(),
      name: String(data.name || '').trim().slice(0, 60),
      icon: data.icon || '⭐',
      color: data.color || '#1fd0a6',
      type: data.type === 'count' ? 'count' : 'simple',
      target: data.type === 'count' ? clamp(parseInt(data.target, 10) || 1, 1, 999) : 1,
      unit: data.unit || '',
      days: data.days && data.days !== 'all' ? data.days.slice() : 'all',
      difficulty: clamp(parseInt(data.difficulty, 10) || 1, 1, 3),
      reminder: data.reminder || '',
      createdAt: today(),
      archivedAt: null,
      order: state.habits.length
    };
    const wg = parseInt(data.weeklyGoal, 10);
    if (wg >= 1 && wg <= 7) h.weeklyGoal = wg;
    state.habits.push(h);
    save();
    return h;
  }

  function updateHabit(id, data) {
    const h = habitById(id);
    if (!h) return null;
    Object.keys(data).forEach(k => { if (k !== 'id') h[k] = data[k]; });
    if (h.type === 'simple') h.target = 1;
    save();
    return h;
  }

  function deleteHabit(id) {
    state.habits = state.habits.filter(h => h.id !== id);
    Object.keys(state.log).forEach(d => { if (state.log[d][id] !== undefined) delete state.log[d][id]; });
    Object.keys(state.notes || {}).forEach(d => { if (state.notes[d][id] !== undefined) delete state.notes[d][id]; });
    save();
  }

  function archiveHabit(id, on) {
    const h = habitById(id);
    if (!h) return;
    h.archivedAt = on ? today() : null;
    save();
  }

  // نسخة كاملة من العادة (بياناتها + تاريخها + ملاحظاتها) عشان نقدر نرجّعها بعد الحذف أو الأرشفة
  function habitSnapshot(id) {
    const h = habitById(id);
    if (!h) return null;
    const log = {}, notes = {};
    Object.keys(state.log).forEach(d => { if (state.log[d][id] !== undefined) log[d] = state.log[d][id]; });
    Object.keys(state.notes || {}).forEach(d => { if (state.notes[d][id] !== undefined) notes[d] = state.notes[d][id]; });
    return { habit: JSON.parse(JSON.stringify(h)), log, notes };
  }

  function restoreHabit(snap) {
    if (!snap || !snap.habit) return null;
    const h = JSON.parse(JSON.stringify(snap.habit));
    const cur = habitById(h.id);
    if (cur) Object.assign(cur, h);
    else {
      const at = state.habits.findIndex(x => (x.order || 0) > (h.order || 0));
      if (at < 0) state.habits.push(h); else state.habits.splice(at, 0, h);
    }
    Object.keys(snap.log || {}).forEach(d => {
      if (!state.log[d]) state.log[d] = {};
      state.log[d][h.id] = snap.log[d];
    });
    if (!state.notes) state.notes = {};
    Object.keys(snap.notes || {}).forEach(d => {
      if (!state.notes[d]) state.notes[d] = {};
      state.notes[d][h.id] = snap.notes[d];
    });
    save();
    return habitById(h.id);
  }

  function reorder(id, dir) {
    const list = state.habits.slice();
    const i = list.findIndex(h => h.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    const t = list[i]; list[i] = list[j]; list[j] = t;
    list.forEach((h, k) => { h.order = k; });
    state.habits = list;
    save();
  }

  function csvCell(v) {
    const t = String(v == null ? '' : v);
    return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }

  function exportCSV() {
    const rows = [['التاريخ', 'العادة', 'الحالة', 'العدد', 'الهدف', 'الوحدة', 'ملاحظة']];
    const dates = Object.keys(state.log || {}).sort();
    dates.forEach(k => {
      const row = state.log[k] || {};
      Object.keys(row).forEach(hid => {
        const h = habitById(hid);
        if (!h) return;
        const v = row[hid];
        const target = h.target || 1;
        const stt = v === -1 ? 'بعذر' : v === -2 ? 'محمي بدرع' : v >= target ? 'مكتمل' : 'جزئي';
        rows.push([k, h.name, stt, v > 0 ? v : '', target, h.unit || '', noteOn(k, hid)]);
      });
    });
    return '\ufeff' + rows.map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
  }

  function exportJSON() {
    return JSON.stringify({ app: 'aadati', v: 1, exportedAt: new Date().toISOString(), state }, null, 2);
  }

  // نسخة كاملة من الحالة كلها — بتستخدم قبل أي عملية بتستبدل البيانات (استيراد، استعادة، مسح، تجربة)
  function stateSnapshot() {
    return JSON.parse(JSON.stringify(state));
  }

  function restoreState(snap) {
    if (!snap || !Array.isArray(snap.habits)) return false;
    state = merge(blank(), JSON.parse(JSON.stringify(snap)));
    sanitizeHabits();
    save();
    return true;
  }

  function importJSON(text) {
    const parsed = JSON.parse(text);
    const incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || !Array.isArray(incoming.habits)) throw new Error('ملف غير صالح');
    state = merge(blank(), incoming);
    sanitizeHabits();
    save();
    return state;
  }

  /* ---------------- CSV import ---------------- */
  // يفكّ ترميز ملف CSV: UTF-8 (بـ/بدون BOM)، UTF-16، وWindows-1256 (إكسل العربي القديم)
  function decodeCSVBytes(input) {
    const b = input instanceof Uint8Array ? input : new Uint8Array(input || []);
    const dec = enc => { try { return new TextDecoder(enc).decode(b); } catch (e) { return null; } };
    if (b[0] === 0xFF && b[1] === 0xFE) { const t = dec('utf-16le'); if (t != null) return { text: t.replace(/^\ufeff/, ''), encoding: 'utf-16le' }; }
    if (b[0] === 0xFE && b[1] === 0xFF) { const t = dec('utf-16be'); if (t != null) return { text: t.replace(/^\ufeff/, ''), encoding: 'utf-16be' }; }
    const utf8 = dec('utf-8') || '';
    const bad = (utf8.match(/\ufffd/g) || []).length;
    if (!bad) return { text: utf8.replace(/^\ufeff/, ''), encoding: 'utf-8' };
    const win = dec('windows-1256');
    if (win != null) {
      const badWin = (win.match(/\ufffd/g) || []).length;
      const arabic = s => (s.match(/[\u0600-\u06FF]/g) || []).length;
      if (badWin < bad || arabic(win) > arabic(utf8)) {
        return { text: win.replace(/^\ufeff/, ''), encoding: 'windows-1256' };
      }
    }
    return { text: utf8.replace(/^\ufeff/, ''), encoding: 'utf-8' };
  }

  function detectDelim(src) {
    const firstLine = src.split(/\r?\n/)[0] || '';
    let best = ',', bestCount = 0;
    [',', ';', '\t'].forEach(d => {
      let n = 0, inQ = false;
      for (let i = 0; i < firstLine.length; i++) {
        const c = firstLine[i];
        if (c === '"') inQ = !inQ;
        else if (!inQ && c === d) n++;
      }
      if (n > bestCount) { bestCount = n; best = d; }
    });
    return best;
  }

  function parseCSV(text) {
    const src = String(text).replace(/^\ufeff/, '');
    const delim = detectDelim(src);
    const rows = [];
    let row = [], cell = '', inQ = false;
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (inQ) {
        if (c === '"') {
          if (src[i + 1] === '"') { cell += '"'; i++; }
          else inQ = false;
        } else cell += c;
      } else if (c === '"') inQ = true;
      else if (c === delim) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c === '\r') { /* skip */ }
      else cell += c;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(x => String(x).trim() !== ''));
  }

  // تواريخ إكسل بتختلف: ISO، أو 01/12/2026، أو 2026/12/01، وأحيانًا مع وقت
  function normDate(raw) {
    const s = String(raw == null ? '' : raw).trim().split(/[ T]/)[0];
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    let m = s.match(/^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/);
    if (m) return m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]);
    m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);
    if (m) {
      let y = +m[3]; if (y < 100) y += 2000;
      const d = +m[1], mo = +m[2];
      if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return y + '-' + pad(mo) + '-' + pad(d);
    }
    return '';
  }

  function importCSV(text) {
    const rows = parseCSV(text);
    if (!rows.length) throw new Error('الملف فاضي');
    const head = rows[0].map(h => String(h).trim());
    const idx = {
      date: head.findIndex(h => h === 'التاريخ' || /^date$/i.test(h)),
      habit: head.findIndex(h => h === 'العادة' || /^habit$/i.test(h)),
      status: head.findIndex(h => h === 'الحالة' || /^status$/i.test(h)),
      count: head.findIndex(h => h === 'العدد' || /^count$/i.test(h)),
      note: head.findIndex(h => h === 'ملاحظة' || /^note$/i.test(h))
    };
    if (idx.date < 0 || idx.habit < 0) throw new Error('الأعمدة مش متطابقة — لازم يكون فيه عمود التاريخ وعمود العادة');

    const byName = {};
    state.habits.forEach(h => { byName[h.name.trim()] = h; });

    let added = 0, skipped = 0;
    const unknown = {};
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const dk = normDate(r[idx.date]);
      if (!dk) { skipped++; continue; }
      const name = String(r[idx.habit] || '').trim();
      const h = byName[name];
      if (!h) { unknown[name] = (unknown[name] || 0) + 1; skipped++; continue; }
      const status = idx.status >= 0 ? String(r[idx.status] || '').trim() : '';
      const cntRaw = idx.count >= 0 ? String(r[idx.count] || '').trim() : '';
      const cnt = parseInt(cntRaw, 10);
      const target = h.target || 1;
      let val;
      if (status === 'بعذر') val = -1;
      else if (status === 'محمي بدرع') val = -2;
      else if (!isNaN(cnt) && cnt > 0) val = Math.min(cnt, 999);
      else if (status === 'مكتمل') val = target;
      else if (status === 'جزئي') val = Math.max(1, Math.min(target - 1, 1));
      else { skipped++; continue; }
      if (!state.log[dk]) state.log[dk] = {};
      state.log[dk][h.id] = val;
      added++;
      if (idx.note >= 0) {
        const nt = String(r[idx.note] || '').trim().slice(0, 500);
        if (nt) {
          if (!state.notes) state.notes = {};
          if (!state.notes[dk]) state.notes[dk] = {};
          state.notes[dk][h.id] = nt;
        }
      }
    }
    const unlocked = checkBadges();
    save();
    return { added, skipped, unknown: Object.keys(unknown), unlocked };
  }

  /* ---------------- notes ---------------- */
  function noteOn(dateStr, habitId) {
    const r = state.notes && state.notes[dateStr];
    return r && r[habitId] ? r[habitId] : '';
  }

  function setNote(dateStr, habitId, text) {
    text = String(text == null ? '' : text).trim().slice(0, 500);
    if (!state.notes) state.notes = {};
    if (!state.notes[dateStr]) state.notes[dateStr] = {};
    if (!text) delete state.notes[dateStr][habitId];
    else state.notes[dateStr][habitId] = text;
    if (!Object.keys(state.notes[dateStr]).length) delete state.notes[dateStr];
    const unlocked = checkBadges();
    save();
    return { text, unlocked };
  }

  function notesFor(habitId, limit) {
    const out = [];
    const all = state.notes || {};
    Object.keys(all).sort().reverse().forEach(k => {
      const t = all[k][habitId];
      if (t) out.push({ date: k, text: t });
    });
    return out.slice(0, limit || 20);
  }

  function notesCount(habitId) {
    let n = 0; const all = state.notes || {};
    Object.keys(all).forEach(k => { if (all[k][habitId]) n++; });
    return n;
  }

  /* ---------------- تحدي شخصي (self challenge) ---------------- */
  function personalActive() {
    const p = state.personal;
    return p && p.status === 'active' ? p : null;
  }

  function personalProgress(pc) {
    const p = pc || state.personal;
    if (!p) return null;
    const h = habitById(p.habitId);
    const target = h ? (h.target || 1) : 1;
    const startD = parseKey(p.start);
    const tk = today();
    let done = 0, elapsed = 0, doneToday = false;
    for (let i = 0; i < p.days; i++) {
      const k = dkey(addDays(startD, i));
      if (k > tk) break;
      elapsed++;
      const v = countOn(k, p.habitId);
      const ok = v >= target || v === -2;
      if (ok) done++;
      if (k === tk) doneToday = ok;
    }
    return {
      id: p.id, habitId: p.habitId, habitName: p.habitName, icon: p.icon, color: p.color,
      days: p.days, start: p.start, status: p.status, finishedAt: p.finishedAt || '',
      done: Math.min(done, p.days), elapsed: elapsed, left: Math.max(0, p.days - done),
      pct: Math.min(1, done / p.days), doneToday: doneToday, complete: done >= p.days,
      endDate: dkey(addDays(startD, p.days - 1)), expired: tk > dkey(addDays(startD, p.days - 1))
    };
  }

  function personalStart(habitId, days) {
    const h = habitById(habitId);
    if (!h) return { error: 'no-habit' };
    const n = clamp(parseInt(days, 10) || 21, 3, 100);
    state.personal = {
      id: uid(), habitId: h.id, habitName: h.name, icon: h.icon, color: h.color,
      days: n, start: today(), status: 'active', createdAt: new Date().toISOString(), finishedAt: ''
    };
    save();
    return { ok: true, personal: state.personal };
  }

  // returns null when there is no active challenge, else {completed, progress, badges?, level?}
  function personalSync() {
    const p = personalActive();
    if (!p) return null;
    const pr = personalProgress(p);
    if (pr.complete) {
      p.status = 'done';
      p.finishedAt = today();
      state.counters.personalCompleted = (state.counters.personalCompleted || 0) + 1;
      addXp(DATA.PERSONAL_BONUS.xp);
      addCoins(DATA.PERSONAL_BONUS.coins);
      const badges = checkBadges();
      const level = levelInfo(state.xp);
      save();
      return { completed: true, progress: pr, badges: badges, level: level };
    }
    if (pr.expired) {
      p.status = 'failed';
      p.finishedAt = today();
      save();
      return { failed: true, progress: pr };
    }
    return { completed: false, progress: pr };
  }

  function personalCancel() {
    const p = state.personal;
    if (!p || p.status !== 'active') return false;
    p.status = 'cancelled';
    save();
    return true;
  }

  function personalClear() {
    if (!state.personal) return;
    state.personal = null;
    save();
  }

  /* ---------------- تحديات الأصدقاء: نتيجة المنشئ ---------------- */
  function challengeProgress(habitName, start) {
    const h = state.habits.find(x => x.name === String(habitName || '').trim());
    if (!h) return { habit: null, done: 0 };
    let done = 0;
    const s = parseKey(start || today());
    for (let i = 0; i < 400; i++) {
      const k = dkey(addDays(s, i));
      if (k > today()) break;
      const stt = statusOn(k, h);
      if (stt === 'done' || stt === 'shielded') done++;
    }
    return { habit: h, done: done };
  }

  function submitOwnScore(id) {
    const c = (state.challenges.created || []).find(x => x.id === id);
    if (!c) return null;
    const pr = challengeProgress(c.habit, c.start);
    if (!pr.habit) return { done: 0, days: c.days, hasHabit: false, board: 0, badges: [] };
    if (!state.challenges.board[id]) state.challenges.board[id] = [];
    const rows = state.challenges.board[id];
    const name = (state.profile.name || '').trim() || 'أنت';
    let row = rows.find(r => r.me);
    if (!row) { row = { me: true }; rows.push(row); }
    row.name = name;
    row.score = pr.done;
    row.done = pr.done;
    row.days = c.days;
    row.at = Date.now();
    const badges = checkBadges();
    save();
    return { done: pr.done, days: c.days, hasHabit: !!pr.habit, board: rows.length, badges: badges };
  }

  function reset() {
    state = blank();
    save();
  }

  window.Store = {
    KEY, DAY_NAMES, DAY_SHORT, MONTHS,
    get state() { return state; },
    get storageOk() { return storageOk; },
    load, save, blank,
    today, dkey, parseKey, addDays, diffDays, clamp, uid,
    habitById, scheduledOn, countOn, statusOn, dayProgress, streakOf,
    levelInfo, levelStart, computeStats, checkBadges, addXp, addCoins,
    toggle, skip, daySnapshot, restoreSnapshot, useShield, buyShield, autoShield, habitStats, weekStats, weekRange, lastWeekSummary,
    backupStatus, markBackup, snoozeBackup, autoBackupTick, autoBackups, restoreAutoBackup,
    challengeProgress, submitOwnScore,
    weeklyGoalOf, weeklyProgress,
    addHabit, updateHabit, deleteHabit, archiveHabit, habitSnapshot, restoreHabit, reorder,
    noteOn, setNote, notesFor, notesCount,
    seasonInfo, personalActive, personalProgress, personalStart, personalSync, personalCancel, personalClear, logFocus, buyBoost, boostActive,
    exportJSON, exportCSV, importJSON, importCSV, decodeCSVBytes, reset, stateSnapshot, restoreState
  };
})();
