/* ============================================================
   عاداتي — التشغيل، التنقل، التنبيهات، التحديثات
   ============================================================ */
(function () {
  const S = window.Store;
  const R = window.R;
  const UI = window.UI;

  const App = {
    route: 'today',
    opts: {},
    filter: 'all',
    pendingChallenge: null,
    lastDay: S.today(),

    go(hash) {
      if (location.hash === hash) { this.render(); return; }
      location.hash = hash;
    },

    applyTheme() {
      const t = S.state.profile.theme || 'dark';
      let theme = t;
      if (t === 'auto') {
        theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      document.documentElement.setAttribute('data-theme', theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'light' ? '#f2f5f1' : '#0a1216');
    },

    render() {
      const st = S.state;
      if (!st.profile.onboarded && this.route !== 'join' && this.route !== 'welcome') {
        this.route = 'welcome';
      }
      const bar = document.getElementById('topbar');
      const view = document.getElementById('view');
      const tabs = document.getElementById('tabs');
      const showChrome = this.route !== 'welcome' && this.route !== 'join';

      bar.style.display = showChrome ? '' : 'none';
      tabs.style.display = showChrome ? '' : 'none';
      if (showChrome) {
        bar.innerHTML = R.topbar();
        const activeTab = ['badges'].indexOf(this.route) !== -1 ? 'stats' : this.route;
        tabs.innerHTML = R.tabs(activeTab);
      }

      let html = '';
      switch (this.route) {
        case 'welcome': html = R.welcome(); break;
        case 'habits': html = R.habits(); break;
        case 'stats': html = R.stats(); break;
        case 'badges': html = R.badges(this.filter); break;
        case 'challenge': html = R.challenge(); break;
        case 'settings': html = R.settings(); break;
        case 'join': html = R.join(this.pendingChallenge, this.joinError); break;
        default: html = R.today(this.opts);
      }
      view.innerHTML = html;
      view.classList.remove('view');
      void view.offsetWidth;
      view.classList.add('view');
      // شارة على أيقونة التطبيق: عدد العادات اللي لسه فاضلة النهارده
      try {
        if (navigator.setAppBadge) {
          const pr = S.dayProgress(S.today());
          const left = Math.max(0, pr.total - pr.done);
          if (pr.total > 0 && left > 0) navigator.setAppBadge(left);
          else navigator.clearAppBadge();
        }
      } catch (e) {}
      this.lastDay = S.today();
      // keep the current day selected when re-rendering today's view
      if (this.route === 'today' && this.opts.date && this.opts.date > S.today()) this.opts.date = S.today();
    },

    parseHash() {
      const raw = (location.hash || '#/today').replace(/^#\/?/, '');
      const [path, query] = raw.split('?');
      const route = (path || 'today').split('/')[0] || 'today';
      const params = new URLSearchParams(query || '');
      this.route = ['today', 'habits', 'stats', 'badges', 'challenge', 'settings', 'welcome', 'join'].indexOf(route) !== -1 ? route : 'today';
      if (this.route === 'join') {
        const d = params.get('d');
        const payload = d ? window.Chal.decode(d) : null;
        if (!payload) { this.pendingChallenge = null; this.joinError = 'اللينك ناقص أو اتغيّر. اطلب من صاحبك يبعته تاني.'; }
        else if (payload.t === 'r') {
          UI.recordResult(payload);
          UI.toast(`وصلت نتيجة ${payload.from}: ${payload.done} من ${payload.days} يوم`, 'gold', '📨');
          this.route = 'challenge';
          location.replace('#/challenge');
        } else if (payload.t === 'c') {
          this.pendingChallenge = payload;
          this.joinError = null;
        } else {
          this.pendingChallenge = null;
          this.joinError = 'نوع اللينك غير معروف.';
        }
      }
    },

    askNotify() {
      if (!('Notification' in window)) {
        UI.toast('المتصفح ده مش بيدعم التنبيهات. هنستخدم تنبيهات جوه التطبيق.', '', '🔔');
        return;
      }
      if (Notification.permission === 'granted') { UI.toast('التنبيهات مفعّلة ✅', 'good', '🔔'); return; }
      if (Notification.permission === 'denied') { UI.toast('التنبيهات مرفوضة من إعدادات المتصفح. فعّلها من إعدادات الموقع.', 'error', '🔔'); return; }
      Notification.requestPermission().then(p => {
        if (p === 'granted') UI.toast('تمام، هنبعتلك تذكير في وقته', 'good', '🔔');
      });
    },

    testNotify() {
      const fire = () => {
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            const n = new Notification('عاداتي — تجربة', { body: 'كده شكل التذكير. هيوصلك في نفس الوقت كل يوم.', icon: './icons/icon-192.png', tag: 'aadati-test' });
            n.onclick = () => { window.focus(); n.close(); };
            UI.toast('اتبعت تنبيه تجريبي', 'good', '🔔');
            return;
          } catch (e) { /* fall through */ }
        }
        UI.toast('التنبيهات مش متاحة هنا. هنبهّتك جوه التطبيق بدل كده.', '', '🔔');
      };
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(fire);
      else fire();
    }
  };

  /* ---------------- reminders ---------------- */
  let lastNotifiedRender = 0;
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  const SNOOZE_MIN = 30;
  function snoozed(seen, k) { return !!seen['z:' + k] && Date.now() < seen['z:' + k]; }
  function snoozeReminder(k) {
    const st = S.state, key = S.today();
    st.notified[key] = st.notified[key] || {};
    delete st.notified[key][k];
    st.notified[key]['z:' + k] = Date.now() + SNOOZE_MIN * 60000;
    S.save();
    UI.toast('تمام، هفكّرك بعد ' + SNOOZE_MIN + ' دقيقة', '', '⏰');
  }

  function notify(title, body, snoozeKey) {
    if ('Notification' in window && Notification.permission === 'granted' && document.visibilityState !== 'visible') {
      try {
        const n = new Notification(title, { body, icon: './icons/icon-192.png', badge: './icons/icon-192.png', tag: 'aadati' });
        n.onclick = () => { window.focus(); n.close(); };
        return;
      } catch (e) { /* fall through */ }
    }
    UI.toast(title + ' — ' + body, '', '🔔', snoozeKey ? { label: 'أجّل ' + num(30) + ' دقيقة', onClick: () => snoozeReminder(snoozeKey) } : undefined);
  }

  function inQuietHours(p, hhmm) {
    if (!p || !p.quiet) return false;
    const from = p.quietFrom || '23:00';
    const to = p.quietTo || '07:00';
    if (from === to) return false;
    return from < to ? (hhmm >= from && hhmm < to) : (hhmm >= from || hhmm < to);
  }

  function checkReminders(force) {
    const st = S.state, p = st.profile;
    if (!p.reminders) return;
    const now = new Date();
    const hhmm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    // ساعات هادية: مفيش تنبيهات، ومنعلّمش حاجة كمقروءة عشان تشتغل بعد الفترة
    if (!force && inQuietHours(p, hhmm)) return;
    const key = S.today();
    st.notified[key] = st.notified[key] || {};
    const seen = st.notified[key];
    let changed = false;

    if (p.reminderTime && hhmm >= p.reminderTime && !seen.__daily && !snoozed(seen, '__daily')) {
      const pending = st.habits.filter(h => !h.archivedAt && S.scheduledOn(h, key) && S.statusOn(key, h) !== 'done' && S.statusOn(key, h) !== 'skipped' && S.statusOn(key, h) !== 'shielded');
      if (pending.length) {
        notify('عاداتي — تذكير', `فاضل ${pending.length} عادة النهارده: ${pending.slice(0, 2).map(h => h.name).join('، ')}`, '__daily');
      }
      seen.__daily = 1; changed = true;
    }

    st.habits.forEach(h => {
      if (!h.reminder || h.archivedAt) return;
      const k = 'h:' + h.id;
      if (seen[k] || snoozed(seen, k)) return;
      if (hhmm < h.reminder) return;
      if (!S.scheduledOn(h, key)) return;
      const stt = S.statusOn(key, h);
      if (stt === 'done' || stt === 'skipped' || stt === 'shielded') return;
      // only remind within 3 hours of the set time, not all day
      const [rh, rm] = h.reminder.split(':').map(Number);
      const mins = (now.getHours() * 60 + now.getMinutes()) - (rh * 60 + rm);
      if (mins > 180) { seen[k] = 1; changed = true; return; }
      notify('وقت ' + h.name, 'دقيقة واحدة وتخلصها. ابدأ دلوقتي 💪', k);
      seen[k] = 1; changed = true;
    });

    // prune old notification records
    const keys = Object.keys(st.notified).sort();
    while (keys.length > 10) { delete st.notified[keys.shift()]; changed = true; }
    if (changed) S.save();
  }

  /* ---------------- boot ---------------- */
  function boot() {
    const bo = document.getElementById('boot');
    if (bo) { bo.style.display = 'none'; bo.remove(); }
    S.load();
    App.applyTheme();
    // اطلب من المتصفح يثبّت التخزين عشان ما يتمسحش لوحده لو الجهاز ضاق
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

    // تحدي شخصي: يقفل التحدي لو مدته خلصت
    try { S.personalSync(); } catch (e) {}

    // first-run shield repair
    const used = S.autoShield();
    if (used.length) {
      setTimeout(() => UI.toast(`درع الحماية حمى سلسلة: ${used[0]} 🛡️`, 'gold'), 900);
    }

    window.addEventListener('hashchange', () => { App.parseHash(); App.render(); });
    App.parseHash();
    App.render();

    // مراجعة الأسبوع: تظهر مرة واحدة أول ما يبدأ أسبوع جديد
    setTimeout(() => {
      try {
        const st = S.state;
        if (!st.profile.onboarded || App.route !== 'today') return;
        const wk = S.weekRange(0).start;
        if (st.profile.lastReview === wk) return;
        const lw = S.lastWeekSummary();
        st.profile.lastReview = wk;
        S.save();
        if (!lw.total) return;
        UI.weekReview(lw);
      } catch (e) { /* لا تعطّل التشغيل */ }
    }, 900);

    // topbar shadow on scroll
    window.addEventListener('scroll', () => {
      const bar = document.getElementById('topbar');
      if (bar) bar.classList.toggle('scrolled', window.scrollY > 6);
    }, { passive: true });

    // reminders
    checkReminders();
    setInterval(checkReminders, 30000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (S.today() !== App.lastDay) App.render();
        checkReminders();
      }
    });

    // install prompt
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      window.__installPrompt = e;
      if (App.route === 'settings') App.render();
    });
    window.addEventListener('appinstalled', () => {
      window.__installPrompt = null;
      UI.toast('اتثبّت التطبيق 🎉', 'good', '📲');
    });

    // service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then(reg => {
          reg.addEventListener('updatefound', () => {
            const sw = reg.installing;
            if (!sw) return;
            sw.addEventListener('statechange', () => {
              if (sw.state === 'installed' && navigator.serviceWorker.controller) {
                UI.toast('فيه نسخة جديدة. اقفل التطبيق وافتحه للتحديث.', '', '🔄');
              }
            });
          });
        }).catch(() => {});
      });
    }

    // keyboard shortcuts for desktop testing/use
    document.addEventListener('keydown', e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === '1') App.go('#/today');
      if (e.key === '2') App.go('#/habits');
      if (e.key === '3') App.go('#/stats');
      if (e.key === '4') App.go('#/challenge');
      if (e.key === '5') App.go('#/settings');
    });
  }

  App.inQuietHours = inQuietHours;
  App.checkReminders = checkReminders;
  window.App = App;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
