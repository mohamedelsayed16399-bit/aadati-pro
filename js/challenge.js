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
