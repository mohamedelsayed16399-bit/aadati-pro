/* ============================================================
   عاداتي — التفاعلات (أزرار، نوافذ، أصوات، احتفالات)
   ============================================================ */
(function () {
  const S = window.Store;
  const D = window.DATA;
  const { num, esc } = window.U;

  const UI = {};
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.prototype.slice.call(document.querySelectorAll(sel));

  /* ---------------- sound & haptics ---------------- */
  let actx = null;
  function tone(freq, dur, type, gain) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.value = gain == null ? 0.05 : gain;
      o.connect(g); g.connect(actx.destination);
      const t = actx.currentTime;
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* silent */ }
  }
  UI.sound = function (kind) {
    if (!S.state.profile.sound) return;
    if (kind === 'done') { tone(660, .12, 'sine', .05); setTimeout(() => tone(880, .16, 'sine', .045), 90); }
    else if (kind === 'badge') { tone(880, .12, 'triangle', .05); setTimeout(() => tone(1180, .14, 'triangle', .045), 100); setTimeout(() => tone(1480, .18, 'triangle', .04), 210); }
    else if (kind === 'error') { tone(200, .18, 'sawtooth', .03); }
    else if (kind === 'tap') { tone(520, .07, 'sine', .03); }
  };
  UI.haptic = function (ms) {
    if (!S.state.profile.haptics) return;
    if (navigator.vibrate) { try { navigator.vibrate(ms || 14); } catch (e) {} }
  };

  /* ---------------- toast ---------------- */
  UI.toast = function (msg, kind, icon, action) {
    const root = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.innerHTML = `<span class="tic">${icon || (kind === 'gold' ? '🏅' : kind === 'good' ? '✅' : 'ℹ️')}</span><span class="tx">${esc(msg)}</span>${action ? `<button class="toast-act" type="button">${esc(action.label)}</button>` : ''}`;
    root.appendChild(el);
    while (root.children.length > 2) { root.removeChild(root.firstElementChild); }
    if (action) {
      const btn = el.querySelector('.toast-act');
      if (btn) btn.addEventListener('click', () => { el.remove(); action.onClick(); });
    }
    const life = action ? 5200 : 2400;
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, life);
  };

  /* ---------------- confetti ---------------- */
  UI.confetti = function (strong) {
    const cv = $('#fx');
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#1fd0a6', '#f5c451', '#63a9ff', '#a98bff', '#ff8a65', '#ffffff'];
    const N = strong ? 120 : 70;
    const parts = [];
    for (let i = 0; i < N; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * 120,
        y: innerHeight * 0.32 + (Math.random() - .5) * 60,
        vx: (Math.random() - .5) * 9,
        vy: -Math.random() * 9 - 3,
        w: 4 + Math.random() * 6, h: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
        c: colors[(Math.random() * colors.length) | 0], life: 1
      });
    }
    let t0 = performance.now();
    (function frame(now) {
      const dt = Math.min(32, now - t0) / 16.67; t0 = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      let alive = false;
      parts.forEach(p => {
        p.vy += .28 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.life -= .006 * dt;
        if (p.life > 0 && p.y < innerHeight + 40) {
          alive = true;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  };

  /* ---------------- modal ---------------- */
  UI.modal = function (html, opts) {
    const root = $('#modal-root');
    root.innerHTML = `<div class="modal-back" data-close="1"></div>
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-grab"></div>${html}
      </div>`;
    root.hidden = false;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    if (opts && opts.onOpen) setTimeout(() => opts.onOpen(root), 30);
    const focusable = root.querySelector('input,button,select,textarea');
    if (focusable) { try { focusable.focus({ preventScroll: true }); } catch (e) {} }
  };
  UI.close = function () {
    const root = $('#modal-root');
    root.hidden = true; root.innerHTML = '';
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  };
  UI.firstDoneMoment = function () {
    UI.confetti(true);
    UI.modal(`<h3>أول عادة ✅ سلسلتك بدأت</h3>
      <p class="msub">ده أول يوم في سلسلتك. عايز تفرح حد بيها؟</p>
      <div class="btn-row">
        <button class="btn primary" id="fd-share" style="flex:1">شارك سلسلتك</button>
        <button class="btn" id="fd-chal" style="flex:1">تحدَّ صديق</button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">بعدين</button></div>`, {
      onOpen() {
        document.getElementById('fd-share').addEventListener('click', () => {
          UI.close();
          setTimeout(() => UI.shareImage(() => window.ShareCard.drawWeek(0), 'aadati-week-' + S.today() + '.png', 'سلسلتك بدأت', 'صورة ملخص آخر ' + num(7) + ' أيام — ابعتها لصاحبك على واتساب أو في الستوري.'), 150);
        });
        document.getElementById('fd-chal').addEventListener('click', () => {
          UI.close();
          App.go('#/challenge'); App.render();
          UI.toast('اختار العادة وابعت اللينك لصاحبك', 'good', '🤝');
        });
      }
    });
  };

  UI.dayCompleteMoment = function () {
    const s = S.computeStats();
    UI.confetti(true); UI.sound('badge'); UI.haptic([16, 70, 16]);
    UI.modal(`<h3>يوم كامل 🎉</h3>
      <p class="msub">كل عادات النهارده اتعملت. ده اليوم المثالي رقم ${num(s.perfectDays)} ليك — والسلاسل بتتبني من أيام زي ده.</p>
      <div class="btn-row">
        <button class="btn primary" id="dc-share" style="flex:1">شارك إنجازك</button>
        <button class="btn" id="dc-chal" style="flex:1">تحدَّ صديق</button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">تمام</button></div>`, {
      onOpen() {
        document.getElementById('dc-share').addEventListener('click', () => {
          UI.close();
          setTimeout(() => UI.shareImage(() => window.ShareCard.draw(), 'aadati-' + S.today() + '.png', 'يوم كامل', 'بطاقة يومك الكامل — ابعتها لصاحبك أو في الستوري.'), 150);
        });
        document.getElementById('dc-chal').addEventListener('click', () => {
          UI.close(); App.go('#/challenge'); App.render();
          UI.toast('اختار العادة وابعت اللينك لصاحبك', 'good', '🤝');
        });
      }
    });
  };

  UI.streakMoment = function (days, name) {
    UI.confetti(true); UI.sound('badge'); UI.haptic([16, 60, 16]);
    const line = days >= 365 ? 'سنة كاملة من غير انقطاع — ده مش حظ، ده نظام.' :
      days >= 100 ? 'مية يوم ورا بعض. اللي بيوصل هنا قليل جدًا.' :
      days >= 30 ? 'شهر كامل من غير ما تفوّت يوم.' : 'أسبوع كامل. أول أسبوع هو أصعب أسبوع.';
    UI.modal(`<h3>${num(days)} يوم متتالي 🔥</h3>
      <p class="msub">سلسلة "${esc(name)}" وصلت ${num(days)} يوم. ${line} كمّل، الأيام الصغيرة بتعمل فرق كبير.</p>
      <div class="btn-row">
        <button class="btn primary" id="sm-share" style="flex:1">شارك سلسلتك</button>
        <button class="btn" data-close="1" style="flex:1">تمام</button>
      </div>`, {
      onOpen() {
        const b = document.getElementById('sm-share');
        if (b) b.addEventListener('click', () => {
          UI.close();
          setTimeout(() => UI.shareImage(() => window.ShareCard.drawWeek(0), 'aadati-streak-' + S.today() + '.png', 'سلسلة ' + num(days) + ' يوم', 'صورة ملخص آخر ' + num(7) + ' أيام — ابعتها لصاحبك.'), 150);
        });
      }
    });
  };

  UI.confirm = function (title, msg, okLabel, danger, cb) {
    UI.modal(`<h3>${esc(title)}</h3><p class="msub">${esc(msg)}</p>
      <div class="modal-actions">
        <button class="btn" data-close="1">إلغاء</button>
        <button class="btn ${danger ? 'danger' : 'primary'}" id="cf-ok">${esc(okLabel || 'تأكيد')}</button>
      </div>`);
    $('#cf-ok').addEventListener('click', () => { UI.close(); cb(); });
  };

  function arDate(k) {
    try {
      const p = String(k).split('-').map(Number);
      const d = new Date(p[0], p[1] - 1, p[2]);
      const M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      return d.getDate() + ' ' + M[d.getMonth()];
    } catch (e) { return k; }
  }

  /* ---------------- مشاركة واردة (share_target) ---------------- */
  UI.incomingShare = function (sh) {
    const text = (sh.text || '').trim();
    const url = (sh.url || '').trim();
    const title = (sh.title || '').trim();
    const raw = [title, text, url].filter(Boolean).join('\n');
    if (!raw) return;
    const scope = location.origin + location.pathname.replace(/index\.html$/, '');
    if (url && url.indexOf(scope) === 0 && !text) {
      UI.toast('ده لينك عاداتي نفسه — إنت جوّاه بالفعل 👌', '', '🔗');
      return;
    }
    const firstLine = (text || title || url).split('\n')[0].replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
    const guess = firstLine.slice(0, 60);
    UI.modal(`
      <h3>وارد من المشاركة 📥</h3>
      <p class="msub">وصل عاداتي حاجة من تطبيق تاني. اختار تعمل بيها إيه.</p>
      <div class="field"><label>اللي وصل</label>
        <div class="card-sub" style="background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;max-height:150px;overflow:auto;white-space:pre-wrap;word-break:break-word">${esc(raw.slice(0, 800))}</div>
      </div>
      <button class="btn primary block" id="is-habit">🌱 أضِفه كعادة</button>
      <div class="btn-row" style="margin-top:8px">
        ${url ? `<button class="btn" id="is-open" style="flex:1">🔗 افتح اللينك</button>` : ''}
        <button class="btn" id="is-copy" style="flex:1">📋 انسخ النص</button>
      </div>
      <div class="modal-actions"><button class="btn ghost block" data-close="1">تجاهل</button></div>
    `, {
      onOpen() {
        $('#is-habit').addEventListener('click', () => { UI.close(); UI.habitEditor(null, { name: guess }); });
        $('#is-copy').addEventListener('click', () => {
          if (navigator.clipboard) navigator.clipboard.writeText(raw).then(() => UI.toast('اتنسخ ✅', 'good', '📋')).catch(() => UI.toast('مش قادر أنسخ', 'error'));
          else UI.toast('مش قادر أنسخ', 'error');
        });
        const op = $('#is-open');
        if (op) op.addEventListener('click', () => window.open(url, '_blank'));
      }
    });
  };

  /* ---------------- إشعارات: مساعدة إعادة الإذن ---------------- */
  UI.notifyHelp = function () {
    const info = App.notifyInfo();
    const denied = info.perm === 'denied';
    UI.modal(`
      <h3>${denied ? 'الإشعارات مقفولة من المتصفح' : 'تفعيل الإشعارات'}</h3>
      <p class="msub">${denied
        ? 'المتصفح رفض الإشعارات قبل كده، ولسه مقفولة. افتحها من إعدادات الموقع وبعدين دوس «جرّب تاني».'
        : 'دوس «اسمح» على الطلب اللي هيظهر من المتصفح، وهنبعتلك تذكير في وقته.'}</p>
      <div class="sec-list" style="margin-bottom:12px">
        <div class="sec-item"><span class="si">1️⃣</span><span class="st"><b>دوس على القفل جنب العنوان</b><span>في شريط العنوان فوق.</span></span></div>
        <div class="sec-item"><span class="si">2️⃣</span><span class="st"><b>إعدادات الموقع ← الإشعارات</b><span>اختار «سماح» أو «Allow».</span></span></div>
        <div class="sec-item"><span class="si">3️⃣</span><span class="st"><b>ارجع هنا ودوس «جرّب تاني»</b><span>الحالة هتتغيّر لوحدها لو الإذن اتفتح.</span></span></div>
      </div>
      <button class="btn primary block" id="nh-retry">جرّب تاني</button>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>
    `, {
      onOpen() {
        $('#nh-retry').addEventListener('click', () => {
          const cur = App.notifyInfo();
          if (cur.perm === 'granted') { UI.close(); App.syncReminder(); UI.toast('الإشعارات اتفعّلت ✅', 'good', '🔔'); App.render(); return; }
          if (cur.perm === 'default' && 'Notification' in window) {
            Notification.requestPermission().then(p => {
              if (p === 'granted') { UI.close(); App.syncReminder(); UI.toast('الإشعارات اتفعّلت ✅', 'good', '🔔'); App.render(); }
              else UI.toast('المتصفح لسه رافض. افتحها من إعدادات الموقع زي الخطوات اللي فوق.', 'error', '🔔');
            });
          } else {
            UI.toast('لسه مقفولة من المتصفح. افتحها من إعدادات الموقع الأول.', '', '🔔');
          }
        });
      }
    });
  };

  /* ---------------- النسخ التلقائية ---------------- */
  UI.autoBackups = function () {
    const list = S.autoBackups();
    UI.modal(`
      <h3>النسخ التلقائية 🗂️</h3>
      <p class="msub">عاداتي بيعمل نسخة كاملة لوحده كل أسبوع ويحتفظ بآخر 4 نسخ جوه التطبيق — من غير ما تعمل حاجة.</p>
      ${list.length ? `<div class="sec-list">${list.map(b => `
        <button class="sec-item" data-restore-auto="${b.date}">
          <span class="si">🗂️</span>
          <span class="st"><b>${arDate(b.date)}</b><span>${num(b.habits)} عادة · ${num(b.days)} يوم سجل · ${b.size}</span></span>
          <span class="arrow">›</span>
        </button>`).join('')}</div>`
      : '<p class="msub">لسه مفيش نسخ تلقائية. أول نسخة بتتعمل تلقائيًا بعد أول أسبوع من الاستخدام.</p>'}
      <p class="hintline" style="margin:10px 0 0">النسخ دي جوه المتصفح على نفس الجهاز — بتحميك من الغلط (استيراد غلط أو مسح بالغلط)، لكن مش بتحميك لو الجهاز نفسه ضاع. عشان كده نزّل ملف من «تصدير نسخة احتياطية» كل فترة.</p>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>
    `);
  };

  /* ---------------- habit editor ---------------- */
  UI.habitEditor = function (habit, prefill) {
    const h = habit || prefill || {};
    const isEdit = !!habit;
    const icons = D.ICONS.map(i => `<button type="button" data-hicon="${i}" class="${(h.icon || '⭐') === i ? 'on' : ''}">${i}</button>`).join('');
    const colors = D.COLORS.map(c => `<button type="button" class="swatch ${(h.color || D.COLORS[0]) === c ? 'on' : ''}" data-hcolor="${c}" aria-label="لون"><i style="background:${c}"></i></button>`).join('');
    const dayChips = S.DAY_NAMES.map((d, i) => {
      const on = (!h.days || h.days === 'all') ? true : h.days.indexOf(i) !== -1;
      return `<button type="button" class="chip sm ${on ? 'on' : ''}" data-hday="${i}">${S.DAY_SHORT[i]}</button>`;
    }).join('');
    const isCount = h.type === 'count';
    const diff = h.difficulty || 1;

    UI.modal(`
      <h3>${isEdit ? 'تعديل العادة' : 'عادة جديدة'}</h3>
      <p class="msub">${isEdit ? 'التعديل بيسري من النهارده، وتاريخك القديم بيفضل زي ما هو.' : 'ابدأ صغير: عادة واحدة واضحة أهم من خمس عادات مبهمة.'}</p>
      <div class="field"><label for="h-name">اسم العادة</label>
        <input class="input" id="h-name" maxlength="60" placeholder="مثال: قراءة 10 صفحات" value="${esc(h.name || '')}" /></div>
      <div class="field"><label>الأيقونة</label><div class="iconpick">${icons}</div></div>
      <div class="field"><label>اللون</label><div class="chips" id="h-colors">${colors}</div></div>
      <div class="field"><label>نوع العادة</label>
        <div class="seg" id="h-type">
          <button type="button" data-htype="simple" class="${isCount ? '' : 'on'}">مرة واحدة</button>
          <button type="button" data-htype="count" class="${isCount ? 'on' : ''}">عدّاد</button>
        </div>
        <div class="hintline">العدّاد للعادات اللي بتتكرر (${num(8)} أكواب ماء، ${num(5000)} خطوة...)</div>
      </div>
      <div class="field" id="h-target-wrap" style="${isCount ? '' : 'display:none'}">
        <label for="h-target">الهدف اليومي</label>
        <div style="display:flex;gap:8px">
          <input class="input" id="h-target" type="number" min="1" max="999" inputmode="numeric" value="${h.target || 8}" />
          <input class="input" id="h-unit" placeholder="الوحدة (كوب)" value="${esc(h.unit || '')}" style="max-width:45%" />
        </div>
      </div>
      <div class="field"><label>أيام التكرار</label><div class="chips" id="h-days">${dayChips}</div></div>
      <div class="field"><label>الصعوبة (بتحدد النقاط)</label>
        <div class="seg" id="h-diff">
          <button type="button" data-hdiff="1" class="${diff === 1 ? 'on' : ''}">سهل +${num(D.DIFFICULTY[1].xp)}</button>
          <button type="button" data-hdiff="2" class="${diff === 2 ? 'on' : ''}">متوسط +${num(D.DIFFICULTY[2].xp)}</button>
          <button type="button" data-hdiff="3" class="${diff === 3 ? 'on' : ''}">صعب +${num(D.DIFFICULTY[3].xp)}</button>
        </div>
      </div>
      <div class="field"><label for="h-wg">هدف أسبوعي (اختياري)</label>
        <select class="input" id="h-wg">
          <option value="0">من غير هدف</option>
          ${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}" ${S.weeklyGoalOf(h) === n ? 'selected' : ''}>${n} ${n === 1 ? 'مرة' : 'مرات'} في الأسبوع</option>`).join('')}
        </select>
        <p class="msub" style="margin-top:6px">بيظهر لك تقدّمك في الأسبوع. سلاسلك ونسبك ما بتتغيّرش.</p></div>
      <div class="field"><label for="h-rem">تذكير خاص (اختياري)</label>
        <input class="input" id="h-rem" type="time" value="${h.reminder || ''}" /></div>
      <div class="modal-actions">
        ${isEdit ? '<button class="btn danger" id="h-del">حذف</button>' : '<button class="btn" data-close="1">إلغاء</button>'}
        <button class="btn primary" id="h-save">${isEdit ? 'حفظ' : 'إضافة العادة'}</button>
      </div>
    `, {
      onOpen() {
        const hidden = { icon: h.icon || '⭐', color: h.color || D.COLORS[0], type: isCount ? 'count' : 'simple', diff: diff };
        $('#h-colors').addEventListener('click', e => {
          const b = e.target.closest('[data-hcolor]'); if (!b) return;
          hidden.color = b.dataset.hcolor;
          $$('#h-colors .swatch').forEach(x => x.classList.toggle('on', x === b));
        });
        document.querySelector('.iconpick').addEventListener('click', e => {
          const b = e.target.closest('[data-hicon]'); if (!b) return;
          hidden.icon = b.dataset.hicon;
          $$('.iconpick button').forEach(x => x.classList.toggle('on', x === b));
        });
        $('#h-type').addEventListener('click', e => {
          const b = e.target.closest('[data-htype]'); if (!b) return;
          hidden.type = b.dataset.htype;
          $$('#h-type button').forEach(x => x.classList.toggle('on', x === b));
          $('#h-target-wrap').style.display = hidden.type === 'count' ? '' : 'none';
        });
        $('#h-diff').addEventListener('click', e => {
          const b = e.target.closest('[data-hdiff]'); if (!b) return;
          hidden.diff = +b.dataset.hdiff;
          $$('#h-diff button').forEach(x => x.classList.toggle('on', x === b));
        });
        $('#h-days').addEventListener('click', e => {
          const b = e.target.closest('[data-hday]'); if (!b) return;
          b.classList.toggle('on');
        });
        $('#h-save').addEventListener('click', () => {
          const name = $('#h-name').value.trim();
          if (!name) { UI.toast('اكتب اسم العادة الأول', 'error', '✏️'); $('#h-name').focus(); return; }
          const dayOn = $$('#h-days .chip.on').map(x => +x.dataset.hday);
          if (!dayOn.length) { UI.toast('اختار يوم واحد على الأقل', 'error', '📅'); return; }
          const data = {
            name, icon: hidden.icon, color: hidden.color, type: hidden.type,
            target: hidden.type === 'count' ? S.clamp(parseInt($('#h-target').value, 10) || 1, 1, 999) : 1,
            unit: $('#h-unit') ? $('#h-unit').value.trim().slice(0, 12) : '',
            days: dayOn.length === 7 ? 'all' : dayOn,
            difficulty: hidden.diff,
            weeklyGoal: parseInt($('#h-wg').value, 10) || 0,
            reminder: $('#h-rem').value || ''
          };
          if (isEdit) { S.updateHabit(habit.id, data); UI.toast('تم حفظ التعديلات', 'good'); }
          else {
            S.addHabit(data); UI.toast('اتضافت العادة ✨', 'good', '🌱');
            // إضافة عادة معناها إن المستخدم بدأ — حتى لو جاي من مشاركة واردة
            if (!S.state.profile.onboarded) { S.state.profile.onboarded = true; S.save(); App.go('#/today'); }
          }
          UI.close(); App.render();
        });
        if (isEdit) {
          $('#h-del').addEventListener('click', () => {
            UI.confirm('حذف العادة؟', 'هيتشال تاريخ العادة دي من كل الأيام. الأفضل تستخدم الأرشفة لو مش متأكد.', 'حذف نهائي', true, () => {
              const snap = S.habitSnapshot(habit.id);
              S.deleteHabit(habit.id);
              UI.toast('اتحذفت', 'error', '🗑️', {
                label: 'تراجع',
                onClick: () => {
                  S.restoreHabit(snap); App.render();
                  UI.toast(`رجعت: ${snap.habit.name}`, 'good', '↩️');
                }
              });
              App.render();
            });
          });
        }
      }
    });
  };

  /* ---------------- habit detail ---------------- */
  UI.habitDetail = function (id) {
    const h = S.habitById(id); if (!h) return;
    UI.modal(window.R.habitBody(h) + `<div class="modal-actions">
        <button class="btn" data-close="1">إغلاق</button>
        <button class="btn primary" id="hd-edit">تعديل العادة</button>
      </div>`, {
      onOpen() {
        const b = $('#hd-edit');
        if (b) b.addEventListener('click', () => { UI.close(); UI.habitEditor(h); });
        const saveBtn = $('#nt-save'), box = $('#nt-box');
        if (saveBtn && box) {
          saveBtn.addEventListener('click', () => {
            const res = S.setNote(S.today(), h.id, box.value);
            if (res.text) {
              UI.close(); App.render(); UI.habitDetail(h.id);
              UI.toast('اتحفظت الملاحظة', 'good', '📝');
              (res.unlocked || []).forEach(b => UI.toast('وسام جديد: ' + b.name, 'good', b.icon));
            }
            else { UI.toast('اكتب حاجة الأول', '', '📝'); box.focus(); }
          });
        }
        document.querySelectorAll('[data-ntdel]').forEach(x => {
          x.addEventListener('click', () => {
            S.setNote(x.dataset.ntdel, h.id, '');
            UI.close(); App.render(); UI.habitDetail(h.id);
            UI.toast('اتمسحت الملاحظة', '', '🗑️');
          });
        });
      }
    });
  };

  /* ---------------- quick menu ---------------- */
  UI.focusTimer = function (id) {
    const h = S.habitById(id); if (!h) return;
    const mmss = sec => num(Math.floor(sec / 60)) + ':' + num(String(sec % 60).padStart(2, '0'));
    UI.modal(`<h3>⏱️ جلسة تركيز</h3>
      <p class="msub">${h.icon} ${esc(h.name)} — اختار المدة وسيب الشاشة مفتوحة. في الآخر هيوصلك صوت وتنبيه.</p>
      <div class="btn-row">
        <button class="btn" data-min="15" style="flex:1">${num(15)} دقيقة</button>
        <button class="btn primary" data-min="25" style="flex:1">${num(25)} دقيقة</button>
        <button class="btn" data-min="45" style="flex:1">${num(45)} دقيقة</button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">إلغاء</button></div>`, {
      onOpen() {
        document.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => {
          const mins = +b.dataset.min;
          let left = mins * 60;
          UI.modal(`<h3>⏱️ ${esc(h.name)}</h3>
            <p class="msub">جلسة ${num(mins)} دقيقة. ركّز في حاجة واحدة بس.</p>
            <div id="ft-clock" style="font-size:44px;font-weight:900;text-align:center;letter-spacing:-1px;margin:10px 0 4px">${mmss(left)}</div>
            <div class="hintline" style="text-align:center">سيب الشاشة مفتوحة — لو قفلت التطبيق الجلسة بتتوقف.</div>
            <div class="modal-actions">
              <button class="btn" id="ft-stop" style="flex:1">إيقاف</button>
              <button class="btn primary" id="ft-done" style="flex:1">خلصت</button>
            </div>`, {
            onOpen() {
              const clock = document.getElementById('ft-clock');
              let timer = null;
              const finish = (ok) => {
                if (timer) clearInterval(timer);
                UI.close();
                if (!ok) { UI.toast('اتوقفت الجلسة', '', '⏸️'); return; }
                UI.sound('badge'); UI.haptic([20, 70, 20]);
                const lf = S.logFocus(mins);
                const bdNames = (lf && lf.badges ? lf.badges.map(b => b.name) : []);
                const stt = S.statusOn(S.today(), h);
                const msg = `جلسة ${num(mins)} دقيقة ✓ ${h.name}` + (bdNames.length ? ` · وسم: ${bdNames.join(' · ')}` : '');
                UI.toast(msg, 'gold', '⏱️',
                  stt === 'done' ? undefined : { label: 'علّم العادة', onClick: () => { S.toggle(S.today(), h.id); App.render(); UI.sound('done'); } });
              };
              timer = setInterval(() => {
                if (!document.body.contains(clock)) { clearInterval(timer); return; }
                left--;
                clock.textContent = mmss(Math.max(0, left));
                if (left <= 0) finish(true);
              }, 1000);
              document.getElementById('ft-stop').addEventListener('click', () => finish(false));
              document.getElementById('ft-done').addEventListener('click', () => finish(true));
            }
          });
        }));
      }
    });
  };

  UI.quickMenu = function (id, dateStr) {
    const h = S.habitById(id); if (!h) return;
    const stt = S.statusOn(dateStr, h);
    UI.modal(`
      <h3>${h.icon} ${esc(h.name)}</h3>
      <p class="msub">${esc((!h.days || h.days === 'all') ? 'كل يوم' : h.days.map(d => S.DAY_NAMES[d]).join('، '))} · ${(D.DIFFICULTY[h.difficulty] || D.DIFFICULTY[1]).label}</p>
      <div class="sec-list">
        <button class="sec-item" data-qdetail="1"><span class="si">📊</span><span class="st"><b>تفاصيل العادة</b><span>سلاسلك، نسبتك، وأقوى أيامك</span></span><span class="arrow">›</span></button>
        <button class="sec-item" data-qfocus="1"><span class="si">⏱️</span><span class="st"><b>جلسة تركيز</b><span>مؤقّت ${num(15)} / ${num(25)} / ${num(45)} دقيقة على العادة دي</span></span><span class="arrow">›</span></button>
        <button class="sec-item" data-qedit="1"><span class="si">✏️</span><span class="st"><b>تعديل العادة</b><span>الاسم، الأيام، التذكير، الصعوبة</span></span><span class="arrow">›</span></button>
        <button class="sec-item" data-qskip="1"><span class="si">⏭️</span><span class="st"><b>${stt === 'skipped' ? 'إلغاء التخطي' : 'تخطي اليوم بعذر'}</b><span>السلسلة مش هتتكسر، بس مفيش نقاط</span></span><span class="arrow">›</span></button>
        <button class="sec-item" data-qshield="1"><span class="si">🛡️</span><span class="st"><b>حماية اليوم بدرع</b><span>عندك ${num(S.state.shields)} درع · كل درع بيحمي يوم فايت</span></span><span class="arrow">›</span></button>
        <button class="sec-item" data-qarch="1"><span class="si">📦</span><span class="st"><b>أرشفة العادة</b><span>تختفي من يومك، وتاريخها يفضل محفوظ</span></span><span class="arrow">›</span></button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>
    `, {
      onOpen() {
        const qd = $('[data-qdetail]');
        if (qd) qd.addEventListener('click', () => { UI.close(); UI.habitDetail(id); });
        const qf = $('[data-qfocus]');
        if (qf) qf.addEventListener('click', () => { UI.close(); setTimeout(() => UI.focusTimer(id), 120); });
        $('[data-qedit]').addEventListener('click', () => { UI.close(); UI.habitEditor(h); });
        $('[data-qskip]').addEventListener('click', () => {
          const before = S.daySnapshot(dateStr);
          const undo = () => { S.restoreSnapshot(before); App.render(); UI.toast('اترجع التغيير', '', '↩️'); };
          S.skip(dateStr, id);
          UI.close();
          UI.toast(stt === 'skipped' ? 'اتلغى التخطي' : 'اتخطى اليوم بعذر', '', '⏭️', { label: 'تراجع', onClick: undo });
          App.render();
        });
        $('[data-qshield]').addEventListener('click', () => {
          const before = S.daySnapshot(dateStr);
          const undo = () => { S.restoreSnapshot(before); App.render(); UI.toast('اترجع التغيير ورجع الدرع', '', '↩️'); };
          if (S.useShield(dateStr, id)) {
            UI.close();
            UI.toast('اليوم ده محمي بالدرع', 'good', '🛡️', { label: 'تراجع', onClick: undo });
            App.render();
          } else UI.toast('مفيش دروع كفاية. تقدر تشتري درع من صفحة الإحصائيات.', 'error', '🛡️');
        });
        $('[data-qarch]').addEventListener('click', () => {
          const snap = S.habitSnapshot(id);
          S.archiveHabit(id, true); UI.close();
          UI.toast('اتأرشفت', '', '📦', {
            label: 'تراجع',
            onClick: () => {
              S.restoreHabit(snap); App.render();
              UI.toast('رجعت العادة', 'good', '↩️');
            }
          });
          App.render();
        });
      }
    });
  };

  /* ---------------- badge detail ---------------- */
  UI.badgeDetail = function (id) {
    const b = D.BADGES.find(x => x.id === id); if (!b) return;
    const st = S.state, s = S.computeStats();
    const on = !!st.badges[b.id];
    const val = Math.min(s[b.metric] || 0, b.goal);
    UI.modal(`
      <div style="text-align:center;padding:8px 0 4px">
        <div style="font-size:52px;filter:${on ? 'none' : 'grayscale(1) opacity(.4)'}">${b.icon}</div>
        <h3 style="margin-top:6px">${esc(b.name)}</h3>
        <p class="msub" style="margin-bottom:10px">${esc(b.desc)}</p>
        <div class="mini-bar" style="max-width:220px;margin:0 auto"><i style="width:${on ? 100 : Math.round((val / b.goal) * 100)}%"></i></div>
        <div class="card-sub" style="margin-top:8px">${on ? 'مفتوح في ' + num(st.badges[b.id]) : num(val) + ' من ' + num(b.goal)}</div>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">تمام</button></div>
    `);
  };

  /* ---------------- share helpers ---------------- */
  UI.shareImage = function (makeCanvas, filename, title, sub) {
    let canvas, url;
    try {
      canvas = makeCanvas();
      url = canvas.toDataURL('image/png');
    } catch (e) {
      UI.toast('تعذّر إنشاء الصورة', 'error', '🖼️');
      return;
    }
    UI.modal(`<h3>${esc(title)}</h3>
      <p class="msub">${esc(sub || '')}</p>
      <img src="${url}" alt="${esc(title)}" style="width:100%;max-height:58vh;object-fit:contain;border-radius:18px;border:1px solid var(--line);background:var(--card)" />
      <div class="btn-row" style="margin-top:14px">
        <button class="btn primary" id="si-share" style="flex:1">📤 مشاركة</button>
        <button class="btn" id="si-dl" style="flex:1">⬇️ تحميل</button>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <button class="btn ghost" id="si-link" style="flex:1">🔗 نسخ لينك التطبيق</button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>`, {
      onOpen() {
        const dl = document.getElementById('si-dl');
        const doDownload = () => {
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a); a.click(); a.remove();
          UI.toast('اتحمّلت الصورة', 'good', '🖼️');
        };
        dl.addEventListener('click', doDownload);
        const appLink = window.Chal && window.Chal.base ? window.Chal.base() : location.origin + location.pathname;
        const copyLink = () => {
          if (navigator.clipboard) navigator.clipboard.writeText(appLink).then(() => UI.toast('اتنسخ لينك التطبيق ✅', 'good', '🔗')).catch(() => UI.toast('مش قادر أنسخ، اللينك: ' + appLink, 'error'));
          else UI.toast('اللينك: ' + appLink, 'good', '🔗');
        };
        document.getElementById('si-link').addEventListener('click', copyLink);
        document.getElementById('si-share').addEventListener('click', async () => {
          try {
            const blob = await window.ShareCard.toBlob(canvas);
            const file = new File([blob], filename, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              /* اللينك جوّه نص المشاركة — الصورة لوحدها مش بتوصّل حد للتطبيق */
              await navigator.share({ files: [file], text: 'تقدّمي في تطبيق عاداتي\n' + appLink });
            } else { doDownload(); copyLink(); }
          } catch (e) { doDownload(); copyLink(); }
        });
      }
    });
  };

  function shareOrCopy(text, title) {
    if (navigator.share) {
      navigator.share({ title: title || 'عاداتي', text }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => UI.toast('اتنسخ ✅', 'good', '📋')).catch(() => UI.toast('مش قادر أنسخ، اختار النص يدوي', 'error'));
    }
  }
  UI.shareModal = function (title, text, link) {
    UI.modal(`
      <h3>${esc(title)}</h3>
      <p class="msub">ابعت اللينك ده لصاحبك. أول ما يفتحه، التطبيق بيعرض التحدي ويقدر يقبله.</p>
      <div class="field"><label>اللينك</label>
        <input class="input" id="sh-link" readonly value="${esc(link)}" /></div>
      <div class="btn-row">
        <button class="btn primary" id="sh-wa" style="flex:1">واتساب</button>
        <button class="btn" id="sh-copy" style="flex:1">نسخ</button>
      </div>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>
    `, {
      onOpen() {
        $('#sh-wa').addEventListener('click', () => window.open(window.Chal.waLink(text + '\n' + link), '_blank'));
        $('#sh-copy').addEventListener('click', () => {
          const inp = $('#sh-link'); inp.select();
          if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => UI.toast('اتنسخ ✅', 'good', '📋')).catch(() => {});
          else { try { document.execCommand('copy'); UI.toast('اتنسخ ✅', 'good', '📋'); } catch (e) {} }
        });
      }
    });
  };

  /* ---------------- تقويم الشهر (لتسجيل يوم فايت) ---------------- */
  let calOffset = 0;
  UI.calendar = function (offset) {
    if (offset === undefined) offset = calOffset;
    calOffset = offset;
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const year = first.getFullYear(), month = first.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const lead = (first.getDay() + 1) % 7; // الأسبوع يبدأ السبت
    const todayK = S.today();
    const order = [6, 0, 1, 2, 3, 4, 5];
    const head = order.map(i => `<div style="text-align:center;font-size:10.5px;color:var(--muted);font-weight:700">${S.DAY_SHORT[i]}</div>`).join('');
    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<div></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const k = S.dkey(new Date(year, month, d));
      const future = k > todayK;
      const pr = S.dayProgress(k);
      const full = pr.total > 0 && pr.done >= pr.total;
      const part = !full && pr.done > 0;
      const bg = future ? 'transparent' : full ? 'var(--brand)' : part ? 'var(--brand-soft)' : 'var(--card-3)';
      const fg = full ? '#03231c' : future ? 'var(--muted)' : 'var(--text)';
      cells += `<button ${future ? 'disabled' : ''} data-cal-day="${k}" aria-label="${num(d)}" style="height:36px;border-radius:10px;border:1px solid ${k === todayK ? 'var(--brand)' : 'transparent'};background:${bg};color:${fg};font-weight:800;font-size:12.5px;display:grid;place-items:center;opacity:${future ? 0.35 : 1}">${num(d)}</button>`;
    }
    UI.modal(`<h3>📅 ${S.MONTHS[month]} ${num(year)}</h3>
      <p class="msub">دوس على أي يوم فات لتسجّل عادة نسيتها — النقاط والسلسلة بتتحسب على اليوم ده.</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 10px">
        <button class="btn sm" data-cal-nav="-1">‹ السابق</button>
        <button class="btn sm" data-cal-nav="1" ${offset >= 0 ? 'disabled' : ''}>التالي ›</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:6px">${head}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">${cells}</div>
      <div class="modal-actions"><button class="btn block" data-close="1">تمام</button></div>`);
  };

  /* ---------------- مراجعة الأسبوع اللي فات ---------------- */
  UI.weekReview = function (lw) {
    lw = lw || S.lastWeekSummary();
    const dayTxt = k => { const p = S.parseKey(k); return p.getDate() + '/' + (p.getMonth() + 1); };
    const p = Math.round(lw.pct * 100);
    const verdict = lw.pct >= 0.8 ? 'أسبوع قوي 👏 كمّل بنفس الإيقاع.'
      : lw.pct >= 0.5 ? 'أسبوع كويس. عادة واحدة بس لو ثبّتّها الأسبوع ده، هتفرق كتير.'
      : 'أسبوع خفيف، وده عادي. الأسبوع الجديد فرصة تبدأ بعادة واحدة صغيرة.';
    const line = r => r ? `${r.icon} ${esc(r.name)} — ${num(Math.round(r.pct * 100))}%` : 'لسه مفيش بيانات كفاية';
    UI.modal(`<h3>مراجعة الأسبوع اللي فات</h3>
      <p class="msub">${dayTxt(lw.start)} → ${dayTxt(lw.end)} · ${num(lw.habitCount)} ${lw.habitCount === 1 ? 'عادة' : 'عادات'}</p>
      <div style="text-align:center;margin:10px 0 12px">
        <div style="font-size:34px;font-weight:900;line-height:1">${num(p)}%</div>
        <div class="card-sub">${num(lw.done)} من ${num(lw.total)} إنجاز</div>
      </div>
      <div class="mini-bar" style="margin-bottom:14px"><i style="width:${Math.max(2, p)}%"></i></div>
      <div class="sec-list">
        <div class="sec-item"><span class="si">☀️</span><span class="st"><b>${num(lw.perfect)} ${lw.perfect === 1 ? 'يوم مثالي' : 'أيام كاملة'}</b><span>أفضل يوم: ${esc(lw.bestDayName || '—')}</span></span></div>
        <div class="sec-item"><span class="si">🏆</span><span class="st"><b>أقوى عادة</b><span>${line(lw.top)}</span></span></div>
        <div class="sec-item"><span class="si">🎯</span><span class="st"><b>محتاجة تركيز</b><span>${line(lw.weak)}</span></span></div>
      </div>
      <p class="msub" style="margin-top:12px">${esc(verdict)}</p>
      <div class="modal-actions">
        <button class="btn" data-act="share-week">📸 صورة الأسبوع</button>
        <button class="btn primary" data-close="1">يلا نبدأ الأسبوع</button>
      </div>`);
  };

  /* ---------------- sync code (رمز مزامنة بيد المستخدم) ---------------- */
  UI.syncExport = function () {
    let code;
    try { code = 'AADATI1.' + window.Chal.encode({ t: 'sync', v: 1, d: JSON.parse(S.exportJSON()) }); }
    catch (e) { UI.toast('تعذّر إنشاء الرمز', 'error', '🔑'); return; }
    UI.modal(`
      <h3>رمز المزامنة 🔑</h3>
      <p class="msub">انسخ الرمز ده واحتفظ بيه. على الجهاز التاني افتح «استعادة من رمز» والصقه، وهترجع بياناتك زي ما هي. الرمز فيه كل بياناتك — ما تبعتهوش لحد.</p>
      <div class="field"><label>الرمز</label>
        <textarea class="input" id="sync-code" readonly rows="4" style="word-break:break-all">${esc(code)}</textarea></div>
      <div class="btn-row"><button class="btn primary" id="sync-copy" style="flex:1">نسخ الرمز</button></div>
      <div class="modal-actions"><button class="btn block" data-close="1">إغلاق</button></div>
    `, {
      onOpen() {
        $('#sync-copy').addEventListener('click', () => {
          const inp = $('#sync-code'); inp.select();
          if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => UI.toast('اتنسخ ✅', 'good', '📋')).catch(() => {});
          else { try { document.execCommand('copy'); UI.toast('اتنسخ ✅', 'good', '📋'); } catch (e) {} }
        });
      }
    });
  };

  UI.syncImport = function () {
    UI.modal(`
      <h3>استعادة من رمز 🔓</h3>
      <p class="msub">الصق رمز المزامنة اللي نسخته من جهازك التاني. الاستعادة هتستبدل البيانات الحالية.</p>
      <div class="field"><label>الرمز</label>
        <textarea class="input" id="sync-in" rows="4" placeholder="AADATI1.…"></textarea></div>
      <div class="btn-row"><button class="btn primary" id="sync-go" style="flex:1">استعادة البيانات</button></div>
      <div class="modal-actions"><button class="btn block" data-close="1">إلغاء</button></div>
    `, {
      onOpen() {
        $('#sync-go').addEventListener('click', () => {
          const raw = ($('#sync-in').value || '').trim().replace(/^AADATI1\./, '');
          const payload = window.Chal.decode(raw);
          if (!payload || payload.t !== 'sync' || !payload.d) { UI.toast('الرمز مش صالح', 'error', '🔓'); return; }
          const snap = S.stateSnapshot();
          try {
            S.importJSON(JSON.stringify(payload.d));
            UI.close();
            UI.toast('اترجعت بياناتك ✅', 'good', '🔓', {
              label: 'تراجع',
              onClick: () => {
                S.restoreState(snap); App.go('#/today'); App.render();
                UI.toast('رجعت بياناتك اللي قبل الاستعادة', 'good', '↩️');
              }
            });
            App.render();
          } catch (e) { UI.toast('الرمز مش صالح', 'error', '🔓'); }
        });
      }
    });
  };

  /* ---------------- export / import ---------------- */
  /* ---------------- تحدي شخصي (self challenge) ---------------- */
  UI.personalStart = function () {
    const habits = S.state.habits.filter(h => !h.archivedAt);
    if (!habits.length) { UI.toast('أضف عادة الأول وبعدها ابدأ التحدي', '', '🌱'); return; }
    const chips = habits.map(h => `<button type="button" class="chip" data-pc-habit="${h.id}">${h.icon} ${esc(h.name)}</button>`).join('');
    const durs = [7, 21, 30, 66].map(d => `<button type="button" class="${d === 21 ? 'on' : ''}" data-pc-days="${d}">${num(d)} يوم</button>`).join('');
    UI.modal(`<h3>تحدي شخصي 🎯</h3>
      <p class="msub">اختار عادة واحدة والتزم بيها كل يوم لحد آخر يوم في المدة. الدرع بيحمي يوم فايت في التحدي كمان.</p>
      <div class="field"><label>العادة</label><div class="chips" id="pc-habits">${chips}</div></div>
      <div class="field" style="margin-bottom:0"><label>المدة</label><div class="seg" id="pc-days">${durs}</div></div>
      <div class="modal-actions">
        <button class="btn" data-close="1">إلغاء</button>
        <button class="btn primary" id="pc-go">ابدأ التحدي</button>
      </div>`);
    const root = $('#modal-root');
    let habitId = habits[0].id, days = 21;
    root.querySelectorAll('[data-pc-habit]').forEach(b => b.classList.toggle('on', b.dataset.pcHabit === habitId));
    root.querySelectorAll('[data-pc-habit]').forEach(b => b.addEventListener('click', () => {
      habitId = b.dataset.pcHabit;
      root.querySelectorAll('[data-pc-habit]').forEach(x => x.classList.toggle('on', x === b));
    }));
    root.querySelectorAll('[data-pc-days]').forEach(b => b.addEventListener('click', () => {
      days = +b.dataset.pcDays;
      root.querySelectorAll('[data-pc-days]').forEach(x => x.classList.toggle('on', x === b));
    }));
    $('#pc-go').addEventListener('click', () => {
      const r = S.personalStart(habitId, days);
      UI.close();
      if (r.ok) { UI.sound('badge'); UI.haptic(20); UI.toast('التحدي بدأ — النهارده يومك الأول 🎯', 'good', '🎯'); }
      App.render();
    });
  };

  UI.personalCheck = function () {
    const pc = S.personalActive();
    if (!pc) return;
    const h = S.habitById(pc.habitId);
    if (h) {
      const target = h.target || 1;
      for (let i = 0; i < target; i++) {
        const stt = S.statusOn(S.today(), h);
        if (stt === 'done' || stt === 'shielded') break;
        S.toggle(S.today(), h.id);
      }
    }
    const res = S.personalSync();
    if (res && res.completed) {
      UI.confetti(true); UI.sound('badge');
      UI.toast(`خلصت التحدي الشخصي! +${num(D.PERSONAL_BONUS.xp)} نقطة و +${num(D.PERSONAL_BONUS.coins)} عملة`, 'gold', '🎯');
      if (res.badges && res.badges.length) res.badges.forEach((b, i) => setTimeout(() => UI.toast(`وسم جديد: ${b.name}`, 'gold', b.icon), 300 * (i + 1)));
    } else if (res && res.failed) {
      UI.toast('التحدي انتهى — ابدأ واحد جديد', '', '⏳');
    } else {
      UI.sound('done'); UI.haptic(18);
      UI.toast('اتحسب النهارده في التحدي ✅', 'good', '🎯');
    }
    App.render();
  };

  UI.exportFile = function () {
    const data = S.exportJSON();
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'aadati-backup-' + S.today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    S.markBackup();
    App.render();
    UI.toast('اتعملت النسخة الاحتياطية', 'good', '💾');
  };

  UI.exportCSVFile = function () {
    const csv = S.exportCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'aadati-history-' + S.today() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    UI.toast('اتصدّر ملف CSV', 'good', '📄');
  };

  UI.importCSVFile = function () {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.csv,text/csv';
    inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0];
      inp.remove();
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const buf = new Uint8Array(fr.result);
          const decoded = S.decodeCSVBytes(buf);
          const res = S.importCSV(decoded.text);
          App.render();
          const encName = decoded.encoding === 'windows-1256' ? 'Windows-1256 (إكسل عربي قديم)'
            : decoded.encoding === 'utf-16le' || decoded.encoding === 'utf-16be' ? 'UTF-16' : 'UTF-8';
          UI.modal(`<h3>تم استيراد السجل</h3>
            <p class="msub">اتضاف ${num(res.added)} صف لسجلك${res.skipped ? ' · اتجاهل ' + num(res.skipped) + ' صف' : ''}.</p>
            ${res.unknown.length ? `<p class="msub">عادات مش موجودة في التطبيق (اتجاهلت): ${res.unknown.slice(0, 5).map(esc).join('، ')}</p>` : ''}
            <p class="msub">ترميز الملف: ${encName}.</p>
            <p class="msub">الملف بيضيف السجل بس — النقاط والمستوى مش بيتحسبوا من جديد.</p>
            <div class="modal-actions"><button class="btn block" data-close="1">تمام</button></div>`);
        } catch (e) {
          UI.toast(e.message || 'الملف مش صالح', 'error', '⚠️');
        }
      };
      fr.readAsArrayBuffer(f);
    });
    inp.click();
  };

  UI.importFile = function () {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        const snap = S.stateSnapshot();
        try {
          S.importJSON(String(fr.result));
          if (S.state.habits.length) { S.state.profile.onboarded = true; S.save(); }
          UI.toast('تم استرجاع البيانات ✅', 'good', '📥', {
            label: 'تراجع',
            onClick: () => {
              S.restoreState(snap); App.go('#/today'); App.render();
              UI.toast('رجعت بياناتك اللي قبل الاستيراد', 'good', '↩️');
            }
          });
          App.go('#/today');
          App.render();
        } catch (e) { UI.toast('الملف مش صالح', 'error', '⚠️'); }
      };
      fr.readAsText(f);
    });
    inp.click();
  };

  /* ---------------- demo data ---------------- */
  UI.seedDemo = function (undoSnap) {
    S.reset();
    const names = [
      { name: 'شرب 8 أكواب ماء', icon: '💧', color: '#4fc3f7', type: 'count', target: 8, unit: 'كوب', difficulty: 1 },
      { name: 'قراءة 10 صفحات', icon: '📖', color: '#63a9ff', difficulty: 2 },
      { name: 'رياضة 20 دقيقة', icon: '🏃', color: '#ff8a65', difficulty: 2 },
      { name: 'أذكار الصباح', icon: '📿', color: '#a98bff', difficulty: 1 },
      { name: 'نوم قبل 12', icon: '🌙', color: '#7986cb', difficulty: 2 }
    ];
    names.forEach(n => S.addHabit(n));
    const st = S.state;
    const back = S.dkey(S.addDays(new Date(), -25));
    st.habits.forEach(h => { h.createdAt = back; });
    st.profile.name = st.profile.name || 'محمد';
    st.profile.onboarded = true;
    // 24 days of history with a realistic pattern
    for (let i = 24; i >= 0; i--) {
      const d = S.dkey(S.addDays(new Date(), -i));
      const luck = Math.random();
      const rate = i > 18 ? 0.45 : i > 10 ? 0.7 : 0.85;
      st.habits.forEach(h => {
        if (!S.scheduledOn(h, d)) return;
        if (Math.random() < rate) {
          if (!st.log[d]) st.log[d] = {};
          st.log[d][h.id] = h.target || 1;
        }
      });
      if (st.log[d] && luck > .6) {
        st.log[d].__demo = 1; delete st.log[d].__demo;
      }
    }
    // make the last three days perfect so the demo shows a full streak
    for (let i = 0; i < 3; i++) {
      const d = S.dkey(S.addDays(new Date(), -i));
      if (!st.log[d]) st.log[d] = {};
      st.habits.forEach(h => { if (S.scheduledOn(h, d)) st.log[d][h.id] = h.target || 1; });
      st.bonuses[d] = true;
    }
    // xp/coins roughly matching
    let done = 0;
    Object.keys(st.log).forEach(k => Object.keys(st.log[k]).forEach(id => {
      const h = S.habitById(id); if (h && st.log[k][id] >= (h.target || 1)) done++;
    }));
    st.xp = done * 18; st.coins = done * 5; st.coinsEarned = st.coins; st.shields = 1;
    st.bestStreak = 12;
    S.checkBadges();
    S.save();
    if (undoSnap) {
      UI.toast('اتحمّلت بيانات تجريبية', 'good', '🧪', {
        label: 'تراجع',
        onClick: () => {
          S.restoreState(undoSnap); App.go('#/today'); App.render();
          UI.toast('رجعت بياناتك اللي قبل التجربة', 'good', '↩️');
        }
      });
    } else {
      UI.toast('اتحمّلت بيانات تجريبية', 'good', '🧪');
    }
    App.go('#/today');
    App.render();
  };

  /* ---------------- challenge actions ---------------- */
  let pendingDays = 7;
  UI.challengeById = function (id) {
    return (S.state.challenges.created || []).find(c => c.id === id) ||
      (S.state.challenges.joined || []).find(c => c.id === id);
  };
  UI.shareChallenge = function (id) {
    const c = UI.challengeById(id); if (!c) return;
    const payload = window.Chal.challengePayload(c);
    const link = window.Chal.link(payload);
    const text = `تحدّي «${c.habit}» لمدة ${c.days} يوم من ${S.state.profile.name || 'صديقك'} 💪\nافتح اللينك وسجّل كل يوم:`;
    UI.shareModal('ابعت التحدي', text, link);
  };
  UI.sendResult = function (id) {
    const j = (S.state.challenges.joined || []).find(x => x.id === id);
    if (!j) { UI.toast('التحدي مش موجود', 'error'); return; }
    const h = S.state.habits.find(x => x.id === j.habitId);
    if (!h) { UI.toast('العادة المرتبطة اتشالت', 'error'); return; }
    let done = 0;
    for (let i = 0; i < 400; i++) {
      const k = S.dkey(S.addDays(S.parseKey(j.start), i));
      if (k > S.today()) break;
      const stt = S.statusOn(k, h);
      if (stt === 'done' || stt === 'shielded') done++;
    }
    const score = done * 10;
    const payload = window.Chal.resultPayload({ id: j.id, from: S.state.profile.name || 'صديق', habit: j.habit, score, done, days: j.days });
    const link = window.Chal.link(payload);
    const text = `نتيجتي في تحدي «${j.habit}»: ${done} من ${j.days} يوم (${score} نقطة) 🥊\nافتح اللينك عندك عشان تتسجل في لوحة المتصدرين:`;
    UI.shareModal('ابعت نتيجتك', text, link);
  };
  UI.recordResult = function (p) {
    const st = S.state;
    if (!st.challenges.board[p.id]) st.challenges.board[p.id] = [];
    const rows = st.challenges.board[p.id];
    const existing = rows.find(r => r.name === p.from && r.at === p.at);
    if (!existing) rows.push({ name: p.from, score: p.score, done: p.done, days: p.days, at: p.at, me: false });
    // make sure the challenge itself exists so the board can render
    const known = (st.challenges.created || []).find(c => c.id === p.id);
    if (!known) {
      st.challenges.created.push({ id: p.id, habit: p.habit, icon: '🤝', days: p.days, start: S.today(), imported: true, createdAt: Date.now() });
    }
    S.save();
  };

  /* ---------------- accept challenge ---------------- */
  UI.acceptChallenge = function (p) {
    const st = S.state;
    if ((st.challenges.joined || []).some(j => j.id === p.id)) { App.go('#/today'); return; }
    const h = S.addHabit({
      name: p.habit, icon: p.icon || '🥊', color: '#a98bff',
      difficulty: 2, days: 'all', type: 'simple'
    });
    st.challenges.joined.push({ id: p.id, habitId: h.id, from: p.from, habit: p.habit, icon: p.icon || '🥊', days: p.days, start: p.start, joinedAt: Date.now() });
    st.profile.onboarded = true;
    S.checkBadges();
    S.save();
    UI.toast('قبلت التحدي 💪 سجّل النهارده', 'good', '🥊');
    UI.confetti();
    App.go('#/today');
    App.render();
  };

  /* ---------------- welcome ---------------- */
  let pickedTpl = [];
  UI.finishWelcome = function (skip) {
    const st = S.state;
    const nameEl = $('#w-name');
    st.profile.name = (nameEl ? nameEl.value.trim().slice(0, 30) : '') || st.profile.name;
    const t = $('#w-time');
    if (t && t.value) st.profile.reminderTime = t.value;
    if (!skip) {
      pickedTpl.forEach(i => {
        const tp = D.TEMPLATES[i];
        S.addHabit({ name: tp.name, icon: tp.icon, color: tp.color, type: tp.type, target: tp.target, unit: tp.unit, difficulty: tp.difficulty });
      });
    }
    st.profile.onboarded = true;
    S.save();
    UI.toast('أهلًا بيك 🌱', 'good', '🎉');
    App.go('#/today');
    App.render();
    if (S.state.profile.reminders && 'Notification' in window && Notification.permission === 'default') {
      setTimeout(() => App.askNotify({ silent: true }), 700);
    }
  };

  /* ---------------- global events ---------------- */
  document.addEventListener('click', function (e) {
    const t = e.target;
    const closest = sel => t.closest(sel);

    if (closest('[data-close]')) { UI.close(); return; }

    const nav = closest('[data-nav]');
    if (nav) { App.go(nav.dataset.nav); return; }

    const runCheck = (date, id) => {
      const hadAnyDone = Object.keys(S.state.log || {}).some(k => Object.values(S.state.log[k] || {}).some(v => v > 0));
      const before = S.daySnapshot(date);
      const undo = () => { S.restoreSnapshot(before); App.render(); UI.toast('اترجع التغيير', '', '↩️'); };
      const res = S.toggle(date, id);
      if (res.type === 'done' || res.type === 'partial') {
        UI.sound('done'); UI.haptic(18);
        UI.toast(
          res.type === 'partial' ? `${num(res.count)} / ${num(res.target)} — كمّل` : `اتسجّلت: ${res.habit.name}`,
          res.type === 'partial' ? '' : 'good',
          res.type === 'partial' ? '💧' : '✅',
          { label: 'تراجع', onClick: undo }
        );
      } else if (res.type === 'undone') {
        UI.sound('tap');
        UI.toast(`اتشالت: ${res.habit.name}`, '', '↩️', { label: 'تراجع', onClick: undo });
      }
      if (res.type === 'done' && !hadAnyDone && !S.state.profile.firstDoneAt) {
        S.state.profile.firstDoneAt = date; S.save();
        setTimeout(() => UI.firstDoneMoment(), 950);
      }
      if (res.perfect) {
        if (date === S.today()) { setTimeout(() => UI.dayCompleteMoment(), 650); }
        else { UI.confetti(true); UI.sound('badge'); UI.toast('يوم كامل! كل العادات اتعملت 🎉', 'gold', '☀️'); }
      }
      if (res.leveled) { UI.toast(`وصلت للمستوى ${num(res.level)} — ${res.level.title}`, 'gold', '⭐'); UI.confetti(true); }
      if (res.badges && res.badges.length) {
        const names = res.badges.map(b => b.name);
        const one = names.length === 1;
        setTimeout(() => {
          UI.toast(one ? `وسم جديد: ${names[0]}` : `أوسمة جديدة: ${names.join(' · ')}`, 'gold', res.badges[0].icon);
          UI.sound('badge');
        }, 220);
      }
      if (res.personal && res.personal.completed) {
        UI.confetti(true); UI.sound('badge');
        UI.toast(`خلصت التحدي الشخصي! +${num(D.PERSONAL_BONUS.xp)} نقطة`, 'gold', '🎯');
      } else if (res.personal && res.personal.failed) {
        UI.toast('التحدي الشخصي انتهى — ابدأ واحد جديد', '', '⏳');
      }
      if (!res.perfect && res.type === 'done' && [7, 30, 100, 365].indexOf(res.streak) !== -1) {
        setTimeout(() => UI.streakMoment(res.streak, res.habit.name), 700);
      }
      App.render();
    };

    const check = closest('[data-check]');
    if (check) { runCheck(check.dataset.date, check.dataset.check); return; }

    // الضغط على كارت العادة نفسه بيعلّم عليها (أسهل من استهداف المربع الصغير)
    const cardTap = closest('[data-habit]');
    if (cardTap && !closest('button') && !closest('a')) {
      runCheck(cardTap.dataset.date || App.opts.date || S.today(), cardTap.dataset.habit);
      return;
    }

    const calNav = closest('[data-cal-nav]');
    if (calNav) { UI.calendar(calOffset + Number(calNav.dataset.calNav)); return; }

    const calDay = closest('[data-cal-day]');
    if (calDay) {
      UI.close();
      App.opts.date = calDay.dataset.calDay;
      App.render();
      return;
    }

    const day = closest('[data-day]');
    if (day) { App.opts.date = day.dataset.day; App.render(); return; }

    const menu = closest('[data-menu]');
    if (menu) { UI.quickMenu(menu.dataset.menu, App.opts.date || S.today()); return; }

    const detail = closest('[data-detail]');
    if (detail) { UI.habitDetail(detail.dataset.detail); return; }

    const edit = closest('[data-edit]');
    if (edit) { UI.habitEditor(S.habitById(edit.dataset.edit)); return; }

    const mv = closest('[data-move]');
    if (mv) { S.reorder(mv.dataset.move, +mv.dataset.dir); App.render(); return; }

    const tpl = closest('[data-tpl]');
    if (tpl) {
      const tp = D.TEMPLATES[+tpl.dataset.tpl];
      S.addHabit({ name: tp.name, icon: tp.icon, color: tp.color, type: tp.type, target: tp.target, unit: tp.unit, difficulty: tp.difficulty });
      UI.toast(`اتضافت: ${tp.name}`, 'good', tp.icon);
      UI.haptic(); App.render();
      return;
    }

    const wtpl = closest('[data-wtpl]');
    if (wtpl) {
      const i = +wtpl.dataset.wtpl;
      const idx = pickedTpl.indexOf(i);
      if (idx === -1) pickedTpl.push(i); else pickedTpl.splice(idx, 1);
      wtpl.classList.toggle('on');
      return;
    }

    const badge = closest('[data-badge]');
    if (badge) { UI.badgeDetail(badge.dataset.badge); return; }

    const bf = closest('[data-bfilter]');
    if (bf) { App.filter = bf.dataset.bfilter; App.render(); return; }

    const daysBtn = closest('[data-days]');
    if (daysBtn) {
      pendingDays = +daysBtn.dataset.days;
      $$('#ch-days .chip').forEach(c => c.classList.toggle('on', c === daysBtn));
      return;
    }

    const shareChal = closest('[data-share-chal]');
    if (shareChal) { UI.shareChallenge(shareChal.dataset.shareChal); return; }

    const submitOwn = closest('[data-submit-own]');
    if (submitOwn) {
      const res = S.submitOwnScore(submitOwn.dataset.submitOwn);
      if (!res) return;
      UI.sound('badge'); UI.haptic(15);
      UI.toast(res.hasHabit ? `اتسجلت نتيجتك: ${num(res.done)} من ${num(res.days)} يوم` : 'العادة دي مش موجودة في قائمتك', res.hasHabit ? 'good' : '', '📨');
      if (res.badges && res.badges.length) res.badges.forEach((b, i) => setTimeout(() => UI.toast(`وسم جديد: ${b.name}`, 'gold', b.icon), 300 * (i + 1)));
      App.render();
      return;
    }

    const chalImg = closest('[data-chal-img]');
    if (chalImg) {
      const c = UI.challengeById(chalImg.dataset.chalImg);
      if (!c) return;
      UI.shareImage(() => window.ShareCard.drawChallenge(c), 'aadati-challenge-' + c.id + '.png', 'صورة التحدي', 'صورة جاهزة للمشاركة — فيها اسم التحدي، تقدّمك، وترتيبك.');
      return;
    }

    const copyChal = closest('[data-copy-chal]');
    if (copyChal) {
      const c = UI.challengeById(copyChal.dataset.copyChal);
      if (!c) return;
      const link = window.Chal.link(window.Chal.challengePayload(c));
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => UI.toast('اتنسخ اللينك ✅', 'good', '🔗')).catch(() => UI.toast('مش قادر أنسخ', 'error'));
      return;
    }

    const sendRes = closest('[data-send-result]');
    if (sendRes) { UI.sendResult(sendRes.dataset.sendResult); return; }

    const accept = closest('[data-accept-chal]');
    if (accept && App.pendingChallenge) { UI.acceptChallenge(App.pendingChallenge); return; }

    const restoreAuto = closest('[data-restore-auto]');
    if (restoreAuto) {
      const date = restoreAuto.dataset.restoreAuto;
      UI.confirm('استرجاع نسخة تلقائية', 'هيتم استبدال كل بياناتك الحالية بالنسخة اللي اتاخدت يوم ' + arDate(date) + '. وتقدر ترجع زي ما كنت بعدها.', 'استرجع', true, () => {
        const snap = S.stateSnapshot();
        if (S.restoreAutoBackup(date)) {
          App.render();
          UI.toast('رجعت نسخة ' + arDate(date), 'good', '🗂️', { label: 'تراجع', onClick: () => { S.restoreState(snap); App.render(); UI.toast('رجعت زي ما كانت', '', '↩️'); } });
        } else UI.toast('مش قادر أرجّع النسخة دي', 'error', '⚠️');
      });
      return;
    }

    const unarch = closest('[data-unarchive]');
    if (unarch) { S.archiveHabit(unarch.dataset.unarchive, false); UI.toast('رجعت العادة', 'good'); App.render(); return; }

    const themeBtn = closest('[data-set-theme]');
    if (themeBtn) {
      S.state.profile.theme = themeBtn.dataset.setTheme; S.save(); App.applyTheme(); App.render(); return;
    }

    const toggle = closest('[data-toggle]');
    if (toggle) {
      const key = toggle.dataset.toggle;
      if (key === 'digits') {
        S.state.profile.digits = S.state.profile.digits === 'arabic' ? 'western' : 'arabic';
      } else {
        S.state.profile[key] = !S.state.profile[key];
      }
      S.save();
      if (key === 'reminders' && S.state.profile.reminders) App.askNotify();
      App.render();
      return;
    }

    const act = closest('[data-act]');
    if (!act) return;
    const a = act.dataset.act;
    if (a === 'add-habit') UI.habitEditor(null);
    else if (a === 'buy-boost') {
      const r = S.buyBoost();
      if (r === 'ok') { UI.toast('مضاعف النقاط شغال النهارده ⚡ كل نقطة بتتحسب ×2', 'gold', '⚡'); UI.sound('badge'); UI.confetti(); }
      else if (r === 'already') UI.toast('المضاعف شغال النهارده بالفعل', '', '⚡');
      else UI.toast(`محتاج ${num(D.BOOST_COST)} عملة. عندك ${num(S.state.coins)}.`, 'error', '🪙');
      App.render();
    } else if (a === 'buy-shield') {
      if (S.buyShield()) { UI.toast('اتشترى درع حماية 🛡️', 'good'); UI.sound('badge'); }
      else UI.toast(`محتاج ${num(D.SHIELD_COST)} عملة. عندك ${num(S.state.coins)}.`, 'error', '🪙');
      App.render();
    } else if (a === 'test-notify') {
      App.testNotify();
    } else if (a === 'notify-request') {
      App.askNotify();
    } else if (a === 'notify-help') {
      UI.notifyHelp();
    } else if (a === 'auto-backups') {
      UI.autoBackups();
    } else if (a === 'share-card') {
      UI.shareImage(() => window.ShareCard.draw(), 'aadati-' + S.today() + '.png', 'بطاقة مشاركة', 'صورة جاهزة للمشاركة على واتساب أو في الستوري.');
    } else if (a === 'share-week') {
      UI.shareImage(() => window.ShareCard.drawWeek(0), 'aadati-week-' + S.today() + '.png', 'آخر ' + num(7) + ' أيام', 'صورة ملخص آخر ' + num(7) + ' أيام — نسبة الإنجاز، أيامك، وأقوى عاداتك.');
    } else if (a === 'share-month') {
      UI.shareImage(() => window.ShareCard.drawMonth(), 'aadati-month-' + S.today() + '.png', 'آخر ' + num(30) + ' يوم', 'صورة ملخص آخر ' + num(30) + ' يوم — خريطة أيامك، نسبتك، وأقوى عاداتك.');
    } else if (a === 'share-progress') {
      const s = S.computeStats();
      const H = { zero: 'عادة', one: 'عادة واحدة', two: 'عادتين', few: 'عادات', many: 'عادة' };
      const Dd = { zero: 'يوم', one: 'يوم واحد', two: 'يومين', few: 'أيام', many: 'يومًا' };
      const P = { zero: 'يوم مثالي', one: 'يوم مثالي واحد', two: 'يومين مثاليين', few: 'أيام مثالية', many: 'يومًا مثاليًا' };
      const arCount = (v, f) => { const k = Number(v) || 0; if (k === 0) return num(0) + ' ' + f.zero; if (k === 1) return f.one; if (k === 2) return f.two; return num(k) + ' ' + (k >= 3 && k <= 10 ? f.few : f.many); };
      const bits = [arCount(s.totalDone, H) + ' مكتملة', 'أطول سلسلة ' + arCount(s.bestStreak, Dd)];
      if (s.perfectDays) bits.push(arCount(s.perfectDays, P));
      shareOrCopy(`أنا في المستوى ${num(s.level)} في تطبيق عاداتي 🔥\n${bits.join(' · ')}.\nجرّبه: ${window.Chal.base()}`, 'تقدّمي في عاداتي');
    } else if (a === 'install-hide') {
      S.state.profile.installHide = true; S.save(); UI.close(); App.render();
      UI.toast('مش هتظهر تاني في شاشة اليوم', '', '👌');
    } else if (a === 'install') {
      if (window.__installPrompt) {
        window.__installPrompt.prompt();
        window.__installPrompt.userChoice.then(() => { window.__installPrompt = null; });
      } else {
        UI.modal(`<h3>تثبيت التطبيق</h3>
          <p class="msub">التطبيق بيشتغل من المتصفح، وتقدر تثبّته على الشاشة الرئيسية كتطبيق مستقل.</p>
          <div class="sec-list">
            <div class="sec-item"><span class="si">🤖</span><span class="st"><b>أندرويد (كروم)</b><span>دوس على النقط الثلاثة فوق ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</span></span></div>
            <div class="sec-item"><span class="si">🍎</span><span class="st"><b>آيفون (سفاري)</b><span>دوس على زر المشاركة ← «إضافة إلى الشاشة الرئيسية».</span></span></div>
            <div class="sec-item"><span class="si">💻</span><span class="st"><b>كمبيوتر</b><span>فيه أيقونة تثبيت في شريط العنوان.</span></span></div>
          </div>
          <div class="modal-actions"><button class="btn block" data-close="1">تمام</button>
            <button class="btn ghost block" data-act="install-hide">متظهرش في شاشة اليوم</button></div>`);
      }
    } else if (a === 'check-all') {
      const date = S.today();
      const todo = S.state.habits.filter(h => !h.archivedAt && S.scheduledOn(h, date) && !['done', 'shielded', 'skipped'].includes(S.statusOn(date, h)));
      if (!todo.length) { UI.toast('مفيش حاجة فاضلة النهارده 👌', 'good', '✅'); App.render(); return; }
      UI.confirm('تعلّم على الكل؟', `هيتعلّم ${todo.length === 1 ? 'عادة واحدة' : todo.length === 2 ? 'عادتين' : num(todo.length) + (todo.length >= 3 && todo.length <= 10 ? ' عادات' : ' عادة')} النهارده — كل اللي لسه مااتعملش. وترجع أي واحدة لوحدها بعد كده.`, 'علّم الكل', false, () => {
        const before = S.daySnapshot(date);
        let n = 0;
        todo.forEach(h => {
          const target = h.target || 1;
          for (let i = 0; i < target; i++) {
            const stt = S.statusOn(date, h);
            if (stt === 'done' || stt === 'shielded' || stt === 'skipped') break;
            S.toggle(date, h.id); n++;
          }
        });
        UI.sound('done'); UI.haptic(18); App.render();
        const p = S.dayProgress(date);
        if (p.total > 0 && p.done >= p.total) { setTimeout(() => UI.dayCompleteMoment(), 500); }
        else UI.toast(`اتعلّم ${num(n)} · فاضل ${num(Math.max(0, p.total - p.done))}`, 'good', '✅', { label: 'تراجع', onClick: () => { S.restoreSnapshot(before); App.render(); UI.toast('اترجع التغيير', '', '↩️'); } });
      });
    } else if (a === 'calendar') {
      UI.calendar(0);
    } else if (a === 'backup-snooze') {
      S.snoozeBackup(); App.render(); return;
    } else if (a === 'week-review') {
      UI.weekReview();
    } else if (a === 'pc-start') {
      UI.personalStart();
    } else if (a === 'pc-check') {
      UI.personalCheck();
    } else if (a === 'pc-end') {
      UI.confirm('إنهاء التحدي', 'هيتوقف التحدي الحالي ومش هتاخد نقاطه. متأكد؟', 'إنهاء', true, () => {
        S.personalCancel(); UI.toast('اتوقف التحدي', '', '⏹️'); App.render();
      });
    } else if (a === 'pc-dismiss') {
      S.personalClear(); App.render();
    } else if (a === 'export') UI.exportFile();
    else if (a === 'export-csv') UI.exportCSVFile();
    else if (a === 'import-csv') UI.importCSVFile();
    else if (a === 'import') UI.importFile();
    else if (a === 'sync-export') UI.syncExport();
    else if (a === 'sync-import') UI.syncImport();
    else if (a === 'try-demo') {
      const snap = S.stateSnapshot();
      UI.seedDemo(null);
      UI.toast('ده شكل التطبيق بعد أسبوعين من الاستخدام. معجبك؟', 'good', '👀', {
        label: 'ابدأ من الصفر',
        onClick: () => { S.restoreState(snap); App.go('#/welcome'); App.render(); }
      });
    }
    else if (a === 'demo') UI.confirm('بيانات تجريبية', 'هيتم مسح البيانات الحالية وتحميل 25 يوم تجريبي. متأكد؟', 'حمّل التجربة', true, () => {
      UI.seedDemo(S.stateSnapshot());
    });
    else if (a === 'reset') UI.confirm('مسح كل البيانات', 'هيتشال كل سجلّك وعاداتك وأوسمتك نهائيًا. الأفضل تصدّر نسخة احتياطية الأول.', 'امسح كل حاجة', true, () => {
      const snap = S.stateSnapshot();
      S.reset(); App.go('#/welcome'); App.render();
      UI.toast('اتمسح كل حاجة', 'error', '🗑️', {
        label: 'تراجع',
        onClick: () => {
          S.restoreState(snap); App.go('#/today'); App.render();
          UI.toast('رجعت بياناتك كلها', 'good', '↩️');
        }
      });
    });
    else if (a === 'create-challenge') {
      const nameEl = $('#ch-name');
      const habit = (nameEl && nameEl.value.trim()) || 'عادة يومية';
      const st = S.state;
      const own = st.habits.find(h => h.name === habit);
      const id = 'c' + Date.now().toString(36);
      const c = {
        id, habit, icon: own ? own.icon : '🤝', days: pendingDays,
        start: S.today(), createdAt: Date.now()
      };
      st.challenges.created.push(c);
      st.challenges.board[id] = st.challenges.board[id] || [];
      S.checkBadges();
      S.save();
      UI.shareChallenge(id);
      App.render();
    } else if (a === 'quick-start') {
      const st = S.state;
      S.addHabit({ name: 'شرب ماء', icon: '💧', color: '#38bdf8', type: 'simple', target: 1, days: 'all', difficulty: 1 });
      st.profile.onboarded = true;
      S.save();
      App.go('#/today');
      App.render();
      UI.toast('دوس على الدايرة ✅ جنب العادة عشان سلسلتك تبدأ', 'good', '🔥');
    } else if (a === 'finish-welcome') UI.finishWelcome(false);
    else if (a === 'skip-welcome') UI.finishWelcome(true);
  });

  document.addEventListener('change', function (e) {
    const t = e.target;
    if (t.id === 'set-name') { S.state.profile.name = t.value.trim().slice(0, 30); S.save(); App.render(); }
    if (t.id === 'set-reminder') { S.state.profile.reminderTime = t.value || '20:00'; S.save(); UI.toast('اتحفظ وقت التذكير', 'good', '⏰'); }
    if (t.id === 'set-quiet-from') { S.state.profile.quietFrom = t.value || '23:00'; S.save(); UI.toast('اتحفظت بداية الساعات الهادية', 'good', '🌙'); }
    if (t.id === 'set-quiet-to') { S.state.profile.quietTo = t.value || '07:00'; S.save(); UI.toast('اتحفظت نهاية الساعات الهادية', 'good', '☀️'); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') UI.close();
  });

  window.addEventListener('resize', function () {
    const cv = $('#fx'); if (cv) { cv.width = 0; cv.height = 0; }
  });

  window.UI = UI;
})();
