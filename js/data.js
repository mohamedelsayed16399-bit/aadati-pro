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
