/* NaoEnglish — interface, jeux, séance, progression */
(function () {
  "use strict";
  var NE = window.NE, S = function () { return NE.state; };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var h = NE.esc;
  var view = $("#view");

  /* ---------- Icônes ---------- */
  var P = {
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 8.5a1.5 1.5 0 1 0 0 .01",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    briefcase: "M3 7h18v13H3zM8 7V4h8v3M3 13h18",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10M12 2c-3 3-4 6.5-4 10s1 7 4 10",
    home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    play: "M7 4.5v15l12-7.5z",
    grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
    path: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14",
    chart: "M4 20h16 M7 16v-5 M12 16V7 M17 16v-8",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
    speaker: "M11 5 6 9H2v6h4l5 4z M15.5 8.5a5 5 0 0 1 0 7 M19 5a10 10 0 0 1 0 14",
    slow: "M11 5 6 9H2v6h4l5 4z M16 12h5",
    mic: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3",
    flame: "M12 2c.8 3 4.5 5.2 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2 1-3.2 1.6-4 .2 1.8 1 3 2.2 3.3-.4-3.4.2-6 .7-8.8z",
    check: "M20 6 9 17l-5-5",
    x: "M18 6 6 18 M6 6l12 12",
    warn: "M12 9v4 M12 17h.01 M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    back: "M15 18l-6-6 6-6",
    translate: "M4 5h8 M8 3v2 M5.5 9c1.5 3 4 5 7 6 M11 5c-1 4-3 7-6 9 M13 21l4-9 4 9 M14.5 18h5",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
    match: "M4 4h6v6H4z M14 14h6v6h-6z M10 7h4a2 2 0 0 1 2 2v5",
    pen: "M12 20h9 M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z",
    headphones: "M3 14v-2a9 9 0 0 1 18 0v2 M21 14v4a2 2 0 0 1-2 2h-1v-6h3z M3 14v4a2 2 0 0 0 2 2h1v-6H3z",
    order: "M4 6h10 M4 12h16 M4 18h7 M17 15l3 3-3 3",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
    cap: "M2 8l10-4 10 4-10 4z M6 10v5c3 2 9 2 12 0v-5 M22 8v6",
    bulb: "M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z",
    refresh: "M3 12a9 9 0 0 1 15.5-6.3L21 8 M21 3v5h-5 M21 12a9 9 0 0 1-15.5 6.3L3 16 M3 21v-5h5",
    lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4 M12 15v3",
    stop: "M6 6h12v12H6z",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; }


  /* ---------- Illustrations : un bonhomme par rubrique ---------- */
  var ILL = {
    translate: { bg: "#f8e1ee", shirt: "#b8448c", skin: "#8d5524", hair: "short" },
    oral: { bg: "#e3eefb", shirt: "#2f6fb3", skin: "#f1c27d", hair: "short" },
    findword: { bg: "#fdf0dc", shirt: "#d97706", skin: "#5c3a21", hair: "afro" },
    match: { bg: "#fdf0dc", shirt: "#d97706", skin: "#5c3a21", hair: "afro" },
    speak: { bg: "#ece4fb", shirt: "#6d4bc4", skin: "#c68642", hair: "long" },
    dictation: { bg: "#e3eefb", shirt: "#2f6fb3", skin: "#f1c27d", hair: "short" },
    listen: { bg: "#fde6e9", shirt: "#c2253a", skin: "#7a4a2a", hair: "afro" },
    order: { bg: "#e6f4e3", shirt: "#3f8a3a", skin: "#a0673a", hair: "bun" },
    chat: { bg: "#f8e1ee", shirt: "#8a2566", skin: "#5c3a21", hair: "long" },
    mywords: { bg: "#fff3d6", shirt: "#b8448c", skin: "#e0ac69", hair: "afro" },
    tutor: { bg: "#dff3ef", shirt: "#0f766e", skin: "#5c3a21", hair: "bun" },
    conj: { bg: "#fde8d7", shirt: "#c2410c", skin: "#a0673a", hair: "short" },
    music: { bg: "#e8e6fb", shirt: "#4f46e5", skin: "#8d5524", hair: "afro" },
    guess: { bg: "#fff3d6", shirt: "#b45309", skin: "#e0ac69", hair: "long" },
    describe: { bg: "#e3eefb", shirt: "#2563eb", skin: "#5c3a21", hair: "afro" },
    session: { bg: "rgba(255,255,255,.18)", shirt: "#ffffff", skin: "#8d5524", hair: "afro" }
  };
  var ILL_IMG = { translate: 1, match: 1, speak: 1, dictation: 1, listen: 1, order: 1, chat: 1, guess: 1, mywords: 1, tutor: 1, conj: 1, music: 1, describe: 1, session: 1, path: 1, progress: 1, writing: 1, comprehension: 1, oral: "dictation", findword: "match" };
  var illN = 0;
  function illus(k, size) {
    var sz = size || 64;
    if (ILL_IMG[k]) return '<img class="illus photo" src="img/ill-' + (typeof ILL_IMG[k] === "string" ? ILL_IMG[k] : k) + '.jpg" width="' + sz + '" height="' + sz + '" alt="" loading="lazy">';
    var c = ILL[k] || ILL.translate, id = "cl" + (illN++);
    var cap = '<path d="M33.5 43c-1-12 29-12 29 0-3-5-26-6-29 0z" fill="#21160f"/>';
    var back = c.hair === "afro" ? '<circle cx="48" cy="40" r="19" fill="#21160f"/>' : c.hair === "long" ? '<path d="M31 64c-4-20 0-34 17-34s21 14 17 34z" fill="#21160f"/>' : "";
    var front = c.hair === "bun" ? '<circle cx="48" cy="27" r="7" fill="#21160f"/>' + cap : c.hair === "afro" ? "" : cap;
    var prop = {
      translate: '<rect x="6" y="8" width="28" height="18" rx="6" fill="#fff" stroke="#b8448c" stroke-width="2"/><path d="M14 26l-2 6 7-6" fill="#fff" stroke="#b8448c" stroke-width="2" stroke-linejoin="round"/><text x="20" y="21" text-anchor="middle" font-size="10" font-weight="700" fill="#b8448c" font-family="sans-serif">FR</text><rect x="62" y="8" width="28" height="18" rx="6" fill="#b8448c"/><path d="M82 26l2 6-7-6" fill="#b8448c"/><text x="76" y="21" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">EN</text>',
      words: '<path d="M26 74l22 5 22-5v16l-22 5-22-5z" fill="#fff" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/><path d="M48 79v16" stroke="#0f766e" stroke-width="2"/><path d="M31 80l12 3M31 85l12 3M53 83l12-3M53 88l12-3" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round"/>',
      match: '<rect x="8" y="14" width="18" height="24" rx="4" fill="#fff" stroke="#d97706" stroke-width="2" transform="rotate(-10 17 26)"/><text x="17" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706" font-family="sans-serif" transform="rotate(-10 17 26)">A</text><rect x="70" y="14" width="18" height="24" rx="4" fill="#d97706" transform="rotate(10 79 26)"/><text x="79" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="sans-serif" transform="rotate(10 79 26)">A</text><path d="M30 20q18-10 36 0" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="3 3"/>',
      speak: '<rect x="64" y="40" width="9" height="15" rx="4.5" fill="#6d4bc4"/><path d="M61 51a7.5 7.5 0 0 0 15 0M68.5 59v6" fill="none" stroke="#6d4bc4" stroke-width="2" stroke-linecap="round"/><path d="M80 36q5 6 0 12M85 32q8 10 0 20" fill="none" stroke="#6d4bc4" stroke-width="2" stroke-linecap="round"/>',
      dictation: '<rect x="54" y="66" width="30" height="26" rx="3" fill="#fff" stroke="#2f6fb3" stroke-width="2"/><path d="M59 73h20M59 79h20M59 85h12" stroke="#2f6fb3" stroke-width="1.6" stroke-linecap="round"/><path d="M78 58l10 10-14 14-5 1 1-5z" fill="#ffd166" stroke="#2f6fb3" stroke-width="2" stroke-linejoin="round"/>',
      listen: '<path d="M30 46a18 18 0 0 1 36 0" fill="none" stroke="#c2253a" stroke-width="4" stroke-linecap="round"/><rect x="26" y="42" width="9" height="14" rx="4" fill="#c2253a"/><rect x="61" y="42" width="9" height="14" rx="4" fill="#c2253a"/><path d="M78 14v14a4 4 0 1 1-3-4V14l10-3v14a4 4 0 1 1-3-4" fill="none" stroke="#c2253a" stroke-width="2" stroke-linecap="round"/>',
      order: '<rect x="6" y="62" width="16" height="16" rx="3" fill="#3f8a3a"/><rect x="6" y="44" width="16" height="16" rx="3" fill="#fff" stroke="#3f8a3a" stroke-width="2"/><rect x="74" y="62" width="16" height="16" rx="3" fill="#fff" stroke="#3f8a3a" stroke-width="2"/><text x="14" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="sans-serif">1</text><text x="14" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#3f8a3a" font-family="sans-serif">2</text><text x="82" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#3f8a3a" font-family="sans-serif">3</text>',
      chat: '<rect x="4" y="10" width="30" height="20" rx="8" fill="#fff" stroke="#8a2566" stroke-width="2"/><circle cx="12" cy="20" r="2" fill="#8a2566"/><circle cx="19" cy="20" r="2" fill="#8a2566"/><circle cx="26" cy="20" r="2" fill="#8a2566"/><rect x="62" y="6" width="30" height="20" rx="8" fill="#8a2566"/><text x="77" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="sans-serif">Hi!</text>',
      mywords: '<rect x="62" y="8" width="28" height="22" rx="4" fill="#fff" stroke="#b8448c" stroke-width="2"/><path d="M68 19l5 5 10-10" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 74l22 5 22-5v16l-22 5-22-5z" fill="#fff" stroke="#b8448c" stroke-width="2" stroke-linejoin="round"/><path d="M48 79v16" stroke="#b8448c" stroke-width="2"/>',
      describe: '<rect x="60" y="6" width="32" height="26" rx="3" fill="#fff" stroke="#2563eb" stroke-width="2"/><path d="M62 28l9-9 6 6 4-4 9 7" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5" stroke-linejoin="round"/><circle cx="82" cy="14" r="3" fill="#f59e0b"/><rect x="4" y="60" width="26" height="30" rx="3" fill="#fff" stroke="#2563eb" stroke-width="2"/><path d="M9 68h16M9 74h16M9 80h10" stroke="#2563eb" stroke-width="1.6" stroke-linecap="round"/>',
      tutor: '<path d="M80 6l3.5 9.5L93 19l-9.5 3.5L80 32l-3.5-9.5L67 19l9.5-3.5z" fill="#0f766e"/><rect x="4" y="12" width="32" height="20" rx="8" fill="#fff" stroke="#0f766e" stroke-width="2"/><text x="20" y="26" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e" font-family="sans-serif">24h</text>',
      conj: '<circle cx="80" cy="20" r="14" fill="#fff" stroke="#c2410c" stroke-width="2.5"/><path d="M80 12v8l6 4" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/><rect x="4" y="64" width="22" height="13" rx="3" fill="#c2410c"/><text x="15" y="73.5" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="sans-serif">-ED</text><rect x="70" y="66" width="24" height="13" rx="3" fill="#fff" stroke="#c2410c" stroke-width="1.5"/><text x="82" y="75.5" text-anchor="middle" font-size="8" font-weight="700" fill="#c2410c" font-family="sans-serif">-ING</text>',
      music: '<path d="M30 46a18 18 0 0 1 36 0" fill="none" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/><rect x="26" y="42" width="9" height="14" rx="4" fill="#4f46e5"/><rect x="61" y="42" width="9" height="14" rx="4" fill="#4f46e5"/><path d="M10 30V14l12-4v16" fill="none" stroke="#4f46e5" stroke-width="2.5" stroke-linecap="round"/><circle cx="8" cy="30" r="3.5" fill="#4f46e5"/><circle cx="20" cy="26" r="3.5" fill="#4f46e5"/><path d="M82 22v-12l8 3" fill="none" stroke="#4f46e5" stroke-width="2.5" stroke-linecap="round"/><circle cx="80" cy="22" r="3.5" fill="#4f46e5"/>',
      guess: '<circle cx="80" cy="20" r="13" fill="#fff" stroke="#b45309" stroke-width="2"/><text x="80" y="26" text-anchor="middle" font-size="17" font-weight="800" fill="#b45309" font-family="sans-serif">?</text><rect x="6" y="70" width="10" height="12" rx="2" fill="#fff" stroke="#b45309" stroke-width="1.5"/><rect x="18" y="70" width="10" height="12" rx="2" fill="#b45309"/><text x="23" y="79.5" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="sans-serif">A</text>',
      session: '<path d="M78 10l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd166"/><path d="M16 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>',
      writing: '<rect x="52" y="58" width="34" height="32" rx="3" fill="#fff" stroke="#7c3aed" stroke-width="2"/><path d="M58 66h22M58 73h22M58 80h14" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round"/><path d="M12 24l17-17 9 9-17 17-10 2z" fill="#fff" stroke="#7c3aed" stroke-width="2" stroke-linejoin="round"/><path d="M23 14l9 9" stroke="#7c3aed" stroke-width="2"/>',
      comprehension: '<path d="M8 12c8-6 18-6 26 0v44c-8-6-18-6-26 0z M60 12c8-6 18-6 26 0v44c-8-6-18-6-26 0z" fill="#fff" stroke="#0e7490" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 18v44M60 18v44" stroke="#0e7490" stroke-width="2"/><circle cx="80" cy="18" r="13" fill="#0e7490"/><text x="80" y="23" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">?</text>'
    }[k] || "";
    return '<svg class="illus" width="' + sz + '" height="' + sz + '" viewBox="0 0 96 96" aria-hidden="true"><defs><clipPath id="' + id + '"><circle cx="48" cy="48" r="47"/></clipPath></defs><circle cx="48" cy="48" r="47" fill="' + c.bg + '"/><g clip-path="url(#' + id + ')">' + back + '<path d="M22 100c0-22 12-32 26-32s26 10 26 32z" fill="' + c.shirt + '"/><rect x="44" y="56" width="8" height="12" rx="3" fill="' + c.skin + '"/><circle cx="48" cy="45" r="14" fill="' + c.skin + '"/>' + front + '<circle cx="43" cy="45" r="1.7" fill="#21160f"/><circle cx="53" cy="45" r="1.7" fill="#21160f"/><path d="M43.5 50.5q4.5 3.5 9 0" fill="none" stroke="#21160f" stroke-width="1.6" stroke-linecap="round"/>' + "</g>" + prop + "</svg>";
  }

  /* ---------- Langue des explications ---------- */
  function L(fr, en) { var m = NE.explainLang(); if (!en || m === "fr") return fr; if (m === "en") return en; return en + ' <span class="muted">(' + fr + ")</span>"; }
  var LBL = {
    ok: function () { return L("Correct !", "Correct!"); },
    part: function () { return L("Presque !", "Almost there!"); },
    ko: function () { return L("Pas encore", "Not quite"); }
  };
  var CATS = { grammaire: ["Grammaire", "Grammar"], vocabulaire: ["Vocabulaire", "Vocabulary"], orthographe: ["Orthographe", "Spelling"], ordre: ["Ordre des mots", "Word order"], comprehension: ["Compréhension", "Understanding"], prononciation: ["Prononciation", "Pronunciation"], naturel: ["Plus naturel", "More natural"] };
  function catName(c) { var x = CATS[c] || [c, c]; return NE.explainLang() === "en" ? x[1] : x[0]; }
  var RULE_LESSON = { "third-s": "g1", age: "g2", "be-hungry": "g2", "since-duration": "g5", "here-since": "g5", "did-past": "g3", "more-short": "g4", "will-after-if": "g6", born: "g3" };

  /* ---------- Utilitaires d'interface ---------- */
  function toast(msg, ms) {
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, ms || 2600);
  }
  function speakBtns(text, opts) {
    opts = opts || {};
    if (!NE.canSpeak) return '<span class="hint">Audio indisponible sur ce navigateur</span>';
    return '<span class="audio"><button type="button" class="btn ' + (opts.primary ? "primary" : "soft") + '" data-say="' + h(text) + '">' + ic("speaker") + (opts.label || "Écouter") + '</button><button type="button" class="btn ghost" data-say-slow="' + h(text) + '">' + ic("slow") + "Ralenti</button></span>";
  }
  function testPlayLimit() { return (ctxSession && ctxSession.phase === "test") ? 3 : Infinity; }
  function limitPlays(el, extraSelector) {
    var max = testPlayLimit(), n = 0;
    if (max === Infinity) return { count: function () { return true; }, max: max };
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-say],[data-say-slow]" + (extraSelector ? "," + extraSelector : ""));
      if (!b) return;
      if (n >= max) { e.stopPropagation(); e.preventDefault(); return; }
      n++;
      if (n >= max) $$("[data-say],[data-say-slow]" + (extraSelector ? "," + extraSelector : ""), el).forEach(function (x) { x.disabled = true; });
    }, true);
    return { count: function () { if (n >= max) return false; n++; if (n >= max) $$("[data-say],[data-say-slow]" + (extraSelector ? "," + extraSelector : ""), el).forEach(function (x) { x.disabled = true; }); return true; }, max: max };
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-say],[data-say-slow]");
    if (!b) return;
    var slow = b.hasAttribute("data-say-slow");
    NE.speak(b.getAttribute(slow ? "data-say-slow" : "data-say"), { slow: slow });
  });
  var lastAct = Date.now();
  ["pointerdown", "keydown"].forEach(function (ev) { document.addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true }); });
  setInterval(function () {
    var r = currentRoute();
    if (document.visibilityState === "visible" && Date.now() - lastAct < 60000 && /^(g-|session|lesson|placement|conj-|tutor)/.test(r)) { NE.addTime(5); tick++; if (tick % 6 === 0) NE.save(); }
  }, 5000);
  var tick = 0;

  var recent = [];
  function remember(id) { recent.push(id); if (recent.length > 80) recent.shift(); NE.markSeen(id); }
  function fresh(list) { var f = list.filter(function (x) { return recent.indexOf(x.id) < 0; }); return f.length ? f : list; }

  function diffHtml(ops) {
    return ops.map(function (o) {
      if (o.t === "ok") return h(o.got);
      if (o.t === "spell") return '<span class="tok spell" title="orthographe : ' + h(o.ref) + '">' + h(o.got) + "</span>";
      if (o.t === "sub") return '<span class="tok sub" title="attendu : ' + h(o.ref) + '">' + h(o.got) + "</span>";
      if (o.t === "extra") return '<span class="tok extra" title="en trop">' + h(o.got) + "</span>";
      return '<span class="tok miss" title="manquant">+' + h(o.ref) + "</span>";
    }).join(" ");
  }
  function statusIcon(st) { return ic(st === "ok" ? "check" : st === "part" ? "warn" : "x"); }
  function fbBox(st, title, inner) { return '<div class="fb ' + st + (st === "ok" ? " pop" : "") + '" role="status"><div class="fb-h">' + statusIcon(st) + title + "</div>" + inner + "</div>"; }
  function explainList(res) {
    var items = [];
    if (res.score < 0.45 && !(res.rules || []).length) return '<p class="small">' + L("Ta phrase est assez éloignée de la correction : compare-la avec la phrase ci-dessus, puis écoute-la.", "Your sentence is quite far from the answer: compare it with the sentence above and listen to it.") + "</p>";
    if (res.score < 0.45) res = { cats: {}, rules: res.rules };
    Object.keys(res.cats || {}).forEach(function (c) { res.cats[c].slice(0, 3).forEach(function (m) { items.push('<span class="cat">' + catName(c) + "</span>" + h(m)); }); });
    (res.rules || []).forEach(function (r) { items.push('<span class="cat">' + catName("grammaire") + "</span>" + L(h(r.fr), h(r.en)) + (RULE_LESSON[r.id] ? ' <a href="#lesson-' + RULE_LESSON[r.id] + '">Revoir la leçon</a>' : "")); });
    return items.length ? "<ul>" + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "";
  }
  function gameHead(key, extra, titleOverride) {
    var g = GAMES[key];
    var bar = "";
    if (!ctxSession && series && series.game === key) {
      bar = '<div class="sessbar"><span class="small muted num">Exercice ' + Math.min(series.k + 1, series.n) + " / " + series.n + '</span><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + series.n + '" aria-valuenow="' + series.k + '"><i style="width:' + Math.round(series.k / series.n * 100) + '%"></i></div><b class="num small" style="color:var(--brand-ink)">' + (series.base + series.bonus) + " pts</b></div>";
    }
    return bar + '<div class="gamehead">' + (ctxSession ? "" : '<a class="back" href="' + (key === "conj" ? "#g-conj" : key === "music" ? "#g-music" : "#games") + '">' + ic("back") + (key === "conj" ? "Conjugaison" : key === "music" ? "Chansons" : "Jeux") + "</a>") + illus(key, 52) + '<h1 style="font-size:clamp(24px,4vw,32px);flex:1 1 auto">' + (titleOverride || g.t) + "</h1>" + (extra || "") + "</div>";
  }
  function lvlBadge(l) { return '<span class="badge lvl">' + h(l) + "</span>"; }
  var TIMER_LIMIT = 60;
  var activeTimer = null;
  function timerRow() { if (ctxSession) return ""; return '<div class="row between" style="margin:-4px 0 12px"><label class="row small" style="gap:6px"><input type="checkbox" id="tm"' + (S().settings.timer ? " checked" : "") + '> Chronomètre (1 min)</label><span class="num muted" id="clock"></span></div>'; }
  function attachTimer(el, onExpire, opts) {
    opts = opts || {};
    if (activeTimer) activeTimer.stop();
    var limit = opts.limit || TIMER_LIMIT;
    var timerOn = opts.force || (!ctxSession && !!S().settings.timer), t0 = Date.now(), timer = null, over = false;
    function clock() {
      var c = $("#clock", el); if (!c) return;
      if (!timerOn) { c.textContent = ""; return; }
      var remaining = limit - Math.floor((Date.now() - t0) / 1000);
      if (remaining <= 0) { c.textContent = "0 s"; if (!over) { over = true; clearInterval(timer); onExpire(); } return; }
      c.textContent = remaining + " s";
    }
    function start() { clearInterval(timer); if (timerOn) { t0 = Date.now(); timer = setInterval(clock, 500); } clock(); }
    start();
    var cb = $("#tm", el);
    if (cb) cb.addEventListener("change", function (e) { if (over) { e.target.checked = timerOn; return; } timerOn = e.target.checked; S().settings.timer = timerOn; NE.save(); start(); });
    var ctl = { stop: function () { over = true; clearInterval(timer); }, isOver: function () { return over; } };
    activeTimer = ctl;
    return ctl;
  }
  function bindSeg(root, attr, cb) {
    $$("[" + attr + "]", root).forEach(function (b) { b.addEventListener("click", function () { $$("[" + attr + "]", root).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); cb(b.getAttribute(attr)); }); });
  }
  function seg(attr, opts, cur) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" ' + attr + '="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + "</button>"; }).join("") + "</div>"; }
  function vocabGrid(cur) {
    var rubrics = ["oral", "findword", "translate", "dictation", "speak", "listen", "conj", "describe", "writing", "comprehension"];
    var all = '<button type="button" class="vcard all" data-vocab="both" aria-pressed="' + (cur === "both") + '"><span class="vi">' + ic("sparkle") + '</span><span class="stack" style="gap:2px"><b>Toutes les rubriques</b><span class="small" style="color:var(--muted)">Séance mixte, un peu de tout</span></span></button>';
    var cards = rubrics.map(function (k) { var g = GAMES[k]; return '<button type="button" class="vcard" data-vocab="' + k + '" aria-pressed="' + (cur === k) + '">' + illus(k, 48) + "<b>" + g.t + "</b></button>"; }).join("");
    return '<div class="vocab-grid" role="group">' + cards + all + "</div>";
  }
  function onEnter(input, fn) { input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); fn(); } }); }
  function micInto(btn, input, lang) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (btn.classList.contains("rec")) { NE.stopListening(); return; }
      btn.classList.add("rec"); var old = btn.innerHTML; btn.innerHTML = ic("stop") + "J'écoute…";
      NE.listen({ lang: lang }).then(function (alts) { input.value = alts[0].t; input.focus(); })
        .catch(function (e) { toast(NE.micError(e.code), 4200); })
        .then(function () { btn.classList.remove("rec"); btn.innerHTML = old; });
    });
  }

  /* ---------- Contexte de jeu (libre ou séance) ---------- */
  var ctxSession = null;
  var series = null;
  var SERIES_LEN = { mywords: 10, conj: 8, music: 6, translate: 8, oral: 10, findword: 10, match: 3, speak: 6, dictation: 6, listen: 6, order: 8, chat: 1, guess: 6, describe: 1, writing: 1, comprehension: 1 };
  function startSeries(game) { series = { game: game, n: SERIES_LEN[game] || 8, k: 0, base: 0, bonus: 0, max: 0, ok: 0, part: 0, ko: 0, combo: 0, best: 0, t0: Date.now() }; }
  function report(game, st, res, pts, max) {
    if (ctxSession) ctxSession.results.push({ game: game, st: st, cats: (res && res.cats) || {}, rules: (res && res.rules) || [] });
    else if (series && series.game === game) {
      var p = pts !== undefined ? pts : st === "ok" ? 10 : st === "part" ? 5 : 0;
      series.base += p; series.max += max !== undefined ? max : 10; series[st]++; series.k++;
      if (st === "ok") { series.combo++; if (series.combo >= 3) series.bonus += 2; } else series.combo = 0;
      series.best = Math.max(series.best, series.combo);
      var b = $(".sessbar b", view); if (b) b.textContent = (series.base + series.bonus) + " pts";
      var bi = $(".sessbar .pbar i", view); if (bi) bi.style.width = Math.round(series.k / series.n * 100) + "%";
      if (series.combo >= 3) toast("Série de " + series.combo + " bonnes réponses : +2 points bonus", 1800);
    }
  }
  function stars(pct) { var n = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0; return '<span class="stars" aria-label="' + n + ' étoile(s) sur 3">' + [0, 1, 2].map(function (i) { return '<svg viewBox="0 0 24 24" class="' + (i < n ? "on" : "") + '"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>'; }).join("") + "</span>"; }
  function showScore() {
    var sr = series, g = GAMES[sr.game], total = sr.base + sr.bonus, pct = sr.max ? Math.round(sr.base / sr.max * 100) : 0;
    var secs = Math.round((Date.now() - sr.t0) / 1000), best = S().best || (S().best = {}), prev = best[sr.game];
    var record = !prev || pct > prev.pct || (pct === prev.pct && total > prev.pts);
    if (record) best[sr.game] = { pct: pct, pts: total, date: Date.now() };
    NE.save();
    var msg = pct >= 90 ? "Excellent !" : pct >= 70 ? "Très bien !" : pct >= 40 ? "Bon travail, continuez !" : "Ça viendra avec la pratique.";
    view.innerHTML = '<div class="ex-wrap stack"><div class="card score pop"><div class="row" style="gap:16px;flex-wrap:nowrap">' + illus(sr.game, 76) + '<div class="stack" style="gap:4px"><span class="eyebrow">Fin de la série · ' + h(g.t) + "</span><h1>" + msg + "</h1></div></div>" + '<div class="bigscore num">' + total + "<small> pts</small></div>" + stars(pct) + (record ? '<span class="badge ok" style="justify-self:center">Nouveau record personnel !</span>' : '<span class="hint" style="text-align:center">Record : ' + prev.pct + " % (" + prev.pts + " pts)</span>") +
      '<div class="scoregrid num"><div><b>' + pct + ' %</b><span>précision</span></div><div><b>' + sr.ok + '</b><span>réussis</span></div><div><b>' + sr.part + '</b><span>presque</span></div><div><b>' + sr.ko + '</b><span>ratés</span></div><div><b>' + sr.best + '</b><span>meilleure série</span></div><div><b>' + (secs >= 60 ? Math.floor(secs / 60) + " min " + (secs % 60) + " s" : secs + " s") + "</b><span>durée</span></div></div>" +
      '<p class="hint" style="text-align:center">Barème : ' + ({ guess: "jusqu'à 10 points par mot (−1 par erreur, −2 par indice)", chat: "10 points par réponse sans correction, 5 avec correction", match: "10 points par manche sans erreur, 5 avec 1 ou 2 erreurs" }[sr.game] || "10 points par bonne réponse, 5 si presque") + ", +2 de bonus à partir de 3 bonnes réponses d'affilée.</p>" + '</div><div class="row"><button class="btn primary" id="again">' + ic("refresh") + 'Rejouer une série</button><a class="btn soft" href="#games">Changer de jeu</a><a class="btn ghost" href="#progress">Ma progression</a></div></div>';
    $("#again").addEventListener("click", function () { if (sr.replay) { sr.replay(); return; } startSeries(sr.game); matchSeries = 1; GAMES[sr.game].run(view); });
    window.scrollTo(0, 0);
  }
  function afterRecord(r) { if (r && r.promo) toast("Bravo ! Vous passez au niveau " + r.promo + " 🎉", 4200); }
  function nextRow(key, again) {
    var row = document.createElement("div"); row.className = "row"; row.style.marginTop = "6px";
    var done = !ctxSession && series && series.game === key && series.k >= series.n;
    if (ctxSession) row.innerHTML = '<button class="btn primary block" type="button" data-next>Continuer</button>';
    else if (done) row.innerHTML = '<button class="btn primary" type="button" data-next>Voir mon score</button>';
    else if (key === "conj") row.innerHTML = '<button class="btn primary" type="button" data-next>Question suivante</button><a class="btn ghost" href="' + (series && series.lesson ? "#conj-" + series.lesson : "#g-conj") + '">' + ic("back") + 'Retour</a>';
    else row.innerHTML = '<button class="btn primary" type="button" data-next>Question suivante</button><a class="btn ghost" href="#games">Changer de jeu</a>';
    $("[data-next]", row).addEventListener("click", function () { if (ctxSession) ctxSession.advance(); else if (done) showScore(); else (again || function () { GAMES[key].run(view); })(); });
    setTimeout(function () { var b = $("[data-next]", row); if (b) b.focus({ preventScroll: true }); }, 50);
    return row;
  }

  /* ---------- Choix adaptatifs ---------- */
  function focusLevel() { var fl = S().settings.focusLevel; return fl && NE.LVLS.indexOf(fl) >= 0 ? fl : ""; }
  function pickSentence(filter) {
    var fl = focusLevel();
    var due = NE.dueItems("s").map(function (id) { return NE.sentById[id]; }).filter(Boolean).filter(function (s) { return recent.indexOf(s.id) < 0 && (!filter || filter(s)) && (!fl || s.lvl === fl); });
    var lvlOk = function (s) { return fl ? s.lvl === fl : Math.abs(NE.lvlIndex(s.lvl) - NE.lvlIndex(S().level || "A2")) <= 1; };
    due = due.filter(lvlOk);
    if (due.length && Math.random() < 0.6) return due[0];
    var pool = NE.levelPool(fresh(NE.sentences.filter(function (s) { return (!filter || filter(s)) && (!fl || s.lvl === fl); })), fl ? { lvl: fl } : undefined);
    return pool[0] || NE.pick(fl ? NE.sentences.filter(function (s) { return s.lvl === fl; }) : NE.sentences);
  }
  function pickWord(filter) {
    var fl = focusLevel();
    var due = NE.dueItems("w").map(function (id) { return NE.wordById[id]; }).filter(Boolean).filter(function (w) { return recent.indexOf(w.id) < 0 && (!filter || filter(w)) && (!fl || w.lvl === fl); });
    if (due.length && Math.random() < 0.7) return due[0];
    /* Rappel : de temps en temps, un ancien mot acquis revient même s'il n'est pas encore « dû » */
    if (!fl && Math.random() < 0.22) { var old = oldAcquired(filter); if (old) return old; }
    var pool = NE.levelPool(fresh(NE.words.filter(function (w) { return (!filter || filter(w)) && (!fl || w.lvl === fl); })), fl ? { lvl: fl } : undefined);
    return pool[0] || NE.pick(fl ? NE.words.filter(function (w) { return w.lvl === fl; }) : NE.words);
  }
  function wc(s) { return s.en[0].split(/\s+/).length; }
  function acquired(minB) { var srs = S().srs; return NE.words.filter(function (w) { var r = srs[w.id]; return r && r.b >= (minB || 2); }); }
  function oldAcquired(filter) {
    var seen = S().seen || {}, now = Date.now();
    var c = acquired(2).filter(function (w) { return (!filter || filter(w)) && recent.indexOf(w.id) < 0 && now - (seen[w.id] || 0) > 3 * 864e5; });
    if (!c.length) return null;
    c.sort(function (a, b) { return (seen[a.id] || 0) - (seen[b.id] || 0); });
    return NE.pick(c.slice(0, 8));
  }

  /* ---------- Jeu 1 : traduire des phrases ---------- */
  var TRANSLATE_TEST_TIME = { A1: 60, A2: 50, B1: 45, B2: 35, C1: 30, C2: 25 };
  function gTranslate(el) {
    var s = pickSentence(); remember(s.id);
    var attempts = 0, custom = S().custom[s.id] || [];
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = TRANSLATE_TEST_TIME[s.lvl] || 45;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("translate", lvlBadge(s.lvl)) + tRow + '<div class="card stack" id="box"><span class="eyebrow">' + L("Traduis en anglais", "Translate into English") + '</span><p class="prompt">' + h(s.fr) + '</p><textarea class="field" id="ans" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Écris ta phrase en anglais…" aria-label="Ta traduction en anglais"></textarea><div class="row"><button class="btn primary" id="ok">' + ic("check") + "Valider</button>" + (NE.canRecognize ? '<button class="btn soft" id="mic">' + ic("mic") + "Répondre à l'oral</button>" : "") + '<button class="btn ghost" id="skip">Je ne sais pas</button></div><div id="out" class="stack"></div></div></div>';
    var ans = $("#ans", el), out = $("#out", el);
    ans.focus({ preventScroll: true });
    micInto($("#mic", el), ans);
    onEnter(ans, check);
    $("#ok", el).addEventListener("click", check);
    $("#skip", el).addEventListener("click", function () { attempts = 2; finish(NE.gradeEnglish(ans.value || "", s.en.concat(custom)), true); });
    var timerCtl = attachTimer(el, function () { var sk = $("#skip", el); if (sk && !sk.disabled) sk.click(); }, testTimed ? { force: true, limit: tLimit } : {});
    function check() {
      if (!ans.value.trim()) { ans.classList.remove("shake"); void ans.offsetWidth; ans.classList.add("shake"); return; }
      var res = NE.gradeEnglish(ans.value, s.en.concat(custom)); attempts++;
      if (res.status !== "ok" && attempts === 1) {
        var cats = Object.keys(res.cats).map(function (c) { return catName(c) + " (" + res.cats[c].length + ")"; }).join(", ");
        out.innerHTML = fbBox("part", L("Pas tout à fait, essaie encore", "Not quite, try again"), "<p>" + L("Indice : vérifie", "Hint: check") + " " + h(cats || catName("grammaire")) + ". " + L("La phrase commence par", "It starts with") + " « <b>" + h(res.ref.split(" ")[0]) + "</b> ».</p>" + (res.rules[0] ? "<p>" + L(h(res.rules[0].fr), h(res.rules[0].en)) + "</p>" : "") + '<div class="row"><button class="btn primary" id="retry">Réessayer</button><button class="btn ghost" id="show">Voir la correction</button></div>');
        $("#box", el).classList.add("shake");
        $("#retry", el).addEventListener("click", function () { out.innerHTML = ""; ans.focus(); ans.select(); });
        $("#show", el).addEventListener("click", function () { finish(res); });
        return;
      }
      finish(res);
    }
    function finish(res, skipped) {
      timerCtl.stop();
      ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true; if ($("#mic", el)) $("#mic", el).disabled = true;
      var st = skipped ? "ko" : res.status === "ok" && attempts > 1 ? "part" : res.status;
      NE.grade(s.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      afterRecord(NE.record("translate", st, s.lvl, st === "ok" ? null : res.cats, res.rules));
      report("translate", st, res);
      var title = res.status === "ok" ? (attempts > 1 ? L("Correct au 2e essai !", "Correct on second try!") : LBL.ok()) : LBL[st]();
      var also = s.en.filter(function (x) { return x !== res.ref; }).slice(0, 2);
      var ex = NE.glossFor(res.ref)[0];
      var inner = "<dl>" + (ans.value.trim() ? "<dt>" + L("Ta réponse", "Yours") + "</dt><dd>" + (res.status === "ok" ? h(ans.value) : diffHtml(res.ops)) + "</dd>" : "") + "<dt>" + L("Correction", "Answer") + "</dt><dd><b>" + h(res.ref) + "</b></dd>" + (also.length ? "<dt>" + L("Aussi accepté", "Also OK") + "</dt><dd>" + also.map(h).join("<br>") + "</dd>" : "") + "</dl>";
      if (res.status === "ok" && res.variantIdx > 0) inner += '<p class="small"><span class="cat">' + catName("naturel") + "</span>" + L("Ta phrase est juste. Formulation la plus courante :", "Yours is correct. Most common wording:") + " « " + h(s.en[0]) + " »</p>";
      if (res.status !== "ok") inner += explainList(res);
      inner += '<p class="small"><b>' + L("Le point clé", "Key point") + " :</b> " + h(s.tip) + "</p>";
      if (ex && res.status !== "ok") inner += '<p class="small muted">' + L("Autre exemple", "Another example") + " : <i>" + h(ex.ex) + "</i> — " + h(ex.exFr) + "</p>";
      inner += '<div class="row">' + speakBtns(res.ref) + (res.status !== "ok" && ans.value.trim() ? '<button class="btn ghost small" id="mine">Je pense que ma réponse est correcte</button>' : "") + (res.status !== "ok" && ans.value.trim() && NE.aiOn() ? '<button class="btn teal" id="askai">' + ic("sparkle") + "Demander à Naomie</button>" : "") + '</div><div id="aiout"></div>';
      out.innerHTML = fbBox(st, title, inner);
      out.appendChild(nextRow("translate"));
      NE.speak(res.ref);
      var mine = $("#mine", el);
      if (mine) mine.addEventListener("click", function () {
        (S().custom[s.id] = S().custom[s.id] || []).push(ans.value.trim()); NE.grade(s.id, 2); NE.save();
        mine.disabled = true; mine.textContent = "Ajoutée aux réponses acceptées ✓";
      });
      var ask = $("#askai", el);
      if (ask) ask.addEventListener("click", function () {
        ask.disabled = true; ask.innerHTML = ic("sparkle") + "Naomie réfléchit…";
        NE.ai("check_translation", { french: s.fr, answer: ans.value, references: s.en }).then(function (r) {
          $("#aiout", el).innerHTML = fbBox(r.status === "correct" ? "ok" : r.status === "partial" ? "part" : "ko", "Avis de Naomie", "<p>" + h(r.explanation || "") + "</p>" + (r.corrected ? "<p><b>" + h(r.corrected) + "</b></p>" : ""));
          if (r.status === "correct") { (S().custom[s.id] = S().custom[s.id] || []).push(ans.value.trim()); NE.grade(s.id, 2); NE.save(); }
          ask.innerHTML = ic("sparkle") + "Réponse reçue";
        }).catch(function () { ask.disabled = false; ask.innerHTML = ic("sparkle") + "Redemander à Naomie"; toast("Naomie ne répond pas. Vérifiez l'adresse dans Réglages."); });
      });
    }
  }

  /* ---------- Jeu 2 : traduire des mots ---------- */
  function stripFr(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, " ").replace(/^\s*(le|la|les|l'|un|une|des|du|se|s'|de|d')\s*/, "").replace(/\s+/g, " ").trim(); }
  function stripEn(s) { return NE.normEn(s).filter(function (t, i) { return !(i === 0 && ["to", "a", "an", "the"].indexOf(t) >= 0); }).join(" "); }
  var ORAL_TEST_TIME = { A1: 20, A2: 18, B1: 15, B2: 12, C1: 10, C2: 8 };
  function gOral(el) {
    var dir = S().settings.oralDir || "en-fr";
    var w = pickWord(function (x) { return x.en.length <= 22; }); remember(w.id);
    var q = dir === "en-fr" ? w.en : w.fr.join(" / ");
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = ORAL_TEST_TIME[w.lvl] || 15;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("oral", lvlBadge(w.lvl)) + tRow + '<div class="row between" style="margin-bottom:14px">' + seg("data-dir", [["en-fr", "Anglais → français"], ["fr-en", "Français → anglais"]], dir) + '</div><div class="card stack" id="box"><span class="eyebrow">' + (dir === "en-fr" ? "Écoutez le mot. Que veut-il dire ?" : "Comment dit-on en anglais ?") + '</span><div class="row between"><p class="prompt">' + h(q) + "</p>" + (dir === "en-fr" ? speakBtns(w.en) : "") + '</div><span class="hint">' + h(w.pos) + '</span><input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (dir === "en-fr" ? "Traduction en français" : "Traduction en anglais") + '" aria-label="Ta traduction"><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je ne sais pas</button></div><div id="out" class="stack"></div></div></div>';
    bindSeg(el, "data-dir", function (v) { S().settings.oralDir = v; NE.save(); timerCtl.stop(); gOral(el); });
    limitPlays(el);
    var done = false;
    var timerCtl = attachTimer(el, function () { var sk = $("#skip", el); if (sk && !sk.disabled) sk.click(); }, testTimed ? { force: true, limit: tLimit } : {});
    function finish(st, given) {
      timerCtl.stop();
      if (done) return; done = true;
      NE.grade(w.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : st === "part" ? { orthographe: [given] } : { vocabulaire: [w.en] };
      afterRecord(NE.record("oral", st, w.lvl, cats)); report("oral", st, { cats: cats || {} });
      var inner = "<dl><dt>Anglais</dt><dd><b>" + h(w.en) + "</b></dd><dt>Français</dt><dd>" + h(w.fr.join(", ")) + "</dd><dt>Nature</dt><dd>" + h(w.pos) + "</dd>" + (given && st !== "ok" ? "<dt>Ta réponse</dt><dd>" + h(given) + "</dd>" : "") + "</dl>" +
        '<p><i>' + h(w.ex) + "</i><br><span class=\"muted\">" + h(w.exFr) + "</span></p>" + (w.note ? '<p class="small"><b>À savoir :</b> ' + h(w.note) + "</p>" : "") +
        '<div class="row">' + speakBtns(w.en, { label: "Le mot" }) + '<button class="btn ghost" data-say="' + h(w.ex) + '">' + ic("speaker") + "L'exemple</button></div>";
      $("#out", el).innerHTML = fbBox(st, st === "part" ? L("Presque : attention à l'orthographe", "Almost: watch the spelling") : LBL[st](), inner);
      $("#out", el).appendChild(nextRow("oral"));
      if (st !== "ok") $("#box", el).classList.add("shake");
      NE.speak(w.en);
    }
    var ans = $("#ans", el); ans.focus({ preventScroll: true });
    var check = function () {
      var v = ans.value.trim(); if (!v) return;
      var st;
      if (dir === "en-fr") {
        var a = stripFr(v), alts = w.fr.map(stripFr);
        st = alts.some(function (x) { return x === a || (" " + a + " ").indexOf(" " + x + " ") >= 0; }) ? "ok" : alts.some(function (x) { return NE.lev(x, a) <= (x.length >= 6 ? 2 : 1); }) ? "part" : "ko";
      } else {
        var b = stripEn(v), t = stripEn(w.en);
        st = b === t ? "ok" : NE.lev(b, t) <= (t.length >= 6 ? 2 : 1) ? "part" : "ko";
      }
      ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true; finish(st, v);
    };
    onEnter(ans, check); $("#ok", el).addEventListener("click", check);
    $("#skip", el).addEventListener("click", function () { ans.disabled = true; finish("ko", ""); });
  }

  var FINDWORD_TEST_TIME = { A1: 8, A2: 7, B1: 6, B2: 5, C1: 4, C2: 3 };
  function gFindWord(el) {
    var dir = S().settings.findDir || "en-fr";
    var w = pickWord(function (x) { return x.en.length <= 22; }); remember(w.id);
    var q = dir === "en-fr" ? w.en : w.fr.join(" / ");
    var same = NE.shuffle(NE.words.filter(function (x) { return x.id !== w.id && x.pos === w.pos && Math.abs(NE.lvlIndex(x.lvl) - NE.lvlIndex(w.lvl)) <= 1; }));
    if (same.length < 3) same = NE.shuffle(NE.words.filter(function (x) { return x.id !== w.id; }));
    var opts = NE.shuffle([w].concat(same.slice(0, 3)));
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = FINDWORD_TEST_TIME[w.lvl] || 5;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("findword", lvlBadge(w.lvl)) + tRow + '<div class="row between" style="margin-bottom:14px">' + seg("data-dir", [["en-fr", "Anglais → français"], ["fr-en", "Français → anglais"]], dir) + '</div><div class="card stack" id="box"><span class="eyebrow">' + (dir === "en-fr" ? "Que veut dire ce mot ?" : "Comment dit-on en anglais ?") + '</span><div class="row between"><p class="prompt">' + h(q) + "</p>" + (dir === "en-fr" ? speakBtns(w.en) : "") + '</div><span class="hint">' + h(w.pos) + '</span><div class="opts">' + opts.map(function (o) { return '<button class="opt" data-id="' + o.id + '">' + h(dir === "en-fr" ? o.fr.slice(0, 2).join(" / ") : o.en) + "</button>"; }).join("") + '</div><div id="out" class="stack"></div></div></div>';
    bindSeg(el, "data-dir", function (v) { S().settings.findDir = v; NE.save(); timerCtl.stop(); gFindWord(el); });
    var done = false;
    var timerCtl = attachTimer(el, function () { $$(".opt", el).forEach(function (x) { x.disabled = true; if (x.getAttribute("data-id") === w.id) x.classList.add("good"); }); finish("ko", ""); }, testTimed ? { force: true, limit: tLimit } : {});
    function finish(st, given) {
      timerCtl.stop();
      if (done) return; done = true;
      NE.grade(w.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : { vocabulaire: [w.en] };
      afterRecord(NE.record("findword", st, w.lvl, cats)); report("findword", st, { cats: cats || {} });
      var inner = "<dl><dt>Anglais</dt><dd><b>" + h(w.en) + "</b></dd><dt>Français</dt><dd>" + h(w.fr.join(", ")) + "</dd><dt>Nature</dt><dd>" + h(w.pos) + "</dd>" + (given && st !== "ok" ? "<dt>Ta réponse</dt><dd>" + h(given) + "</dd>" : "") + "</dl>" +
        '<p><i>' + h(w.ex) + "</i><br><span class=\"muted\">" + h(w.exFr) + "</span></p>" + (w.note ? '<p class="small"><b>À savoir :</b> ' + h(w.note) + "</p>" : "") +
        '<div class="row">' + speakBtns(w.en, { label: "Le mot" }) + '<button class="btn ghost" data-say="' + h(w.ex) + '">' + ic("speaker") + "L'exemple</button></div>";
      $("#out", el).innerHTML = fbBox(st, LBL[st](), inner);
      $("#out", el).appendChild(nextRow("findword"));
      if (st !== "ok") $("#box", el).classList.add("shake");
      NE.speak(w.en);
    }
    $$(".opt", el).forEach(function (b) {
      b.addEventListener("click", function () {
        if (done) return;
        var good = b.getAttribute("data-id") === w.id;
        $$(".opt", el).forEach(function (x) { x.disabled = true; if (x.getAttribute("data-id") === w.id) x.classList.add("good"); });
        if (!good) b.classList.add("wrong");
        finish(good ? "ok" : "ko", b.textContent);
      });
    });
  }

  /* ---------- Jeu 3 : associer ---------- */
  var matchSeries = 1;
  function gMatch(el) {
    var n = Math.min(5 + matchSeries - 1, 8);
    var L0 = NE.lvlIndex(S().level || "A2"), capMa = NE.lvlIndex(S().maxLevel || S().level || "A2"), target = Math.max(0, Math.min(L0, L0 + (matchSeries === 1 ? -1 : 0)));
    var pool = NE.shuffle(fresh(NE.words.filter(function (w) { return w.en.length <= 16 && NE.lvlIndex(w.lvl) <= capMa && Math.abs(NE.lvlIndex(w.lvl) - target) <= (matchSeries > 3 ? 1 : 0); })));
    var used = {}, pairs = [];
    pool.forEach(function (w) { if (pairs.length < n && !used[w.fr[0]] && !used[w.en]) { used[w.fr[0]] = used[w.en] = 1; pairs.push(w); } });
    pairs.forEach(function (w) { remember(w.id); });
    var left = NE.shuffle(pairs), right = NE.shuffle(pairs);
    var TIME_LIMIT = 60;
    el.innerHTML = '<div class="ex-wrap">' + gameHead("match", '<span class="badge">Manche ' + matchSeries + "</span>") + '<div class="row between" style="margin-bottom:12px"><span class="hint">Touchez un mot français puis sa traduction anglaise.</span></div>' + timerRow() + '<div class="card stack"><div class="row between"><b class="num" id="score">0 / ' + n + '</b><span class="num muted" id="errs">0 erreur</span></div><div class="mgrid"><div class="mcol">' +
      left.map(function (w) { return '<button class="mcard" data-side="fr" data-id="' + w.id + '">' + h(w.fr[0]) + "</button>"; }).join("") + '</div><div class="mcol">' +
      right.map(function (w) { return '<button class="mcard" data-side="en" data-id="' + w.id + '">' + h(w.en) + "</button>"; }).join("") + '</div></div><div id="out" class="stack"></div></div></div>';
    var sel = { fr: null, en: null }, found = 0, errs = 0, missed = {}, over = false, t0 = Date.now();
    var timerCtl = attachTimer(el, function () { timeUp(); });
    function timeUp() {
      if (over) return;
      $$(".mcard", el).forEach(function (b) { if (!b.classList.contains("done")) { b.disabled = true; missed[b.getAttribute("data-id")] = 1; } });
      end(true);
    }
    $$(".mcard", el).forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.classList.contains("done")) return;
        var side = b.getAttribute("data-side");
        if (sel[side]) sel[side].setAttribute("aria-pressed", "false");
        sel[side] = b; b.setAttribute("aria-pressed", "true");
        if (side === "en") NE.speak(b.textContent);
        if (sel.fr && sel.en) {
          var a = sel.fr, c = sel.en; sel = { fr: null, en: null };
          if (a.getAttribute("data-id") === c.getAttribute("data-id")) {
            [a, c].forEach(function (x) { x.classList.add("done"); x.setAttribute("aria-pressed", "false"); x.disabled = true; });
            found++; $("#score", el).textContent = found + " / " + n;
            NE.speak(c.textContent);
            if (found === n) end();
          } else {
            errs++; missed[a.getAttribute("data-id")] = 1;
            $("#errs", el).textContent = errs + (errs > 1 ? " erreurs" : " erreur");
            [a, c].forEach(function (x) { x.classList.add("bad", "shake"); x.setAttribute("aria-pressed", "false"); setTimeout(function () { x.classList.remove("bad", "shake"); }, 500); });
          }
        }
      });
    });
    function end(timedOut) {
      if (over) return; over = true;
      timerCtl.stop();
      var secs = Math.round((Date.now() - t0) / 1000);
      var unresolved = n - found;
      var problems = errs + (timedOut ? unresolved : 0);
      var st = problems === 0 ? "ok" : problems <= 2 ? "part" : "ko";
      pairs.forEach(function (w) { NE.grade(w.id, missed[w.id] ? 0 : 2); });
      afterRecord(NE.record("match", st, NE.LVLS[target], Object.keys(missed).length ? { vocabulaire: Object.keys(missed) } : null));
      report("match", st, { cats: Object.keys(missed).length ? { vocabulaire: Object.keys(missed) } : {} });
      var out = $("#out", el);
      var title = timedOut ? "Temps écoulé ! " + found + " / " + n + " paires trouvées" : errs === 0 ? L("Parfait, aucune erreur !", "Perfect, no mistakes!") : errs + " erreur" + (errs > 1 ? "s" : "") + ", " + n + " paires trouvées";
      out.innerHTML = fbBox(st, title, "<p>Temps : <b class=\"num\">" + (timedOut ? TIME_LIMIT : secs) + " s</b>." + (Object.keys(missed).length ? " À revoir : " + Object.keys(missed).map(function (id) { var w = NE.wordById[id]; return "<b>" + h(w.en) + "</b> (" + h(w.fr[0]) + ")"; }).join(", ") + "." : "") + "</p>");
      var nr = nextRow("match", function () { matchSeries++; gMatch(el); });
      var nb = $("[data-next]", nr); if (nb && !ctxSession && nb.textContent === "Question suivante") nb.textContent = "Manche suivante (plus difficile)";
      out.appendChild(nr);
    }
  }

  /* ---------- Jeu 4 : prononciation ---------- */
  function gSpeak(el) {
    var mode = S().settings.speakMode || "words", item;
    if (mode === "words") {
      if (Math.random() < 0.5) { var p = NE.pick(fresh(NE.pron)); var w0 = NE.words.filter(function (w) { return w.en.toLowerCase() === p.w; })[0]; item = { id: p.id, text: p.w, ipa: p.ipa, syl: p.syl, tip: p.tip, fr: w0 ? w0.fr.join(", ") : "" }; }
      else { var w = pickWord(function (x) { return !/\s/.test(x.en) && x.en.length > 3; }); item = { id: w.id, text: w.en, fr: w.fr.join(", "), lvl: w.lvl }; var pp = NE.pron.filter(function (p2) { return p2.w === w.en.toLowerCase(); })[0]; if (pp) { item.ipa = pp.ipa; item.syl = pp.syl; item.tip = pp.tip; } }
    } else {
      var s = pickSentence(function (x) { return wc(x) <= 7; }); item = { id: s.id, text: s.en[0], fr: s.fr, lvl: s.lvl };
    }
    remember(item.id);
    var tries = 0, done = false;
    el.innerHTML = '<div class="ex-wrap">' + gameHead("speak", item.lvl ? lvlBadge(item.lvl) : "") + timerRow() + '<div class="row" style="margin-bottom:14px">' + seg("data-sm", [["words", "Mots difficiles"], ["phrases", "Phrases courtes"]], mode) + '</div><div class="card stack" id="box"><span class="eyebrow" style="text-align:center">Écoutez, puis répétez à voix haute</span><p class="' + (mode === "words" ? "bigword" : "prompt") + '" style="text-align:center">' + h(item.text) + "</p>" + (item.ipa ? '<p class="ipa">' + h(item.ipa) + "</p>" : "") + (item.syl ? '<p class="syl">' + h(item.syl) + "</p>" : "") + (item.fr ? '<p class="hint" style="text-align:center">' + h(item.fr) + "</p>" : "") +
      '<div class="row" style="justify-content:center">' + speakBtns(item.text, { primary: false }) + "</div>" +
      (NE.canRecognize ? '<button class="btn primary block" id="mic" style="min-height:58px;font-size:17px">' + ic("mic") + "Appuyez et répétez</button>" : '<div class="heard small"><b>Reconnaissance vocale indisponible ici.</b> ' + (NE.canRecord ? "Enregistrez-vous, puis comparez avec le modèle." : "Répétez à voix haute après le modèle, puis évaluez-vous.") + "</div>" + (NE.canRecord ? '<button class="btn primary block" id="recb">' + ic("mic") + "M'enregistrer (4 s)</button><div id=\"play\"></div>" : "") + '<div class="row"><button class="btn soft" id="selfok">C\'était bien</button><button class="btn ghost" id="selfko">À retravailler</button></div>') +
      '<div id="out" class="stack"></div><p class="hint">La reconnaissance vocale vérifie que la machine comprend le mot prononcé. Elle ne mesure pas précisément votre accent.</p></div></div>';
    bindSeg(el, "data-sm", function (v) { S().settings.speakMode = v; NE.save(); timerCtl.stop(); gSpeak(el); });
    setTimeout(function () { NE.speak(item.text); }, 250);
    var timerCtl = attachTimer(el, function () { finish("ko", ""); });
    function finish(st, heard) {
      timerCtl.stop();
      if (done) return; done = true;
      if (item.id[0] === "w" || mode !== "words") NE.grade(item.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : { prononciation: [item.text] };
      afterRecord(NE.record("speak", st, item.lvl || S().level, cats)); report("speak", st, { cats: cats || {} });
      $("#out", el).innerHTML = fbBox(st, st === "ok" ? (tries > 1 ? "Réussi après " + tries + " essais !" : L("Parfaitement reconnu !", "Clearly recognised!")) : st === "part" ? "Vous y êtes presque" : "On le retravaillera", (heard ? '<p class="heard">J\'ai compris : « ' + h(heard) + " »</p>" : "") + (item.tip ? "<p class=\"small\">" + h(item.tip) + "</p>" : ""));
      $("#out", el).appendChild(nextRow("speak"));
      $$("#mic,#recb,#selfok,#selfko", el).forEach(function (b) { b.disabled = true; });
    }
    var mic = $("#mic", el);
    if (mic) mic.addEventListener("click", function () {
      if (mic.classList.contains("rec")) { NE.stopListening(); return; }
      mic.classList.add("rec"); mic.innerHTML = ic("stop") + "J'écoute… parlez maintenant";
      NE.listen({ timeout: 6000 }).then(function (alts) {
        tries++;
        var m = NE.matchSpoken(alts, item.text);
        if (m.ok) finish(tries === 1 ? "ok" : "part", m.heard);
        else {
          $("#box", el).classList.remove("shake"); void el.offsetWidth; $("#box", el).classList.add("shake");
          $("#out", el).innerHTML = fbBox("ko", "Pas encore reconnu (essai " + tries + ")", '<p class="heard">J\'ai compris : « ' + h(m.heard) + " »</p><p class=\"small\">" + (item.syl ? "Découpez : <b>" + h(item.syl) + "</b> (la syllabe en majuscules porte l'accent). " : "") + (item.tip ? h(item.tip) + " " : "") + "Réécoutez au ralenti, puis réessayez.</p>" + (tries >= 3 ? '<button class="btn ghost" id="pass">Passer ce mot</button>' : ""));
          var pass = $("#pass", el); if (pass) pass.addEventListener("click", function () { finish("ko", m.heard); });
          NE.speak(item.text, { slow: true });
        }
      }).catch(function (e) { $("#out", el).innerHTML = fbBox("part", "Micro", "<p>" + h(NE.micError(e.code)) + "</p>"); })
        .then(function () { mic.classList.remove("rec"); mic.innerHTML = ic("mic") + "Appuyez et répétez"; });
    });
    var recb = $("#recb", el);
    if (recb) recb.addEventListener("click", function () {
      recb.classList.add("rec"); recb.disabled = true; recb.innerHTML = ic("mic") + "Enregistrement…";
      NE.record5s(4).then(function (url) {
        $("#play", el).innerHTML = '<p class="small"><b>Votre voix :</b></p><audio controls src="' + url + '" style="width:100%"></audio>';
      }).catch(function () { toast("Micro refusé ou indisponible."); }).then(function () { recb.classList.remove("rec"); recb.disabled = false; recb.innerHTML = ic("mic") + "M'enregistrer à nouveau"; });
    });
    if ($("#selfok", el)) { $("#selfok", el).addEventListener("click", function () { tries = 1; finish("ok"); }); $("#selfko", el).addEventListener("click", function () { finish("ko"); }); }
  }

  /* ---------- Jeu 5 : dictée ---------- */
  var DICT = { courtes: function (s) { return wc(s) <= 6; }, quotidien: function (s) { return (s.topic === "quotidien" || s.topic === "voyage") && wc(s) >= 6 && wc(s) <= 10; }, longues: function (s) { return wc(s) >= 10; }, pro: function (s) { return s.topic === "pro" || s.topic === "finance"; } };
  var DICT_TEST_TIME = { A1: 45, A2: 40, B1: 35, B2: 30, C1: 25, C2: 20 };
  function gDictation(el) {
    var lv = S().settings.dictLevel || "courtes";
    var fl = focusLevel();
    var dpool = NE.sentences.filter(DICT[lv]).filter(function (x) { return !fl || x.lvl === fl; });
    if (!dpool.length) dpool = NE.sentences.filter(DICT[lv]);
    var s = NE.pick(NE.levelPool(fresh(dpool), fl ? { lvl: fl } : undefined).slice(0, 6)); remember(s.id);
    var text = s.en[0], plays = 0;
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = DICT_TEST_TIME[s.lvl] || 30;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("dictation", lvlBadge(s.lvl)) + tRow + '<div class="row" style="margin-bottom:14px">' + seg("data-dl", [["courtes", "Phrases courtes"], ["quotidien", "Quotidien"], ["longues", "Phrases longues"], ["pro", "Anglais pro"]], lv) + '</div><div class="card stack" id="box"><span class="eyebrow">Écoutez et écrivez ce que vous entendez</span><div class="row"><button class="btn primary" id="pl" style="min-height:56px">' + ic("play") + 'Écouter la phrase</button><button class="btn ghost" id="sl">' + ic("slow") + 'Ralenti</button><span class="hint num" id="pc"></span></div><textarea class="field" id="ans" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Écrivez la phrase en anglais…" aria-label="Votre transcription"></textarea><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button></div><div id="out" class="stack"></div></div></div>';
    bindSeg(el, "data-dl", function (v) { S().settings.dictLevel = v; NE.save(); timerCtl.stop(); gDictation(el); });
    var maxPlays = testPlayLimit();
    var play = function (slow) {
      if (plays >= maxPlays) return;
      plays++; $("#pc", el).textContent = plays + " écoute" + (plays > 1 ? "s" : "") + (maxPlays !== Infinity ? " / " + maxPlays : ""); NE.speak(text, { slow: slow });
      if (plays >= maxPlays) { $("#pl", el).disabled = true; $("#sl", el).disabled = true; }
    };
    limitPlays(el, "#pl,#sl");
    $("#pl", el).addEventListener("click", function () { play(false); $("#ans", el).focus({ preventScroll: true }); });
    $("#sl", el).addEventListener("click", function () { play(true); });
    var ans = $("#ans", el), done = false;
    onEnter(ans, check); $("#ok", el).addEventListener("click", check);
    var timerCtl = attachTimer(el, function () { check(true); }, testTimed ? { force: true, limit: tLimit } : {});
    function check(force) {
      if (done) return;
      if (!force && !ans.value.trim()) { ans.classList.remove("shake"); void ans.offsetWidth; ans.classList.add("shake"); return; }
      done = true; timerCtl.stop();
      ans.disabled = true; $("#ok", el).disabled = true;
      var res = NE.gradeEnglish(ans.value, [text], { rules: false });
      var miss = res.ops.filter(function (o) { return o.t === "miss"; }).map(function (o) { return o.ref; });
      var extra = res.ops.filter(function (o) { return o.t === "extra"; }).map(function (o) { return o.got; });
      var wrong = res.ops.filter(function (o) { return o.t === "spell" || o.t === "sub"; }).map(function (o) { return o.got + " → " + o.ref; });
      var st = res.status;
      NE.grade(s.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : { comprehension: miss.concat(wrong) };
      afterRecord(NE.record("dictation", st, s.lvl, cats)); report("dictation", st, { cats: cats || {} });
      var small = miss.filter(function (x) { return ["a", "an", "the", "to", "of", "have", "has", "is", "are", "will", "would", "do", "does", "did", "been"].indexOf(x) >= 0; });
      var inner = "<dl><dt>Phrase</dt><dd><b>" + h(text) + "</b></dd><dt>Vous</dt><dd>" + (st === "ok" ? h(ans.value) : diffHtml(res.ops)) + "</dd><dt>Traduction</dt><dd>" + h(s.fr) + "</dd></dl>";
      var li = [];
      if (miss.length) li.push("<b>Oubliés :</b> " + h(miss.join(", ")));
      if (extra.length) li.push("<b>Ajoutés :</b> " + h(extra.join(", ")));
      if (wrong.length) li.push("<b>Mal orthographiés ou mal entendus :</b> " + h(wrong.join(" ; ")));
      if (small.length) li.push("Les petits mots (" + h(small.join(", ")) + ") sont souvent « avalés » à l'oral : réécoutez au ralenti en vous concentrant sur eux.");
      if (res.score < 0.45) li = ["Votre phrase est très différente de celle entendue : réécoutez-la au ralenti, mot par mot."];
      if (li.length) inner += "<ul>" + li.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
      inner += '<p class="small"><b>Le point clé :</b> ' + h(s.tip) + '</p><div class="row">' + speakBtns(text, { label: "Réécouter" }) + "</div>";
      $("#out", el).innerHTML = fbBox(st, LBL[st](), inner);
      $("#out", el).appendChild(nextRow("dictation"));
      if (st !== "ok") $("#box", el).classList.add("shake");
    }
  }

  /* ---------- Jeu 6 : écouter et traduire en français ---------- */
  var LISTEN_TEST_TIME = { A1: 45, A2: 40, B1: 35, B2: 30, C1: 25, C2: 20 };
  function gListen(el) {
    var s = pickSentence(function (x) { return wc(x) >= 4; }); remember(s.id);
    var text = s.en[0];
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = LISTEN_TEST_TIME[s.lvl] || 30;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("listen", lvlBadge(s.lvl)) + tRow + '<div class="card stack" id="box"><span class="eyebrow">Écoutez la phrase anglaise, puis traduisez-la en français</span><div class="row"><button class="btn primary" id="pl" style="min-height:56px">' + ic("play") + 'Écouter</button><button class="btn ghost" data-say-slow="' + h(text) + '">' + ic("slow") + 'Ralenti</button></div><textarea class="field" id="ans" rows="2" autocomplete="off" placeholder="Votre traduction en français…" aria-label="Votre traduction en français"></textarea><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je n\'ai pas compris</button></div><div id="out" class="stack"></div></div></div>';
    limitPlays(el, "#pl");
    $("#pl", el).addEventListener("click", function () { NE.speak(text); $("#ans", el).focus({ preventScroll: true }); });
    var ans = $("#ans", el);
    onEnter(ans, function () { check(); }); $("#ok", el).addEventListener("click", function () { check(); });
    $("#skip", el).addEventListener("click", function () { check(true); });
    var timerCtl = attachTimer(el, function () { var sk = $("#skip", el); if (sk && !sk.disabled) sk.click(); }, testTimed ? { force: true, limit: tLimit } : {});
    function check(skip) {
      if (!skip && !ans.value.trim()) return;
      timerCtl.stop();
      ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true;
      var r = skip ? { status: "ko", missing: [] } : NE.gradeFrench(ans.value, s.fr);
      show(r.status, r);
      if (!skip && r.status !== "ok" && NE.aiOn()) {
        $("#aiout", el).innerHTML = '<p class="hint">Naomie vérifie le sens…</p>';
        NE.ai("check_meaning", { english: text, answer: ans.value, reference: s.fr }).then(function (a) {
          $("#aiout", el).innerHTML = fbBox(a.status === "correct" ? "ok" : a.status === "partial" ? "part" : "ko", "Avis de Naomie", "<p>" + h(a.explanation || "") + "</p>");
        }).catch(function () { $("#aiout", el).innerHTML = ""; });
      }
    }
    function show(st, r) {
      NE.grade(s.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : { comprehension: [text] };
      afterRecord(NE.record("listen", st, s.lvl, cats)); report("listen", st, { cats: cats || {} });
      var gl = NE.glossFor(text);
      var inner = "<dl><dt>Anglais</dt><dd><b>" + h(text) + "</b></dd><dt>Référence</dt><dd>" + h(s.fr) + "</dd>" + (ans.value.trim() ? "<dt>Vous</dt><dd>" + h(ans.value) + "</dd>" : "") + "</dl>";
      if (st === "ok" && r.score < 1) inner += '<p class="small">Votre traduction utilise d\'autres mots, mais le sens est bon.</p>';
      if (r.negMismatch) inner += '<p class="small"><b>Attention au sens :</b> la phrase est ' + (/\bnot\b|n't|never/.test(text) ? "négative" : "affirmative") + ".</p>";
      if (gl.length) inner += '<p class="small"><b>Expressions importantes :</b> ' + gl.map(function (w) { return "<b>" + h(w.en) + "</b> = " + h(w.fr[0]); }).join(" · ") + "</p>";
      inner += '<p class="small"><b>Structure :</b> ' + h(s.tip) + '</p><div class="row">' + speakBtns(text, { label: "Réécouter" }) + (st !== "ok" && ans.value.trim() ? '<button class="btn ghost small" id="mine">Ma traduction est juste</button>' : "") + '</div><div id="aiout"></div>';
      $("#out", el).innerHTML = fbBox(st, st === "ok" ? "Sens bien compris !" : st === "part" ? "Sens en partie compris" : "Sens à revoir", inner);
      $("#out", el).appendChild(nextRow("listen"));
      var mine = $("#mine", el);
      if (mine) mine.addEventListener("click", function () { var g = S().stats.listen; if (g) { g[st]--; g.ok++; } NE.grade(s.id, 2); NE.save(); mine.disabled = true; mine.textContent = "Noté comme correct ✓"; });
    }
  }

  /* ---------- Jeu 7 : remettre dans l'ordre ---------- */
  var ORD = { facile: function (s) { return wc(s) >= 3 && wc(s) <= 6; }, moyen: function (s) { return wc(s) >= 7 && wc(s) <= 9; }, difficile: function (s) { return wc(s) >= 10; } };
  function gOrder(el) {
    var lv = S().settings.orderLevel || "facile";
    var s = NE.pick(NE.levelPool(fresh(NE.sentences.filter(ORD[lv]))).slice(0, 6)); remember(s.id);
    var target = s.en[0].replace(/[.,!?;:]/g, "").split(/\s+/);
    var display = target.map(function (t, i) { return i === 0 && t !== "I" && !/^[A-Z]{2,}/.test(t) && !/^(Geneva|London|Paris|Zurich|New|York|Friday|Monday|English|Marie|March)$/.test(t) ? t.toLowerCase() : t; });
    var bank = NE.shuffle(display.map(function (t, i) { return { t: t, i: i }; }));
    if (bank.map(function (x) { return x.i; }).join() === display.map(function (_, i) { return i; }).join() && bank.length > 1) bank.reverse();
    var line = [], hints = 0, tries = 0;
    el.innerHTML = '<div class="ex-wrap">' + gameHead("order", lvlBadge(s.lvl)) + timerRow() + '<div class="row" style="margin-bottom:14px">' + seg("data-ol", [["facile", "Facile"], ["moyen", "Moyen"], ["difficile", "Difficile"]], lv) + '</div><div class="card stack" id="box"><span class="eyebrow">Remettez les mots dans l\'ordre</span><p class="muted">' + h(s.fr) + '</p><div class="answerline" id="line" aria-label="Votre phrase"></div><div class="chips" id="bank"></div><div class="row"><button class="btn primary" id="ok" disabled>' + ic("check") + 'Valider</button><button class="btn ghost" id="hint">' + ic("bulb") + 'Indice</button><button class="btn ghost" id="clr">Effacer</button></div><div id="out" class="stack"></div></div></div>';
    bindSeg(el, "data-ol", function (v) { S().settings.orderLevel = v; NE.save(); timerCtl.stop(); gOrder(el); });
    var timerCtl = attachTimer(el, function () {
      $$("#ok,#hint,#clr", el).forEach(function (b) { b.disabled = true; });
      $$(".wchip", el).forEach(function (b) { b.disabled = true; });
      NE.grade(s.id, 0);
      afterRecord(NE.record("order", "ko", s.lvl, { ordre: [s.en[0]] })); report("order", "ko", { cats: { ordre: [s.en[0]] } });
      var got = line.map(function (x) { return x.t; }).join(" ");
      $("#out", el).innerHTML = fbBox("ko", "Temps écoulé", "<dl><dt>Phrase</dt><dd><b>" + h(s.en[0]) + "</b></dd>" + (got ? "<dt>Vous</dt><dd>" + h(got) + "</dd>" : "") + "</dl><p class=\"small\"><b>Le point clé :</b> " + h(s.tip) + '</p><div class="row">' + speakBtns(s.en[0]) + "</div>");
      $("#out", el).appendChild(nextRow("order"));
      NE.speak(s.en[0]);
    });
    function draw() {
      $("#line", el).innerHTML = line.map(function (x, k) { return '<button class="wchip" data-k="' + k + '">' + h(x.t) + "</button>"; }).join("");
      $("#bank", el).innerHTML = bank.map(function (x, k) { return '<button class="wchip" data-b="' + k + '">' + h(x.t) + "</button>"; }).join("");
      $("#ok", el).disabled = bank.length > 0;
      $$("[data-k]", el).forEach(function (b) { b.addEventListener("click", function () { bank.push(line.splice(+b.getAttribute("data-k"), 1)[0]); draw(); }); });
      $$("[data-b]", el).forEach(function (b) { b.addEventListener("click", function () { line.push(bank.splice(+b.getAttribute("data-b"), 1)[0]); draw(); }); });
    }
    draw();
    $("#clr", el).addEventListener("click", function () { bank = bank.concat(line); line = []; draw(); });
    $("#hint", el).addEventListener("click", function () {
      var k = 0; while (k < line.length && line[k].t.toLowerCase() === display[k].toLowerCase()) k++;
      bank = bank.concat(line.splice(k)); var j = -1;
      bank.forEach(function (x, i) { if (j < 0 && x.t.toLowerCase() === display[k].toLowerCase()) j = i; });
      if (j >= 0) { line.push(bank.splice(j, 1)[0]); hints++; } draw();
    });
    $("#ok", el).addEventListener("click", function () {
      var got = line.map(function (x) { return x.t; }).join(" ");
      var gotN = NE.normEn(got).join(" ");
      var good = s.en.some(function (v) { return NE.normEn(v).join(" ") === gotN; });
      tries++;
      if (!good && tries === 1) {
        if (timerCtl.isOver()) return;
        var k = 0; while (k < line.length && line[k].t.toLowerCase() === display[k].toLowerCase()) k++;
        $("#out", el).innerHTML = fbBox("part", "Pas encore", "<p>" + (k ? "Les <b>" + k + "</b> premiers mots sont bien placés. " : "Le début n'est pas encore bon. ") + "Rappel : en anglais, l'ordre de base est <b>sujet + verbe + complément</b>, et les indications de temps se placent souvent en fin de phrase.</p><button class=\"btn primary\" id=\"again\">Corriger ma phrase</button>");
        $("#box", el).classList.add("shake");
        $("#again", el).addEventListener("click", function () { $("#out", el).innerHTML = ""; });
        return;
      }
      timerCtl.stop();
      var st = good ? (hints === 0 && tries === 1 ? "ok" : "part") : "ko";
      NE.grade(s.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = good ? null : { ordre: [s.en[0]] };
      afterRecord(NE.record("order", st, s.lvl, cats)); report("order", st, { cats: cats || {} });
      $$("#ok,#hint,#clr", el).forEach(function (b) { b.disabled = true; });
      $$(".wchip", el).forEach(function (b) { b.disabled = true; });
      $("#out", el).innerHTML = fbBox(st, good ? (st === "ok" ? LBL.ok() : "Correct" + (hints ? " (avec " + hints + " indice" + (hints > 1 ? "s" : "") + ")" : " au 2e essai")) : LBL.ko(), "<dl><dt>Phrase</dt><dd><b>" + h(s.en[0]) + "</b></dd>" + (good ? "" : "<dt>Vous</dt><dd>" + h(got) + "</dd>") + "</dl><p class=\"small\"><b>Le point clé :</b> " + h(s.tip) + '</p><div class="row">' + speakBtns(s.en[0]) + "</div>");
      $("#out", el).appendChild(nextRow("order"));
      NE.speak(s.en[0]);
    });
  }

  /* ---------- Jeu 8 : conversations ---------- */
  function gChat(el) {
    series = null;
    var mode = S().settings.chatMode || "fr", theme = S().settings.chatTheme || "all";
    var TH = window.NE_DIALOG_THEMES || [], byId = {};
    NE.dialogues.forEach(function (d) { byId[d.id] = d; });
    var card = function (d) {
      var r = S().stats["chat-" + d.id], locked = NE.lvlIndex(d.lvl) > NE.lvlIndex(S().maxLevel || S().level || "A1");
      if (locked) return '<div class="gcard locked" aria-disabled="true">' + illus("chat", 56) + "<b>" + h(d.t) + "</b><span class=\"lock-note\">" + ic("lock") + "Niveau " + d.lvl + " requis</span></div>";
      return '<a class="gcard" href="#" data-d="' + d.id + '">' + illus("chat", 56) + "<b>" + h(d.t) + "</b><span>" + d.turns.length + " échanges</span>" + (r ? '<span class="rate">Fait ' + r.n + " fois</span>" : '<span class="rate" style="color:var(--brand-ink)">Nouveau</span>') + "</a>";
    };
    if (theme === "all") {
      el.innerHTML = '<div class="ex-wrap" style="max-width:900px">' + gameHead("chat") + '<div class="row between" style="margin-bottom:14px"><span class="hint">' + NE.dialogues.length + " situations réparties en " + TH.length + " thèmes. Choisissez un thème pour voir ses situations.</span>" + seg("data-cm", [["fr", "Avec aide en français"], ["en", "Tout en anglais"]], mode) + "</div>" +
        '<div class="games">' + TH.map(function (t) { return '<a class="gcard" href="#" data-th="' + t[0] + '">' + illus("chat", 56) + "<b>" + h(t[1]) + "</b><span>" + t[2].length + " situations</span></a>"; }).join("") + "</div></div>";
      bindSeg(el, "data-cm", function (v) { S().settings.chatMode = v; NE.save(); });
      $$("[data-th]", el).forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); S().settings.chatTheme = b.getAttribute("data-th"); NE.save(); gChat(el); }); });
      return;
    }
    var g = TH.filter(function (t) { return t[0] === theme; })[0];
    var L0 = NE.lvlIndex(S().level || "A2"), cap0 = NE.lvlIndex(S().maxLevel || S().level || "A2");
    var ordered = g ? g[2].slice().sort(function (a, b) {
      var la = NE.lvlIndex((byId[a] || {}).lvl), lb = NE.lvlIndex((byId[b] || {}).lvl);
      var locka = la > cap0 ? 1 : 0, lockb = lb > cap0 ? 1 : 0;
      if (locka !== lockb) return locka - lockb;
      return Math.abs(la - L0) - Math.abs(lb - L0);
    }) : [];
    el.innerHTML = '<div class="ex-wrap" style="max-width:900px"><div class="gamehead">' + (ctxSession ? "" : '<a class="back" href="#" id="bkth">' + ic("back") + "Thèmes</a>") + illus("chat", 52) + '<h1 style="font-size:clamp(24px,4vw,32px);flex:1 1 auto">' + h(g ? g[1] : "Situations") + "</h1></div>" +
      '<div class="row between" style="margin-bottom:14px"><span class="hint">' + (g ? g[2].length : 0) + " situations, classées par proximité avec votre niveau (" + h(S().level || "A2") + "). Le professeur parle, vous répondez à l'oral ou à l'écrit, il corrige à la fin de votre réponse.</span>" + seg("data-cm", [["fr", "Avec aide en français"], ["en", "Tout en anglais"]], mode) + "</div>" +
      '<div class="games">' + ordered.map(function (id) { return byId[id] ? card(byId[id]) : ""; }).join("") + "</div></div>";
    bindSeg(el, "data-cm", function (v) { S().settings.chatMode = v; NE.save(); });
    var bk = $("#bkth", el); if (bk) bk.addEventListener("click", function (e) { e.preventDefault(); S().settings.chatTheme = "all"; NE.save(); gChat(el); });
    $$("[data-d]", el).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); startSeries("chat"); runDialogue(el, byId[a.getAttribute("data-d")]); }); });
  }
  function chatShell(el, title, lvl) {
    el.innerHTML = '<div class="ex-wrap">' + '<div class="gamehead">' + (ctxSession ? "" : '<a class="back" href="#g-chat">' + ic("back") + "Situations</a>") + '<h1 style="font-size:clamp(22px,4vw,30px);flex:1">' + h(title) + "</h1>" + '</div><div class="card stack"><div class="chat" id="chat" aria-live="polite"></div><div id="inp" class="stack"><textarea class="field" id="ans" rows="2" placeholder="Votre réponse en anglais…" aria-label="Votre réponse"></textarea><div class="row"><button class="btn primary" id="send">Envoyer</button>' + (NE.canRecognize ? '<button class="btn soft" id="mic">' + ic("mic") + "Parler</button>" : "") + '<span class="hint" id="st"></span></div></div></div></div>';
    var chat = $("#chat", el);
    return {
      chat: chat,
      add: function (cls, html) { var d = document.createElement("div"); d.className = "bub " + cls; d.innerHTML = html; chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d; }
    };
  }
  function runDialogue(el, d) {
    var mode = S().settings.chatMode || "fr", i = 0, retry = 0, okTurns = 0, corrections = 0;
    var ui = chatShell(el, d.t, d.lvl), ans = $("#ans", el);
    micInto($("#mic", el), ans);
    function teacher(text, tr) {
      ui.add("t", h(text) + ' <button type="button" data-say="' + h(text) + '" aria-label="Réécouter">' + ic("speaker") + "</button>" + (mode === "fr" && tr ? '<span class="tr">' + h(tr) + "</span>" : ""));
      NE.speak(text);
    }
    function ask() { var t = d.turns[i]; retry = 0; teacher(t[0], t[1]); $("#st", el).textContent = "Échange " + (i + 1) + " / " + d.turns.length; ans.focus({ preventScroll: true }); }
    function send() {
      var v = ans.value.trim(); if (!v) return; ans.value = "";
      ui.add("u", h(v));
      var t = d.turns[i], joined = " " + NE.normEn(v).join(" ") + " ";
      var kws = t[2].split("/").map(function (k) { return NE.normEn(k).join(" "); }).filter(Boolean);
      var relevant = kws.some(function (k) { return joined.indexOf(" " + k + " ") >= 0; }) || NE.normEn(v).length >= 6;
      var rules = NE.checkRules(v);
      if (!relevant && retry === 0) {
        retry++;
        var again = NE.pick(["Sorry, I'm not sure I understood. Could you say that again?", "Sorry, could you rephrase that?", "Hmm, I didn't quite catch that. Could you try again?", "Could you say a bit more?"]);
        ui.add("t", h(again) + (mode === "fr" ? '<span class="tr">Je n\'ai pas bien compris. Piste : ' + h(t[4]) + "</span>" : '<span class="tr">Hint: ' + h(t[4]) + "</span>"));
        NE.speak(again); return;
      }
      var st = rules.length ? "part" : relevant ? "ok" : "part";
      if (st === "ok") okTurns++; else corrections++;
      afterRecord(NE.record("chat", st, d.lvl, rules.length ? { grammaire: rules.map(function (r) { return r.id; }) } : null, rules));
      var c = rules.length ? "<b>" + (mode === "fr" ? "Petite correction" : "Quick correction") + " :</b> " + rules.map(function (r) { return mode === "fr" ? h(r.fr) : h(r.en); }).join(" ") + "<br>" : "";
      c += "<b>" + (mode === "fr" ? (rules.length ? "Plus naturel" : "Une autre façon de dire") : rules.length ? "More natural" : "Another way to say it") + " :</b> « " + h(t[3]) + " » " + '<button type="button" data-say="' + h(t[3]) + '" aria-label="Écouter">' + ic("speaker") + "</button>" + (NE.canRecognize && rules.length ? ' <button type="button" class="rep">' + ic("mic") + " Répéter</button>" : "");
      var cb = ui.add("c", c);
      var rep = $(".rep", cb);
      if (rep) rep.addEventListener("click", function () {
        rep.disabled = true; NE.speak(t[3]).then(function () {
          return NE.listen({ timeout: 8000 });
        }).then(function (alts) {
          var m = NE.matchSpoken(alts, t[3]);
          ui.add("c", m.sc >= 0.75 ? "✓ Bien répété !" : "J'ai compris : « " + h(m.heard) + " ». Réécoutez et réessayez.");
        }).catch(function (e) { e && e.code && toast(NE.micError(e.code)); }).then(function () { rep.disabled = false; });
      });
      i++;
      setTimeout(function () {
        if (i < d.turns.length) ask();
        else {
          var fin = NE.pick(["That was great! Thanks for the chat.", "Well done, that was a really good conversation!", "Great job! Your English is getting better and better.", "Thanks, I enjoyed talking with you!"]);
          ui.add("t", h(fin)); NE.speak(fin);
          var sc = S().stats["chat-" + d.id] || (S().stats["chat-" + d.id] = { n: 0 }); sc.n++; NE.save();
          var tot = d.turns.length, stt = corrections === 0 ? "ok" : corrections <= Math.ceil(tot / 2) ? "part" : "ko";
          report("chat", stt, {}, okTurns * 10 + corrections * 5, tot * 10);
          $("#inp", el).innerHTML = fbBox(stt, "Conversation terminée", "<p>" + okTurns + " réponse" + (okTurns > 1 ? "s" : "") + " sans correction sur " + tot + ". " + (corrections ? "Relisez les corrections en orange, puis rejouez la situation." : "Excellent travail !") + "</p>");
          var row = document.createElement("div"); row.className = "row";
          if (ctxSession) row.appendChild(nextRow("chat"));
          else { row.innerHTML = '<button class="btn primary" id="sc">Voir mon score</button><button class="btn soft" id="again">Rejouer</button><a class="btn ghost" href="#g-chat">Autre situation</a>'; }
          $("#inp", el).appendChild(row);
          var ag = $("#again", el); if (ag) ag.addEventListener("click", function () { startSeries("chat"); runDialogue(el, d); });
          var sc2 = $("#sc", el); if (sc2) sc2.addEventListener("click", showScore);
        }
      }, 700);
    }
    $("#send", el).addEventListener("click", send); onEnter(ans, send);
    ask();
  }
  function runFreeChat(el) {
    var ui = chatShell(el, "Conversation libre", null), ans = $("#ans", el), hist = [];
    micInto($("#mic", el), ans);
    var hello = "Hi! I'm your English teacher. What would you like to talk about today?";
    ui.add("t", h(hello)); NE.speak(hello); hist.push({ role: "assistant", content: hello });
    function send() {
      var v = ans.value.trim(); if (!v) return; ans.value = ""; ui.add("u", h(v)); hist.push({ role: "user", content: v });
      $("#st", el).textContent = "Naomie réfléchit…";
      NE.ai("chat", { history: hist.slice(-12), explain: S().settings.chatMode || "fr" }).then(function (r) {
        $("#st", el).textContent = "";
        if (r.correction) ui.add("c", "<b>Correction :</b> " + h(r.correction) + (r.explanation ? "<br>" + h(r.explanation) : ""));
        ui.add("t", h(r.reply || "…") + ' <button type="button" data-say="' + h(r.reply || "") + '">' + ic("speaker") + "</button>");
        NE.speak(r.reply || ""); hist.push({ role: "assistant", content: r.reply || "" });
        afterRecord(NE.record("chat", r.correction ? "part" : "ok", S().level, null));
      }).catch(function () { $("#st", el).textContent = ""; toast("Naomie ne répond pas. Vérifiez l'adresse dans Réglages."); });
    }
    $("#send", el).addEventListener("click", send); onEnter(ans, send);
  }


  /* ---------- Jeu 9 : devine le mot ---------- */
  var guessKey = null;
  var JOKER_MS = 24 * 60 * 60 * 1000, JOKER_MAX = 3;
  function jokerRaw() {
    var raw = S().guessJoker;
    var st = (raw && typeof raw === "object") ? raw : { n: 0, since: 0 };
    if (st.since && Date.now() - st.since >= JOKER_MS) st = { n: 0, since: 0 };
    return st;
  }
  function jokerState() {
    var st = jokerRaw();
    if (st.n < JOKER_MAX) return { ready: true, left: JOKER_MAX - st.n };
    var left = JOKER_MS - (Date.now() - st.since);
    var h2 = Math.floor(left / 3600000), m2 = Math.max(1, Math.floor((left % 3600000) / 60000));
    return { ready: false, label: h2 > 0 ? h2 + " h " + m2 + " min" : m2 + " min" };
  }
  function useJoker() {
    var st = jokerRaw();
    st.n++; if (st.n === 1) st.since = Date.now();
    S().guessJoker = st; NE.save();
  }
  function gGuess(el) {
    var w = pickWord(function (x) { return /^[a-z]{4,10}$/i.test(x.en); }); remember(w.id);
    var word = w.en.toLowerCase(), shown = {}, wrong = [], hints = 0, lives = 6, done = false;
    var exMasked = w.ex.replace(new RegExp("\\b" + word.slice(0, Math.max(3, word.length - 2)) + "\\w*", "gi"), "_____");
    var ALPHA = "abcdefghijklmnopqrstuvwxyz".split("");
    var wordLetters = NE.shuffle(ALPHA.filter(function (c) { return word.indexOf(c) >= 0; }));
    var decoys = NE.shuffle(ALPHA.filter(function (c) { return word.indexOf(c) < 0; })).slice(0, Math.min(5, 26 - wordLetters.length));
    var kbLetters = NE.shuffle(wordLetters.concat(decoys));
    var js0 = jokerState();
    if (guessKey) document.removeEventListener("keydown", guessKey);
    el.innerHTML = '<div class="ex-wrap">' + gameHead("guess", lvlBadge(w.lvl)) + timerRow() + '<div class="card stack" id="box"><span class="eyebrow">Trouvez le mot anglais, lettre par lettre</span><div class="row between"><span class="badge">' + h(w.pos) + " · " + word.length + ' lettres</span></div><div class="slots" id="slots" aria-live="polite"></div><div class="row between"><span class="lives" id="lives" aria-label="Vies restantes"></span><span class="hint" id="wr"></span></div><div class="kbd" id="kbd"></div><div class="row"><button class="btn ghost" id="hint">' + ic("bulb") + 'Indice</button><input class="field" id="full" style="flex:1 1 180px;font-size:16px;padding:10px 12px" placeholder="Ou tapez le mot entier" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Proposer le mot entier"><button class="btn soft" id="try">Proposer</button></div><div id="hintout" class="small"></div><div class="row" style="margin-top:4px"><button type="button" class="btn ghost" id="joker"' + (js0.ready ? "" : " disabled") + ">" + ic("sparkle") + (js0.ready ? "Joker : voir la traduction (" + js0.left + "/" + JOKER_MAX + ")" : "Joker indisponible (" + js0.label + ")") + '</button></div><p class="hint" style="margin:2px 0 0">' + JOKER_MAX + ' jokers disponibles ; une fois les ' + JOKER_MAX + ' utilisés, il faut attendre 24 h pour en récupérer.</p><div id="jokerout" class="small"></div><div id="out" class="stack"></div></div></div>';
    $("#kbd", el).innerHTML = '<div class="krow" style="flex-wrap:wrap">' + kbLetters.map(function (c) { return '<button type="button" class="key" data-k="' + c + '">' + c.toUpperCase() + "</button>"; }).join("") + "</div>";
    $("#joker", el).addEventListener("click", function () {
      if (!jokerState().ready) return;
      $("#jokerout", el).innerHTML = "<b>Traduction :</b> « " + h(w.fr.join(" / ")) + " »";
      useJoker();
      var js1 = jokerState(), jb = $("#joker", el);
      if (js1.ready) jb.innerHTML = ic("sparkle") + "Joker : voir la traduction (" + js1.left + "/" + JOKER_MAX + ")";
      else { jb.disabled = true; jb.innerHTML = ic("sparkle") + "Joker indisponible (" + js1.label + ")"; }
    });
    function draw() {
      $("#slots", el).innerHTML = word.split("").map(function (c) { return '<span class="slot' + (shown[c] ? " on" : "") + '">' + (shown[c] || done ? c.toUpperCase() : "") + "</span>"; }).join("");
      $("#lives", el).innerHTML = Array.apply(null, Array(6)).map(function (_, i) { return '<i class="' + (i < lives ? "on" : "") + '"></i>'; }).join("");
      $("#wr", el).textContent = wrong.length ? "Pas dans le mot : " + wrong.join(" ").toUpperCase() : "";
    }
    function won() { return word.split("").every(function (c) { return shown[c]; }); }
    function press(c) {
      if (done || shown[c] || wrong.indexOf(c) >= 0) return;
      var k = $('[data-k="' + c + '"]', el);
      if (word.indexOf(c) >= 0) { shown[c] = 1; if (k) k.classList.add("good"); }
      else { wrong.push(c); lives--; if (k) k.classList.add("bad"); $("#slots", el).classList.remove("shake"); void el.offsetWidth; $("#slots", el).classList.add("shake"); }
      if (k) k.disabled = true;
      draw();
      if (won()) finish(true); else if (lives <= 0) finish(false);
    }
    function finish(win) {
      timerCtl.stop();
      done = true; draw();
      document.removeEventListener("keydown", guessKey); guessKey = null;
      $$(".key,#hint,#try,#full", el).forEach(function (b) { b.disabled = true; });
      var st = !win ? "ko" : hints === 0 && wrong.length <= 3 ? "ok" : "part";
      var pts = !win ? 0 : Math.max(4, 10 - wrong.length - hints * 2);
      NE.grade(w.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      var cats = st === "ok" ? null : { vocabulaire: [w.en] };
      afterRecord(NE.record("guess", st, w.lvl, cats)); report("guess", st, { cats: cats || {} }, pts, 10);
      $("#out", el).innerHTML = fbBox(st, win ? (st === "ok" ? "Trouvé ! +" + pts + " points" : "Trouvé avec de l'aide : +" + pts + " points") : "Perdu : le mot était « " + h(w.en) + " »", "<dl><dt>Mot</dt><dd><b>" + h(w.en) + "</b></dd><dt>Sens</dt><dd>" + h(w.fr.join(", ")) + "</dd></dl><p><i>" + h(w.ex) + '</i><br><span class="muted">' + h(w.exFr) + "</span></p>" + (w.note ? '<p class="small"><b>À savoir :</b> ' + h(w.note) + "</p>" : "") + '<div class="row">' + speakBtns(w.en, { label: "Le mot" }) + "</div>");
      $("#out", el).appendChild(nextRow("guess"));
      NE.speak(w.en);
    }
    $$(".key", el).forEach(function (b) { b.addEventListener("click", function () { press(b.getAttribute("data-k")); }); });
    guessKey = function (e) { if (e.target && e.target.id === "full") return; if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) press(e.key.toLowerCase()); };
    document.addEventListener("keydown", guessKey);
    var timerCtl = attachTimer(el, function () { if (!done) finish(false); });
    $("#hint", el).addEventListener("click", function () {
      hints++;
      if (hints === 1) $("#hintout", el).innerHTML = "<b>Indice 1 :</b> <i>" + h(exMasked) + "</i>";
      else {
        var hid = word.split("").filter(function (c) { return !shown[c]; });
        if (hid.length > 1) { press(hid[0]); $("#hintout", el).innerHTML += "<br><b>Indice " + hints + " :</b> une lettre révélée."; }
        else $("#hintout", el).innerHTML += "<br>Plus d'indice : à vous de jouer !";
      }
    });
    var full = $("#full", el);
    var tryFull = function () {
      var v = full.value.trim().toLowerCase(); if (!v || done) return;
      if (v === word) { word.split("").forEach(function (c) { shown[c] = 1; }); finish(true); }
      else { lives = Math.max(0, lives - 1); full.value = ""; full.classList.remove("shake"); void full.offsetWidth; full.classList.add("shake"); draw(); if (lives <= 0) finish(false); }
    };
    onEnter(full, tryFull); $("#try", el).addEventListener("click", tryFull);
    draw();
  }


  /* ---------- Rubrique Musique ---------- */
  function gMusic(el) {
    series = null;
    var L0m = NE.lvlIndex(S().level || "A2"), capM = NE.lvlIndex(S().maxLevel || S().level || "A2");
    var songs = (window.NE_SONGS || []).slice().sort(function (a, b) {
      var locka = NE.lvlIndex(a.lvl) > capM ? 1 : 0, lockb = NE.lvlIndex(b.lvl) > capM ? 1 : 0;
      if (locka !== lockb) return locka - lockb;
      return Math.abs(NE.lvlIndex(a.lvl) - L0m) - Math.abs(NE.lvlIndex(b.lvl) - L0m);
    });
    el.innerHTML = '<div class="ex-wrap" style="max-width:900px">' + gameHead("music") + '<p class="muted" style="margin:-6px 0 16px">Écoutez une vraie chanson sur YouTube ou Spotify (les paroles y sont affichées), découvrez son vocabulaire, puis répondez à 6 questions de traduction sur son thème.</p><div class="games">' +
      songs.map(function (m) {
        var b = (S().best || {})["music-" + m.id], locked = NE.lvlIndex(m.lvl) > capM;
        if (locked) return '<div class="gcard locked" aria-disabled="true">' + illus("music", 56) + "<b>" + h(m.title) + "</b><span>" + h(m.artist) + '</span><span class="lock-note">' + ic("lock") + "Niveau " + m.lvl + " requis</span></div>";
        return '<a class="gcard" href="#" data-song="' + m.id + '">' + illus("music", 56) + "<b>" + h(m.title) + "</b><span>" + h(m.artist) + " · " + lvlBadge(m.lvl) + "</span>" + (b ? '<span class="rate num" style="color:var(--amber)">Record : ' + b.pct + " %</span>" : '<span class="rate" style="color:var(--brand-ink)">Nouveau</span>') + "</a>";
      }).join("") + "</div></div>";
    $$("[data-song]", el).forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); songPage(el, songs.filter(function (m) { return m.id === a.getAttribute("data-song"); })[0]); }); });
  }
  function songPage(el, m) {
    series = null;
    var q = encodeURIComponent(m.artist + " " + m.title);
    var qYt = encodeURIComponent(m.artist + " " + m.title + " official lyric video");
    var qTr = encodeURIComponent(m.artist + " " + m.title + " paroles traduction française");
    el.innerHTML = '<div class="ex-wrap stack"><div class="gamehead">' + (ctxSession ? "" : '<a class="back" href="#" id="bk">' + ic("back") + "Chansons</a>") + illus("music", 52) + '<div style="flex:1 1 auto"><h1 style="font-size:clamp(24px,4vw,32px)">' + h(m.title) + '</h1><span class="muted">' + h(m.artist) + "</span></div>" + lvlBadge(m.lvl) + '</div>' +
      '<div class="card stack"><span class="eyebrow">1. Avant d\'écouter</span><p><b>De quoi parle la chanson :</b> ' + h(m.theme) + '</p><p class="small"><b>À repérer :</b> ' + h(m.focus) + '</p><table class="list">' + m.vocab.map(function (v) { return "<tr><td><b>" + h(v[0]) + '</b> <span class="muted">' + h(v[1]) + '</span></td><td><button class="btn ghost" style="min-height:36px;padding:4px 10px" data-say="' + h(v[0]) + '" aria-label="Écouter ' + h(v[0]) + '">' + ic("speaker") + "</button></td></tr>"; }).join("") + "</table></div>" +
      '<div class="card stack"><span class="eyebrow">2. Écoutez la chanson</span><p class="small">La chanson s\'ouvre dans YouTube avec les paroles à l\'écran. Pour avoir le texte anglais et sa traduction française côte à côte, utilisez le bouton « Paroles + traduction ».</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + qYt + '">' + ic("play") + 'Écouter sur YouTube</a><a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/search?q=' + qTr + '">' + ic("book") + "Paroles + traduction</a><a class=\"btn ghost\" target=\"_blank\" rel=\"noopener\" href=\"https://open.spotify.com/search/" + q + '">' + ic("headphones") + "Spotify</a></div></div>" +
      '<div class="card stack"><span class="eyebrow">3. Après l\'écoute</span><p>6 questions : 3 phrases anglaises à traduire en français, 3 phrases françaises à traduire en anglais, sur le thème de la chanson.</p><button class="btn primary" id="go">J\'ai écouté, je passe aux questions</button></div></div>';
    var bk = $("#bk", el); if (bk) bk.addEventListener("click", function (e) { e.preventDefault(); gMusic(el); });
    $("#go", el).addEventListener("click", function () { startSeries("music"); series.song = m.id; songQuiz(el, m, 0); });
    window.scrollTo(0, 0);
  }
  function songQuiz(el, m, k) {
    var it = m.q[k], dir = it[0], refs = it[2].split("||");
    var en = dir === "en" ? it[1] : refs[0];
    el.innerHTML = '<div class="ex-wrap">' + gameHead("music", lvlBadge(m.lvl)) + '<div class="card stack" id="box"><span class="eyebrow">' + h(m.title) + " · " + (dir === "en" ? "Traduisez en français" : "Traduisez en anglais") + '</span><div class="row between"><p class="prompt">' + h(it[1]) + "</p>" + (dir === "en" ? speakBtns(it[1]) : "") + '</div><textarea class="field" id="ans" rows="2" autocomplete="off" spellcheck="false" placeholder="' + (dir === "en" ? "Votre traduction en français…" : "Votre traduction en anglais…") + '" aria-label="Votre traduction"></textarea><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je ne sais pas</button></div><div id="out" class="stack"></div></div></div>';
    var ans = $("#ans", el); ans.focus({ preventScroll: true });
    function check(skip) {
      if (!skip && !ans.value.trim()) return;
      ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true;
      var res, st;
      if (skip) { res = { status: "ko", cats: {}, rules: [] }; st = "ko"; }
      else if (dir === "en") {
        var best = null; refs.forEach(function (r) { var g = NE.gradeFrench(ans.value, r); if (!best || g.score > best.score) best = g; });
        st = best.status; res = { cats: st === "ok" ? {} : { comprehension: [it[1]] }, rules: [] };
      } else { res = NE.gradeEnglish(ans.value, refs); st = res.status; }
      afterRecord(NE.record("music", st, m.lvl, st === "ok" ? null : res.cats, res.rules)); report("music", st, res);
      var inner = "<dl>" + (ans.value.trim() ? "<dt>Vous</dt><dd>" + (dir === "fr" && st !== "ok" && res.ops ? diffHtml(res.ops) : h(ans.value)) + "</dd>" : "") + "<dt>Réponse</dt><dd><b>" + h(refs[0]) + "</b></dd>" + (refs.length > 1 ? "<dt>Aussi accepté</dt><dd>" + refs.slice(1, 3).map(h).join("<br>") + "</dd>" : "") + "</dl>" + (dir === "fr" && st !== "ok" ? explainList(res) : "") + '<div class="row">' + speakBtns(en) + "</div>";
      $("#out", el).innerHTML = fbBox(st, LBL[st](), inner);
      if (st !== "ok") $("#box", el).classList.add("shake");
      var last = k + 1 >= m.q.length;
      var row = nextRow("music", function () { songQuiz(el, m, k + 1); });
      if (last && !ctxSession) {
        var b = $("[data-next]", row); b.textContent = "Voir mon score";
        b.replaceWith(b.cloneNode(true)); $("[data-next]", row).addEventListener("click", function () {
          var sb = S().best || (S().best = {}), pct = series.max ? Math.round(series.base / series.max * 100) : 0;
          if (!sb["music-" + m.id] || pct > sb["music-" + m.id].pct) sb["music-" + m.id] = { pct: pct, pts: series.base + series.bonus, date: Date.now() };
          showScore();
        });
      } else if (!last) {
        var bq = $("[data-next]", row); if (bq && bq.textContent === "Exercice suivant") bq.textContent = "Question suivante";
      }
      $("#out", el).appendChild(row);
      NE.speak(en);
    }
    onEnter(ans, function () { check(); }); $("#ok", el).addEventListener("click", function () { check(); });
    $("#skip", el).addEventListener("click", function () { check(true); });
  }


  /* ---------- Rubrique Conjugaison ---------- */
  var C = window.NE_CONJ;
  var GROUPS = [["Le présent", ["t1", "t2"]], ["Le passé", ["t3", "t4", "t5", "t6", "t7", "t8"]], ["Le futur", ["t9", "t10", "t11", "t12"]], ["Le conditionnel", ["t13", "t14"]]];
  function tById(id) { return C.T.filter(function (t) { return t.id === id; })[0]; }
  function sentCase(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function genSentence(t, kind, s, v) {
    var verbs = Object.keys(C.VERBS).filter(function (x) { return !(C.NOCONT[x] && /t2|t4|t6|t8|t11/.test(t)); });
    v = v || NE.pick(verbs); s = s || NE.pick(C.SUBJ);
    var comp = NE.pick(C.COMP[v]), mark = NE.pick(C.MARK[t]);
    var body = C.form(t, s, v, kind) + " " + comp + (mark ? " " + mark : "");
    return { s: s, v: v, comp: comp, mark: mark, text: sentCase(body) + (kind === "q" ? "?" : ".") };
  }
  function gConj(el) {
    series = null;
    var tab = S().settings.conjTab || "temps";
    var html = '<div class="ex-wrap" style="max-width:920px"><div class="gamehead">' + (ctxSession ? "" : '<a class="back" href="#home">' + ic("back") + "Accueil</a>") + illus("conj", 52) + '<h1 style="font-size:clamp(24px,4vw,32px);flex:1 1 auto">' + GAMES.conj.t + "</h1></div>" + '<div class="row" style="margin-bottom:16px">' + seg("data-ct", [["temps", "Les temps"], ["irr", "Verbes irréguliers"], ["mix", "Révision mélangée"]], tab) + "</div>";
    if (tab === "temps") {
      html += '<p class="muted" style="margin-bottom:14px">Chaque temps a sa leçon : quand l\'utiliser, comment construire la phrase, le tableau de conjugaison, un atelier pour fabriquer vos phrases, puis 8 questions corrigées.</p>' + GROUPS.map(function (g) {
        return '<div class="sec-h" style="margin-top:18px"><h2>' + g[0] + '</h2></div><div class="games">' + g[1].map(function (id) {
          var t = tById(id), b = (S().best || {})["conj-" + id], locked = NE.lvlIndex(t.lvl) > NE.lvlIndex(S().maxLevel || S().level || "A1");
          if (locked) return '<div class="gcard locked" aria-disabled="true"><b>' + h(t.en) + "</b><span>" + h(t.fr) + '</span><span class="lock-note">' + ic("lock") + "Niveau " + t.lvl + " requis</span></div>";
          return '<a class="gcard" href="#conj-' + id + '"><b>' + h(t.en) + "</b><span>" + h(t.fr) + "</span>" + (b ? '<span class="rate num" style="color:var(--amber)">Record : ' + b.pct + " %</span>" : "") + "</a>";
        }).join("") + "</div>";
      }).join("");
    } else if (tab === "irr") {
      html += '<div class="card stack"><div class="row between"><h3>' + C.IRR.length + ' verbes irréguliers essentiels</h3><button class="btn primary" id="irrq">' + ic("play") + 'Quiz : 10 verbes</button></div><input class="field" id="irrf" placeholder="Chercher un verbe (anglais ou français)…" aria-label="Chercher un verbe"><div class="scroll"><table class="list" id="irrt"></table></div></div>';
    } else {
      html += '<div class="card stack"><h3>Révision de tous les temps</h3><p>10 questions mélangées : verbes à conjuguer en contexte, phrases à traduire, formes négatives et questions. Choisissez les temps à réviser (les temps au-dessus de votre niveau sont verrouillés) :</p><div class="chips" id="mixsel">' + C.T.map(function (t) {
        var locked = NE.lvlIndex(t.lvl) > NE.lvlIndex(S().maxLevel || S().level || "A1");
        return '<label class="wchip' + (locked ? " locked" : "") + '" style="display:inline-flex;gap:6px;align-items:center' + (locked ? ";opacity:.5;cursor:not-allowed" : "") + '"><input type="checkbox" value="' + t.id + '"' + (locked ? " disabled" : NE.lvlIndex(t.lvl) <= NE.lvlIndex(S().level || "B1") ? " checked" : "") + "> " + h(t.en) + (locked ? " " + ic("lock") : "") + "</label>";
      }).join("") + '</div><button class="btn primary" id="mixgo">' + ic("play") + "Commencer la révision</button></div>";
    }
    el.innerHTML = html + "</div>";
    bindSeg(el, "data-ct", function (v) { S().settings.conjTab = v; NE.save(); gConj(el); });
    if (tab === "irr") {
      var draw = function () {
        var f = stripFr($("#irrf", el).value);
        $("#irrt", el).innerHTML = '<tr><td><b>Base</b></td><td><b>Prétérit</b></td><td><b>Participe</b></td><td><b>Français</b></td><td></td></tr>' + C.IRR.filter(function (x) { return !f || x.b.indexOf(f) >= 0 || stripFr(x.fr).indexOf(f) >= 0; }).map(function (x) { return "<tr><td><b>" + h(x.b) + "</b></td><td>" + h(x.past) + "</td><td>" + h(x.pp) + '</td><td class="muted">' + h(x.fr) + '</td><td><button class="btn ghost" style="min-height:34px;padding:4px 8px" data-say="' + h(x.b + ", " + x.past.replace("/", ", ") + ", " + x.pp.replace("/", ", ")) + '" aria-label="Écouter ' + h(x.b) + '">' + ic("speaker") + "</button></td></tr>"; }).join("");
      };
      draw(); $("#irrf", el).addEventListener("input", draw);
      var irrStart = function () { startSeries("conj"); series.n = 10; series.replay = irrStart; irrQuiz(el); };
      $("#irrq", el).addEventListener("click", irrStart);
    }
    if (tab === "mix") $("#mixgo", el).addEventListener("click", function () {
      var ids = $$("#mixsel input:checked", el).map(function (x) { return x.value; });
      if (!ids.length) { toast("Cochez au moins un temps"); return; }
      var start = function () { startSeries("conj"); series.n = 10; series.replay = start; series.plan = buildPlan(ids, 10, true); conjQ(el); };
      start();
    });
  }
  function irrQuiz(el) {
    var x = NE.pick(C.IRR.filter(function (v) { return recent.indexOf("irr-" + v.b) < 0; })); remember("irr-" + x.b);
    el.innerHTML = '<div class="ex-wrap">' + gameHead("conj", '<span class="badge">Verbes irréguliers</span>') + '<div class="card stack" id="box"><span class="eyebrow">Donnez le prétérit et le participe passé</span><div class="row between"><p class="prompt">to ' + h(x.b) + ' <span class="muted" style="font-size:.6em">(' + h(x.fr) + ")</span></p>" + speakBtns(x.b) + '</div><div class="grid2"><label class="stack" style="gap:6px"><span class="small muted">Prétérit</span><input class="field" id="a1" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label class="stack" style="gap:6px"><span class="small muted">Participe passé</span><input class="field" id="a2" autocomplete="off" autocapitalize="off" spellcheck="false"></label></div><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je ne sais pas</button></div><div id="out" class="stack"></div></div></div>';
    $("#a1", el).focus({ preventScroll: true });
    var ok = function (v, ref) { v = v.trim().toLowerCase(); return ref.split("/").some(function (r) { return r === v; }); };
    function check(skip) {
      var g1 = !skip && ok($("#a1", el).value, x.past), g2 = !skip && ok($("#a2", el).value, x.pp);
      var st = g1 && g2 ? "ok" : g1 || g2 ? "part" : "ko";
      $$("#a1,#a2,#ok,#skip", el).forEach(function (b) { b.disabled = true; });
      afterRecord(NE.record("conj", st, "A2", st === "ok" ? null : { grammaire: [x.b] })); report("conj", st, {});
      $("#out", el).innerHTML = fbBox(st, LBL[st](), "<dl><dt>Base</dt><dd><b>" + h(x.b) + "</b></dd><dt>Prétérit</dt><dd><b>" + h(x.past) + "</b>" + (g1 || skip ? "" : ' <span class="muted">(vous : ' + h($("#a1", el).value || "–") + ")</span>") + "</dd><dt>Participe</dt><dd><b>" + h(x.pp) + "</b>" + (g2 || skip ? "" : ' <span class="muted">(vous : ' + h($("#a2", el).value || "–") + ")</span>") + "</dd></dl><p class=\"small\">Exemples : <i>Yesterday I " + h(x.past.split("/")[0] === "was" ? "was" : x.past.split("/")[0]) + "…</i> · <i>I have " + h(x.pp.split("/")[0]) + "…</i></p>" + '<div class="row">' + speakBtns(x.b + ", " + x.past.replace("/", ", ") + ", " + x.pp.replace("/", ", ")) + "</div>");
      $("#out", el).appendChild(nextRow("conj", function () { irrQuiz(el); }));
    }
    onEnter($("#a2", el), function () { check(); }); onEnter($("#a1", el), function () { $("#a2", el).focus(); });
    $("#ok", el).addEventListener("click", function () { check(); }); $("#skip", el).addEventListener("click", function () { check(true); });
  }
  /* Plan d'une série : types d'exercices variés */
  function buildPlan(ids, n, mixed) {
    var plan = [], kinds = mixed ? ["fill", "fill", "trad", "neg", "q", "fill", "gen", "trad", "fill", "q"] : ["fill", "gen", "fill", "neg", "trad", "q", "gen", "fill"];
    for (var i = 0; i < n; i++) plan.push({ t: NE.pick(ids), k: kinds[i % kinds.length] });
    return NE.shuffle(plan);
  }
  function conjLesson(id) {
    var t = tById(id); if (!t) { location.hash = "#g-conj"; return; }
    series = null;
    var verbs = Object.keys(C.VERBS);
    var cont = /t2|t4|t6|t8|t11/.test(id);
    view.innerHTML = '<div class="ex-wrap stack" style="max-width:860px"><div class="gamehead"><a class="back" href="#g-conj">' + ic("back") + "Conjugaison</a>" + illus("conj", 52) + '<div style="flex:1 1 auto"><h1 style="font-size:clamp(24px,4vw,34px)">' + h(t.en) + '</h1><span class="muted">' + h(t.fr) + "</span></div></div>" +
      '<div class="card stack lesson"><span class="eyebrow">1. Quand l\'utiliser ?</span><ul>' + t.when.map(function (w) { return "<li>" + h(w) + "</li>"; }).join("") + '</ul><p class="small"><b>Mots qui l\'annoncent :</b> ' + h(t.marks) + "</p></div>" +
      '<div class="card stack lesson"><span class="eyebrow">2. Comment construire la phrase</span><ol style="margin:0;padding-left:20px;display:grid;gap:6px">' + t.build.map(function (b) { return "<li>" + h(b) + "</li>"; }).join("") + '</ol><div class="fb part" style="padding:12px 14px"><p class="small"><b>Le piège :</b> ' + h(t.trap) + "</p></div></div>" +
      '<div class="card stack lesson"><span class="eyebrow">3. Exemples</span><ul>' + t.ex.map(function (e) { return "<li><b>" + h(e[0]) + '</b> <button class="btn ghost" style="min-height:34px;padding:4px 8px" data-say="' + h(e[0]) + '" aria-label="Écouter">' + ic("speaker") + '</button><br><span class="muted">' + h(e[1]) + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="card stack"><div class="row between"><span class="eyebrow">4. Tableau de conjugaison</span><label class="row small" style="gap:8px">Verbe <select class="field" id="cv" style="width:auto;padding:8px 10px;font-size:15px">' + verbs.filter(function (v) { return !(cont && C.NOCONT[v]); }).map(function (v) { return '<option value="' + v + '"' + (v === t.verb ? " selected" : "") + ">to " + v + " (" + h(C.VERBS[v].fr) + ")</option>"; }).join("") + '</select></label></div><div class="scroll"><table class="list" id="ctab"></table></div></div>' +
      '<div class="card stack"><span class="eyebrow">5. Atelier : fabriquez votre phrase</span><div class="row"><select class="field" id="bs" style="width:auto">' + C.SUBJ.map(function (x) { return '<option>' + x + "</option>"; }).join("") + '</select><select class="field" id="bv" style="width:auto">' + verbs.filter(function (v) { return !(cont && C.NOCONT[v]); }).map(function (v) { return '<option value="' + v + '">' + v + "</option>"; }).join("") + '</select>' + seg("data-bk", [["aff", "Affirmative"], ["neg", "Négative"], ["q", "Question"]], "aff") + '</div><div class="heard"><p class="prompt" id="bout" style="font-size:clamp(20px,3.6vw,26px)"></p><p class="small muted" id="bexp"></p></div><div class="row"><button class="btn soft" id="bsay">' + ic("speaker") + 'Écouter</button><button class="btn ghost" id="bnew">' + ic("refresh") + "Autre complément</button></div></div>" +
      '<div class="card stack" style="border-color:var(--brand)"><span class="eyebrow">6. À vous !</span><p>8 questions corrigées : verbes à conjuguer, formes négatives et questions, traductions.</p><button class="btn primary" id="prac">' + ic("play") + "M'entraîner sur ce temps</button></div></div>";
    function table() {
      var v = $("#cv").value;
      $("#ctab").innerHTML = '<tr><td><b>Affirmative</b></td><td><b>Négative</b></td><td><b>Question</b></td></tr>' + C.SUBJ.concat(["it"]).filter(function (x) { return x !== "it"; }).map(function (x) { return "<tr><td>" + h(sentCase(C.form(id, x, v, "aff"))) + "</td><td>" + h(sentCase(C.form(id, x, v, "neg"))) + "</td><td>" + h(C.form(id, x, v, "q")) + " ?</td></tr>"; }).join("");
    }
    table(); $("#cv").addEventListener("change", table);
    var bk = "aff", cur = null;
    function build(newComp) {
      var s0 = $("#bs").value, v = $("#bv").value;
      if (!cur || newComp || cur.v !== v) cur = { v: v, comp: NE.pick(C.COMP[v]), mark: NE.pick(C.MARK[id]) };
      var txt = sentCase(C.form(id, s0, v, bk) + " " + cur.comp + " " + cur.mark) + (bk === "q" ? "?" : ".");
      $("#bout").textContent = txt;
      $("#bexp").textContent = (bk === "aff" ? t.build[0] : bk === "neg" ? (t.build.filter(function (b) { return /Négation/.test(b); })[0] || "") : (t.build.filter(function (b) { return /Question/.test(b); })[0] || "")) + " Marqueur : « " + cur.mark + " ».";
      return txt;
    }
    build();
    ["#bs", "#bv"].forEach(function (x) { $(x).addEventListener("change", function () { build(); }); });
    bindSeg(view, "data-bk", function (v) { bk = v; build(); });
    $("#bsay").addEventListener("click", function () { NE.speak($("#bout").textContent); });
    $("#bnew").addEventListener("click", function () { build(true); });
    var start = function () { startSeries("conj"); series.n = 8; series.lesson = id; series.replay = start; series.plan = buildPlan([id], 8, false); conjQ(view); };
    $("#prac").addEventListener("click", start);
  }
  var CONJ_TEST_TIME = { A1: 18, A2: 16, B1: 14, B2: 12, C1: 10, C2: 8 };
  function conjQ(el) {
    var step = series.plan[series.k], t = tById(step.t), item, kind = step.k;
    var free = C.FILL[t.id].filter(function (x) { return recent.indexOf("cf-" + x[0]) < 0; });
    if (kind === "fill" && free.length) { var f = NE.pick(free); remember("cf-" + f[0]); item = { kind: "fill", text: f[0], alts: f[1].split("||") }; }
    else if (kind === "trad") { var tr = NE.pick(C.TRAD[t.id].filter(function (x) { return recent.indexOf("ct-" + x[0]) < 0; }).concat([])) || NE.pick(C.TRAD[t.id]); remember("ct-" + tr[0]); item = { kind: "trad", fr: tr[0], alts: tr[1].split("||") }; }
    else if (kind === "neg" || kind === "q") { var g = genSentence(t.id, "aff"); var target = sentCase(C.form(t.id, g.s, g.v, kind) + " " + g.comp + " " + g.mark) + (kind === "q" ? "?" : "."); item = { kind: kind, src: g.text, alts: [target] }; }
    else { var g2 = genSentence(t.id, "aff"); var neg = Math.random() < 0.3; var vp = C.verbPart(t.id, g2.s, g2.v, neg ? "neg" : "aff"); item = { kind: "fill", gen: true, text: sentCase(g2.s) + " ___ (" + (neg ? "not / " : "") + g2.v + ") " + g2.comp + " " + g2.mark + ".", alts: [vp] }; }
    var instr = { fill: "Conjuguez le verbe entre parenthèses", trad: "Traduisez en anglais", neg: "Mettez la phrase à la forme négative", q: "Transformez en question" }[item.kind];
    var blanks = item.kind === "fill" ? item.text.split("___").length - 1 : 0;
    var promptHtml = item.kind === "fill" ? h(item.text).split("___").map(function (p, i, arr) { return p + (i < arr.length - 1 ? '<input class="field blank" data-i="' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Verbe ' + (i + 1) + '">' : ""); }).join("") : item.kind === "trad" ? h(item.fr) : h(item.src);
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = Math.round((CONJ_TEST_TIME[t.lvl] || 15) * (item.kind === "fill" ? 1 : 1.6));
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + tLimit + ' s pour répondre</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("conj", '<span class="badge">' + h(t.en) + "</span>") + tRow + '<div class="card stack" id="box"><span class="eyebrow">' + instr + (series.lesson ? "" : " · " + h(t.en)) + '</span><p class="prompt" style="font-size:clamp(20px,3.8vw,28px);line-height:1.6">' + promptHtml + "</p>" + (item.kind !== "fill" ? '<textarea class="field" id="ans" rows="2" autocomplete="off" spellcheck="false" placeholder="Écrivez la phrase complète en anglais…" aria-label="Votre réponse"></textarea>' : "") + '<div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je ne sais pas</button><button class="btn ghost" id="rem">' + ic("bulb") + 'Rappel de la règle</button></div><div id="rule" class="small"></div><div id="out" class="stack"></div></div></div>';
    var first = $(".blank", el) || $("#ans", el); first.focus({ preventScroll: true });
    $("#rem", el).addEventListener("click", function () { $("#rule", el).innerHTML = "<ul style=\"margin:0;padding-left:18px\">" + t.build.map(function (b) { return "<li>" + h(b) + "</li>"; }).join("") + "</ul>"; });
    $$(".blank", el).forEach(function (b, i, arr) { onEnter(b, function () { if (arr[i + 1]) arr[i + 1].focus(); else check(); }); });
    if ($("#ans", el)) onEnter($("#ans", el), function () { check(); });
    $("#ok", el).addEventListener("click", function () { check(); });
    $("#skip", el).addEventListener("click", function () { check(true); });
    var timerCtl = attachTimer(el, function () { var sk = $("#skip", el); if (sk && !sk.disabled) sk.click(); }, testTimed ? { force: true, limit: tLimit } : {});
    function full(parts) { var k = 0; return item.text.replace(/___ \([^)]*\)|___/g, function () { return parts[k++] || ""; }).replace(/\s+/g, " ").trim(); }
    function check(skip) {
      var st, res = null, mine = "", ref;
      if (item.kind === "fill") {
        var vals = $$(".blank", el).map(function (b) { return b.value.trim(); });
        if (!skip && vals.some(function (v) { return !v; })) { $("#box", el).classList.remove("shake"); void el.offsetWidth; $("#box", el).classList.add("shake"); return; }
        mine = full(vals);
        var cands = item.alts.map(function (a) { return full(a.split("|")); });
        ref = cands[0];
        res = skip ? { status: "ko", ops: [], cats: {}, rules: [] } : NE.gradeEnglish(mine, cands, { rules: false });
        st = res.status;
      } else {
        mine = $("#ans", el).value.trim();
        if (!skip && !mine) return;
        ref = item.alts[0];
        res = skip ? { status: "ko", ops: [], cats: {}, rules: [] } : NE.gradeEnglish(mine, item.alts);
        st = res.status;
      }
      timerCtl.stop();
      $$(".blank,#ans,#ok,#skip", el).forEach(function (b) { b.disabled = true; });
      var cats = st === "ok" ? null : { grammaire: [t.en] };
      afterRecord(NE.record("conj", st, t.lvl, cats, res.rules)); report("conj", st, res);
      var inner = "<dl>" + (mine && !skip ? "<dt>Vous</dt><dd>" + (st === "ok" ? h(mine) : diffHtml(res.ops)) + "</dd>" : "") + "<dt>Correction</dt><dd><b>" + h(ref) + "</b></dd>" + (item.alts.length > 1 && item.kind !== "fill" ? "<dt>Aussi accepté</dt><dd>" + item.alts.slice(1, 3).map(h).join("<br>") + "</dd>" : "") + "</dl>";
      if (st !== "ok") {
        var rule = item.kind === "neg" ? t.build.filter(function (b) { return /Négation/.test(b); })[0] : item.kind === "q" ? t.build.filter(function (b) { return /Question/.test(b); })[0] : t.build[0];
        inner += '<p class="small"><b>' + h(t.en) + " :</b> " + h(rule || t.build[0]) + "</p>" + (res.ops && res.ops.length ? explainList(res) : "") + '<p class="small"><b>Le piège :</b> ' + h(t.trap) + "</p>";
      }
      inner += '<div class="row">' + speakBtns(ref) + "</div>";
      $("#out", el).innerHTML = fbBox(st, LBL[st](), inner);
      if (st !== "ok") $("#box", el).classList.add("shake");
      var row = nextRow("conj", function () { conjQ(el); });
      if (series && series.k >= series.n && !ctxSession) {
        var b = $("[data-next]", row); var nb = b.cloneNode(true); b.replaceWith(nb);
        nb.addEventListener("click", function () {
          if (series.lesson) { var sb = S().best || (S().best = {}), pct = series.max ? Math.round(series.base / series.max * 100) : 0; if (!sb["conj-" + series.lesson] || pct > sb["conj-" + series.lesson].pct) sb["conj-" + series.lesson] = { pct: pct, pts: series.base + series.bonus, date: Date.now() }; }
          showScore();
        });
      }
      $("#out", el).appendChild(row);
      NE.speak(ref);
    }
  }
  function sessionConj(el) {
    var idsAll = C.T.filter(function (t) { return NE.lvlIndex(t.lvl) <= NE.lvlIndex(S().maxLevel || S().level || "B1"); }).map(function (t) { return t.id; });
    if (!idsAll.length) idsAll = C.T.map(function (t) { return t.id; });
    series = { game: "conj", n: 1, k: 0, base: 0, bonus: 0, max: 0, ok: 0, part: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), plan: buildPlan(idsAll, 1, true) };
    conjQ(el);
  }


  /* ---------- Naomie, professeure IA (24 h/24) ---------- */
  var TOPIC_GROUPS = [
    { t: "Au quotidien", i: "sun", c: "amber", items: ["Ta journée", "Ta ville", "La cuisine", "Le sport"] },
    { t: "Travail et ambitions", i: "briefcase", c: "brand", items: ["Ton travail", "Tes projets", "Tes objectifs en anglais", "Un défi au travail"] },
    { t: "Culture et monde", i: "globe", c: "teal", items: ["Un film ou une série", "Les voyages", "L'actualité", "La musique"] }
  ];
  var TOPICS = TOPIC_GROUPS.reduce(function (a, g) { return a.concat(g.items); }, []);
  var TMODES = [["free", "chat", "Discussion libre", "Parlez de ce que vous voulez"], ["text", "pen", "Corriger mon texte", "E-mail, message, paragraphe…"]];
  function tutorState() { return S().tutor || (S().tutor = { mode: "free", scenario: "", explain: "fr", history: [], items: [] }); }
  function tutor() {
    var el = view, ts = tutorState();
    if (ts.mode === "roleplay") { ts.mode = "free"; ts.scenario = ""; NE.save(); }
    var OLD_HELLOS = ["Hi! I'm Naomie, your English tutor. I'll be honest about your mistakes so you can improve fast. What would you like to talk about?", "Hi! I'm your English teacher. What would you like to talk about today?"];
    if (ts.history.length === 1 && ts.history[0].role === "assistant" && OLD_HELLOS.indexOf(ts.history[0].content) !== -1) { ts.history = []; NE.save(); }
    var head = '<div class="gamehead">' + illus("tutor", 56) + '<div style="flex:1 1 auto"><h1 style="font-size:clamp(24px,4vw,34px)">Naomie</h1><span class="muted">Votre professeure d\'anglais IA · disponible 24 h/24 · elle vous dit franchement ce qui ne va pas</span></div></div>';
    if (!NE.aiOn()) {
      el.innerHTML = '<div class="ex-wrap stack">' + head + '<div class="card stack"><h3>Naomie n\'est pas disponible dans cette version</h3><p>Elle fonctionne de deux façons :</p><ul class="small" style="margin:0;padding-left:18px;display:grid;gap:6px"><li><b>Dans Claude</b> : ouvrez NaoEnglish depuis Claude (lien de votre version Claude, sur ordinateur ou dans l\'application Claude du téléphone). Naomie y fonctionne sans aucune configuration.</li><li><b>Sur le site publié</b> : reliez votre propre serveur avec une clé API (Réglages → Naomie, guide dans server/README.md).</li></ul><p class="hint">Si vous êtes déjà dans Claude, patientez quelques secondes : Naomie se connecte.</p><a class="btn soft" href="#settings">Ouvrir les réglages</a></div></div>';
      return;
    }
    var wide = window.innerWidth >= 1100;
    var sub = ts.mode === "text" ? "Correction de texte" : ts.scenario ? "Sujet : " + ts.scenario : "Discussion libre";
    el.innerHTML = '<div class="tutor-wrap">' +
      '<aside class="tutor-side">' +
        '<div class="card tprofile">' + illus("tutor", 64) + '<div class="stack" style="gap:2px"><h1>Naomie</h1><span class="online"><i></i>En ligne · 24 h/24</span></div>' +
          '<p class="small muted" style="grid-column:1/-1;margin:0">Votre professeure d\'anglais IA. Elle vous dit franchement ce qui ne va pas, et comment progresser.</p>' +
          '<div class="stack" style="grid-column:1/-1;gap:6px"><span class="tlabel">Explications</span>' + seg("data-te", [["fr", "En français"], ["en", "En anglais"]], ts.explain) + "</div></div>" +
        '<div class="card tmodes"><span class="tlabel">Que voulez-vous faire ?</span>' + TMODES.map(function (m) { return '<button type="button" class="tmode" data-tm="' + m[0] + '" aria-pressed="' + (m[0] === ts.mode) + '"><span class="ti">' + ic(m[1]) + '</span><span><b>' + m[2] + '</b><span>' + m[3] + "</span></span></button>"; }).join("") + "</div>" +
        (ts.mode === "text" ? "" : '<details class="card ttopics"' + (wide ? " open" : "") + '><summary><span class="tlabel">Idées de sujets</span><span class="tcur">' + h(ts.scenario || "Au choix") + "</span></summary>" +
          TOPIC_GROUPS.map(function (g) {
            return '<div class="tgroup tg-' + g.c + '"><div class="tgh"><span class="ti">' + ic(g.i) + "</span>" + h(g.t) + '</div><div class="tlist">' + g.items.map(function (t) { return '<button type="button" class="topt" data-topic="' + h(t) + '" aria-pressed="' + (t === ts.scenario) + '">' + h(t) + "</button>"; }).join("") + "</div></div>";
          }).join("") + "</details>") +
      "</aside>" +
      '<section class="card tchat">' +
        '<header class="tchat-h">' + '<span class="tav">N</span><div class="stack" style="gap:0;min-width:0"><b>Naomie</b><span class="small muted tsub">' + h(sub) + "</span></div>" +
          '<div class="tchat-act"><button class="btn ghost small" id="bilan" title="Bilan honnête de la conversation">' + ic("chart") + '<span>Bilan</span></button><button class="btn ghost small" id="reset" title="Nouvelle conversation">' + ic("refresh") + "<span>Nouvelle</span></button></div></header>" +
        '<div class="chat" id="chat" aria-live="polite"></div><div id="bout" class="stack"></div>' +
        '<div class="composer"><textarea class="field" id="ans" rows="1" placeholder="' + (ts.mode === "text" ? "Collez ou écrivez votre texte en anglais…" : "Écrivez en anglais…") + '" aria-label="Votre message"></textarea>' +
          (NE.canRecognize ? '<button class="btn soft ibtn" id="mic" aria-label="Parler">' + ic("mic") + "</button>" : "") + '<button class="btn primary ibtn" id="send" aria-label="Envoyer">' + ic("send") + "</button></div>" +
        '<span class="hint" id="st" style="min-height:18px"></span>' +
      "</section></div>" +
      '<p class="hint" style="margin-top:12px">' + (NE.aiSource() === "claude" ? "Naomie utilise Claude, depuis votre compte Claude." : "Naomie passe par votre serveur configuré dans les réglages.") + " Elle peut se tromper : en cas de doute, demandez-lui de justifier sa correction.</p>";
    var chat = $("#chat", el), ans = $("#ans", el);
    function bub(cls, html) {
      var d = document.createElement("div"); d.className = "bub " + cls; d.innerHTML = html;
      if (cls === "t") { var row = document.createElement("div"); row.className = "trow"; row.innerHTML = '<span class="tav sm">N</span>'; row.appendChild(d); chat.appendChild(row); }
      else chat.appendChild(d);
      chat.scrollTop = chat.scrollHeight; return d;
    }
    function scenarioUi() {
      $$("[data-topic]", el).forEach(function (b) { b.addEventListener("click", function () { ts.scenario = b.getAttribute("data-topic"); NE.save(); $$("[data-topic]", el).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); $(".tsub", el).textContent = "Sujet : " + ts.scenario; var cur = $(".tcur", el); if (cur) cur.textContent = ts.scenario; if (window.innerWidth < 1100) { var d = $(".ttopics", el); if (d) d.open = false; } var q = "Let's talk about this: " + ts.scenario + ". Tell me something about it!"; ts.history.push({ role: "assistant", content: q }); NE.save(); teacher(q); ans.focus({ preventScroll: true }); }); });
    }
    function teacher(text) { bub("t", h(text) + ' <button type="button" data-say="' + h(text) + '" aria-label="Écouter">' + ic("speaker") + "</button>"); NE.speak(text); }
    function feedback(r) {
      var v = r.verdict === "correct" ? "ok" : r.verdict === "minor" ? "part" : "ko";
      var title = v === "ok" ? "Parfait, rien à corriger" : v === "part" ? "Presque : quelques petites erreurs" : "Il y a des erreurs à corriger";
      var errs = (r.errors || []).filter(function (e) { return e && (e.wrong || e.right); });
      var html = '<div class="fb ' + v + '" style="padding:12px 14px"><div class="fb-h" style="font-size:15.5px">' + statusIcon(v) + h(title) + (typeof r.score === "number" ? ' <span class="badge" style="margin-left:auto">' + h(r.score) + "/10</span>" : "") + "</div>" +
        (errs.length ? "<ul>" + errs.map(function (e) { return '<li><span class="tok sub">' + h(e.wrong || "") + "</span> → <b>" + h(e.right || "") + "</b>" + (e.why ? " : " + h(e.why) : "") + "</li>"; }).join("") + "</ul>" : "") +
        (r.improve ? '<p class="small"><b>À améliorer :</b> ' + h(r.improve) + "</p>" : "") +
        (r.natural && v !== "ok" ? '<p class="small"><b>Plus naturel :</b> « ' + h(r.natural) + ' » <button type="button" class="btn ghost" style="min-height:32px;padding:2px 8px" data-say="' + h(r.natural) + '" aria-label="Écouter">' + ic("speaker") + "</button></p>" : "") + "</div>";
      var d = document.createElement("div"); d.innerHTML = html; d.style.justifySelf = "stretch"; chat.appendChild(d); chat.scrollTop = chat.scrollHeight;
      return v;
    }
    /* Réaffiche la conversation enregistrée */
    if (!ts.history.length) { var nm = S().name ? ", " + S().name : ""; var hello = ts.mode === "text" ? "Send me any English text and I'll correct it honestly." : "Hi" + nm + ", I'm Naomie! What do you want to talk about today?"; ts.history.push({ role: "assistant", content: hello }); NE.save(); }
    var itemIdx = 0;
    ts.history.forEach(function (m) {
      if (m.role === "assistant") bub("t", h(m.content) + ' <button type="button" data-say="' + h(m.content) + '" aria-label="Écouter">' + ic("speaker") + "</button>");
      else { bub("u", h(m.content)); var it = ts.items[itemIdx++]; if (it && it.r) feedback(it.r); }
    });
    scenarioUi();
    bindSeg(el, "data-tm", function (v) { ts.mode = v; ts.history = []; ts.items = []; ts.scenario = ""; NE.save(); tutor(); });
    bindSeg(el, "data-te", function (v) { ts.explain = v; NE.save(); });
    micInto($("#mic", el), ans);
    function grow() { ans.style.height = "auto"; ans.style.height = Math.min(ans.scrollHeight, 180) + "px"; }
    ans.addEventListener("input", grow);
    var busy = false;
    function send() {
      var v = ans.value.trim(); if (!v || busy) return;
      busy = true; ans.value = ""; grow(); bub("u", h(v));
      var hist = ts.history.slice(); ts.history.push({ role: "user", content: v }); NE.save();
      $("#st", el).textContent = "Naomie lit votre message…"; $("#send", el).disabled = true;
      NE.ai("tutor", { mode: ts.mode, scenario: ts.scenario, explain: ts.explain, history: hist, message: v, name: S().name }).then(function (r) {
        var st = feedback(r);
        ts.items.push({ msg: v, r: { verdict: r.verdict, score: r.score, errors: r.errors, improve: r.improve, natural: r.natural } });
        var cats = st === "ok" ? null : { grammaire: (r.errors || []).map(function (e) { return e.wrong; }) };
        afterRecord(NE.record("tutor", st, S().level, cats));
        if (r.reply) { ts.history.push({ role: "assistant", content: r.reply }); teacher(r.reply); }
        if (ts.history.length > 60) { ts.history = ts.history.slice(-60); }
        if (ts.items.length > 40) ts.items = ts.items.slice(-40);
        NE.save();
      }).catch(function (e) {
        ts.history.pop(); NE.save();
        var code = e && e.code;
        toast(code === "not_granted" ? "Autorisez NaoEnglish à utiliser Claude pour parler avec Naomie." : code === "rate_limited" ? "Naomie est très sollicitée, réessayez dans une minute." : "Naomie n'a pas pu répondre. Réessayez.", 4200);
        ans.value = v;
      }).then(function () { busy = false; $("#st", el).textContent = ""; $("#send", el).disabled = false; ans.focus({ preventScroll: true }); });
    }
    $("#send", el).addEventListener("click", send); onEnter(ans, send);
    $("#reset", el).addEventListener("click", function () { ts.history = []; ts.items = []; NE.save(); tutor(); });
    $("#bilan", el).addEventListener("click", function () {
      if (!ts.items.length) { toast("Écrivez d'abord quelques messages à Naomie."); return; }
      var b = $("#bilan", el); b.disabled = true; $("#bout", el).innerHTML = '<p class="hint">Naomie prépare votre bilan…</p>';
      NE.ai("summary", { items: ts.items.map(function (x) { return { message: x.msg, verdict: x.r.verdict, errors: x.r.errors }; }) }).then(function (r) {
        $("#bout", el).innerHTML = '<div class="fb part"><div class="fb-h">' + ic("chart") + "Bilan" + (r.level ? " · niveau estimé " + h(r.level) : "") + "</div><p>" + h(r.summary || "") + "</p>" + ((r.strengths || []).length ? "<p class=\"small\"><b>Points forts :</b> " + r.strengths.map(h).join(" · ") + "</p>" : "") + ((r.recurring || []).length ? "<p class=\"small\"><b>Erreurs qui reviennent :</b></p><ul>" + r.recurring.map(function (x) { return "<li><b>" + h(x.issue || "") + "</b>" + (x.example ? " (ex. « " + h(x.example) + " »)" : "") + (x.fix ? " → " + h(x.fix) : "") + "</li>"; }).join("") + "</ul>" : "") + ((r.next || []).length ? "<p class=\"small\"><b>À travailler ensuite :</b></p><ul>" + r.next.map(function (x) { return "<li>" + h(x) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
      }).catch(function () { $("#bout", el).innerHTML = ""; toast("Le bilan n'a pas pu être généré. Réessayez."); }).then(function () { b.disabled = false; });
    });
    ans.focus({ preventScroll: true });
  }
  document.addEventListener("ne-ai-ready", function () { var r = currentRoute(); if (r === "tutor" || r === "home" || r === "settings") route(); });


  /* ---------- Mes mots acquis ---------- */
  function mastery(r) { return !r ? null : r.b >= 4 ? ["Maîtrisé", "ok"] : r.b >= 2 ? ["Acquis", "part"] : ["En cours", "ko"]; }
  function myWords(el) {
    series = null;
    var srs = S().srs, seen = S().seen || {}, tab = S().settings.mwTab || "acq", kind = S().settings.mwKind || "words";
    var isW = kind === "words";
    var items = isW ? NE.words : NE.sentences;
    var byId = isW ? NE.wordById : NE.sentById;
    var all = items.filter(function (x) { return srs[x.id]; });
    var acq = all.filter(function (x) { return srs[x.id].b >= 2; }), cur = all.filter(function (x) { return srs[x.id].b < 2; }), due = NE.dueItems(isW ? "w" : "s").map(function (id) { return byId[id]; }).filter(Boolean);
    var list = tab === "acq" ? acq : tab === "cur" ? cur : due;
    list = list.slice().sort(function (a, b) { return (seen[b.id] || srs[b.id].last || 0) - (seen[a.id] || srs[a.id].last || 0); });
    var mast = acq.filter(function (x) { return srs[x.id].b >= 4; }).length;
    var nounAcq = isW ? "mots acquis" : "phrases maîtrisées", nounCur = isW ? "en cours d'apprentissage" : "phrases en cours";
    el.innerHTML = '<div class="ex-wrap" style="max-width:900px">' + gameHead("mywords", null, isW ? "Mes mots acquis" : "Phrases maîtrisées") +
      '<div class="row" style="margin-bottom:14px">' + seg("data-mwkind", [["words", "Mots acquis"], ["phrases", "Phrases maîtrisées"]], kind) + "</div>" +
      '<div class="grid3" style="margin-bottom:14px"><div class="tile"><b class="num">' + acq.length + '</b><span>' + nounAcq + '</span></div><div class="tile"><b class="num">' + mast + '</b><span>dont maîtrisé' + (isW ? "s" : "es") + '</span></div><div class="tile"><b class="num">' + cur.length + '</b><span>' + nounCur + '</span></div></div>' +
      '<div class="card stack" style="border-color:var(--brand)"><h3>Vérifier mes ' + (isW ? "mots" : "phrases") + '</h3><p class="small">' + (isW ? "10 questions sur vos mots acquis : traduction dans les deux sens, mot à l'oreille, phrase à compléter, choix multiple. Un mot raté repasse « en cours » et reviendra dans vos révisions." : "Des phrases à retraduire en anglais, parmi celles que vous maîtrisez déjà. Une phrase ratée repasse « en cours » et reviendra dans vos révisions.") + '</p><div class="row"><button class="btn primary" id="chk"' + (acq.length < 4 ? " disabled" : "") + ">" + ic("play") + "Vérifier mes " + nounAcq + '</button><button class="btn soft" id="chk2"' + (cur.length < 4 ? " disabled" : "") + '>Réviser les ' + (isW ? "mots" : "phrases") + ' en cours</button></div>' + (acq.length < 4 ? '<p class="hint">Il faut au moins 4 ' + (isW ? "mots acquis" : "phrases maîtrisées") + ". Un" + (isW ? " mot est acquis" : "e phrase est maîtrisée") + ' quand vous l\'avez réussi' + (isW ? "" : "e") + ' plusieurs fois, à quelques jours d\'intervalle.</p>' : "") + "</div>" +
      '<div class="card stack" style="margin-top:14px"><div class="row between">' + seg("data-mw", [["acq", (isW ? "Acquis" : "Maîtrisées") + " (" + acq.length + ")"], ["cur", "En cours (" + cur.length + ")"], ["due", "À revoir aujourd'hui (" + due.length + ")"]], tab) + '<input class="field" id="mwf" style="max-width:260px;padding:9px 12px;font-size:15px" placeholder="Chercher…" aria-label="Chercher"></div><div class="scroll"><table class="list" id="mwt"></table></div></div></div>';
    function draw() {
      var f = stripFr($("#mwf", el).value);
      var rows = isW ? list.filter(function (w) { return !f || w.en.toLowerCase().indexOf(f) >= 0 || stripFr(w.fr.join(" ")).indexOf(f) >= 0; }) : list.filter(function (s) { return !f || stripFr(s.fr).indexOf(f) >= 0 || s.en.join(" ").toLowerCase().indexOf(f) >= 0; });
      $("#mwt", el).innerHTML = rows.length ? rows.map(function (x) {
        var r = srs[x.id], m = mastery(r), rate = r.n ? Math.round(r.ok / r.n * 100) : 0;
        var label = isW ? "<b>" + h(x.en) + '</b> <span class="muted">' + h(x.fr.slice(0, 2).join(", ")) + "</span>" : "<b>" + h(x.en[0]) + '</b> <span class="muted">' + h(x.fr) + "</span>";
        var say = isW ? x.en : x.en[0];
        return "<tr><td>" + label + '</td><td><span class="badge ' + m[1] + '">' + m[0] + '</span></td><td class="num small muted">' + rate + ' %</td><td><button class="btn ghost" style="min-height:34px;padding:4px 8px" data-say="' + h(say) + '" aria-label="Écouter">' + ic("speaker") + "</button></td></tr>";
      }).join("") : '<tr><td class="muted">' + (tab === "acq" ? (isW ? "Pas encore de mot acquis : continuez les jeux de vocabulaire et les séances." : "Pas encore de phrase maîtrisée : continuez Traduire des phrases et les séances.") : tab === "cur" ? "Rien en cours." : "Rien à revoir aujourd'hui.") + "</td></tr>";
    }
    draw(); $("#mwf", el).addEventListener("input", draw);
    bindSeg(el, "data-mw", function (v) { S().settings.mwTab = v; NE.save(); myWords(el); });
    bindSeg(el, "data-mwkind", function (v) { S().settings.mwKind = v; S().settings.mwTab = "acq"; NE.save(); myWords(el); });
    var go = function (pool) { var start = function () { startSeries("mywords"); series.n = Math.min(10, Math.max(4, pool.length)); series.replay = start; series.pool = NE.shuffle(pool); if (isW) checkQ(el); else checkSentQ(el); }; start(); };
    $("#chk", el).addEventListener("click", function () { go(acq); });
    $("#chk2", el).addEventListener("click", function () { go(cur); });
  }
  function checkSentQ(el) {
    var s = series.pool[series.k % series.pool.length]; remember(s.id);
    var attempts = 0, custom = S().custom[s.id] || [];
    el.innerHTML = '<div class="ex-wrap">' + gameHead("mywords", lvlBadge(s.lvl), "Phrases maîtrisées") + '<div class="card stack" id="box"><span class="eyebrow">Traduis en anglais</span><p class="prompt">' + h(s.fr) + '</p><textarea class="field" id="ans" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Écris ta phrase en anglais…" aria-label="Ta traduction en anglais"></textarea><div class="row"><button class="btn primary" id="ok">' + ic("check") + "Valider</button>" + (NE.canRecognize ? '<button class="btn soft" id="mic">' + ic("mic") + "Répondre à l'oral</button>" : "") + '<button class="btn ghost" id="skip">Je ne sais pas</button></div><div id="out" class="stack"></div></div></div>';
    var ans = $("#ans", el), out = $("#out", el);
    ans.focus({ preventScroll: true });
    micInto($("#mic", el), ans);
    onEnter(ans, check);
    $("#ok", el).addEventListener("click", check);
    $("#skip", el).addEventListener("click", function () { attempts = 2; finish(NE.gradeEnglish(ans.value || "", s.en.concat(custom)), true); });
    function check() {
      if (!ans.value.trim()) { ans.classList.remove("shake"); void ans.offsetWidth; ans.classList.add("shake"); return; }
      var res = NE.gradeEnglish(ans.value, s.en.concat(custom)); attempts++;
      if (res.status !== "ok" && attempts === 1) {
        var cats = Object.keys(res.cats).map(function (c) { return catName(c) + " (" + res.cats[c].length + ")"; }).join(", ");
        out.innerHTML = fbBox("part", "Pas tout à fait, essaie encore", "<p>Indice : vérifie " + h(cats || catName("grammaire")) + ". La phrase commence par « <b>" + h(res.ref.split(" ")[0]) + "</b> ».</p>" + (res.rules[0] ? "<p>" + h(res.rules[0].fr) + "</p>" : "") + '<div class="row"><button class="btn primary" id="retry">Réessayer</button><button class="btn ghost" id="show">Voir la correction</button></div>');
        $("#box", el).classList.add("shake");
        $("#retry", el).addEventListener("click", function () { out.innerHTML = ""; ans.focus(); ans.select(); });
        $("#show", el).addEventListener("click", function () { finish(res); });
        return;
      }
      finish(res);
    }
    function finish(res, skipped) {
      ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true; if ($("#mic", el)) $("#mic", el).disabled = true;
      var st = skipped ? "ko" : res.status === "ok" && attempts > 1 ? "part" : res.status;
      NE.grade(s.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      afterRecord(NE.record("mywords", st, s.lvl, st === "ok" ? null : res.cats, res.rules)); report("mywords", st, res);
      var title = st === "ok" ? (attempts > 1 ? "Correct au 2e essai !" : "Correct !") : st === "part" ? "Presque" : "Raté";
      var also = s.en.filter(function (x) { return x !== res.ref; }).slice(0, 2);
      var inner = "<dl>" + (ans.value.trim() ? "<dt>Ta réponse</dt><dd>" + (res.status === "ok" ? h(ans.value) : diffHtml(res.ops)) + "</dd>" : "") + "<dt>Correction</dt><dd><b>" + h(res.ref) + "</b></dd>" + (also.length ? "<dt>Aussi accepté</dt><dd>" + also.map(h).join("<br>") + "</dd>" : "") + "</dl>";
      if (res.status !== "ok") inner += explainList(res);
      inner += '<p class="small"><b>Le point clé :</b> ' + h(s.tip) + "</p>";
      inner += '<div class="row">' + speakBtns(res.ref) + "</div>";
      out.innerHTML = fbBox(st, title, inner);
      out.appendChild(nextRow("mywords", function () { checkSentQ(el); }));
      NE.speak(res.ref);
    }
  }
  function checkQ(el) {
    var w = series.pool[series.k % series.pool.length]; remember(w.id);
    var stem = w.en.toLowerCase().slice(0, Math.max(3, w.en.length - 2));
    var canFill = !/\s/.test(w.en) && new RegExp("\\b" + stem.replace(/[^a-z]/g, ""), "i").test(w.ex);
    var types = ["en-fr", "fr-en", "listen", "choose"].concat(canFill ? ["fill", "fill"] : []);
    var type = NE.pick(types), opts = [];
    var prompt = { "en-fr": "Que veut dire ce mot ?", "fr-en": "Comment dit-on en anglais ?", listen: "Écoutez et écrivez le mot anglais", fill: "Complétez la phrase avec le bon mot", choose: "Choisissez la bonne traduction" }[type];
    var q = type === "en-fr" || type === "choose" ? h(w.en) : type === "fr-en" ? h(w.fr.join(" / ")) : type === "listen" ? "🎧" : h(w.ex.replace(new RegExp("\\b" + stem.replace(/[^a-z]/g, "") + "\\w*", "gi"), "_____")) + '<br><span class="muted" style="font-size:.6em">' + h(w.exFr) + "</span>";
    if (type === "choose") { var d = NE.shuffle(NE.words.filter(function (x) { return x.id !== w.id && x.pos === w.pos; })).slice(0, 3); opts = NE.shuffle([w].concat(d)); }
    el.innerHTML = '<div class="ex-wrap">' + gameHead("mywords", lvlBadge(w.lvl)) + timerRow() + '<div class="card stack" id="box"><span class="eyebrow">' + prompt + '</span><div class="row between"><p class="prompt">' + q + "</p>" + (type === "en-fr" || type === "listen" ? speakBtns(w.en) : "") + "</div>" +
      (type === "choose" ? '<div class="opts">' + opts.map(function (o) { return '<button class="opt" data-id="' + o.id + '">' + h(o.fr.slice(0, 2).join(" / ")) + "</button>"; }).join("") + "</div>" : '<input class="field" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (type === "en-fr" ? "En français" : "En anglais") + '" aria-label="Votre réponse"><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Valider</button><button class="btn ghost" id="skip">Je ne sais plus</button></div>') +
      '<div id="out" class="stack"></div></div></div>';
    if (type === "listen" || type === "en-fr") setTimeout(function () { NE.speak(w.en); }, 200);
    var done = false;
    var timerCtl = attachTimer(el, function () {
      if (type === "choose") { $$(".opt", el).forEach(function (x) { x.disabled = true; if (x.getAttribute("data-id") === w.id) x.classList.add("good"); }); finish("ko", ""); }
      else { var sk = $("#skip", el); if (sk && !sk.disabled) sk.click(); }
    });
    function finish(st, given) {
      timerCtl.stop();
      if (done) return; done = true;
      NE.grade(w.id, st === "ok" ? 2 : st === "part" ? 1 : 0);
      afterRecord(NE.record("mywords", st, w.lvl, st === "ok" ? null : { vocabulaire: [w.en] })); report("mywords", st, {});
      var r = S().srs[w.id], m = mastery(r);
      $("#out", el).innerHTML = fbBox(st, st === "ok" ? "Toujours acquis !" : st === "part" ? "Presque : attention à l'orthographe" : "Ce mot repasse en révision", "<dl><dt>Anglais</dt><dd><b>" + h(w.en) + "</b></dd><dt>Français</dt><dd>" + h(w.fr.join(", ")) + "</dd>" + (given && st !== "ok" ? "<dt>Vous</dt><dd>" + h(given) + "</dd>" : "") + '<dt>Statut</dt><dd><span class="badge ' + m[1] + '">' + m[0] + "</span></dd></dl><p><i>" + h(w.ex) + '</i><br><span class="muted">' + h(w.exFr) + '</span></p><div class="row">' + speakBtns(w.en, { label: "Le mot" }) + "</div>");
      if (st !== "ok") $("#box", el).classList.add("shake");
      var row = nextRow("mywords", function () { checkQ(el); });
      $("#out", el).appendChild(row);
    }
    if (type === "choose") $$(".opt", el).forEach(function (b) { b.addEventListener("click", function () { var good = b.getAttribute("data-id") === w.id; $$(".opt", el).forEach(function (x) { x.disabled = true; if (x.getAttribute("data-id") === w.id) x.classList.add("good"); }); if (!good) b.classList.add("wrong"); finish(good ? "ok" : "ko", b.textContent); }); });
    else {
      var ans = $("#ans", el); ans.focus({ preventScroll: true });
      var check = function () {
        var v = ans.value.trim(); if (!v) return; var st;
        if (type === "en-fr") { var a = stripFr(v), alts = w.fr.map(stripFr); st = alts.some(function (x) { return x === a || (" " + a + " ").indexOf(" " + x + " ") >= 0; }) ? "ok" : alts.some(function (x) { return NE.lev(x, a) <= (x.length >= 6 ? 2 : 1); }) ? "part" : "ko"; }
        else { var b = stripEn(v), t = stripEn(w.en); if (type === "fill") { b = b.replace(/s$|ed$|ing$/, ""); t = t.replace(/s$|ed$|ing$/, ""); } st = b === t ? "ok" : NE.lev(b, t) <= (t.length >= 6 ? 2 : 1) ? "part" : "ko"; }
        ans.disabled = true; $("#ok", el).disabled = true; $("#skip", el).disabled = true; finish(st, v);
      };
      onEnter(ans, check); $("#ok", el).addEventListener("click", check);
      $("#skip", el).addEventListener("click", function () { ans.disabled = true; finish("ko", ""); });
    }
  }

  var GAMES = {
    translate: { t: "Traduire des phrases", d: "Du français vers l'anglais, avec correction détaillée.", i: "translate", run: gTranslate },
    oral: { t: "Compréhension orale", d: "Écoutez un mot, écrivez sa traduction, dans les deux sens.", i: "headphones", run: gOral },
    findword: { t: "Trouve le mot", d: "Choisissez la bonne traduction parmi 4 propositions.", i: "book", run: gFindWord },
    match: { t: "Associer les mots", d: "Reliez les paires français–anglais, séries croissantes.", i: "match", run: gMatch },
    speak: { t: "Prononcer", d: "Écoutez, répétez au micro, recommencez jusqu'à réussir.", i: "mic", run: gSpeak },
    dictation: { t: "Dictée", d: "Écoutez une phrase et écrivez-la.", i: "pen", run: gDictation },
    listen: { t: "Écouter et traduire", d: "Comprendre l'oral et traduire en français.", i: "headphones", run: gListen },
    order: { t: "Remettre dans l'ordre", d: "Construisez la phrase avec les mots mélangés.", i: "order", run: gOrder },
    chat: { t: "Jeu de rôle", d: "46 situations classées par thème avec un professeur virtuel.", i: "chat", run: gChat },
    guess: { t: "Devine le mot", d: "Trouvez le mot anglais lettre par lettre, avec 6 vies.", i: "bulb", run: gGuess },
    mywords: { t: "Mes mots acquis", d: "Tous vos mots appris, leur niveau de maîtrise, et des exercices pour vérifier que vous les savez toujours.", i: "book", run: myWords },
    conj: { t: "Conjugaison", d: "Les 14 temps de l'anglais expliqués, tableaux, atelier de phrases, verbes irréguliers et exercices corrigés.", i: "cap", run: gConj },
    music: { t: "Musique", d: "14 vraies chansons à écouter, leur vocabulaire, puis des questions de traduction.", i: "headphones", run: gMusic },
    describe: { t: "Décrire une image", d: "Des scènes illustrées à décrire en anglais : vocabulaire, présent continu, et correction détaillée.", i: "image", run: gDescribe },
    writing: { t: "Expression écrite", d: "Un sujet de rédaction adapté à votre niveau, avec correction détaillée phrase par phrase.", i: "pen", run: gWriting },
    comprehension: { t: "Compréhension écrite", d: "Lisez un texte en anglais puis répondez à un mini-test de questions sur ce que vous avez compris.", i: "book", run: gComprehension }
  };


  /* ---------- Jeu : décrire une image ---------- */
  function pickScene() {
    var fl = focusLevel(), L = NE.lvlIndex(S().level || "A2"), capS = NE.lvlIndex(S().maxLevel || S().level || "A2"), seen = S().imgSeen || (S().imgSeen = []);
    var pool = fl ? NE.imageScenes.filter(function (x) { return x.lvl === fl; }) : NE.imageScenes.filter(function (x) { return NE.lvlIndex(x.lvl) <= capS && L - NE.lvlIndex(x.lvl) <= 1; });
    if (!pool.length) pool = NE.imageScenes.filter(function (x) { return NE.lvlIndex(x.lvl) <= capS; });
    if (!pool.length) pool = NE.imageScenes.slice();
    var fresh = pool.filter(function (x) { return seen.indexOf(x.id) < 0; });
    if (!fresh.length) { fresh = pool.filter(function (x) { return x.id !== seen[seen.length - 1]; }); }
    var sc = fresh[Math.floor(Math.random() * fresh.length)];
    seen.push(sc.id); if (seen.length > 30) seen.shift(); NE.save();
    return sc;
  }
  function gDescribe(el, forced) {
    var sc = forced || pickScene();
    var MINW = { A1: 25, A2: 35, B1: 50, B2: 65, C1: 80, C2: 95 }; var minW = MINW[sc.lvl] || 65;
    el.innerHTML = '<div class="ex-wrap" style="max-width:820px">' + gameHead("describe", lvlBadge(sc.lvl)) + timerRow() +
      '<div class="card stack desc-card">' +
      '<div class="dtop"><b>' + h(sc.fr) + "</b></div>" +
      '<figure class="scene" id="scfig">' + (sc.img ? '<img src="' + h(sc.img) + '" alt="" loading="lazy" id="scimg">' : sc.draw("s" + Date.now().toString(36))) + "</figure>" +
      '<div id="zone" class="stack">' +
        '<p class="dq">' + L("Décris en anglais ce qui se passe sur l'image.", "Describe what is happening in the picture.") + "</p>" +
        '<textarea class="field" id="ans" rows="4"></textarea>' +
        '<div class="row between"><div class="row">' + (NE.canRecognize ? '<button type="button" class="dmic" id="bigmic" aria-label="Dicter">' + ic("mic") + "<span>Dicter</span></button>" : "") + '<button class="btn primary" id="ok">' + ic("check") + 'Corriger</button>' + '<button class="btn ghost" id="hlp" aria-expanded="false">' + ic("bulb") + 'Aide</button></div><span class="small muted num" id="wc"></span></div>' +
        '<div id="help" class="dhelp" hidden><p class="small muted">Where? · Who? · What are they doing? · What are they wearing? · How do they feel?</p><div class="tlist">' +
          NE.imagePhrases.reduce(function (acc, g) { return acc.concat(g[1]); }, []).map(function (p) { return '<button type="button" class="topt" data-ins="' + h(p) + '">' + h(p) + "</button>"; }).join("") +
        '</div><button type="button" class="linkbtn" id="skip">Je ne sais pas : voir un exemple</button></div>' +
      "</div>" +
      '<div id="out"></div></div></div>';
    var ans = $("#ans", el), out = $("#out", el), done = false, spoken = false, bm = $("#bigmic", el);
    var scimg = $("#scimg", el);
    if (scimg) scimg.addEventListener("error", function () { var fg = $("#scfig", el); if (fg) fg.innerHTML = sc.draw("s" + Date.now().toString(36)); }, { once: true });
    function wc() { var n = ans.value.trim() ? ans.value.trim().split(/\s+/).length : 0; var w = $("#wc", el); w.textContent = n + " / " + minW + " mots"; w.style.color = n >= minW ? "var(--ok)" : ""; }
    ans.placeholder = "In this picture, I can see…"; wc();
    ans.addEventListener("input", wc);
    $("#hlp", el).addEventListener("click", function () { var hp = $("#help", el); hp.hidden = !hp.hidden; this.setAttribute("aria-expanded", String(!hp.hidden)); });
    $$("[data-ins]", el).forEach(function (b) { b.addEventListener("click", function () { var t = b.getAttribute("data-ins").replace(/…$/, " ").replace(/ \/ .*$/, " "); var v = ans.value; ans.value = v + (v && !/\s$/.test(v) ? " " : "") + t; ans.focus(); wc(); }); });
    if (bm) bm.addEventListener("click", function () {
      if (bm.classList.contains("rec")) { NE.stopListening(); return; }
      bm.classList.add("rec"); bm.innerHTML = ic("stop") + "<span>Stop</span>";
      NE.listen({ timeout: 60000, pause: 2600 }).then(function (alts) {
        var t = (alts[0].t || "").trim(); if (!t) return;
        t = t.charAt(0).toUpperCase() + t.slice(1); if (!/[.!?]$/.test(t)) t += ".";
        ans.value = ans.value.trim() ? ans.value.trim() + " " + t : t; spoken = true; wc();
      }).catch(function (e) { toast(NE.micError(e.code), 4200); })
        .then(function () { bm.classList.remove("rec"); bm.innerHTML = ic("mic") + "<span>Dicter</span>"; });
    });
    $("#ok", el).addEventListener("click", function () { if (!ans.value.trim()) { ans.classList.remove("shake"); void ans.offsetWidth; ans.classList.add("shake"); return; } finish(false); });
    $("#skip", el).addEventListener("click", function () { finish(true); });
    var timerCtl = attachTimer(el, function () { finish(!ans.value.trim()); });
    function say(t) { return '<button type="button" class="btn ghost ico" data-say="' + h(t) + '" aria-label="Écouter">' + ic("speaker") + "</button>"; }
    function finish(skipped) {
      timerCtl.stop();
      if (done) return; done = true;
      if (bm && bm.classList.contains("rec")) NE.stopListening();
      var text = skipped ? "" : ans.value.trim();
      var r = NE.gradeDescription(sc, text, { spoken: spoken });
      var st = skipped ? "ko" : r.status;
      afterRecord(NE.record("describe", st, sc.lvl, st === "ok" ? null : { vocabulaire: r.missed.map(function (k) { return k.en[0]; }), grammaire: r.issues.map(function (i) { return i.s; }) }));
      report("describe", st, null, skipped ? 0 : r.score, 10);
      $("#zone", el).hidden = true;
      var ai = !skipped && NE.aiOn();
      var last = series && series.game === "describe" && series.k >= series.n;
      var model = h(NE.highlightModel(sc)).replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>");
      var vocab = (r.found.length && !skipped ? '<p class="small"><b>Bien utilisé</b></p><div class="chips">' + r.found.map(function (k) { return '<span class="kw ok">' + h(k.en[0]) + "</span>"; }).join("") + "</div>" : "") +
        (r.missed.length ? '<p class="small"><b>' + (skipped ? "Vocabulaire de l'image" : "À utiliser la prochaine fois") + '</b></p><div class="chips">' + r.missed.map(function (k) { return '<button type="button" class="kw miss" data-say="' + h(k.en[0]) + '"><b>' + h(k.en[0]) + "</b> " + h(k.fr) + "</button>"; }).join("") + "</div>" : "");
      var tabs = skipped ? [["ex", "Exemple"], ["voc", "Vocabulaire"]] : [["cor", "Correction"], ["voc", "Vocabulaire"], ["ex", "Exemple"]];
      out.innerHTML = '<div class="dres">' +
        (skipped ? "" : '<div class="dhead"><div class="dring" id="ring" style="--p:' + (ai ? 0 : r.score * 10) + '"><b class="num" id="sc">' + (ai ? "…" : r.score) + '</b><span>/10</span></div><div class="stack" style="gap:2px"><b id="dtitle">' + (ai ? "Naomie corrige…" : r.score >= 8 ? "Très bonne description" : r.score >= 5 ? "Bonne base" : "À compléter") + '</b><span class="small muted" id="dsub">' + (ai ? "Elle compare votre texte avec l'image." : r.issues.length + " point" + (r.issues.length > 1 ? "s" : "") + " de grammaire · " + r.found.length + "/" + sc.kw.length + " éléments décrits") + "</span></div></div>") +
        '<div class="dtabs" role="tablist">' + tabs.map(function (t, i) { return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + (i === 0) + '">' + t[1] + "</button>"; }).join("") + "</div>" +
        (skipped ? "" : '<div class="dpanel" data-p="cor">' + (ai ? '<div class="typing"><span></span><span></span><span></span></div>' : offline()) + "</div>") +
        '<div class="dpanel" data-p="voc"' + (skipped ? "" : " hidden") + ">" + vocab + '<div id="aimiss"></div></div>' +
        '<div class="dpanel" data-p="ex"' + (skipped ? "" : " hidden") + '><p class="dmodel">' + model + " " + say(sc.model) + "</p></div>" +
        '</div><div class="row dnav"><button class="btn primary" id="next">' + (last ? "Voir mon score" : "Image suivante") + "</button>" + (skipped ? "" : '<button class="btn ghost" id="redo">Réessayer</button>') + "</div>";
      if (skipped) $(".dtabs [data-tab=ex]", out).setAttribute("aria-selected", "true"), $(".dtabs [data-tab=voc]", out).setAttribute("aria-selected", "false"), $('[data-p="voc"]', out).hidden = true;
      $$("[data-tab]", out).forEach(function (b) { b.addEventListener("click", function () { $$("[data-tab]", out).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); $$(".dpanel", out).forEach(function (p) { p.hidden = p.getAttribute("data-p") !== b.getAttribute("data-tab"); }); }); });
      $("#next", el).addEventListener("click", function () { if (ctxSession) { ctxSession.advance(); return; } if (last) { showScore(); return; } gDescribe(el); window.scrollTo(0, 0); });
      var rd = $("#redo", el); if (rd) rd.addEventListener("click", function () { gDescribe(el, sc); $("#ans", el).value = text; $("#ans", el).dispatchEvent(new Event("input")); $("#ans", el).focus(); });
      if (ai) naomie(text);
      out.scrollIntoView({ behavior: "smooth", block: "start" });
      function offline() {
        return '<p class="dmine">' + h(text) + "</p>" +
          (r.issues.length ? "<ul class=\"dlist\">" + r.issues.map(function (i) { return "<li>" + h(i.fr) + "</li>"; }).join("") + "</ul>" : '<p class="small">Aucune faute fréquente repérée.</p>') +
          '<p class="small muted">Activez Naomie dans les Réglages pour une correction de chaque phrase qui tient compte de l\'image.</p>';
      }
    }
    function naomie(text) {
      var pan = $('[data-p="cor"]', out);
      pan.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
      NE.ai("describe", { scene: sc.fr, facts: sc.facts, elements: sc.kw.map(function (k) { return k.en[0]; }), answer: text, spoken: spoken, explain: (S().tutor || {}).explain || "fr", name: S().name }).then(function (a) {
        var nz = function (t) { return String(t || "").toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim(); };
        var wf = (a.wrong_facts || []).filter(function (f) { return f && f.said; });
        var sn = (a.sentences || []).filter(function (x) { return x && x.student; });
        var nfix = sn.filter(function (x) { return nz(x.corrected) !== nz(x.student); }).length;
        var sc10 = typeof a.score === "number" ? Math.max(0, Math.min(10, Math.round(a.score))) : null;
        if (sc10 !== null) { $("#sc", el).textContent = sc10; $("#ring", el).style.setProperty("--p", sc10 * 10); }
        $("#dtitle", el).textContent = sc10 >= 8 ? "Très bonne description" : sc10 >= 5 ? "Bonne base" : "À retravailler";
        $("#dsub", el).textContent = (nfix ? nfix + " phrase" + (nfix > 1 ? "s" : "") + " à corriger" : "Aucune faute") + (wf.length ? " · " + wf.length + " erreur" + (wf.length > 1 ? "s" : "") + " sur l'image" : "");
        var html = "";
        if (wf.length) html += '<div class="dwarn"><b>Pas comme sur l\'image</b>' + wf.map(function (f) { return "<p><s>" + h(f.said) + "</s><br>" + h(f.actual || "") + "</p>"; }).join("") + "</div>";
        html += sn.map(function (x) {
          var fixed = nz(x.corrected) !== nz(x.student), nicer = x.better && nz(x.better) !== nz(x.corrected || x.student);
          var bad = wf.some(function (f) { var a1 = nz(f.said), b1 = nz(x.student); return a1 && b1 && (a1.indexOf(b1) >= 0 || b1.indexOf(a1) >= 0); });
          var good = !fixed && !bad;
          return '<div class="sent' + (good ? " good" : "") + '">' +
            (fixed ? '<p class="s0"><s>' + h(x.student) + '</s></p><p class="s1">' + h(x.corrected) + "</p>" : '<p class="s1">' + (good ? ic("check") + " " : "") + h(x.student) + (bad ? ' <span class="small" style="color:#b91c1c;font-weight:600">· faux sur l\'image</span>' : "") + "</p>") +
            (nicer ? '<p class="s2"><span>Plus naturel</span> ' + h(x.better) + " " + say(x.better) + "</p>" : "") +
            (x.why && (fixed || nicer) ? '<details class="why"><summary>Pourquoi ?</summary><p>' + h(x.why) + "</p></details>" : "") + "</div>";
        }).join("");
        if (a.natural) html += '<div class="dfinal"><p class="small"><b>Version finale</b> ' + say(a.natural) + "</p><p>" + h(a.natural) + "</p></div>";
        if (a.improve) html += '<p class="small muted"><b>Conseil :</b> ' + h(a.improve) + "</p>";
        pan.innerHTML = html;
        if ((a.missed || []).length) $("#aimiss", el).innerHTML = '<p class="small"><b>Pas décrit</b></p><p class="small">' + a.missed.map(h).join(" · ") + "</p>";
      }).catch(function () {
        $("#dtitle", el).textContent = "Naomie n'a pas répondu"; $("#dsub", el).textContent = "Note automatique affichée.";
        $("#sc", el).textContent = NE.gradeDescription(sc, text, { spoken: spoken }).score;
        pan.innerHTML = '<button class="btn teal" id="askai">' + ic("sparkle") + "Réessayer avec Naomie</button>";
        $("#askai", el).addEventListener("click", function () { naomie(text); });
      });
    }
    ans.focus({ preventScroll: true });
  }

  /* ---------- Jeu : expression écrite ---------- */
  function pickWritingTopic() {
    var fl = focusLevel(), L = NE.lvlIndex(S().level || "A2"), capS = NE.lvlIndex(S().maxLevel || S().level || "A2"), seen = S().writingSeen || (S().writingSeen = []);
    var pool = fl ? NE.writingTopics.filter(function (x) { return x.lvl === fl; }) : NE.writingTopics.filter(function (x) { return NE.lvlIndex(x.lvl) <= capS && L - NE.lvlIndex(x.lvl) <= 1; });
    if (!pool.length) pool = NE.writingTopics.filter(function (x) { return NE.lvlIndex(x.lvl) <= capS; });
    if (!pool.length) pool = NE.writingTopics.slice();
    var fresh = pool.filter(function (x) { return seen.indexOf(x.id) < 0; });
    if (!fresh.length) { fresh = pool.filter(function (x) { return x.id !== seen[seen.length - 1]; }); }
    var tp = fresh[Math.floor(Math.random() * fresh.length)];
    seen.push(tp.id); if (seen.length > 30) seen.shift(); NE.save();
    return tp;
  }
  function gWriting(el, forced) {
    var tp = forced || pickWritingTopic();
    var MINW = { A1: 25, A2: 35, B1: 50, B2: 65, C1: 80, C2: 95 }; var minW = MINW[tp.lvl] || 65;
    el.innerHTML = '<div class="ex-wrap" style="max-width:820px">' + gameHead("writing", lvlBadge(tp.lvl)) + timerRow() +
      '<div class="card stack desc-card">' +
      '<div class="dtop"><b>' + h(tp.fr) + "</b></div>" +
      '<div id="zone" class="stack">' +
        '<textarea class="field" id="ans" rows="6"></textarea>' +
        '<div class="row between"><div class="row">' + (NE.canRecognize ? '<button type="button" class="dmic" id="bigmic" aria-label="Dicter">' + ic("mic") + "<span>Dicter</span></button>" : "") + '<button class="btn primary" id="ok">' + ic("check") + 'Corriger</button></div><span class="small muted num" id="wc"></span></div>' +
        '<button type="button" class="linkbtn" id="skip">Je ne sais pas quoi écrire : voir un exemple</button>' +
      "</div>" +
      '<div id="out"></div></div></div>';
    var ans = $("#ans", el), out = $("#out", el), done = false, spoken = false, bm = $("#bigmic", el);
    function wc() { var n = ans.value.trim() ? ans.value.trim().split(/\s+/).length : 0; var w = $("#wc", el); w.textContent = n + " / " + minW + " mots"; w.style.color = n >= minW ? "var(--ok)" : ""; }
    ans.placeholder = "Write your answer here…"; wc();
    ans.addEventListener("input", wc);
    if (bm) bm.addEventListener("click", function () {
      if (bm.classList.contains("rec")) { NE.stopListening(); return; }
      bm.classList.add("rec"); bm.innerHTML = ic("stop") + "<span>Stop</span>";
      NE.listen({ timeout: 60000, pause: 2600 }).then(function (alts) {
        var t = (alts[0].t || "").trim(); if (!t) return;
        t = t.charAt(0).toUpperCase() + t.slice(1); if (!/[.!?]$/.test(t)) t += ".";
        ans.value = ans.value.trim() ? ans.value.trim() + " " + t : t; spoken = true; wc();
      }).catch(function (e) { toast(NE.micError(e.code), 4200); })
        .then(function () { bm.classList.remove("rec"); bm.innerHTML = ic("mic") + "<span>Dicter</span>"; });
    });
    $("#ok", el).addEventListener("click", function () { if (!ans.value.trim()) { ans.classList.remove("shake"); void ans.offsetWidth; ans.classList.add("shake"); return; } finish(false); });
    $("#skip", el).addEventListener("click", function () { finish(true); });
    var timerCtl = attachTimer(el, function () { finish(!ans.value.trim()); });
    function say(t) { return '<button type="button" class="btn ghost ico" data-say="' + h(t) + '" aria-label="Écouter">' + ic("speaker") + "</button>"; }
    function finish(skipped) {
      timerCtl.stop();
      if (done) return; done = true;
      if (bm && bm.classList.contains("rec")) NE.stopListening();
      var text = skipped ? "" : ans.value.trim();
      var r = NE.gradeDescription(tp, text, { spoken: spoken });
      var st = skipped ? "ko" : r.status;
      afterRecord(NE.record("writing", st, tp.lvl, st === "ok" ? null : { vocabulaire: r.missed.map(function (k) { return k.en[0]; }), grammaire: r.issues.map(function (i) { return i.s; }) }));
      report("writing", st, null, skipped ? 0 : r.score, 10);
      $("#zone", el).hidden = true;
      var ai = !skipped && NE.aiOn();
      var last = series && series.game === "writing" && series.k >= series.n;
      var model = h(NE.highlightModel(tp)).replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>");
      var vocab = (r.found.length && !skipped ? '<p class="small"><b>Bien utilisé</b></p><div class="chips">' + r.found.map(function (k) { return '<span class="kw ok">' + h(k.en[0]) + "</span>"; }).join("") + "</div>" : "") +
        (r.missed.length ? '<p class="small"><b>' + (skipped ? "Vocabulaire du sujet" : "À utiliser la prochaine fois") + '</b></p><div class="chips">' + r.missed.map(function (k) { return '<button type="button" class="kw miss" data-say="' + h(k.en[0]) + '"><b>' + h(k.en[0]) + "</b> " + h(k.fr) + "</button>"; }).join("") + "</div>" : "");
      var tabs = skipped ? [["ex", "Exemple"], ["voc", "Vocabulaire"]] : [["cor", "Correction"], ["voc", "Vocabulaire"], ["ex", "Exemple"]];
      out.innerHTML = '<div class="dres">' +
        (skipped ? "" : '<div class="dhead"><div class="dring" id="ring" style="--p:' + (ai ? 0 : r.score * 10) + '"><b class="num" id="sc">' + (ai ? "…" : r.score) + '</b><span>/10</span></div><div class="stack" style="gap:2px"><b id="dtitle">' + (ai ? "Naomie corrige…" : r.score >= 8 ? "Très bon texte" : r.score >= 5 ? "Bonne base" : "À compléter") + '</b><span class="small muted" id="dsub">' + (ai ? "Elle lit votre texte en entier." : r.issues.length + " point" + (r.issues.length > 1 ? "s" : "") + " de grammaire · " + r.found.length + "/" + tp.kw.length + " éléments attendus") + "</span></div></div>") +
        '<div class="dtabs" role="tablist">' + tabs.map(function (t, i) { return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + (i === 0) + '">' + t[1] + "</button>"; }).join("") + "</div>" +
        (skipped ? "" : '<div class="dpanel" data-p="cor">' + (ai ? '<div class="typing"><span></span><span></span><span></span></div>' : offline()) + "</div>") +
        '<div class="dpanel" data-p="voc"' + (skipped ? "" : " hidden") + ">" + vocab + "</div>" +
        '<div class="dpanel" data-p="ex"' + (skipped ? "" : " hidden") + '><p class="dmodel">' + model + " " + say(tp.model) + "</p></div>" +
        '</div><div class="row dnav"><button class="btn primary" id="next">' + (last ? "Voir mon score" : "Sujet suivant") + "</button>" + (skipped ? "" : '<button class="btn ghost" id="redo">Réessayer</button>') + "</div>";
      if (skipped) $(".dtabs [data-tab=ex]", out).setAttribute("aria-selected", "true"), $(".dtabs [data-tab=voc]", out).setAttribute("aria-selected", "false"), $('[data-p="voc"]', out).hidden = true;
      $$("[data-tab]", out).forEach(function (b) { b.addEventListener("click", function () { $$("[data-tab]", out).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); }); $$(".dpanel", out).forEach(function (p) { p.hidden = p.getAttribute("data-p") !== b.getAttribute("data-tab"); }); }); });
      $("#next", el).addEventListener("click", function () { if (ctxSession) { ctxSession.advance(); return; } if (last) { showScore(); return; } gWriting(el); window.scrollTo(0, 0); });
      var rd = $("#redo", el); if (rd) rd.addEventListener("click", function () { gWriting(el, tp); $("#ans", el).value = text; $("#ans", el).dispatchEvent(new Event("input")); $("#ans", el).focus(); });
      if (ai) naomie(text);
      out.scrollIntoView({ behavior: "smooth", block: "start" });
      function offline() {
        return '<p class="dmine">' + h(text) + "</p>" +
          (r.issues.length ? "<ul class=\"dlist\">" + r.issues.map(function (i) { return "<li>" + h(i.fr) + "</li>"; }).join("") + "</ul>" : '<p class="small">Aucune faute fréquente repérée.</p>') +
          '<p class="small muted">Activez Naomie dans les Réglages pour une correction phrase par phrase de votre texte.</p>';
      }
    }
    function naomie(text) {
      var pan = $('[data-p="cor"]', out);
      pan.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
      NE.ai("writing", { topic: tp.fr, answer: text, explain: (S().tutor || {}).explain || "fr", name: S().name }).then(function (a) {
        var nz = function (t) { return String(t || "").toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim(); };
        var sn = (a.sentences || []).filter(function (x) { return x && x.student; });
        var nfix = sn.filter(function (x) { return nz(x.corrected) !== nz(x.student); }).length;
        var sc10 = typeof a.score === "number" ? Math.max(0, Math.min(10, Math.round(a.score))) : null;
        if (sc10 !== null) { $("#sc", el).textContent = sc10; $("#ring", el).style.setProperty("--p", sc10 * 10); }
        $("#dtitle", el).textContent = sc10 >= 8 ? "Très bon texte" : sc10 >= 5 ? "Bonne base" : "À retravailler";
        $("#dsub", el).textContent = (nfix ? nfix + " phrase" + (nfix > 1 ? "s" : "") + " à corriger" : "Aucune faute") + (a.onTopic ? " · " + a.onTopic : "");
        var html = sn.map(function (x) {
          var fixed = nz(x.corrected) !== nz(x.student), nicer = x.better && nz(x.better) !== nz(x.corrected || x.student);
          var good = !fixed;
          return '<div class="sent' + (good ? " good" : "") + '">' +
            (fixed ? '<p class="s0"><s>' + h(x.student) + '</s></p><p class="s1">' + h(x.corrected) + "</p>" : '<p class="s1">' + ic("check") + " " + h(x.student) + "</p>") +
            (nicer ? '<p class="s2"><span>Plus naturel</span> ' + h(x.better) + " " + say(x.better) + "</p>" : "") +
            (x.why && (fixed || nicer) ? '<details class="why"><summary>Pourquoi ?</summary><p>' + h(x.why) + "</p></details>" : "") + "</div>";
        }).join("");
        if (a.natural) html += '<div class="dfinal"><p class="small"><b>Version finale</b> ' + say(a.natural) + "</p><p>" + h(a.natural) + "</p></div>";
        if (a.improve) html += '<p class="small muted"><b>Conseil :</b> ' + h(a.improve) + "</p>";
        pan.innerHTML = html;
      }).catch(function () {
        $("#dtitle", el).textContent = "Naomie n'a pas répondu"; $("#dsub", el).textContent = "Note automatique affichée.";
        $("#sc", el).textContent = NE.gradeDescription(tp, text, { spoken: spoken }).score;
        pan.innerHTML = '<button class="btn teal" id="askai">' + ic("sparkle") + "Réessayer avec Naomie</button>";
        $("#askai", el).addEventListener("click", function () { naomie(text); });
      });
    }
    ans.focus({ preventScroll: true });
  }

  /* ---------- Jeu : compréhension écrite ---------- */
  function pickReadingText() {
    var fl = focusLevel(), L = NE.lvlIndex(S().level || "A2"), capR = NE.lvlIndex(S().maxLevel || S().level || "A2"), seen = S().readingSeen || (S().readingSeen = []);
    var pool = fl ? NE.readingTexts.filter(function (x) { return x.lvl === fl; }) : NE.readingTexts.filter(function (x) { return NE.lvlIndex(x.lvl) <= capR && L - NE.lvlIndex(x.lvl) <= 1; });
    if (!pool.length) pool = NE.readingTexts.filter(function (x) { return NE.lvlIndex(x.lvl) <= capR; });
    if (!pool.length) pool = NE.readingTexts.slice();
    var fresh = pool.filter(function (x) { return seen.indexOf(x.id) < 0; });
    if (!fresh.length) { fresh = pool.filter(function (x) { return x.id !== seen[seen.length - 1]; }); }
    var rt = fresh[Math.floor(Math.random() * fresh.length)];
    seen.push(rt.id); if (seen.length > 30) seen.shift(); NE.save();
    return rt;
  }
  var COMP_TEST_TIME = { A1: 120, A2: 150, B1: 180, B2: 200, C1: 220, C2: 240 };
  function gComprehension(el, forced) {
    var rt = forced || pickReadingText();
    var sel = new Array(rt.questions.length).fill(null), done = false;
    var testTimed = ctxSession && ctxSession.phase === "test";
    var tLimit = COMP_TEST_TIME[rt.lvl] || 180;
    var tRow = testTimed ? '<div class="row between" style="margin:-4px 0 12px"><span class="badge">' + Math.round(tLimit / 60) + ' min pour tout l\'exercice</span><span class="num muted" id="clock"></span></div>' : timerRow();
    el.innerHTML = '<div class="ex-wrap">' + gameHead("comprehension", lvlBadge(rt.lvl)) + tRow +
      '<div class="card stack"><h3 style="margin:0">' + h(rt.title) + '</h3><p class="rtext">' + h(rt.text) + "</p></div>" +
      '<div class="card stack" id="qs">' + rt.questions.map(function (q, qi) {
        return (qi ? '<hr class="sep">' : "") + '<div class="stack" style="gap:8px"><p class="prompt" style="font-size:16px;margin:0">' + (qi + 1) + ". " + h(q.q) + '</p><div class="opts">' + q.options.map(function (o, oi) { return '<button type="button" class="opt" data-qi="' + qi + '" data-oi="' + oi + '" aria-pressed="false">' + h(o) + "</button>"; }).join("") + "</div></div>";
      }).join("") + '</div><div class="row"><button class="btn primary" id="ok">' + ic("check") + 'Corriger</button></div><div id="out" class="stack"></div></div>';
    $$("#qs .opt", el).forEach(function (b) {
      b.addEventListener("click", function () {
        if (done) return;
        var qi = +b.getAttribute("data-qi");
        $$('#qs .opt[data-qi="' + qi + '"]', el).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        sel[qi] = +b.getAttribute("data-oi");
      });
    });
    $("#ok", el).addEventListener("click", finish);
    var timerCtl = attachTimer(el, function () { finish(); }, testTimed ? { force: true, limit: tLimit } : {});
    function finish() {
      if (done) return; done = true;
      timerCtl.stop();
      var ok = 0;
      rt.questions.forEach(function (q, qi) {
        if (sel[qi] === q.correct) ok++;
        $$('#qs .opt[data-qi="' + qi + '"]', el).forEach(function (x) {
          x.disabled = true;
          var oi = +x.getAttribute("data-oi");
          if (oi === q.correct) x.classList.add("good");
          else if (oi === sel[qi]) x.classList.add("wrong");
        });
      });
      $("#ok", el).disabled = true;
      var pct = Math.round(ok / rt.questions.length * 100);
      var st = pct >= 80 ? "ok" : pct >= 50 ? "part" : "ko";
      afterRecord(NE.record("comprehension", st, rt.lvl));
      report("comprehension", st, null, ok * 2, rt.questions.length * 2);
      $("#out", el).innerHTML = fbBox(st, ok + " / " + rt.questions.length + " bonnes réponses (" + pct + " %)", "");
      $("#out", el).appendChild(nextRow("comprehension"));
      $("#out", el).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- Séance du jour ---------- */
  var SESSION_SOLO = ["oral", "findword", "translate", "dictation", "speak", "listen", "conj", "describe", "writing", "comprehension"];
  function buildSession(vocab) {
    if (SESSION_SOLO.indexOf(vocab) !== -1) {
      var n = SERIES_LEN[vocab] || 8, only = [];
      for (var i = 0; i < n; i++) only.push(vocab);
      return only;
    }
    var q = ["guess", "match", "findword", "translate", "oral", "dictation", "listen", "speak", "order", "findword"];
    return q;
  }
  function sessionMinutes(q) { return Math.max(1, Math.round(q.length * 12 / 13)); }
  /* ---------- Examen : questions mélangées, chronomètre global, navigation libre ---------- */
  function examCap() { return NE.lvlIndex(S().maxLevel || S().level || "A1"); }
  function makeExamQuestion(type) {
    try {
      var cap = examCap();
      if (type === "word_en_fr" || type === "word_fr_en") {
        var w = NE.pick(NE.words.filter(function (x) { return x.en.length <= 22 && NE.lvlIndex(x.lvl) <= cap; }));
        if (!w) return null;
        return type === "word_en_fr"
          ? { type: type, lvl: w.lvl, label: "Traduisez ce mot en français", prompt: w.en, speak: w.en, ans: w.fr, kind: "text", ph: "Traduction en français" }
          : { type: type, lvl: w.lvl, label: "Traduisez ce mot en anglais", prompt: w.fr.join(" / "), ans: [w.en], kind: "text", ph: "Traduction en anglais" };
      }
      if (type === "findword_mcq") {
        var w2 = NE.pick(NE.words.filter(function (x) { return x.en.length <= 22 && NE.lvlIndex(x.lvl) <= cap; }));
        if (!w2) return null;
        var same = NE.shuffle(NE.words.filter(function (x) { return x.id !== w2.id && x.pos === w2.pos; })).slice(0, 3);
        if (same.length < 3) same = NE.shuffle(NE.words.filter(function (x) { return x.id !== w2.id; })).slice(0, 3);
        var opts = NE.shuffle([w2].concat(same));
        return { type: type, lvl: w2.lvl, label: "Que veut dire ce mot ?", prompt: w2.en, speak: w2.en, ans: [w2.id], kind: "mcq", options: opts.map(function (o) { return { id: o.id, label: o.fr.slice(0, 2).join(" / ") }; }) };
      }
      if (type === "sentence_translate") {
        var s = NE.pick(NE.sentences.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap; }));
        if (!s) return null;
        return { type: type, lvl: s.lvl, label: "Traduisez cette phrase en anglais", prompt: s.fr, ans: s.en, kind: "text", ph: "Votre traduction en anglais" };
      }
      if (type === "listen_translate") {
        var s2 = NE.pick(NE.sentences.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap && wc(x) >= 4; }));
        if (!s2) return null;
        return { type: type, lvl: s2.lvl, label: "Écoutez puis traduisez en français", audio: s2.en[0], ans: [s2.fr], kind: "text", ph: "Votre traduction en français" };
      }
      if (type === "dictation") {
        var s3 = NE.pick(NE.sentences.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap && wc(x) >= 3 && wc(x) <= 9; }));
        if (!s3) return null;
        return { type: type, lvl: s3.lvl, label: "Écoutez et écrivez la phrase entendue", audio: s3.en[0], ans: [s3.en[0]], kind: "text", ph: "Écrivez la phrase en anglais" };
      }
      if (type === "conj_fill") {
        var tOk = C.T.filter(function (t) { return NE.lvlIndex(t.lvl) <= cap; });
        if (!tOk.length) return null;
        var t = NE.pick(tOk);
        var free = (C.FILL[t.id] || []).filter(function (x) { return x[0].split("___").length - 1 === 1; });
        if (!free.length) return null;
        var f = NE.pick(free);
        return { type: type, lvl: t.lvl, label: "Conjuguez le verbe entre parenthèses", prompt: f[0], ans: f[1].split("||"), kind: "blank", tense: t.en };
      }
      if (type === "oral") {
        var wo = NE.pick(NE.words.filter(function (x) { return x.en.length <= 22 && NE.lvlIndex(x.lvl) <= cap; }));
        if (!wo) return null;
        return { type: type, lvl: wo.lvl, label: "Écoutez le mot et traduisez-le en français", speak: wo.en, ans: wo.fr, kind: "text", ph: "Traduction en français" };
      }
      if (type === "order") {
        var so = NE.pick(NE.sentences.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap && wc(x) >= 4 && wc(x) <= 9; }));
        if (!so) return null;
        var words = NE.shuffle(so.en[0].replace(/[.?!]$/, "").split(/\s+/));
        return { type: type, lvl: so.lvl, label: "Remettez les mots dans l'ordre pour former une phrase correcte", prompt: words.join(" / "), ans: so.en, kind: "text", ph: "Réécrivez la phrase complète" };
      }
      if (type === "reading_mcq") {
        var rtOk = NE.readingTexts.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap; });
        if (!rtOk.length) return null;
        var rt = NE.pick(rtOk), rq = NE.pick(rt.questions);
        var optsR = rq.options.map(function (o, oi) { return { id: String(oi), label: o }; });
        return { type: type, lvl: rt.lvl, label: "Lisez le texte puis répondez à la question", text: rt.text, prompt: rq.q, ans: [String(rq.correct)], kind: "mcq", options: optsR };
      }
      if (type === "describe") {
        var scE = NE.pick(NE.imageScenes.filter(function (x) { return NE.lvlIndex(x.lvl) <= cap; }));
        if (!scE) return null;
        return { type: type, lvl: scE.lvl, label: "Décrivez en anglais ce qui se passe sur l'image", scene: scE, ans: null, kind: "text", ph: "In this picture, I can see…" };
      }
    } catch (e) { return null; }
    return null;
  }
  function buildExamQuestions(n) {
    var types = ["word_en_fr", "word_fr_en", "findword_mcq", "sentence_translate", "listen_translate", "dictation", "conj_fill", "oral", "order", "reading_mcq", "describe"];
    var qs = [];
    NE.shuffle(types.slice()).forEach(function (ty) {
      var tries2 = 0, q2 = null;
      while (!q2 && tries2 < 8) { q2 = makeExamQuestion(ty); tries2++; }
      if (q2) qs.push(q2);
    });
    var tries = 0;
    while (qs.length < n && tries < n * 8) {
      tries++;
      var q = makeExamQuestion(NE.pick(types));
      if (q) qs.push(q);
    }
    return NE.shuffle(qs);
  }
  function examGrade(q, ans) {
    if (ans == null || (typeof ans === "string" && !ans.trim())) return "ko";
    if (q.kind === "mcq") return ans === q.ans[0] ? "ok" : "ko";
    if (q.type === "word_en_fr" || q.type === "oral") { var a = stripFr(ans), alts = q.ans.map(stripFr); return alts.indexOf(a) >= 0 ? "ok" : alts.some(function (x) { return NE.lev(x, a) <= (x.length >= 6 ? 2 : 1); }) ? "part" : "ko"; }
    if (q.type === "word_fr_en") { var b = stripEn(ans), t2 = stripEn(q.ans[0]); return b === t2 ? "ok" : NE.lev(b, t2) <= (t2.length >= 6 ? 2 : 1) ? "part" : "ko"; }
    if (q.type === "sentence_translate" || q.type === "dictation" || q.type === "order") return NE.gradeEnglish(ans, q.ans).status;
    if (q.type === "listen_translate") return NE.gradeFrench(ans, q.ans[0]).status;
    if (q.type === "conj_fill") { var c = stripEn(ans), alts2 = q.ans.map(stripEn); return alts2.indexOf(c) >= 0 ? "ok" : "ko"; }
    if (q.type === "describe") return NE.gradeDescription(q.scene, ans, {}).status;
    return "ko";
  }
  function examRenderQ(q, saved) {
    if (q.type === "word_en_fr") return '<span class="eyebrow">' + h(q.label) + '</span><p class="prompt">' + h(q.prompt) + "</p>" + speakBtns(q.speak) + '<input class="field" id="eAns" autocomplete="off" placeholder="' + h(q.ph) + '" value="' + h(saved || "") + '">';
    if (q.type === "word_fr_en") return '<span class="eyebrow">' + h(q.label) + '</span><p class="prompt">' + h(q.prompt) + '</p><input class="field" id="eAns" autocomplete="off" placeholder="' + h(q.ph) + '" value="' + h(saved || "") + '">';
    if (q.type === "findword_mcq") return '<span class="eyebrow">' + h(q.label) + '</span><p class="prompt">' + h(q.prompt) + "</p>" + speakBtns(q.speak) + '<div class="opts">' + q.options.map(function (o) { return '<button type="button" class="opt" data-id="' + o.id + '" aria-pressed="' + (saved === o.id) + '">' + h(o.label) + "</button>"; }).join("") + "</div>";
    if (q.type === "sentence_translate") return '<span class="eyebrow">' + h(q.label) + '</span><p class="prompt">' + h(q.prompt) + '</p><textarea class="field" id="eAns" rows="2" placeholder="' + h(q.ph) + '">' + h(saved || "") + "</textarea>";
    if (q.type === "listen_translate" || q.type === "dictation") return '<span class="eyebrow">' + h(q.label) + '</span><div class="row">' + speakBtns(q.audio, { primary: true, label: "Écouter" }) + '</div><textarea class="field" id="eAns" rows="2" placeholder="' + h(q.ph) + '">' + h(saved || "") + "</textarea>";
    if (q.type === "conj_fill") { var parts = h(q.prompt).split("___"); return '<span class="eyebrow">' + h(q.label) + " · " + h(q.tense) + '</span><p class="prompt" style="font-size:clamp(19px,3.6vw,25px)">' + parts[0] + '<input class="field" id="eAns" style="display:inline-block;width:auto;min-width:140px;margin:0 4px" autocomplete="off" value="' + h(saved || "") + '">' + (parts[1] || "") + "</p>"; }
    if (q.type === "oral") return '<span class="eyebrow">' + h(q.label) + '</span><div class="row">' + speakBtns(q.speak, { primary: true }) + '</div><input class="field" id="eAns" autocomplete="off" placeholder="' + h(q.ph) + '" value="' + h(saved || "") + '">';
    if (q.type === "order") return '<span class="eyebrow">' + h(q.label) + '</span><p class="prompt" style="font-style:italic">' + h(q.prompt) + '</p><textarea class="field" id="eAns" rows="2" placeholder="' + h(q.ph) + '">' + h(saved || "") + "</textarea>";
    if (q.type === "reading_mcq") return '<span class="eyebrow">' + h(q.label) + '</span><p class="rtext" style="font-size:14.5px">' + h(q.text) + '</p><p class="prompt">' + h(q.prompt) + '</p><div class="opts">' + q.options.map(function (o) { return '<button type="button" class="opt" data-id="' + o.id + '" aria-pressed="' + (saved === o.id) + '">' + h(o.label) + "</button>"; }).join("") + "</div>";
    if (q.type === "describe") return '<span class="eyebrow">' + h(q.label) + '</span><figure class="scene">' + (q.scene.img ? '<img src="' + h(q.scene.img) + '" alt="" loading="lazy">' : q.scene.draw("e" + Date.now().toString(36))) + '</figure><textarea class="field" id="eAns" rows="4" placeholder="' + h(q.ph) + '">' + h(saved || "") + "</textarea>";
    return "";
  }
  function runExam() {
    var qs = buildExamQuestions(20);
    var k = 0, answers = new Array(qs.length).fill(null), timer = null, totalSeconds = Math.max(360, qs.length * 75), remaining = totalSeconds, t0 = Date.now(), started = false;
    function fmtClock(s) { var m = Math.floor(s / 60), sec = s % 60; return m + ":" + (sec < 10 ? "0" : "") + sec; }
    intro();
    function intro() {
      view.innerHTML = '<div class="ex-wrap stack"><div class="card today" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">Examen</span><h1>' + qs.length + ' questions, toutes rubriques confondues</h1><p style="opacity:.92">Vocabulaire, traduction, écoute, dictée et conjugaison. Un seul chronomètre pour tout l\'examen (' + Math.round(totalSeconds / 60) + ' min) : vous pouvez naviguer librement entre les questions, revenir en arrière et modifier vos réponses avant de terminer.</p></div><div class="row"><button class="btn primary" id="goExam">' + ic("play") + "Commencer l'examen</button><a class=\"btn ghost\" href=\"#session\">Annuler</a></div></div>";
      $("#goExam").addEventListener("click", function () { started = true; t0 = Date.now(); timer = setInterval(tick, 500); render(); });
    }
    function tick() {
      remaining = totalSeconds - Math.floor((Date.now() - t0) / 1000);
      var c = $("#examClock", view);
      if (remaining <= 0) { remaining = 0; clearInterval(timer); saveCurrent(); finish(); return; }
      if (c) c.textContent = fmtClock(remaining);
    }
    function saveCurrent() {
      var q = qs[k]; if (!q) return;
      if (q.kind === "mcq") { var sel = $(".opt[aria-pressed=true]", view); answers[k] = sel ? sel.getAttribute("data-id") : answers[k]; }
      else { var inp = $("#eAns", view); if (inp) answers[k] = inp.value; }
    }
    function render() {
      var q = qs[k];
      var nav = '<div class="row" style="flex-wrap:wrap;gap:6px;margin:12px 0">' + qs.map(function (_, i) { return '<button type="button" class="chip" data-jump="' + i + '" aria-pressed="' + (i === k) + '" style="' + (answers[i] != null && answers[i] !== "" ? "background:var(--ok-soft);color:var(--ok)" : "") + '">' + (i + 1) + "</button>"; }).join("") + "</div>";
      view.innerHTML = '<div class="ex-wrap"><div class="sessbar"><a class="back" href="#session" id="quitExam">' + ic("x") + 'Quitter</a><span class="badge" style="flex:none">Examen</span><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + (k + 1) + '"><i style="width:' + Math.round((k + 1) / qs.length * 100) + '%"></i></div><b class="num small" id="examClock">' + fmtClock(remaining) + "</b></div>" + nav + '<div class="card stack" id="box">' + examRenderQ(q, answers[k]) + '</div><div class="row between" style="margin-top:16px"><button class="btn ghost" id="prevQ"' + (k === 0 ? " disabled" : "") + ">" + ic("back") + "Précédent</button>" + (k < qs.length - 1 ? '<button class="btn primary" id="nextQ">Suivant</button>' : '<button class="btn primary" id="finishExam">Terminer l\'examen</button>') + "</div></div>";
      $$(".opt", view).forEach(function (b) { b.addEventListener("click", function () { $$(".opt", view).forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); }); });
      $$("[data-jump]", view).forEach(function (b) { b.addEventListener("click", function () { saveCurrent(); k = +b.getAttribute("data-jump"); render(); }); });
      var pv = $("#prevQ", view); if (pv) pv.addEventListener("click", function () { saveCurrent(); k--; render(); });
      var nx = $("#nextQ", view); if (nx) nx.addEventListener("click", function () { saveCurrent(); k++; render(); });
      var fin = $("#finishExam", view); if (fin) fin.addEventListener("click", function () { saveCurrent(); clearInterval(timer); finish(); });
      $("#quitExam", view).addEventListener("click", function () { clearInterval(timer); });
    }
    function finish() {
      clearInterval(timer);
      var results = qs.map(function (q, i) { return { st: examGrade(q, answers[i]) }; });
      var ok = results.filter(function (r) { return r.st === "ok"; }).length, part = results.filter(function (r) { return r.st === "part"; }).length;
      var pct = Math.round((ok + part / 2) / results.length * 100);
      var exams = S().examHistory || (S().examHistory = []);
      exams.push({ date: Date.now(), pct: pct, ok: ok, n: results.length, level: S().level, vocab: "exam" });
      if (exams.length > 50) exams.shift();
      NE.save(); drawNav();
      view.innerHTML = [
        '<div class="ex-wrap stack"><div class="card today" style="padding:clamp(24px,5vw,40px)">',
        '<span class="eyebrow" style="color:#fff;opacity:.85">Examen terminé</span>',
        '<h1>' + pct + '% de réussite</h1>',
        '<div class="meta num"><span><b>' + ok + '</b> réussies</span><span><b>' + part + '</b> presque</span><span><b>' + (results.length - ok - part) + '</b> à revoir</span></div>',
        '</div></div>',
        '<div class="row"><a class="btn primary" href="#home">Retour à l’accueil</a><a class="btn ghost" href="#path">Voir mes examens</a></div>',
        '</div>'
      ].join("");
    }
  }
  function runSession() {
    var vocab = "both", q = buildSession(vocab), k = 0, started = false, half = 0, shownTransition = false, testOnly = false;
    ctxSession = { results: [], q: q, phase: "train", advance: function () { k++; step(); } };
    intro();
    function intro() {
      half = Math.ceil(q.length / 2);
      var desc = vocab === "both" ? q.length + ' exercices : vocabulaire, traduction, écoute, ordre des mots et prononciation.' : q.length + " exercices de « " + GAMES[vocab].t + " », uniquement.";
      var capLv = NE.lvlIndex(S().maxLevel || S().level || "A1"), fl = focusLevel();
      var lvlOpts = [["", "Auto (" + (S().level || "A1") + ")"]].concat(NE.LVLS.filter(function (l) { return NE.lvlIndex(l) <= capLv; }).map(function (l) { return [l, l]; }));
      view.innerHTML = [
        '<div class="ex-wrap stack">',
        '<div class="card today" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">' + greet() + '</span><h1>Séance du jour</h1><p style="opacity:.92">' + desc + '</p></div>',
        '<div class="card stack"><h3>Niveau de travail</h3><p class="hint">Par défaut la séance s\'adapte à votre niveau actuel (' + h(S().level || "A1") + '). Choisissez un niveau précis pour vous concentrer dessus, par exemple pour réviser un niveau plus facile.</p>' + seg("data-lvlfocus", lvlOpts, fl) + '</div>',
        '<div class="card stack"><h3>Exercices</h3><p class="hint">Comment voulez-vous travailler le vocabulaire aujourd\'hui ? En choisissant une rubrique, la séance ne contient que cet exercice, sans mélange avec les autres.</p>' + vocabGrid(vocab) + '</div>',
        '<div class="row" style="margin-bottom:8px"><button class="btn primary" id="startTrain">' + ic("play") + 'Entraînement</button><button class="btn teal" id="startTest">' + ic("play") + 'Test</button></div>',
        '<div class="card stack"><h3>Examen</h3><p class="hint">Un examen complet de 20 questions pour vous évaluer : vocabulaire, traduction, compréhension orale et écrite, description d\'image, écoute, dictée, ordre des mots et conjugaison (hors expression écrite et prononciation), avec un seul chronomètre pour l\'ensemble. Vous pouvez naviguer librement entre les questions, revenir en arrière et changer vos réponses tant que vous n\'avez pas terminé. Le résultat est ajouté à « Mes examens » dans votre parcours.</p><div class="row"><button class="btn soft" id="startExam">' + ic("cap") + "Commencer l'examen</button></div></div>",
        "</div>"
      ].join("");
      bindSeg(view, "data-vocab", function (v) { vocab = v; q = buildSession(vocab); ctxSession.q = q; intro(); });
      bindSeg(view, "data-lvlfocus", function (v) { S().settings.focusLevel = v; NE.save(); intro(); });
      $("#startTrain").addEventListener("click", function () { started = true; k = 0; step(); });
      $("#startTest").addEventListener("click", function () { started = true; shownTransition = true; if (half >= q.length) { testOnly = true; k = 0; } else { k = half; } step(); });
      $("#startExam").addEventListener("click", function () { ctxSession = null; runExam(); });
    }
    function phaseOf(i) { return !testOnly && i < half ? "train" : "test"; }
    function step() {
      if (k >= q.length) return summary();
      if (k === half && !shownTransition) { shownTransition = true; return transition(); }
      var phase = phaseOf(k);
      ctxSession.phase = phase;
      view.innerHTML = '<div class="ex-wrap"><div class="sessbar"><a class="back" href="#session" id="quit">' + ic("x") + 'Quitter</a><span class="badge" style="flex:none">' + (phase === "train" ? "Entraînement" : "Test") + '</span><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + q.length + '" aria-valuenow="' + k + '"><i style="width:' + Math.round(k / q.length * 100) + '%"></i></div><b class="num small">' + (k + 1) + "/" + q.length + '</b></div><div id="sv"></div></div>';
      if (q[k] === "review") { var pool = acquired(2), old = oldAcquired(); series = { game: "mywords", n: 1, k: 0, base: 0, bonus: 0, max: 0, ok: 0, part: 0, ko: 0, combo: 0, best: 0, t0: Date.now(), pool: [old || NE.pick(pool)] }; checkQ($("#sv")); }
      else if (q[k] === "conj") sessionConj($("#sv"));
      else GAMES[q[k]].run($("#sv"));
      window.scrollTo(0, 0);
    }
    function transition() {
      view.innerHTML = '<div class="ex-wrap stack"><div class="card today" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">Partie 1 terminée</span><h1>Entraînement fini, place au test !</h1><p style="opacity:.92">Vous avez fait ' + half + ' exercices d\'entraînement avec correction détaillée. Voici maintenant ' + (q.length - half) + ' exercices de test : répondez du mieux possible, sans aide supplémentaire — le score de cette partie reflète ce que vous maîtrisez vraiment.</p></div><div class="row"><button class="btn primary" id="goTest">' + ic("play") + 'Commencer le test</button></div></div>';
      $("#goTest").addEventListener("click", function () { step(); });
    }
    function summary() {
      var r = ctxSession.results; ctxSession = null;
      var ok = r.filter(function (x) { return x.st === "ok"; }).length, part = r.filter(function (x) { return x.st === "part"; }).length;
      var rTrain = testOnly ? [] : r.slice(0, half), rTest = testOnly ? r : r.slice(half);
      var scoreOf = function (list) { return { ok: list.filter(function (x) { return x.st === "ok"; }).length, part: list.filter(function (x) { return x.st === "part"; }).length, n: list.length }; };
      var sTrain = scoreOf(rTrain), sTest = scoreOf(rTest);
      var pct = function (s) { return s.n ? Math.round((s.ok + s.part / 2) / s.n * 100) : 0; };
      var byGame = {}, cats = {}, rules = {};
      r.forEach(function (x) { var g = byGame[x.game] || (byGame[x.game] = { n: 0, s: 0 }); g.n++; g.s += x.st === "ok" ? 1 : x.st === "part" ? 0.5 : 0; Object.keys(x.cats).forEach(function (c) { cats[c] = (cats[c] || 0) + 1; }); x.rules.forEach(function (ru) { rules[ru.id] = ru; }); });
      var strong = Object.keys(byGame).filter(function (g) { return byGame[g].s / byGame[g].n >= 0.8; }).map(function (g) { return GAMES[g].t; });
      var weak = Object.keys(byGame).sort(function (a, b) { return byGame[a].s / byGame[a].n - byGame[b].s / byGame[b].n; }).filter(function (g) { return byGame[g].s / byGame[g].n < 0.8; });
      var topCats = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; });
      var lessons = Object.keys(rules).map(function (id) { return RULE_LESSON[id]; }).filter(Boolean);
      var sum = { date: Date.now(), ok: ok, part: part, n: r.length, strong: strong, weak: weak.map(function (g) { return GAMES[g].t; }), weakKeys: weak, cats: topCats, lessons: lessons, testPct: pct(sTest) };
      S().lastSummary = sum; S().sessions++;
      if (sTest.n) {
        var exams = S().examHistory || (S().examHistory = []);
        exams.push({ date: Date.now(), pct: pct(sTest), ok: sTest.ok, n: sTest.n, level: S().level, vocab: vocab });
        if (exams.length > 50) exams.shift();
      }
      NE.save(); drawNav();
      var xp = 0; r.forEach(function (x) { xp += x.st === "ok" ? 10 : x.st === "part" ? 5 : 1; });
      view.innerHTML = '<div class="ex-wrap stack"><div class="card today"><span class="eyebrow" style="color:#fff;opacity:.85">Séance terminée</span><h1>' + (ok >= r.length * 0.8 ? "Superbe séance !" : ok >= r.length / 2 ? "Belle progression !" : "Chaque séance compte.") + '</h1><div class="meta num"><span><b>' + ok + "</b> réussis</span><span><b>" + part + "</b> presque</span><span><b>+" + xp + "</b> points</span><span><b>" + NE.streak() + "</b> jour" + (NE.streak() > 1 ? "s" : "") + " d'affilée</span></div></div>" +
        '<div class="grid2"><div class="card stack"><h3>Entraînement</h3><p class="muted" style="margin:0">' + sTrain.ok + "/" + sTrain.n + ' réussis (avec correction)</p></div><div class="card stack"><h3>Test</h3><p class="muted" style="margin:0"><b style="font-size:1.3em;color:var(--brand-ink)">' + pct(sTest) + '%</b> · ' + sTest.ok + "/" + sTest.n + " réussis</p></div></div>" +
        '<div class="grid2"><div class="card stack"><h3>Points forts</h3><p>' + (strong.length ? h(strong.join(", ")) : "Pas encore de point fort net : c'est normal au début, la régularité fait la différence.") + '</p></div><div class="card stack"><h3>Difficultés</h3><p>' + (topCats.length ? topCats.map(function (c) { return "<b>" + catName(c) + "</b> (" + cats[c] + ")"; }).join(", ") : "Aucune difficulté marquée.") + "</p>" + (Object.keys(rules).length ? "<ul class=\"small\" style=\"margin:0;padding-left:18px\">" + Object.keys(rules).map(function (id) { return "<li>" + h(rules[id].fr) + "</li>"; }).join("") + "</ul>" : "") + "</div></div>" +
        '<div class="card stack"><h3>Recommandé pour la prochaine séance</h3><div class="row">' + (weak.slice(0, 2).map(function (g) { return '<a class="btn soft" href="#g-' + g + '">' + ic(GAMES[g].i) + h(GAMES[g].t) + "</a>"; }).join("")) + lessons.slice(0, 2).map(function (l) { var g = NE.grammar.filter(function (x) { return x.id === l; })[0]; return g ? '<a class="btn teal" href="#lesson-' + l + '">' + ic("cap") + "Leçon : " + h(g.t) + "</a>" : ""; }).join("") + (!weak.length && !lessons.length ? '<a class="btn soft" href="#g-chat">' + ic("chat") + "Une conversation pour pratiquer à l'oral</a>" : "") + '</div></div><div class="row"><a class="btn primary" href="#home">Retour à l\'accueil</a><a class="btn ghost" href="#progress">Voir ma progression</a></div></div>';
    }
  }

  /* ---------- Test de niveau ---------- */
  function placement() {
    var items = NE.placement.map(function (p) { return { lvl: p[0], q: p[1], good: p[2], opts: NE.shuffle(p.slice(2)) }; });
    function listenItem(lvl) {
      var c = NE.shuffle(NE.sentences.filter(function (s) { return s.lvl === lvl && wc(s) >= 5; }));
      return { lvl: lvl, listen: c[0].en[0], q: "Écoutez la phrase. Que signifie-t-elle ?", good: c[0].fr, opts: NE.shuffle([c[0].fr, c[1].fr, c[2].fr]) };
    }
    items.splice(12, 0, listenItem("A2")); items.splice(25, 0, listenItem("B2")); items.splice(35, 0, listenItem("C1"));
    var k = 0, score = {};
    function intro() {
      view.innerHTML = '<div class="ex-wrap stack"><div class="card today" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">Test de niveau</span><h1>' + items.length + ' questions, environ 15 à 20 minutes</h1><p>Le test couvre la grammaire et le vocabulaire du A1 au C2, par difficulté croissante, ainsi que 3 questions de compréhension orale. Répondez naturellement sans trop réfléchir : il n\'y a pas de minuteur strict, et « Je ne sais pas » est toujours disponible si une question est trop difficile. Le résultat (niveau CECRL) est donné immédiatement à la fin.</p><div class="row"><button class="btn primary" id="go0">' + ic("play") + 'Commencer le test</button><a class="btn ghost" href="#welcome">Annuler</a></div></div></div>';
      $("#go0").addEventListener("click", function () { q(); });
    }
    function q() {
      if (k >= items.length) return result();
      var it = items[k];
      view.innerHTML = '<div class="ex-wrap"><div class="sessbar"><a class="back" href="#welcome">' + ic("x") + 'Quitter</a><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + items.length + '" aria-valuenow="' + k + '"><i style="width:' + Math.round(k / items.length * 100) + '%"></i></div><b class="num small">' + (k + 1) + "/" + items.length + '</b></div><div class="card stack"><span class="eyebrow">Test de niveau</span>' + (it.listen ? '<button class="btn primary" data-say="' + h(it.listen) + '">' + ic("play") + "Écouter</button>" : "") + '<p class="prompt">' + h(it.q) + '</p><div class="opts">' + it.opts.map(function (o) { return '<button class="opt">' + h(o) + "</button>"; }).join("") + '</div><button class="btn ghost" id="dk">Je ne sais pas</button></div></div>';
      if (it.listen) setTimeout(function () { NE.speak(it.listen); }, 300);
      function go(ok) { var s = score[it.lvl] || (score[it.lvl] = { ok: 0, n: 0 }); s.n++; if (ok) s.ok++; k++; setTimeout(q, ok === null ? 0 : 450); }
      $$(".opt").forEach(function (b) { b.addEventListener("click", function () { var ok = b.textContent === it.good; b.classList.add(ok ? "good" : "wrong"); $$(".opt").forEach(function (x) { x.disabled = true; }); go(ok); }); });
      $("#dk").addEventListener("click", function () { go(null); });
    }
    function result() {
      var lvl = NE.LVLS[NE.LVLS.length - 1];
      for (var i = 0; i < NE.LVLS.length; i++) {
        var s = score[NE.LVLS[i]]; if (!s) continue;
        if (s.ok / s.n < 0.6) { lvl = NE.LVLS[i]; break; }
      }
      S().level = lvl; if (NE.lvlIndex(S().maxLevel || lvl) < NE.lvlIndex(lvl)) S().maxLevel = lvl; S().placement = { date: Date.now(), score: score }; NE.save();
      var desc = { A1: "Vous démarrez : on construit les bases solides (présent, vocabulaire essentiel).", A2: "Vous comprenez des phrases simples : on travaille les temps du passé et les échanges courants.", B1: "Vous êtes autonome au quotidien : on vise la fluidité, les conditionnels et les phrasal verbs.", B2: "Bon niveau : on affine l'anglais professionnel, les nuances et les expressions naturelles.", C1: "Niveau avancé : on travaille le style, les tournures soutenues et le vocabulaire précis.", C2: "Niveau maîtrise : on vise la finesse, le registre littéraire et les expressions rares." }[lvl];
      view.innerHTML = '<div class="ex-wrap stack"><div class="card today"><span class="eyebrow" style="color:#fff;opacity:.85">Résultat du test</span><h1>Votre niveau de travail : ' + lvl + '</h1><p>' + desc + '</p><div class="meta num">' + NE.LVLS.map(function (l) { var s = score[l]; return s ? "<span>" + l + " : <b>" + s.ok + "/" + s.n + "</b></span>" : ""; }).join("") + "</div></div>" + goalPicker("#welcome") + "</div>";
      bindGoal();
    }
    intro();
  }
  function goalPicker(backHref) {
    var G = [["quotidien", "Parler au quotidien", "Conversations, sorties, vie courante"], ["pro", "Progresser au travail", "E-mails, réunions, finance, entretiens"], ["voyage", "Voyager", "Hôtel, restaurant, transports"], ["examen", "Réussir un examen", "TOEFL, IELTS, Cambridge, concours"], ["culture", "Suivre films, séries, musique", "Comprendre sans sous-titres, paroles, dialogues"]];
    return (backHref ? '<a class="back" href="' + backHref + '">' + ic("back") + "Retour</a>" : "") + '<div class="card stack"><h2>Quel est votre objectif ?</h2><div class="grid2">' + G.map(function (g) { return '<button class="opt" data-goal="' + g[0] + '"' + (S().goal === g[0] ? ' style="border-color:var(--brand)"' : "") + "><b>" + g[1] + '</b><br><span class="hint">' + g[2] + "</span></button>"; }).join("") + "</div></div>";
  }
  function bindGoal() { $$("[data-goal]").forEach(function (b) { b.addEventListener("click", function () { S().goal = b.getAttribute("data-goal"); NE.save(); toast("Objectif enregistré"); location.hash = "#home"; }); }); }

  function nameGate() {
    view.innerHTML = '<div class="ex-wrap stack"><div class="card today stack" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">Bienvenue sur NaoEnglish</span><h1>Comment vous appelez-vous ?</h1><p>Votre professeure Naomie et toutes les voix de l\'application pourront vous appeler par votre prénom.</p><input class="field" id="namef" placeholder="Votre prénom" autocomplete="given-name" style="max-width:320px" aria-label="Votre prénom"><div class="row"><button class="btn primary" id="namego" disabled>' + ic("play") + "Continuer</button></div></div></div>";
    var f = $("#namef"), b = $("#namego");
    f.focus({ preventScroll: true });
    f.addEventListener("input", function () { b.disabled = !f.value.trim(); });
    function go() { var v = f.value.trim(); if (!v) return; S().name = v.slice(0, 40); NE.save(); route(); }
    b.addEventListener("click", go);
    onEnter(f, go);
  }
  var LVL_LABELS = { A1: "Débutant", A2: "Élémentaire", B1: "Intermédiaire", B2: "Intermédiaire avancé", C1: "Avancé", C2: "Maîtrise" };
  function welcome() {
    view.innerHTML = '<div class="ex-wrap stack"><div class="card today" style="padding:clamp(24px,5vw,40px)"><span class="eyebrow" style="color:#fff;opacity:.85">Bienvenue sur NaoEnglish</span><h1>Votre professeur d\'anglais, tous les jours, 15 minutes.</h1><p>Un test de 15 à 20 minutes, du A1 au C2, pour connaître précisément votre niveau, puis un parcours qui s\'adapte à vos erreurs : vocabulaire, traduction, écoute, prononciation au micro et conversations.</p><div class="row"><a class="btn primary" href="#placement">' + ic("play") + 'Commencer le test de niveau</a></div></div><div class="card stack"><h3>Choisissez directement votre niveau</h3><div class="lvlpick">' + NE.LVLS.map(function (l) { return '<button data-lv="' + l + '"><b>' + l + "</b><span>" + LVL_LABELS[l] + "</span></button>"; }).join("") + '</div></div></div>';
    $$("[data-lv]").forEach(function (b) { b.addEventListener("click", function () { var lv = b.getAttribute("data-lv"); S().level = lv; if (NE.lvlIndex(S().maxLevel || lv) < NE.lvlIndex(lv)) S().maxLevel = lv; NE.save(); view.innerHTML = '<div class="ex-wrap stack">' + goalPicker('#welcome') + "</div>"; bindGoal(); }); });
  }

  /* ---------- Accueil / tableau de bord ---------- */
  function home() {
    var s = S(), t = NE.totals(), wk = NE.week(), mx = Math.max.apply(null, wk.map(function (d) { return d.xp; }).concat([20]));
    var dueW = NE.dueItems("w").length + NE.dueItems("s").length;
    var estMin = sessionMinutes(buildSession("both"));
    var rate = Math.round(NE.recentRate(s.level) * 100);
    var todayXp = (s.days[NE.today()] || { xp: 0 }).xp;
    var ls = s.lastSummary;
    view.innerHTML = '<div class="stack"><div class="hero"><div class="card today stack">' +
      '<div class="row" style="gap:12px;align-items:center;flex-wrap:nowrap">' + illus("session", 56) + '<div class="stack" style="gap:2px"><span class="eyebrow" style="color:#fff;opacity:.85">' + greet() + '</span><h1 style="margin:0">Séance du jour</h1></div></div>' +
      '<div class="row" style="gap:8px"><span class="heropill">' + ic("book") + 'Vocabulaire</span><span class="heropill">' + ic("headphones") + 'Écoute</span><span class="heropill">' + ic("mic") + 'Prononciation</span><span class="heropill">~' + estMin + ' min</span></div>' +
      '<div class="row" style="gap:12px;align-items:center;flex-wrap:nowrap"><div class="ring" style="--p:' + Math.min(100, Math.round(todayXp / 100 * 100)) + '"><b class="num">' + todayXp + '</b></div><span class="small" style="opacity:.92;line-height:1.3">Objectif du jour<br><b>' + todayXp + '</b> / 100 points</span></div>' +
      '<div class="meta num"><span>Niveau <b>' + h(s.level) + "</b>" + (rate ? " · " + rate + " % de réussite récente" : "") + '</span><span>Objectif : <b>' + goalName(s.goal) + "</b></span></div></div></div>" +
      dailyExprCard() +
      '<div class="sec-h"><h2>Conjugaison</h2></div><div class="card stack"><p class="muted" style="margin:0">Toutes les règles de conjugaison, temps par temps, et la liste complète des verbes irréguliers.</p><div class="row"><a class="btn primary" href="#g-conj">' + ic("cap") + 'Cours de conjugaison</a></div></div>' +
      '<div class="sec-h"><h2>Conseils</h2></div><div class="card stack"><p class="muted" style="margin:0">Les règles essentielles pour construire des phrases, poser des questions et répondre correctement en anglais.</p><div class="row"><a class="btn primary" href="#conseils">' + ic("bulb") + 'Conseils essentiels</a></div></div>' +
      '<div class="sec-h"><h2>Les jeux</h2><a href="#games" class="small">Tout voir</a></div>' + gamesGrid(3) +
      '<div class="tiles"><a class="tile" href="#g-mywords" id="tileWords" style="text-decoration:none;color:inherit"><b class="num">' + t.words + '</b><span>mots acquis</span></a><a class="tile" href="#g-mywords" id="tileSents" style="text-decoration:none;color:inherit"><b class="num">' + t.sents + '</b><span>phrases maîtrisées</span></a></div>' +
      '<div class="card"><div class="row between"><h3>Ma semaine</h3><span class="hint num">' + wk.reduce(function (a, d) { return a + d.xp; }, 0) + ' points</span></div><div class="week">' + wk.map(function (d) { return "<div><em class=\"num\">" + (d.xp || "") + '</em><i class="' + (d.xp ? "on" : "") + '" style="height:' + Math.max(4, Math.round(d.xp / mx * 110)) + 'px"></i><span>' + h(d.label) + "</span></div>"; }).join("") + "</div></div>" + "</div>";
    $("#tileWords").addEventListener("click", function () { s.settings.mwKind = "words"; s.settings.mwTab = "acq"; NE.save(); });
    $("#tileSents").addEventListener("click", function () { s.settings.mwKind = "phrases"; s.settings.mwTab = "acq"; NE.save(); });
  }
  function dayOfYear(d) { var start = new Date(d.getFullYear(), 0, 0); return Math.floor((d - start) / 864e5); }
  function dailyExprCard() {
    var list = window.NE_DAILY_EXPR || [];
    if (!list.length) return "";
    var x = list[dayOfYear(new Date()) % list.length];
    return '<div class="sec-h" style="margin-top:4px"><h2>Expression du jour</h2></div><div class="card stack" style="border-color:var(--brand)"><div class="row between" style="align-items:flex-start"><div class="stack" style="gap:4px"><p class="prompt" style="margin:0">' + h(x.en) + '</p><p class="muted" style="margin:0">' + h(x.fr) + "</p></div>" + illus("session", 44) + '</div><div class="row">' + speakBtns(x.en) + "</div></div>";
  }
  function greet() { var H = new Date().getHours(), g = H < 12 ? "Good morning" : H < 18 ? "Good afternoon" : "Good evening"; return S().name ? g + ", " + S().name : g; }
  function goalName(g) { return { quotidien: "parler au quotidien", pro: "anglais professionnel", voyage: "voyager", examen: "réussir un examen", culture: "films, séries, musique", general: "anglais général" }[g] || "à définir"; }
  var JEUX_HIDDEN = { translate: 1, oral: 1, findword: 1, dictation: 1, speak: 1, listen: 1, conj: 1, describe: 1, mywords: 1, writing: 1, comprehension: 1 };
  function gamesGrid(limit) {
    var keys = Object.keys(GAMES).filter(function (k) { return !JEUX_HIDDEN[k]; });
    if (limit) keys = keys.slice(0, limit);
    return '<div class="games">' + keys.map(function (k) {
      var g = GAMES[k], st = S().stats[k], n = st ? st.ok + st.part + st.ko : 0;
      return '<a class="gcard" href="#g-' + k + '">' + illus(k, 64) + "<b>" + g.t + "</b><span>" + g.d + "</span>" + (n ? '<span class="rate num">' + Math.round((st.ok + st.part / 2) / n * 100) + " % de réussite · " + n + " exercices</span>" : "") + ((S().best || {})[k] ? '<span class="rate num" style="color:var(--amber)">Record : ' + S().best[k].pct + " % · " + S().best[k].pts + " pts</span>" : "") + "</a>";
    }).join("") + "</div>";
  }
  function games() { view.innerHTML = '<div class="stack"><h1>Mode libre</h1><p class="muted">Choisissez directement le jeu à pratiquer. Le contenu s\'adapte à votre niveau (' + h(S().level) + ") et à vos erreurs.</p>" + gamesGrid() + "</div>"; }

  /* ---------- Conseils essentiels ---------- */
  function conseils() {
    var cats = window.NE_TIPS_CATS || [], tips = window.NE_TIPS || [];
    view.innerHTML = '<div class="stack"><a class="back" href="#home">' + ic("back") + 'Accueil</a><h1>Conseils essentiels</h1><p class="muted">Les règles de base pour construire des phrases, poser des questions et répondre correctement en anglais.</p>' +
      cats.map(function (c) {
        var items = tips.filter(function (t) { return t.cat === c[0]; });
        if (!items.length) return "";
        return '<div class="sec-h" style="margin-top:18px"><h2>' + h(c[1]) + '</h2></div>' + items.map(function (t) {
          return '<div class="card stack"><h3 style="margin:0">' + h(t.t) + '</h3><p class="small" style="margin:0">' + h(t.fr) + '</p><table class="list">' + t.ex.map(function (e) {
            return "<tr><td><b>" + h(e[0]) + '</b><br><span class="muted small">' + h(e[1]) + '</span></td><td><button class="btn ghost" style="min-height:34px;padding:4px 8px" data-say="' + h(e[0]) + '" aria-label="Écouter">' + ic("speaker") + "</button></td></tr>";
          }).join("") + "</table></div>";
        }).join("");
      }).join("") + "</div>";
  }

  /* ---------- Parcours et leçons ---------- */
  function path() {
    var s = S(), cur = NE.lvlIndex(s.level), cap = NE.lvlIndex(s.maxLevel || s.level);
    var objWords = { A1: "1 000", A2: "1 500", B1: "2 000", B2: "2 500", C1: "1 500", C2: "1 500" };
    var exams = (s.examHistory || []).slice().reverse();
    var EXAMS_SHOWN = 15;
    var examsCard = '<div class="sec-h" style="margin-top:0"><h2>Mes examens</h2></div><div class="card stack">' + (exams.length ? '<table class="list"><tbody>' + exams.map(function (e, i) {
      var d = new Date(e.date), ds = d.toLocaleDateString("fr-CH", { day: "2-digit", month: "2-digit", year: "numeric" });
      var rubric = e.vocab === "exam" ? "Examen" : e.vocab && e.vocab !== "both" && GAMES[e.vocab] ? GAMES[e.vocab].t : "Séance mixte";
      return "<tr" + (i >= EXAMS_SHOWN ? ' class="moreRow" style="display:none"' : "") + "><td>" + ds + "</td><td>" + h(rubric) + "</td><td><span class=\"badge lvl\">" + h(e.level) + "</span></td><td><b style=\"color:var(--brand-ink)\">" + e.pct + "%</b> · " + e.ok + "/" + e.n + "</td></tr>";
    }).join("") + "</tbody></table>" + (exams.length > EXAMS_SHOWN ? '<button class="btn ghost small" id="examsMore" style="margin-top:10px">Tout voir (' + exams.length + ")</button>" : "") : '<p class="muted" style="margin:0">Aucun examen passé pour l\'instant : lancez une séance et faites « Commencer l\'examen » pour voir vos résultats ici.</p>') + "</div>";
    view.innerHTML = '<div class="stack"><div class="gamehead">' + illus("path", 56) + '<h1 style="font-size:clamp(24px,4vw,32px);flex:1 1 auto">Mon parcours</h1></div>' + examsCard + '<div class="sec-h"><h2>Niveaux</h2></div><div class="levels">' + NE.LVLS.map(function (l, i) {
      var ws = NE.words.filter(function (w) { return w.lvl === l; }), known = ws.filter(function (w) { return NE.isKnown(w.id); }).length;
      var above = i > cap;
      return '<div class="lv card ' + (i === cur ? "cur" : i < cur ? "done" : above ? "locked" : "") + '"><div class="dot t-' + l.charAt(0).toLowerCase() + '">' + l + '</div><div class="stack" style="gap:10px"><span class="hint num">Objectif : ' + objWords[l] + ' mots</span><div class="hbar"><span class="small muted">Vocabulaire</span><span class="t"><i style="width:' + Math.round(known / ws.length * 100) + '%"></i></span><b class="num small">' + known + "/" + ws.length + '</b></div>' + (above ? '<span class="lock-note">' + ic("lock") + "Atteignez le niveau " + l + " pour débloquer</span>" : "") + "</div></div>";
    }).join("") + "</div></div>";
    var em = $("#examsMore"); if (em) em.addEventListener("click", function () { $$(".moreRow").forEach(function (r) { r.style.display = ""; }); em.remove(); });
  }
  function lesson(id) {
    var g = NE.grammar.filter(function (x) { return x.id === id; })[0];
    if (!g) { location.hash = "#path"; return; }
    var k = 0, good = 0, qs = NE.shuffle(g.q).slice(0, 4);
    view.innerHTML = '<div class="ex-wrap stack"><a class="back" href="#path">' + ic("back") + 'Parcours</a><div class="card stack lesson"><div class="row between"><h1 style="font-size:clamp(24px,4vw,32px)">' + h(g.t) + "</h1>" + lvlBadge(g.lvl) + "</div><p>" + h(g.fr) + "</p><ul>" + g.ex.map(function (e) { return "<li><i>" + h(e) + '</i> <button class="btn ghost" style="min-height:36px;padding:4px 10px" data-say="' + h(e) + '" aria-label="Écouter">' + ic("speaker") + "</button></li>"; }).join("") + '</ul></div><div class="card stack" id="qz"></div></div>';
    function qn() {
      if (k >= qs.length) {
        var st = good === qs.length ? "ok" : good >= qs.length - 1 ? "part" : "ko";
        var ls = S().stats["lesson-" + g.id] || (S().stats["lesson-" + g.id] = { ok: 0, part: 0, ko: 0 }); ls[st]++;
        afterRecord(NE.record("grammar", st, g.lvl, st === "ok" ? null : { grammaire: [g.t] }));
        $("#qz").innerHTML = fbBox(st, good + " / " + qs.length + " bonnes réponses", "<p>" + (st === "ok" ? "Leçon validée." : "Relisez l'explication et refaites l'exercice.") + '</p><div class="row"><button class="btn primary" id="rd">Refaire</button><a class="btn ghost" href="#path">Autres leçons</a><a class="btn soft" href="#g-translate">Pratiquer en traduction</a></div>');
        $("#rd").addEventListener("click", function () { k = 0; good = 0; qs = NE.shuffle(g.q).slice(0, 4); qn(); });
        return;
      }
      var it = qs[k], opts = NE.shuffle(it.slice(1));
      $("#qz").innerHTML = '<span class="eyebrow">Exercice ' + (k + 1) + "/" + qs.length + '</span><p class="prompt" style="font-size:24px">' + h(it[0]) + '</p><div class="opts">' + opts.map(function (o) { return '<button class="opt">' + h(o) + "</button>"; }).join("") + "</div><div id=\"qo\"></div>";
      $$("#qz .opt").forEach(function (b) {
        b.addEventListener("click", function () {
          var ok = b.textContent === it[1]; if (ok) good++;
          $$("#qz .opt").forEach(function (x) { x.disabled = true; if (x.textContent === it[1]) x.classList.add("good"); });
          if (!ok) b.classList.add("wrong");
          var full = it[0].replace("___", it[1]);
          $("#qo").innerHTML = '<div class="row" style="margin-top:6px">' + speakBtns(full) + '<button class="btn primary" id="nq">Suivant</button></div>';
          NE.speak(full);
          $("#nq").addEventListener("click", function () { k++; qn(); });
        });
      });
    }
    qn();
  }

  /* ---------- Progression ---------- */
  function progress() {
    var s = S(), t = NE.totals(), wk = NE.week(), mx = Math.max.apply(null, wk.map(function (d) { return d.min; }).concat([10]));
    var due = NE.dueItems("w").map(function (id) { return NE.wordById[id]; }).filter(Boolean);
    var hard = Object.keys(s.srs).filter(function (id) { return id[0] === "w" && s.srs[id].ko > 0; }).sort(function (a, b) { return s.srs[b].ko - s.srs[a].ko; }).slice(0, 12).map(function (id) { return NE.wordById[id]; }).filter(Boolean);
    var rev = due.concat(hard.filter(function (w) { return due.indexOf(w) < 0; }));
    var REV_SHOWN = 8;
    var cats = Object.keys(s.errors).sort(function (a, b) { return s.errors[b] - s.errors[a]; });
    var maxC = Math.max.apply(null, cats.map(function (c) { return s.errors[c]; }).concat([1]));
    var rl = Object.keys(s.ruleHits).sort(function (a, b) { return s.ruleHits[b].n - s.ruleHits[a].n; }).slice(0, 5);
    view.innerHTML = '<div class="stack"><div class="gamehead">' + illus("progress", 56) + '<h1 style="font-size:clamp(24px,4vw,32px);flex:1 1 auto">Ma progression</h1></div><div class="grid3"><div class="tile"><b>' + h(s.level || "–") + '</b><span>niveau actuel</span></div><a class="tile" href="#g-mywords" style="text-decoration:none;color:inherit"><b class="num">' + t.words + '</b><span>mots appris · voir la liste ›</span></a><div class="tile"><b class="num">' + t.sents + '</b><span>phrases maîtrisées</span></div><div class="tile"><b class="num">' + NE.streak() + '</b><span>jours consécutifs</span></div><div class="tile"><b class="num">' + t.min + '</b><span>minutes au total</span></div><div class="tile"><b class="num">' + t.xp + '</b><span>points</span></div></div>' +
      '<div class="grid2"><div class="card stack"><h3>Réussite par type d\'exercice</h3>' + Object.keys(GAMES).concat(["grammar"]).map(function (k) { var st = s.stats[k]; var n = st ? st.ok + st.part + st.ko : 0; var p = n ? Math.round((st.ok + st.part / 2) / n * 100) : 0; return '<div class="hbar"><span class="small">' + (GAMES[k] ? GAMES[k].t : "Leçons de grammaire") + '</span><span class="t"><i style="width:' + p + '%"></i></span><b class="num small">' + (n ? p + " %" : "–") + "</b></div>"; }).join("") + "</div>" +
      '<div class="card stack"><h3>Progression de la semaine</h3><div class="week">' + wk.map(function (d) { return "<div><em class=\"num\">" + (d.min ? d.min + " min" : "") + '</em><i class="' + (d.min ? "on" : "") + '" style="height:' + Math.max(4, Math.round(d.min / mx * 110)) + 'px"></i><span>' + h(d.label) + "</span></div>"; }).join("") + '</div><p class="hint num">' + wk.reduce(function (a, d) { return a + d.xp; }, 0) + " points cette semaine</p></div></div>" +
      '<div class="grid2"><div class="card stack"><h3>Mes erreurs les plus fréquentes</h3>' + (cats.length ? cats.map(function (c) { return '<div class="hbar"><span class="small">' + catName(c) + '</span><span class="t"><i style="width:' + Math.round(s.errors[c] / maxC * 100) + '%;background:var(--brand)"></i></span><b class="num small">' + s.errors[c] + "</b></div>"; }).join("") : '<p class="muted">Pas encore d\'erreurs enregistrées.</p>') + (rl.length ? '<ul class="small" style="margin:0;padding-left:18px;display:grid;gap:6px">' + rl.map(function (id) { return "<li><b>×" + s.ruleHits[id].n + "</b> " + h(s.ruleHits[id].fr) + (RULE_LESSON[id] ? ' <a href="#lesson-' + RULE_LESSON[id] + '">Leçon</a>' : "") + "</li>"; }).join("") + "</ul>" : "") + "</div>" +
      '<div class="card stack"><div class="row between"><h3>Mots à réviser' + (rev.length ? " (" + rev.length + ")" : "") + '</h3>' + (rev.length ? '<a class="btn soft" href="#g-oral">Réviser</a>' : "") + "</div>" + (rev.length ? '<table class="list">' + rev.map(function (w, i) { return "<tr" + (i >= REV_SHOWN ? ' class="moreRow" style="display:none"' : "") + "><td><b>" + h(w.en) + '</b> <span class="muted">' + h(w.fr[0]) + '</span></td><td><button class="btn ghost" style="min-height:36px;padding:4px 10px" data-say="' + h(w.en) + '" aria-label="Écouter ' + h(w.en) + '">' + ic("speaker") + "</button></td></tr>"; }).join("") + "</table>" + (rev.length > REV_SHOWN ? '<button class="btn ghost small" id="revMore" style="margin-top:10px">Tout voir (' + rev.length + ")</button>" : "") : '<p class="muted">Rien à réviser pour l\'instant.</p>') + "</div></div></div>";
    var rm = $("#revMore"); if (rm) rm.addEventListener("click", function () { $$(".moreRow").forEach(function (r) { r.style.display = ""; }); rm.remove(); });
  }

  /* ---------- Réglages ---------- */
  function settings() {
    var st = S().settings;
    view.innerHTML = '<div class="ex-wrap stack"><h1>Réglages</h1>' +
      '<div class="card stack"><h3>Profil</h3><label class="stack" style="gap:6px"><span class="small muted">Votre prénom (utilisé par Naomie et sur l\'accueil)</span><input class="field" id="pname" style="max-width:320px" value="' + h(S().name || "") + '" placeholder="Votre prénom" aria-label="Votre prénom"></label></div>' +
      '<div class="card stack"><h3>Voix et audio</h3><div class="row">' + seg("data-acc", [["en-GB", "Anglais britannique"], ["en-US", "Anglais américain"]], st.accent) + '</div><label class="stack" style="gap:6px"><span class="small muted">Vitesse de lecture : <b id="rv" class="num">' + st.rate + '</b></span><input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="' + st.rate + '"></label><div class="row">' + speakBtns("Hello! This is how I sound. Let's practise together.", { label: "Tester la voix" }) + '</div><p class="hint" id="vinfo"></p></div>' +
      '<div class="card stack"><h3>Explications</h3>' + seg("data-exp", [["auto", "Selon mon niveau"], ["fr", "Français"], ["both", "Les deux"], ["en", "Anglais"]], st.explain) + '<p class="hint">« Selon mon niveau » : français jusqu\'au B1, bilingue en B2, anglais en C1 et C2.</p></div>' +
      '<div class="card stack"><h3>Apparence</h3>' + seg("data-th", [["light", "Clair (blanc)"], ["dark", "Sombre"], ["auto", "Comme mon appareil"]], st.theme) + "</div>" +
      '<div class="card stack"><h3>Naomie, professeure IA (optionnel)</h3><p class="small">Sans configuration, l\'application corrige avec son propre moteur (réponses acceptées, règles de grammaire, comparaison mot à mot). Pour accepter toutes les formulations libres et discuter librement, reliez un petit serveur qui garde votre clé API secrète (voir le fichier <b>server/README.md</b>).</p><input class="field" id="ai" placeholder="https://naoenglish-prof.votre-compte.workers.dev" value="' + h(st.aiUrl || "") + '" aria-label="Adresse du serveur du professeur IA"><div class="row"><button class="btn soft" id="aisave">Enregistrer</button><button class="btn ghost" id="aitest">Tester la connexion</button><span class="hint" id="aist"></span></div></div>' +
      '<div class="card stack"><h3>Mes données</h3><p class="small">Votre progression est enregistrée sur cet appareil uniquement. Copiez-la pour la transférer sur un autre appareil.</p><div class="row"><button class="btn soft" id="exp">Copier ma progression</button><button class="btn ghost" id="imp">Coller une progression</button><button class="btn ghost" id="rst" style="color:var(--ko)">Tout réinitialiser</button></div><div id="dataout"></div></div>' +
      '<div class="card stack"><h3>Compatibilité de cet appareil</h3><ul class="small" style="margin:0;padding-left:18px"><li>Synthèse vocale : <b>' + (NE.canSpeak ? "oui" : "non") + "</b></li><li>Reconnaissance vocale : <b>" + (NE.canRecognize ? "oui" : "non (solution de repli : enregistrement et auto-évaluation)") + "</b></li><li>Enregistrement audio : <b>" + (NE.canRecord ? "oui" : "non") + "</b></li></ul></div></div>";
    var v = NE.voiceFor(st.accent); $("#vinfo").textContent = v ? "Voix utilisée : " + v.name : "Les voix se chargent… (si rien ne change, votre appareil utilisera sa voix anglaise par défaut)";
    bindSeg(view, "data-acc", function (x) { st.accent = x; NE.save(); var vv = NE.voiceFor(x); $("#vinfo").textContent = vv ? "Voix utilisée : " + vv.name : ""; });
    bindSeg(view, "data-exp", function (x) { st.explain = x; NE.save(); });
    bindSeg(view, "data-th", function (x) { st.theme = x; NE.save(); applyTheme(); });
    $("#rate").addEventListener("input", function (e) { st.rate = +e.target.value; $("#rv").textContent = st.rate; NE.save(); });
    $("#pname").addEventListener("change", function (e) { S().name = e.target.value.trim().slice(0, 40) || null; NE.save(); });
    $("#aisave").addEventListener("click", function () { st.aiUrl = $("#ai").value.trim(); NE.save(); toast(st.aiUrl ? "Adresse enregistrée" : "Naomie désactivée"); });
    $("#aitest").addEventListener("click", function () {
      st.aiUrl = $("#ai").value.trim(); NE.save(); $("#aist").textContent = "Test…";
      NE.ai("ping", {}).then(function (r) { $("#aist").textContent = r && r.ok ? "Connecté ✓" : "Réponse inattendue"; }).catch(function (e) { $("#aist").textContent = "Échec : " + (e.message || "pas de réponse"); });
    });
    $("#exp").addEventListener("click", function () {
      var txt = NE.exportData();
      $("#dataout").innerHTML = '<textarea class="field" rows="4" readonly>' + h(txt) + "</textarea>";
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast("Progression copiée"); }, function () { toast("Sélectionnez le texte et copiez-le"); });
    });
    $("#imp").addEventListener("click", function () {
      $("#dataout").innerHTML = '<textarea class="field" rows="4" id="impt" placeholder="Collez ici le texte copié depuis l\'autre appareil"></textarea><button class="btn primary" id="impgo">Importer</button>';
      $("#impgo").addEventListener("click", function () { try { NE.importData($("#impt").value); toast("Progression importée"); location.hash = "#home"; } catch (e) { toast("Texte invalide"); } });
    });
    $("#rst").addEventListener("click", function () {
      $("#dataout").innerHTML = '<div class="fb ko"><p>Effacer toute la progression de cet appareil ?</p><div class="row"><button class="btn primary" id="rsty" style="background:var(--ko);border-color:var(--ko)">Oui, tout effacer</button><button class="btn ghost" id="rstn">Annuler</button></div></div>';
      $("#rstn").addEventListener("click", function () { $("#dataout").innerHTML = ""; });
      $("#rsty").addEventListener("click", function () { NE.reset(); applyTheme(); location.hash = "#welcome"; });
    });
  }

  /* ---------- Navigation ---------- */
  var NAV = [["home", "Accueil", "home"], ["session", "Séance", "play"], ["games", "Jeux", "grid"], ["path", "Parcours", "path"], ["progress", "Progrès", "chart"]];
  function drawNav() {
    var r = currentRoute(), act = r === "tutor" ? "tutor" : r === "g-mywords" ? "g-mywords" : r === "g-conj" || r.indexOf("conj-") === 0 ? "g-conj" : r.indexOf("g-") === 0 ? "games" : r.indexOf("lesson") === 0 ? "path" : r;
    var ready = !!(S().name && S().level && S().goal);
    var side = document.querySelector(".side");
    if (side) side.style.display = ready ? "" : "none";
    $("#tabs").style.display = ready ? "" : "none";
    if (!ready) return;
    $("#nav").innerHTML = NAV.concat([["g-conj", "Conjugaison", "cap"], ["conseils", "Conseils", "bulb"], ["g-mywords", "Mes mots", "book"], ["settings", "Réglages", "gear"]]).map(function (n) { return '<a href="#' + n[0] + '"' + (act === n[0] ? ' aria-current="page"' : "") + ">" + ic(n[2]) + n[1] + "</a>"; }).join("");
    $("#tabs").innerHTML = NAV.map(function (n) { return '<a href="#' + n[0] + '"' + (act === n[0] ? ' aria-current="page"' : "") + ">" + ic(n[2]) + n[1] + "</a>"; }).join("");
    var stk = NE.streak();
    $("#top-streak").innerHTML = ic("flame") + stk;
    $("#top-streak").title = stk + " jour(s) d'affilée";
    $("#top-set").innerHTML = ic("gear");
    $("#side-foot").innerHTML = S().level ? '<span class="chipstat num">' + ic("flame") + stk + " j</span><br><br>Niveau " + h(S().level) : "";
  }
  function currentRoute() { return (location.hash || "#home").slice(1) || "home"; }
  function applyTheme() {
    var t = S().settings.theme, dark = t === "dark" || (t === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener && matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  function route() {
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
    NE.stopListening();
    if (activeTimer) { activeTimer.stop(); activeTimer = null; }
    var r = currentRoute();
    if (r !== "session") ctxSession = null;
    if (guessKey) { document.removeEventListener("keydown", guessKey); guessKey = null; }
    if (!S().name && r !== "settings") r = "nameGate";
    else if (!S().level && ["placement", "settings", "welcome"].indexOf(r) < 0) r = "welcome";
    if (S().level && !S().goal && r === "home") { view.innerHTML = '<div class="ex-wrap stack">' + goalPicker("#welcome") + "</div>"; bindGoal(); drawNav(); return; }
    drawNav();
    var fab = document.getElementById("nfab");
    if (!fab) { fab = document.createElement("a"); fab.id = "nfab"; fab.href = "#tutor"; fab.setAttribute("aria-label", "Parler à Naomie"); fab.innerHTML = '<span class="nfab-av">' + illus("tutor", 52) + '</span><span class="nfab-t"><b>Naomie</b><small>Une question ?</small></span>'; document.body.appendChild(fab); }
    fab.hidden = ["tutor", "welcome", "placement", "nameGate"].indexOf(r) >= 0;
    if (r === "nameGate") nameGate();
    else if (r === "home") home();
    else if (r === "welcome") welcome();
    else if (r === "placement") placement();
    else if (r === "session") runSession();
    else if (r === "games") games();
    else if (r === "path") path();
    else if (r === "progress") progress();
    else if (r === "settings") settings();
    else if (r === "tutor") tutor();
    else if (r === "conseils") conseils();
    else if (r.indexOf("lesson-") === 0) lesson(r.slice(7));
    else if (r.indexOf("conj-") === 0) conjLesson(r.slice(5));
    else if (r.indexOf("g-") === 0 && GAMES[r.slice(2)]) { matchSeries = 1; startSeries(r.slice(2)); GAMES[r.slice(2)].run(view); }
    else home();
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("click", function (e) { var a = e.target.closest("a[href^='#']"); if (a && a.getAttribute("href") === location.hash && a.getAttribute("href").length > 1) { e.preventDefault(); route(); } });
  applyTheme();
  route();
  window.NEApp = { GAMES: GAMES, route: route };
})();
