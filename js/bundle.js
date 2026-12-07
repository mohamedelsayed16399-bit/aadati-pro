/* ============================================================
   عاداتي — البيانات الثابتة (قوالب، أوسمة، مستويات، اقتباسات)
   ============================================================ */
window.DATA = (function () {
  const TEMPLATES = [
    { name: 'صلاة الفجر', icon: '🌅', color: '#f5c451', difficulty: 3 },
    { name: 'قراءة 10 صفحات', icon: '📖', color: '#63a9ff', difficulty: 2 },
    { name: 'شرب 8 أكواب ماء', icon: '💧', color: '#4fc3f7', difficulty: 1, type: 'count', target: 8, unit: 'كوب' },
    { name: 'رياضة 20 دقيقة', icon: '🏃', color: '#ff8a65', difficulty: 2 },
    { name: 'أذكار الصباح', icon: '📿', color: '#a98bff', difficulty: 1 },
    { name: 'نوم قبل 12', icon: '🌙', color: '#7986cb', difficulty: 2 },
    { name: 'مراجعة 15 دقيقة', icon: '🧠', color: '#26a69a', difficulty: 2 },
    { name: 'صدقة', icon: '🤲', color: '#f5c451', difficulty: 1 },
    { name: 'بدون سكر', icon: '🍬', color: '#ef9a9a', difficulty: 3 },
    { name: 'مشي 30 دقيقة', icon: '👟', color: '#81c784', difficulty: 2 },
    { name: 'توفير يومي', icon: '💰', color: '#ffd54f', difficulty: 1 },
    { name: 'تعلّم مهارة', icon: '🎯', color: '#ba68c8', difficulty: 2 },
    { name: 'صلة الرحم', icon: '☎️', color: '#4db6ac', difficulty: 1 },
    { name: 'ترتيب المكان', icon: '🧹', color: '#90a4ae', difficulty: 1 },
    { name: 'بدون سوشيال ميديا', icon: '📵', color: '#ff7043', difficulty: 3 },
    { name: 'كتابة يوميات', icon: '✍️', color: '#9575cd', difficulty: 1 },
    { name: 'حفظ قرآن', icon: '🕌', color: '#4db6ac', difficulty: 3 },
    { name: 'مراجعة كود', icon: '💻', color: '#64b5f6', difficulty: 2 },
    { name: 'صلاة الضحى', icon: '☀️', color: '#f5c451', difficulty: 2 },
    { name: 'ورد القرآن', icon: '📖', color: '#4db6ac', difficulty: 2 },
    { name: 'أذكار النوم', icon: '📿', color: '#a98bff', difficulty: 1 },
    { name: 'قيام الليل', icon: '🌙', color: '#7986cb', difficulty: 3 },
    { name: '5 آلاف خطوة', icon: '👟', color: '#4fc3f7', difficulty: 2, type: 'count', target: 5000, unit: 'خطوة' },
    { name: 'إطالة 10 دقايق', icon: '🧘', color: '#81c784', difficulty: 1 },
    { name: 'بدون تدخين', icon: '🚭', color: '#ef9a9a', difficulty: 3 },
    { name: 'مكالمة مع الأهل', icon: '☎️', color: '#4db6ac', difficulty: 1 },
    { name: 'مراجعة الميزانية', icon: '💰', color: '#ffd54f', difficulty: 2 },
    { name: 'قراءة 20 دقيقة', icon: '📚', color: '#63a9ff', difficulty: 2 },
    { name: '10 كلمات إنجليزي', icon: '🎯', color: '#ba68c8', difficulty: 2 },
    { name: 'شاي أعشاب بدل القهوة', icon: '🍵', color: '#81c784', difficulty: 1 },
    { name: 'صلاة الوتر', icon: '🌙', color: '#7986cb', difficulty: 2 },
    { name: 'مراجعة 5 آيات', icon: '📖', color: '#4db6ac', difficulty: 2 },
    { name: 'تمرين تنفّس 5 دقايق', icon: '🧘', color: '#4fc3f7', difficulty: 1 },
    { name: 'تنظيم المكتب قبل النوم', icon: '🧹', color: '#90a4ae', difficulty: 1 },
    { name: 'قراءة صفحة واحدة', icon: '📄', color: '#63a9ff', difficulty: 1 },
    { name: 'شكر 3 نعم', icon: '🤲', color: '#f5c451', difficulty: 1 },
    { name: '25 دقيقة تركيز', icon: '⏱️', color: '#26a69a', difficulty: 2 }
  ];

  const ICONS = ['🌅','📖','💧','🏃','📿','🌙','🧠','🤲','🍬','👟','💰','🎯','☎️','🧹','📵','✍️','🕌','💻','🥗','😴','🧘','🚭','📚','🎨','🎸','🧴','🦷','☀️','🌱','⭐','🔥','⏰'];

  const COLORS = ['#1fd0a6','#4fc3f7','#63a9ff','#a98bff','#f5c451','#ff8a65','#ef9a9a','#81c784','#ba68c8','#90a4ae'];

  const LEVELS = [
    'مبتدئ', 'متحمّس', 'منتظم', 'مثابر', 'ملتزم', 'متمكّن', 'محترف', 'قدوة',
    'قائد', 'أسطورة صاعدة', 'حكيم العادات', 'سيّد الانتظام', 'بطل الروتين',
    'نجم الالتزام', 'أسطورة العادات'
  ];

  const DIFFICULTY = {
    1: { label: 'سهل', xp: 10, coins: 4 },
    2: { label: 'متوسط', xp: 20, coins: 6 },
    3: { label: 'صعب', xp: 35, coins: 9 }
  };

  const QUOTES = [
    'العادات الصغيرة التي تتكرّر كل يوم أقوى من القرارات الكبيرة التي تُتخذ مرة واحدة.',
    'لا تنتظر الحافز؛ ابدأ بخطوة صغيرة، فالحافز يأتي بعد الحركة غالبًا.',
    'الانتظام ليس موهبة، بل قرار يتكرّر كل صباح.',
    'من ثبّت خطوة صغيرة اليوم، سيجد نفسه بعد شهر في مكان آخر تمامًا.',
    'الفشل في يوم لا يهدم سلسلة، لكن التوقف عن المحاولة يهدمها.',
    'اجعل الأمر سهلًا حتى في أصعب أيامك؛ نصف عادة أفضل من عادة متروكة.',
    'المقياس الحقيقي ليس ما تفعله في يومك الجيد، بل ما تفعله في يومك المزدحم.',
    'كل يوم تكمل فيه عادتك، تصوّت لصورة الشخص الذي تريد أن تصبح عليه.',
    'الوقت سيمرّ على كل حال، فاختر أن يمرّ وأنت أقرب لهدفك.',
    'السلاسل الطويلة تُبنى من أيام عادية، لا من أيام مثالية.',
    'اللي بتعمله كل يوم بيبقى شخصيتك، مش مجرد مهمة في قايمة.',
    'يوم وحش مش نهاية الطريق؛ الرجوع بكرة هو اللي بيفرق.',
    'مش محتاج تبدأ بقوة، محتاج تبدأ وتفضل.',
    'العادة اللي بتعملها وإنت مش حابب تعملها هي اللي بتبني فيك حاجة.',
    'خد خطوة صغيرة كل يوم، وبعد سنة هتندهش من المسافة.',
    'الراحة جزء من الخطة، مش انسحاب منها.',
    'افتكر ليه بدأت، مش بس إنك لازم تكمّل.',
    'أصعب حاجة في العادة هي أول خمس دقايق. عدّيها وكل حاجة تبقى أسهل.',
    'الالتزام مش إنك تبقى مثالي، الالتزام إنك ترجع بسرعة.',
    'لو الدنيا زحمة، صغّر العادة مش توقفها.',
    'كل يوم بتختار فيه عادتك، إنت بتصوّت لنفسك.',
    'اللي بيبان عادي عند الناس، هو اللي اتبنى بألف يوم مش باين.',
    'ابدأ باللي تقدر تعمله النهارده، مش باللي نفسك تعمله بكرة.',
    'مفيش يوم ضايع طالما رجعت تاني.',
    'التركيز مش إنك تعمل حاجات أكتر، إنك تعمل حاجة واحدة صح.',
    '25 دقيقة مركّزة أحسن من 3 ساعات بتقلّب في الموبايل.',
    'لو مش قادر تبدأ، ابدأ بأصغر نسخة من العادة.',
    'إنت مش محتاج يوم مثالي، محتاج يوم تحرّك فيه.',
    'التقدّم الصامت لا يظهر في الصور، لكنه يظهر في النتائج.',
    'ابدأ بأقل مما تظن أنك تستطيع، وواصل أكثر مما تتوقع.',
    'من يعرف لماذا يفعل الشيء، يتحمّل كيف يفعله.',
    'أصعب دقيقة هي الدقيقة التي تبدأ فيها. بعدها يصبح كل شيء أسهل.'
  ];

  // الأوسمة: metric يُقاس على إحصائيات محسوبة، أو test مخصّص
  const BADGES = [
    { id: 'first', name: 'الخطوة الأولى', desc: 'أكملت أول عادة', icon: '🌱', tier: 'bronze', metric: 'totalDone', goal: 1 },
    { id: 's3', name: 'شرارة', desc: 'سلسلة 3 أيام', icon: '✨', tier: 'bronze', metric: 'bestStreak', goal: 3 },
    { id: 's7', name: 'أسبوع كامل', desc: 'سلسلة 7 أيام', icon: '🔥', tier: 'silver', metric: 'bestStreak', goal: 7 },
    { id: 's14', name: 'أسبوعان', desc: 'سلسلة 14 يومًا', icon: '🔥', tier: 'silver', metric: 'bestStreak', goal: 14 },
    { id: 's30', name: 'شهر بلا انقطاع', desc: 'سلسلة 30 يومًا', icon: '🏅', tier: 'gold', metric: 'bestStreak', goal: 30 },
    { id: 's60', name: 'شهران', desc: 'سلسلة 60 يومًا', icon: '💎', tier: 'gold', metric: 'bestStreak', goal: 60 },
    { id: 's100', name: 'مئة يوم', desc: 'سلسلة 100 يوم', icon: '👑', tier: 'epic', metric: 'bestStreak', goal: 100 },
    { id: 's365', name: 'سنة كاملة', desc: 'سلسلة 365 يومًا', icon: '🏆', tier: 'epic', metric: 'bestStreak', goal: 365 },
    { id: 'd10', name: 'عشر إنجازات', desc: '10 عادات مكتملة', icon: '✅', tier: 'bronze', metric: 'totalDone', goal: 10 },
    { id: 'd50', name: 'خمسون', desc: '50 عادة مكتملة', icon: '📈', tier: 'silver', metric: 'totalDone', goal: 50 },
    { id: 'd100', name: 'مئة إنجاز', desc: '100 عادة مكتملة', icon: '💯', tier: 'silver', metric: 'totalDone', goal: 100 },
    { id: 'd250', name: 'مئتان وخمسون', desc: '250 عادة مكتملة', icon: '🚀', tier: 'gold', metric: 'totalDone', goal: 250 },
    { id: 'd500', name: 'خمسمئة', desc: '500 عادة مكتملة', icon: '🌟', tier: 'gold', metric: 'totalDone', goal: 500 },
    { id: 'd1000', name: 'ألف إنجاز', desc: '1000 عادة مكتملة', icon: '🎖️', tier: 'epic', metric: 'totalDone', goal: 1000 },
    { id: 'p1', name: 'يوم مثالي', desc: 'أكملت كل عادات يوم واحد', icon: '☀️', tier: 'bronze', metric: 'perfectDays', goal: 1 },
    { id: 'p5', name: 'خمسة أيام مثالية', desc: '5 أيام كاملة', icon: '🌤️', tier: 'silver', metric: 'perfectDays', goal: 5 },
    { id: 'p20', name: 'عشرون يومًا مثاليًا', desc: '20 يومًا كاملة', icon: '🌞', tier: 'gold', metric: 'perfectDays', goal: 20 },
    { id: 'p50', name: 'خمسون يومًا مثاليًا', desc: '50 يومًا كاملة', icon: '🌕', tier: 'epic', metric: 'perfectDays', goal: 50 },
    { id: 'h3', name: 'ثلاث عادات', desc: 'تتبّع 3 عادات', icon: '🧩', tier: 'bronze', metric: 'habitCount', goal: 3 },
    { id: 'h5', name: 'خمس عادات', desc: 'تتبّع 5 عادات', icon: '🧱', tier: 'silver', metric: 'habitCount', goal: 5 },
    { id: 'h10', name: 'عشر عادات', desc: 'تتبّع 10 عادات', icon: '🏗️', tier: 'gold', metric: 'habitCount', goal: 10 },
    { id: 'l5', name: 'المستوى 5', desc: 'وصلت للمستوى 5', icon: '⭐', tier: 'silver', metric: 'level', goal: 5 },
    { id: 'l10', name: 'المستوى 10', desc: 'وصلت للمستوى 10', icon: '🌠', tier: 'gold', metric: 'level', goal: 10 },
    { id: 'l15', name: 'المستوى 15', desc: 'وصلت للمستوى 15', icon: '🐉', tier: 'epic', metric: 'level', goal: 15 },
    { id: 'c1', name: 'تحدٍّ أول', desc: 'أنشأت تحديًا لصديق', icon: '🤝', tier: 'bronze', metric: 'challengesCreated', goal: 1 },
    { id: 'j1', name: 'قبلت التحدي', desc: 'انضممت لتحدي صديق', icon: '🥊', tier: 'bronze', metric: 'challengesJoined', goal: 1 },
    { id: 'w1', name: 'فائز', desc: 'تصدّرت تحديًا مكتملًا', icon: '🥇', tier: 'gold', metric: 'challengesWon', goal: 1 },
    { id: 'w3', name: 'بطل التحديات', desc: 'فزت في 3 تحديات', icon: '🏆', tier: 'epic', metric: 'challengesWon', goal: 3 },
    { id: 'early', name: 'أول النهار', desc: 'أكملت عادة قبل الساعة 7 صباحًا', icon: '🐓', tier: 'bronze', metric: 'earlyCount', goal: 1 },
    { id: 'night', name: 'بومة الليل', desc: 'أكملت عادة بعد الساعة 11 مساءً', icon: '🦉', tier: 'bronze', metric: 'nightCount', goal: 1 },
    { id: 'comeback', name: 'العودة', desc: 'عدت بعد انقطاع أسبوع', icon: '🔄', tier: 'silver', metric: 'comebacks', goal: 1 },
    { id: 'weekend', name: 'ويك إند منتج', desc: 'يوم مثالي في الجمعة أو السبت', icon: '🎉', tier: 'silver', metric: 'weekendPerfect', goal: 1 },
    { id: 'shield', name: 'الدرع', desc: 'استخدمت درع حماية لسلسلتك', icon: '🛡️', tier: 'bronze', metric: 'shieldsUsed', goal: 1 },
    { id: 'rich', name: 'مدّخر العملات', desc: 'جمعت 300 عملة', icon: '🪙', tier: 'silver', metric: 'coinsEarned', goal: 300 },
    { id: 'b1', name: 'أول مضاعف', desc: 'شغّلت مضاعف النقاط أول مرة', icon: '⚡', tier: 'bronze', metric: 'boosts', goal: 1 },
    { id: 'b5', name: 'خمس مضاعفات', desc: 'شغّلت مضاعف النقاط 5 مرات', icon: '🌩️', tier: 'silver', metric: 'boosts', goal: 5 },
    { id: 'f1', name: 'أول جلسة تركيز', desc: 'خلصت أول جلسة تركيز', icon: '⏱️', tier: 'bronze', metric: 'focusSessions', goal: 1 },
    { id: 'f10', name: 'عشر جلسات تركيز', desc: '10 جلسات تركيز كاملة', icon: '🎧', tier: 'silver', metric: 'focusSessions', goal: 10 },
    { id: 'fm600', name: 'عشر ساعات تركيز', desc: '600 دقيقة تركيز', icon: '🧠', tier: 'gold', metric: 'focusMinutes', goal: 600 },
    { id: 'active', name: 'ثلاثون يوم نشاط', desc: '30 يومًا فيه إنجاز واحد على الأقل', icon: '📅', tier: 'gold', metric: 'activeDays', goal: 30 },
    { id: 'perfectweek', name: 'أسبوع ذهبي', desc: 'كل أيام الأسبوع مثالية', icon: '🏵️', tier: 'epic', metric: 'perfectWeeks', goal: 1 },
    { id: 'note1', name: 'أول ملاحظة', desc: 'كتبت أول ملاحظة على عادة', icon: '📝', tier: 'bronze', metric: 'notesTotal', goal: 1 },
    { id: 'note20', name: 'مدوّن منتظم', desc: 'كتبت 20 ملاحظة على عاداتك', icon: '🗒️', tier: 'silver', metric: 'notesTotal', goal: 20 },
    { id: 'pc1', name: 'تحدي مكتمل', desc: 'أكملت أول تحدي شخصي', icon: '🎯', tier: 'silver', metric: 'personalCompleted', goal: 1 },
    { id: 'pc3', name: 'صيّاد التحديات', desc: 'أكملت 3 تحديات شخصية', icon: '🥇', tier: 'gold', metric: 'personalCompleted', goal: 3 },
    { id: 'se1', name: 'بداية الموسم', desc: 'أول يوم نشاط في الموسم', icon: '🌦️', tier: 'bronze', metric: 'seasonDays', goal: 1 },
    { id: 'se7', name: 'أسبوع في الموسم', desc: '7 أيام نشاط في موسم واحد', icon: '⛄', tier: 'silver', metric: 'seasonDays', goal: 7 },
    { id: 'se30', name: 'بطل الموسم', desc: '30 يوم نشاط في موسم واحد', icon: '🏔️', tier: 'epic', metric: 'seasonDays', goal: 30 }
  ];

  // المواسم: بداية ونهاية كل موسم (شهر، يوم) — أوسمة الموسم بتتحسب عليه
  const SEASONS = [
    { id: 'winter', name: 'الشتا', icon: '❄️', start: [12, 21], end: [3, 20] },
    { id: 'spring', name: 'الربيع', icon: '🌸', start: [3, 21], end: [6, 20] },
    { id: 'summer', name: 'الصيف', icon: '☀️', start: [6, 21], end: [9, 22] },
    { id: 'autumn', name: 'الخريف', icon: '🍂', start: [9, 23], end: [12, 20] }
  ];

  const SHIELD_COST = 80;
  const BOOST_COST = 150;
  const PERFECT_BONUS = { xp: 25, coins: 12 };
  const PERSONAL_BONUS = { xp: 60, coins: 25 };

  return { TEMPLATES, ICONS, COLORS, LEVELS, DIFFICULTY, QUOTES, BADGES, SEASONS, SHIELD_COST, BOOST_COST, PERFECT_BONUS, PERSONAL_BONUS };
})();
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
/* ============================================================
   عاداتي — روابط التحدي (كل شيء داخل الرابط، بدون خادم)
   ============================================================ */
