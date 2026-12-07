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
    pendingShare: null,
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
      try { this.syncReminder(); } catch (e) {}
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

    /* مشاركة واردة من تطبيق تاني (share_target في الـ manifest) */
    parseShare() {
      try {
        const q = new URLSearchParams(location.search || '');
        const text = (q.get('text') || '').trim();
        const url = (q.get('url') || '').trim();
        const title = (q.get('title') || '').trim();
        if (!text && !url && !title) return null;
        // ننضّف العنوان عشان إعادة التحميل ما تعيدش نفس المشاركة
        try { history.replaceState(null, '', location.pathname + (location.hash || '')); } catch (e) {}
        return { text: text.slice(0, 1200), url: url.slice(0, 600), title: title.slice(0, 200) };
      } catch (e) { return null; }
    },

    /* ---------------- الإشعارات: مسار واحد ---------------- */
    notifyInfo() {
      const supported = 'Notification' in window;
      const perm = supported ? Notification.permission : 'unsupported';
      return { supported: supported, perm: perm, on: supported && perm === 'granted' };
    },

    /* الطلب الوحيد للإذن — الإعدادات وأول تشغيل بيستخدموا الدالة دي */
    askNotify(opts) {
      const o = opts || {};
      const info = this.notifyInfo();
      if (!info.supported) {
        if (!o.silent) UI.toast('المتصفح ده مش بيدعم الإشعارات. هنبهّتك جوه التطبيق بدل كده.', '', '🔔');
        return Promise.resolve('unsupported');
      }
      if (info.perm === 'granted') {
        this.syncReminder();
        if (!o.silent) UI.toast('الإشعارات مفعّلة ✅', 'good', '🔔');
        return Promise.resolve('granted');
      }
      if (info.perm === 'denied') {
        if (!o.silent) UI.notifyHelp();
        return Promise.resolve('denied');
      }
      return Notification.requestPermission().then(p => {
        if (p === 'granted') {
          UI.toast('تمام، هنبعتلك تذكير في وقته', 'good', '🔔');
          this.syncReminder();
          App.render();
        } else if (p === 'denied' && !o.silent) {
          UI.notifyHelp();
        }
        return p;
      }).catch(() => 'denied');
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
        UI.toast('الإشعارات مش متاحة هنا. هنبهّتك جوه التطبيق بدل كده.', '', '🔔');
      };
      if (!('Notification' in window)) { fire(); return; }
      if (Notification.permission === 'granted') fire();
      else this.askNotify();
    },

    /* صورة التذكير اللي الـ service worker بيقراها والتطبيق مقفول */
    reminderSnapshot() {
      const st = S.state, p = st.profile, key = S.today();
      const live = st.habits.filter(h => !h.archivedAt && S.scheduledOn(h, key));
      const pending = live.filter(h => ['done', 'skipped', 'shielded'].indexOf(S.statusOn(key, h)) === -1);
      const one = pending.length === 1;
      return {
        date: key,
        on: !!p.reminders,
        time: p.reminderTime || '20:00',
        quiet: !!p.quiet,
        quietFrom: p.quietFrom || '23:00',
        quietTo: p.quietTo || '07:00',
        pending: pending.length,
        total: live.length,
        title: 'عاداتي — تذكير',
        body: pending.length
          ? 'فاضل ' + num(pending.length) + (one ? ' عادة' : ' عادات') + ' النهارده' + (pending.length ? ': ' + pending.slice(0, 2).map(h => h.name).join('، ') : '') + '. ابدأ بواحدة 💪'
          : ''
      };
    },

    syncReminder() {
      const self_ = this;
      try {
        if (!('caches' in window)) return;
        const url = new URL('./__reminder', location.href).href;
        const snap = this.reminderSnapshot();
        if (this._snapJson === JSON.stringify(snap)) return;
        caches.open('aadati-meta').then(c => c.match(url)
          .then(r => (r ? r.json().catch(() => null) : null))
          .then(prev => {
            if (prev && prev.lastShown) snap.lastShown = prev.lastShown;
            const json = JSON.stringify(snap);
            if (self_._snapJson === json) return;
            self_._snapJson = json;
            return c.put(url, new Response(json, { headers: { 'Content-Type': 'application/json' } }));
          })).catch(() => {});
      } catch (e) { /* لو فشل مش مشكلة */ }
      // الخلفية الدورية: بتخلّي التذكير اليومي يوصل والتطبيق مقفول (كروم أندرويد بعد التثبيت)
      try {
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then(reg => {
            if (reg.periodicSync && reg.periodicSync.register) {
              reg.periodicSync.register('aadati-daily', { minInterval: 12 * 60 * 60 * 1000 }).catch(() => {});
            }
          }).catch(() => {});
        }
      } catch (e) {}
    },

    // لو الإذن اتغيّر من إعدادات المتصفح، الصفحة تتحدّث لوحدها
    watchNotify() {
      try {
        if (!navigator.permissions || !navigator.permissions.query) return;
        navigator.permissions.query({ name: 'notifications' }).then(st => {
          st.onchange = () => { if (App.route === 'settings') App.render(); };
        }).catch(() => {});
      } catch (e) {}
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

    // نسخة احتياطية تلقائية كل أسبوع (بدون ما المستخدم يعمل حاجة) — قبل الرسم عشان الشاشة تعرضها
    try { S.autoBackupTick(); } catch (e) {}

    App.parseHash();
    App.render();
    App.watchNotify();
    App.syncReminder();

    // مشاركة واردة: تظهر مرة واحدة بعد الرسم
    const incoming = App.parseShare();
    if (incoming) setTimeout(() => UI.incomingShare(incoming), 500);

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
        try { S.autoBackupTick(); } catch (e) {}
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