(function () {
  function b64url(str) {
    return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64url(str) {
    let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return decodeURIComponent(escape(atob(s)));
  }
  function base() {
    const u = location.origin + location.pathname;
    return u.replace(/index\.html$/, '');
  }
  function encode(payload) { return b64url(JSON.stringify(payload)); }
  function decode(str) {
    try {
      const o = JSON.parse(unb64url(str));
      return o && typeof o === 'object' ? o : null;
    } catch (e) { return null; }
  }
  function link(payload) { return base() + '#/join?d=' + encode(payload); }

  function challengePayload(data) {
    return {
      t: 'c',
      id: data.id,
      from: String(data.from || 'صديق').slice(0, 30),
      habit: String(data.habit || 'عادة').slice(0, 60),
      icon: data.icon || '🤝',
      days: data.days || 7,
      start: data.start || new Date().toISOString().slice(0, 10),
      at: Date.now()
    };
  }
  function resultPayload(data) {
    return {
      t: 'r',
      id: data.id,
      from: String(data.from || 'صديق').slice(0, 30),
      habit: String(data.habit || 'عادة').slice(0, 60),
      score: Math.max(0, parseInt(data.score, 10) || 0),
      done: Math.max(0, parseInt(data.done, 10) || 0),
      days: Math.max(1, parseInt(data.days, 10) || 7),
      at: Date.now()
    };
  }
  function waLink(text) {
    return 'https://wa.me/?text=' + encodeURIComponent(text);
  }

  window.Chal = { base, encode, decode, link, challengePayload, resultPayload, waLink };
})();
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
    // نفس عدّادات شاشة الإحصائيات، بنفس الأسماء بالحرف
    const boxes = [
      { v: num(s.perfectDays), l: 'يوم مثالي' },
      { v: num(s.bestStreak), l: 'أطول سلسلة' },
      { v: num(s.totalDone), l: 'عادة مكتملة' }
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
    ctx.fillText('تطبيق عاداتي · آخر ' + num(30) + ' يوم', W / 2, 92);
    const sd = S.parseKey(keys[0]), ed = S.parseKey(endK);
    ctx.fillStyle = '#f5c451';
    ctx.font = '700 30px ' + FONT;
    ctx.fillText(num(sd.getDate()) + ' ' + S.MONTHS[sd.getMonth()] + ' — ' + num(ed.getDate()) + ' ' + S.MONTHS[ed.getMonth()], W / 2, 142);

    // النسبة الكبيرة — العنوان فوق بيقول النطاق
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 130px ' + FONT;
    ctx.fillText(num(Math.round(pctAll * 100)) + '%', W / 2, 268);
    ctx.fillStyle = 'rgba(255,255,255,.60)';
    ctx.font = '600 34px ' + FONT;
    ctx.fillText(num(done) + ' من ' + num(total) + ' ' + habitsUnit(total) + ' اتعملت', W / 2, 356);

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

    // نفس عدّادات شاشة الإحصائيات، بنفس الأسماء بالحرف
    const boxes = [
      { v: num(s.activeDays), l: 'يوم فيه إنجاز' },
      { v: num(s.perfectDays), l: 'يوم مثالي' },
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
