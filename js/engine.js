/* NaoEnglish — moteur : données, correction, audio, révision espacée, progression */
(function () {
  "use strict";
  var NE = (window.NE = {});
  var LVLS = (NE.LVLS = ["A1", "A2", "B1", "B2", "C1", "C2"]);
  NE.lvlIndex = function (l) { var i = LVLS.indexOf(l); return i < 0 ? 0 : i; };

  /* ---------- Données ---------- */
  var _seenEn = {};
  NE.words = window.NE_WORDS_RAW.trim().split("\n").filter(function (l) { var k = l.split("|")[0].trim().toLowerCase(); if (!l.trim() || _seenEn[k]) return false; _seenEn[k] = 1; return true; }).map(function (l, i) {
    var p = l.split("|");
    return { id: "w" + i, en: p[0].trim(), fr: p[1].split("/").map(function (s) { return s.trim(); }), pos: p[2], lvl: p[3], cat: p[4], ex: p[5], exFr: p[6], note: p[7] || "" };
  });
  var _seenFr = {};
  NE.sentences = window.NE_SENTENCES_RAW.trim().split("\n").filter(function (l) { var k = l.split("|")[0].trim(); if (!l.trim() || _seenFr[k]) return false; _seenFr[k] = 1; return true; }).map(function (l, i) {
    var p = l.split("|"), n = p.length;
    return { id: "s" + i, fr: p[0].trim(), en: p.slice(1, n - 3).filter(function (x) { return x.trim(); }).map(function (x) { return x.trim(); }), lvl: p[n - 3], topic: p[n - 2], tip: p[n - 1] };
  });
  NE.pron = window.NE_PRONUN_RAW.trim().split("\n").map(function (l, i) {
    var p = l.split("|");
    return { id: "p" + i, w: p[0], ipa: p[1], syl: p[2], tip: p[3] };
  });
  NE.grammar = window.NE_GRAMMAR;
  NE.dialogues = window.NE_DIALOGUES;
  NE.placement = window.NE_PLACEMENT;
  NE.wordById = {}; NE.words.forEach(function (w) { NE.wordById[w.id] = w; });
  NE.sentById = {}; NE.sentences.forEach(function (s) { NE.sentById[s.id] = s; });

  /* ---------- Outils ---------- */
  NE.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  NE.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  NE.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function lev(a, b) {
    if (a === b) return 0; var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j; for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) { cur = [i]; for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  NE.lev = lev;
  NE.today = function () { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  /* ---------- Normalisation anglaise ---------- */
  var UK = { practise: "practice", practised: "practiced", practising: "practicing", colour: "color", favourite: "favorite", centre: "center", neighbour: "neighbor", neighbours: "neighbors", behaviour: "behavior", organise: "organize", organised: "organized", realise: "realize", realised: "realized", prioritise: "prioritize", travelling: "traveling", travelled: "traveled", cancelled: "canceled", apologise: "apologize", analyse: "analyze", theatre: "theater", programme: "program", licence: "license", spelt: "spelled", learnt: "learned", okay: "ok", bicycle: "bike", movies: "cinema", movie: "film" };
  var NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  NE.normEn = function (s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”"«»]/g, " ");
    s = s.replace(/(\d+)\s*%/g, "$1 percent").replace(/\bper cent\b/g, "percent");
    s = s.replace(/\basap\b/g, "as soon as possible");
    s = s.replace(/\bcan't\b/g, "cannot").replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not").replace(/n't\b/g, " not");
    s = s.replace(/\bcan not\b/g, "cannot");
    s = s.replace(/\bi'm\b/g, "i am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will");
    s = s.replace(/'d (better|known|been|done|seen|gone|had|taken|got|left|finished|told|said|eaten|made|arrived|studied|accepted)\b/g, " had $1");
    s = s.replace(/'d\b/g, " would");
    s = s.replace(/\b(he|she|it|that|there|what|who|where|here)'s (been|got|gone|done|had|finished|lost|left)\b/g, "$1 has $2");
    s = s.replace(/\blet's\b/g, "let us").replace(/\b(he|she|it|that|there|what|who|where|here|how)'s\b/g, "$1 is");
    s = s.replace(/\bo'clock\b/g, " ").replace(/-/g, " ");
    s = s.replace(/[^a-z0-9' ]/g, " ").replace(/'(?![a-z])/g, " ");
    var t = s.split(/\s+/).filter(Boolean).map(function (x) { return UK[x] || x; });
    var out = [];
    for (var i = 0; i < t.length; i++) {
      var v = NUM[t[i]];
      if (v !== undefined) { if (v >= 20 && v % 10 === 0 && NUM[t[i + 1]] !== undefined && NUM[t[i + 1]] < 10) { v += NUM[t[i + 1]]; i++; } out.push(String(v)); }
      else out.push(t[i]);
    }
    return out;
  };

  /* ---------- Règles d'erreurs typiques des francophones ---------- */
  var BASEV = ["work", "live", "like", "want", "need", "speak", "play", "eat", "know", "think", "love", "drink", "read", "write", "come", "make", "take", "get", "go", "have", "do", "say", "see", "start", "finish", "open", "cost", "seem", "look", "feel", "earn", "pay", "prefer", "understand", "learn"];
  var NO_S_BEFORE = ["did", "does", "do", "can", "could", "will", "would", "should", "may", "might", "must", "let", "make", "made", "to", "help", "not", "cannot", "shall"];
  var IRR = { go: "goes", have: "has", do: "does", say: "says" };
  NE.rules = [
    { id: "agree", re: /\b(am|is|are|was|were) (not )?agree\b/, fr: "« Agree » est un verbe : on dit « I agree », pas « I am agree ».", en: "“Agree” is a verb: say “I agree”, not “I am agree”.", fix: "I agree" },
    { id: "age", re: /\b(i|you|he|she|we|they) (have|has) (\d+) years?\b(?! (of|experience|left|ago|to))/, fr: "Pour l'âge, on utilise « be » : I am 25 (years old).", en: "Use “be” for age: I am 25 (years old).", fix: "I am 25 (years old)" },
    { id: "since-duration", re: /\bsince (\d+|a|one|several|many|few) (years?|months?|weeks?|days?|hours?|minutes?)\b/, fr: "Avec une durée, « depuis » se traduit par « for » : for two years. « Since » s'utilise avec un point de départ (since 2020).", en: "Use “for” with a duration (for two years), “since” with a starting point (since 2020).", fix: "for two years" },
    { id: "depend-of", re: /\bdepends? of\b/, fr: "On dit « depend on », pas « depend of ».", en: "We say “depend on”, not “depend of”.", fix: "depends on" },
    { id: "explain-me", re: /\bexplain (me|him|her|us|them)\b/, fr: "On dit « explain something to someone » : explain it to me. Jamais « explain me ».", en: "Say “explain it to me”, never “explain me”.", fix: "explain it to me" },
    { id: "uncount", re: /\b(informations|advices|furnitures|luggages|homeworks|equipments|knowledges|evidences|damages)\b/, fr: "Ce nom est indénombrable en anglais : il ne prend pas de -s (information, advice, luggage…).", en: "This noun is uncountable in English: no -s (information, advice, luggage…).", fix: "information / advice" },
    { id: "people-is", re: /\bpeople (is|was|has)\b/, fr: "« People » est pluriel : people are, people were, people have.", en: "“People” is plural: people are / were / have.", fix: "people are" },
    { id: "did-past", re: /\bdid (not )?(\w+ )?(went|saw|ate|came|took|made|bought|said|told|gave|found|knew|thought|left|got|\w{2,}[^e]ed)\b/, fr: "Après « did », le verbe reste à la base verbale : did you go, I didn't see.", en: "After “did”, use the base form: did you go, I didn't see.", fix: "did + verbe de base" },
    { id: "more-short", re: /\bmore (good|bad|big|small|cheap|easy|fast|tall|old|young|long|short|hot|cold|happy|nice|busy|late|early)\b/, fr: "Avec un adjectif court, on ajoute -er : bigger, cheaper, easier. Irréguliers : better, worse.", en: "Short adjectives take -er: bigger, cheaper, easier (good → better, bad → worse).", fix: "bigger / better…" },
    { id: "make-photo", re: /\bmake (a |some )?(photo|photos|picture|pictures)\b/, fr: "On dit « take a photo », pas « make a photo ».", en: "We say “take a photo”.", fix: "take a photo" },
    { id: "do-mistake", re: /\b(do|did|does|doing) (a |some )?mistakes?\b/, fr: "On dit « make a mistake », pas « do a mistake ».", en: "We say “make a mistake”.", fix: "make a mistake" },
    { id: "be-hungry", re: /\b(i|you|we|they|he|she) (have|has) (hungry|thirsty|cold|hot|afraid|right|wrong)\b/, fr: "En anglais on dit « be hungry / be cold / be right », pas « have hungry ».", en: "Use “be”: I am hungry / cold / right.", fix: "I am hungry" },
    { id: "say-me", re: /\bsay (me|him|her|us|them)\b/, fr: "Avec une personne, on utilise « tell » : tell me. « Say » s'utilise sans personne : say something.", en: "Use “tell” with a person: tell me (but say something).", fix: "tell me" },
    { id: "listen-to", re: /\blisten(s|ed|ing)? (the|music|me|him|her|it|this|that|my|your|radio)\b/, fr: "« Listen » est suivi de « to » : listen to music, listen to me.", en: "“Listen” needs “to”: listen to music.", fix: "listen to" },
    { id: "wait-for", re: /\bwait(s|ed|ing)? (you|him|her|me|them|us|the bus|the train|my)\b/, fr: "« Attendre quelqu'un/quelque chose » = wait FOR : wait for the bus.", en: "Use “wait for”: wait for the bus.", fix: "wait for" },
    { id: "married-with", re: /\bmarried with\b/, fr: "On dit « married to », pas « married with ».", en: "We say “married to”.", fix: "married to" },
    { id: "same-time", re: /\bin the same time\b/, fr: "« En même temps » = at the same time.", en: "We say “at the same time”.", fix: "at the same time" },
    { id: "go-home", re: /\b(go|goes|went|going|come|came) to home\b/, fr: "On dit « go home » sans « to ».", en: "We say “go home” (no “to”).", fix: "go home" },
    { id: "according-me", re: /\baccording to me\b/, fr: "« Selon moi » = in my opinion. « According to » s'emploie pour une source extérieure.", en: "Say “in my opinion” (“according to” is for other sources).", fix: "in my opinion" },
    { id: "how-call", re: /\bhow (do you|is it|is) call(ed)?\b/, fr: "« Comment ça s'appelle ? » = What is it called? / What do you call it?", en: "Say “What is it called?” or “What do you call it?”.", fix: "What is it called?" },
    { id: "here-since", re: /\b(i am|he is|she is|we are|they are|you are) (here|living here|working here|in \w+) (since|for)\b/, fr: "Pour une situation qui dure jusqu'à maintenant, on utilise le present perfect : I have been here since…", en: "Use the present perfect for something that continues now: I have been here since…", fix: "I have been here since…" },
    { id: "born", re: /\b(i am|i'm|he is|she is) born\b/, fr: "« Je suis né » = I was born (toujours au passé).", en: "Use the past: I was born.", fix: "I was born" },
    { id: "what-means", re: /\bwhat means\b/, fr: "Question : What does it mean? (avec l'auxiliaire « does »).", en: "Use the auxiliary: What does it mean?", fix: "What does it mean?" },
    { id: "will-after-if", re: /\b(if|unless) (\w+ )?will\b/, unless: /\b(wonder|wondering|know|knows|ask|asked|sure|see|tell|check|whether) if\b/, fr: "Après « if / unless / when » (sens futur), on n'utilise pas « will » : If it rains, …", en: "No “will” after if/unless/when: If it rains, …", fix: "If + présent" },
    { id: "peoples", re: /\bpeoples\b/, fr: "« People » est déjà pluriel : pas de -s.", en: "“People” is already plural.", fix: "people" },
    { id: "the-life", re: /\bthe life is\b/, fr: "Pour une idée générale, pas d'article : Life is beautiful.", en: "No article for general ideas: Life is…", fix: "Life is…" }
  ];
  function thirdPerson(tokens) {
    for (var i = 0; i < tokens.length - 1; i++) {
      if (["he", "she", "it"].indexOf(tokens[i]) < 0) continue;
      var prev = tokens[i - 1], v = tokens[i + 1];
      if (BASEV.indexOf(v) < 0) continue;
      if (prev && NO_S_BEFORE.indexOf(prev) >= 0) continue;
      return { id: "third-s", fr: "À la 3e personne du singulier (he, she, it), le verbe prend un -s au présent : " + tokens[i] + " " + (IRR[v] || (/(s|sh|ch|x|o)$/.test(v) ? v + "es" : v + "s")) + ".", en: "Third person singular takes -s: " + tokens[i] + " " + (IRR[v] || v + "s") + ".", fix: tokens[i] + " " + (IRR[v] || v + "s") };
    }
    return null;
  }
  NE.checkRules = function (text) {
    var toks = NE.normEn(text), joined = toks.join(" "), hits = [];
    NE.rules.forEach(function (r) { if (r.re.test(joined) && !(r.unless && r.unless.test(joined))) hits.push(r); });
    var t = thirdPerson(toks); if (t) hits.push(t);
    return hits;
  };

  /* ---------- Comparaison mot à mot ---------- */
  var FUNC = ["a", "an", "the", "to", "of", "in", "on", "at", "for", "by", "with", "from", "about", "do", "does", "did", "have", "has", "had", "is", "am", "are", "was", "were", "be", "been", "being", "will", "would", "can", "could", "should", "must", "not", "it", "there", "that", "some", "any", "my", "your", "his", "her", "our", "their", "this", "these", "those", "than", "then", "so", "if", "as", "up", "out", "me", "him", "us", "them", "i", "you", "he", "she", "we", "they"];
  var IRREG = [["go", "goes", "went", "gone", "going"], ["have", "has", "had", "having"], ["be", "am", "is", "are", "was", "were", "been", "being"], ["do", "does", "did", "done", "doing"], ["see", "saw", "seen"], ["eat", "ate", "eaten"], ["take", "took", "taken"], ["buy", "bought"], ["break", "broke", "broken"], ["fall", "fell", "fallen"], ["meet", "met"], ["make", "made"], ["tell", "told"], ["say", "said"], ["leave", "left"], ["lose", "lost"], ["find", "found"], ["get", "got", "gotten"], ["know", "knew", "known"], ["think", "thought"], ["come", "came"], ["steal", "stole", "stolen"], ["rise", "rose", "risen"], ["forget", "forgot", "forgotten"], ["speak", "spoke", "spoken"], ["write", "wrote", "written"], ["run", "ran"], ["give", "gave", "given"], ["feel", "felt"], ["pay", "paid"], ["send", "sent"], ["spend", "spent"]];
  function sameLemma(a, b) {
    for (var i = 0; i < IRREG.length; i++) if (IRREG[i].indexOf(a) >= 0 && IRREG[i].indexOf(b) >= 0) return true;
    var s = function (w) { return w.replace(/(ing|ed|es|s|er|est|ly)$/, ""); };
    return a.length > 2 && b.length > 2 && (s(a) === s(b) || (a.slice(0, 4) === b.slice(0, 4) && Math.min(a.length, b.length) >= 4));
  }
  function near(a, b) {
    if (a === b) return true;
    var d = lev(a, b), L = Math.max(a.length, b.length);
    if (a.length === b.length && a.split("").sort().join("") === b.split("").sort().join("") && d <= 2) return true;
    if (L >= 7) return d <= 2;
    if (L >= 4) return d <= 1;
    return d === 1 && a.split("").sort().join("") === b.split("").sort().join("");
  }
  function align(ref, got) {
    var m = ref.length, n = got.length, D = [], i, j;
    for (i = 0; i <= m; i++) { D[i] = []; for (j = 0; j <= n; j++) D[i][j] = i === 0 ? j : j === 0 ? i : 0; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var c = ref[i - 1] === got[j - 1] ? 0 : near(ref[i - 1], got[j - 1]) ? 0.35 : 1;
      D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + c);
    }
    var ops = []; i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0) {
        var c2 = ref[i - 1] === got[j - 1] ? 0 : near(ref[i - 1], got[j - 1]) ? 0.35 : 1;
        if (Math.abs(D[i][j] - (D[i - 1][j - 1] + c2)) < 1e-9) { ops.unshift({ t: c2 === 0 ? "ok" : c2 < 1 ? "spell" : "sub", ref: ref[i - 1], got: got[j - 1] }); i--; j--; continue; }
      }
      if (i > 0 && Math.abs(D[i][j] - (D[i - 1][j] + 1)) < 1e-9) { ops.unshift({ t: "miss", ref: ref[i - 1] }); i--; continue; }
      ops.unshift({ t: "extra", got: got[j - 1] }); j--;
    }
    return { cost: D[m][n], ops: ops };
  }
  NE.align = align;

  /* Évalue une réponse anglaise contre une liste de réponses acceptées */
  NE.gradeEnglish = function (answer, accepted, opts) {
    opts = opts || {};
    var got = NE.normEn(answer), best = null;
    if (!got.length) return { status: "ko", empty: true, ref: accepted[0], ops: [], cats: {}, rules: [], score: 0 };
    accepted.forEach(function (a, idx) {
      var r = NE.normEn(a), al = align(r, got), score = 1 - al.cost / Math.max(r.length, got.length, 1);
      if (!best || score > best.score) best = { idx: idx, ref: a, refTok: r, ops: al.ops, cost: al.cost, score: score };
    });
    var cats = {}, ops = best.ops;
    function add(c, msg) { (cats[c] = cats[c] || []).push(msg); }
    var same = best.refTok.slice().sort().join(" ") === got.slice().sort().join(" ");
    var allOk = ops.every(function (o) { return o.t === "ok"; });
    if (!allOk && same) add("ordre", "Les bons mots sont là, mais pas dans le bon ordre.");
    else ops.forEach(function (o) {
      if (o.t === "spell") {
        var sfx = function (x, y) { return x.length > y.length && x.indexOf(y) === 0 && /^(s|es|ed|d|ing)$/.test(x.slice(y.length)); };
        if (sfx(o.ref, o.got) || sfx(o.got, o.ref)) add("grammaire", "Forme du mot : « " + o.got + " » → « " + o.ref + " »");
        else add("orthographe", "« " + o.got + " » → « " + o.ref + " »");
      }
      else if (o.t === "sub") {
        if (sameLemma(o.ref, o.got)) add("grammaire", "Forme du mot : « " + o.got + " » → « " + o.ref + " »");
        else if (FUNC.indexOf(o.ref) >= 0 || FUNC.indexOf(o.got) >= 0) add("grammaire", "« " + o.got + " » → « " + o.ref + " »");
        else add("vocabulaire", "« " + o.got + " » → « " + o.ref + " »");
      } else if (o.t === "miss") add(FUNC.indexOf(o.ref) >= 0 ? "grammaire" : "vocabulaire", "Mot manquant : « " + o.ref + " »");
      else if (o.t === "extra") add(FUNC.indexOf(o.got) >= 0 ? "grammaire" : "vocabulaire", "Mot en trop : « " + o.got + " »");
    });
    var rules = opts.rules === false ? [] : NE.checkRules(answer);
    var status;
    if (allOk) status = "ok";
    else if (ops.every(function (o) { return o.t === "ok" || o.t === "spell"; })) status = "part";
    else if (best.score >= 0.75 || same) status = "part";
    else status = "ko";
    if (status === "ok" && rules.length) rules = [];
    return { status: status, ref: best.ref, variantIdx: best.idx, ops: ops, cats: cats, rules: rules, score: best.score, same: same };
  };

  /* ---------- Sens en français (écoute → traduction) ---------- */
  var FR_STOP = "le la les l un une des du de d au aux a à et ou en dans sur pour par avec sans ce cet cette ces se s ne n pas plus que qu qui quoi dont il elle ils elles on je j tu nous vous me m te t lui leur leurs y est sont suis es etes sommes ai as avons avez ont mon ma mes ton ta tes son sa ses notre nos votre vos tres bien ça ca c cela tout tous toute toutes si mais donc car comme aussi deja encore".split(" ");
  var FR_SYN = { bosser: "travailler", boulot: "travail", job: "travail", emploi: "travail", poste: "travail", bouquin: "livre", bagnole: "voiture", auto: "voiture", film: "film", cine: "cinema", gosse: "enfant", gamin: "enfant", gamins: "enfants", content: "heureux", contente: "heureux", ravi: "heureux", souhaiterais: "voudrais", aimerais: "voudrais", veux: "voudrais", voulais: "voudrais", reunion: "reunion", rdv: "rendez", deux: "2", trois: "3", quatre: "4", cinq: "5", six: "6", sept: "7", huit: "8", neuf: "9", dix: "10", vingt: "20", annee: "an", annees: "ans", ans: "an", achete: "acheter", acheté: "acheter", desole: "pardon", excusez: "pardon" };
  function normFr(s) {
    s = String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ");
    return s.split(/\s+/).filter(Boolean).map(function (w) { return FR_SYN[w] || w; });
  }
  function stemFr(w) { return w.length > 5 ? w.slice(0, 5) : w; }
  NE.gradeFrench = function (answer, ref) {
    var a = normFr(answer), r = normFr(ref);
    if (!a.length) return { status: "ko", score: 0, missing: [] };
    if (a.join(" ") === r.join(" ")) return { status: "ok", score: 1, missing: [] };
    var rc = r.filter(function (w) { return FR_STOP.indexOf(w) < 0; }), ac = a.filter(function (w) { return FR_STOP.indexOf(w) < 0; }).map(stemFr);
    if (!rc.length) rc = r;
    var miss = [], hit = 0;
    rc.forEach(function (w) { if (ac.indexOf(stemFr(w)) >= 0) hit++; else miss.push(w); });
    var neg = function (x) { return x.indexOf("pas") >= 0 || x.indexOf("jamais") >= 0 || x.indexOf("plus") >= 0 || x.indexOf("rien") >= 0; };
    var negMismatch = neg(r) !== neg(a);
    var score = hit / rc.length;
    var status = negMismatch ? (score >= 0.6 ? "part" : "ko") : score >= 0.75 ? "ok" : score >= 0.45 ? "part" : "ko";
    return { status: status, score: score, missing: miss, negMismatch: negMismatch };
  };

  /* ---------- Mots d'une phrase présents dans le lexique ---------- */
  NE.glossFor = function (en) {
    var toks = NE.normEn(en).join(" "), out = [];
    NE.words.forEach(function (w) {
      var k = NE.normEn(w.en).join(" ");
      if (k.length > 2 && (" " + toks + " ").indexOf(" " + k + " ") >= 0 && FUNC.indexOf(k) < 0) out.push(w);
    });
    return out.slice(0, 5);
  };

  /* ---------- Stockage ---------- */
  var KEY = "naoenglish-v1";
  function blank() {
    return { v: 1, created: Date.now(), seen: {}, name: null, level: null, goal: null, placement: null, srs: {}, stats: {}, errors: {}, ruleHits: {}, days: {}, recent: [], custom: {}, settings: { accent: "en-GB", rate: 0.95, explain: "auto", theme: "light", timer: false, aiUrl: "" }, sessions: 0, lastSummary: null };
  }
  NE.load = function () {
    try { var raw = localStorage.getItem(KEY); if (raw) { var s = JSON.parse(raw); var b = blank(); for (var k in b) if (s[k] === undefined) s[k] = b[k]; for (var k2 in b.settings) if (s.settings[k2] === undefined) s.settings[k2] = b.settings[k2]; if (!s.settings.themeV2) { s.settings.theme = "light"; s.settings.themeV2 = true; } return s; } } catch (e) {}
    return blank();
  };
  NE.state = NE.load();
  NE.save = function () { try { localStorage.setItem(KEY, JSON.stringify(NE.state)); } catch (e) {} };
  NE.reset = function () { NE.state = blank(); NE.save(); };
  NE.exportData = function () { return JSON.stringify(NE.state); };
  NE.importData = function (txt) { var s = JSON.parse(txt); if (!s || typeof s !== "object" || !s.srs) throw new Error("format"); NE.state = s; NE.save(); };

  /* ---------- Révision espacée ---------- */
  var DAY = 864e5, INT = [0, 1, 2, 4, 8, 16, 32, 64];
  NE.grade = function (id, q) {
    var r = NE.state.srs[id] || (NE.state.srs[id] = { b: 0, due: 0, n: 0, ok: 0, ko: 0 });
    var now = Date.now(); r.n++; r.last = now;
    if (q === 2) { r.ok++; r.b = Math.min(r.b + 1, INT.length - 1); r.due = now + INT[r.b] * DAY; }
    else if (q === 1) { r.due = now + DAY / 2; }
    else { r.ko++; r.b = 0; r.due = now + 10 * 60 * 1000; }
  };
  NE.dueItems = function (prefix) {
    var now = Date.now(), out = [];
    for (var id in NE.state.srs) if (id.indexOf(prefix) === 0 && NE.state.srs[id].due <= now) out.push(id);
    return out.sort(function (a, b) { return NE.state.srs[a].due - NE.state.srs[b].due; });
  };
  NE.markSeen = function (id) { var s = NE.state.seen || (NE.state.seen = {}); s[id] = Date.now(); };
  NE.isKnown = function (id) { var r = NE.state.srs[id]; return r && r.b >= 2; };
  NE.isMastered = function (id) { var r = NE.state.srs[id]; return r && r.b >= 3; };

  /* Choix adaptatif d'éléments selon le niveau et les erreurs */
  NE.levelPool = function (list, opts) {
    opts = opts || {};
    var L = NE.lvlIndex(NE.state.level || "A2");
    var cap = NE.lvlIndex(NE.state.maxLevel || NE.state.level || "A2");
    var goal = NE.state.goal, srs = NE.state.srs;
    var scored = list.map(function (it) {
      var itL = NE.lvlIndex(it.lvl), d = itL - L, w;
      if (itL > cap) w = 0; else if (d === 0) w = 10; else if (d === -1) w = 6; else if (d === 1) w = 5; else if (d > 1) w = 2; else w = 1.5;
      if (opts.lvl) w = it.lvl === opts.lvl ? 10 : 0;
      var r = srs[it.id], seenAt = (NE.state.seen || {})[it.id], age = seenAt ? (Date.now() - seenAt) / 36e5 : 1e9;
      var due = r && r.due <= Date.now();
      if (!seenAt && !r) w *= 3;
      else if (!due && age < 24) w *= 0.03;
      else if (!due && age < 72) w *= 0.25;
      if (r) { if (r.ko > r.ok && due) w *= 2.2; else if (r.b >= 4) w *= 0.25; }
      var topic = it.topic || it.cat;
      if (goal === "pro" && (topic === "pro" || topic === "finance")) w *= 1.8;
      if (goal === "voyage" && topic === "voyage") w *= 2;
      if (goal === "quotidien" && (topic === "quotidien" || topic === "expr")) w *= 1.6;
      return { it: it, w: w * (0.6 + Math.random() * 0.8) };
    }).filter(function (x) { return x.w > 0; });
    scored.sort(function (a, b) { return b.w - a.w; });
    return scored.map(function (x) { return x.it; });
  };

  /* ---------- Progression ---------- */
  NE.record = function (game, status, lvl, cats, ruleHits) {
    var s = NE.state, d = NE.today();
    var g = s.stats[game] || (s.stats[game] = { ok: 0, part: 0, ko: 0 });
    g[status] = (g[status] || 0) + 1;
    var day = s.days[d] || (s.days[d] = { sec: 0, xp: 0, ok: 0, ko: 0 });
    var xp = status === "ok" ? 10 : status === "part" ? 5 : 1;
    day.xp += xp; if (status === "ok") day.ok++; else day.ko++;
    if (cats) for (var c in cats) s.errors[c] = (s.errors[c] || 0) + 1;
    (ruleHits || []).forEach(function (r) { var h = s.ruleHits[r.id] || (s.ruleHits[r.id] = { n: 0, fr: r.fr }); h.n++; h.fr = r.fr; });
    if (lvl) { s.recent.push({ l: lvl, ok: status === "ok" ? 1 : status === "part" ? 0.5 : 0 }); if (s.recent.length > 120) s.recent.shift(); }
    var promo = NE.checkPromotion();
    NE.save();
    return { xp: xp, promo: promo };
  };
  NE.recentRate = function (lvl) {
    var r = NE.state.recent.filter(function (x) { return !lvl || x.l === lvl; }).slice(-25);
    if (r.length < 5) return 0;
    return r.reduce(function (a, x) { return a + x.ok; }, 0) / r.length;
  };
  NE.checkPromotion = function () {
    var s = NE.state, L = s.level; if (!L || L === "C2") return null;
    var r = s.recent.filter(function (x) { return x.l === L; }).slice(-25);
    if (r.length >= 25 && r.reduce(function (a, x) { return a + x.ok; }, 0) / r.length >= 0.85) {
      s.level = LVLS[NE.lvlIndex(L) + 1]; s.recent = s.recent.filter(function (x) { return x.l !== L; });
      if (NE.lvlIndex(s.maxLevel || s.level) < NE.lvlIndex(s.level)) s.maxLevel = s.level;
      return s.level;
    }
    return null;
  };
  NE.addTime = function (sec) { var d = NE.today(); var day = NE.state.days[d] || (NE.state.days[d] = { sec: 0, xp: 0, ok: 0, ko: 0 }); day.sec += sec; };
  NE.streak = function () {
    var n = 0, d = new Date();
    var key = function (x) { return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
    var act = function (k) { var x = NE.state.days[k]; return x && (x.xp > 0 || x.sec > 60); };
    if (!act(key(d))) d.setDate(d.getDate() - 1);
    while (act(key(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  NE.week = function () {
    var out = [], d = new Date(); d.setDate(d.getDate() - 6);
    for (var i = 0; i < 7; i++) {
      var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      var x = NE.state.days[k] || { sec: 0, xp: 0 };
      out.push({ k: k, label: d.toLocaleDateString("fr-CH", { weekday: "short" }).replace(".", ""), xp: x.xp, min: Math.round(x.sec / 60) });
      d.setDate(d.getDate() + 1);
    }
    return out;
  };
  NE.totals = function () {
    var s = NE.state, words = 0, sents = 0, sec = 0, xp = 0;
    for (var id in s.srs) { if (id[0] === "w" && s.srs[id].b >= 2) words++; if (id[0] === "s" && s.srs[id].b >= 3) sents++; }
    for (var k in s.days) { sec += s.days[k].sec; xp += s.days[k].xp; }
    return { words: words, sents: sents, min: Math.round(sec / 60), xp: xp };
  };

  /* ---------- Audio : synthèse vocale ---------- */
  var voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  NE.canSpeak = !!window.speechSynthesis;
  NE.voiceFor = function (lang) {
    if (!voices.length) loadVoices();
    var pref = voices.filter(function (v) { return v.lang && v.lang.replace("_", "-").toLowerCase().indexOf(lang.toLowerCase()) === 0; });
    if (!pref.length) pref = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang.slice(0, 2)) === 0; });
    var good = pref.filter(function (v) { return /natural|neural|premium|enhanced|google|siri|serena|daniel|samantha|libby|sonia|ryan|aria|jenny/i.test(v.name); });
    return good[0] || pref[0] || null;
  };
  NE.speak = function (text, o) {
    o = o || {};
    return new Promise(function (res) {
      if (!window.speechSynthesis) return res(false);
      try {
        var fire = function () {
          try {
            var lang = o.lang || NE.state.settings.accent || "en-GB";
            var u = new SpeechSynthesisUtterance(text);
            u.lang = lang; var v = NE.voiceFor(lang); if (v) u.voice = v;
            u.rate = o.slow ? 0.6 : (NE.state.settings.rate || 0.95);
            var done = false, fin = function () { if (!done) { done = true; res(true); } };
            u.onend = fin; u.onerror = fin;
            setTimeout(fin, 1500 + text.length * 180 / u.rate);
            /* Chrome met parfois le moteur vocal en pause après une période d'inactivité (ex. première
               lecture sur l'accueil) : resume() le débloque avant de parler. */
            try { speechSynthesis.resume(); } catch (e2) {}
            speechSynthesis.speak(u);
          } catch (e3) { res(false); }
        };
        if (speechSynthesis.speaking || speechSynthesis.pending) {
          speechSynthesis.cancel();
          /* Appeler speak() juste après cancel() peut être ignoré silencieusement par Chrome ;
             un court délai laisse le moteur se remettre à zéro. */
          setTimeout(fire, 60);
        } else fire();
      } catch (e) { res(false); }
    });
  };

  /* ---------- Audio : reconnaissance vocale ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  NE.canRecognize = !!SR;
  NE.dict = null; NE._dictCb = null;
  function listenDict(o) {
    return new Promise(function (res, rej) {
      var txt = "", done = false, tm;
      var finish = function () { if (done) return; done = true; NE._dictCb = null; clearTimeout(tm); if (txt) res([{ t: txt, c: 1 }]); else rej({ code: "no-speech" }); };
      NE._dictCb = function (kind, e) {
        if (kind === "final" && e && e.text) { txt += (txt ? " " : "") + e.text; clearTimeout(tm); tm = setTimeout(function () { NE.dict.stop().catch(function () {}); }, o.pause || 1300); }
        if (kind === "state" && e && e.state === "idle") finish();
      };
      tm = setTimeout(function () { NE.dict.stop().catch(function () {}); }, o.timeout || 9000);
      NE.dict.start().catch(function (e) { done = true; NE._dictCb = null; clearTimeout(tm); rej({ code: e && e.code === "not_granted" ? "not-allowed" : "error" }); });
    });
  }
  NE.listen = function (o) {
    o = o || {};
    if (NE.dict) return listenDict(o);
    return new Promise(function (res, rej) {
      if (!SR) return rej({ code: "unsupported" });
      var r; try { r = new SR(); } catch (e) { return rej({ code: "unsupported" }); }
      r.lang = o.lang || NE.state.settings.accent || "en-GB";
      r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      var got = false, timer = setTimeout(function () { try { r.stop(); } catch (e) {} }, o.timeout || 8000);
      r.onresult = function (e) {
        got = true; clearTimeout(timer);
        var alts = [], res0 = e.results[0];
        for (var i = 0; i < res0.length; i++) alts.push({ t: res0[i].transcript, c: res0[i].confidence });
        res(alts);
      };
      r.onerror = function (e) { clearTimeout(timer); if (!got) rej({ code: e.error || "error" }); };
      r.onend = function () { clearTimeout(timer); if (!got) rej({ code: "no-speech" }); };
      try { r.start(); } catch (e) { rej({ code: "busy" }); }
      NE._rec = r;
    });
  };
  NE.stopListening = function () { try { NE._rec && NE._rec.stop(); } catch (e) {} try { if (NE.dict && NE._dictCb) NE.dict.stop().catch(function () {}); } catch (e) {} };
  NE.micError = function (code) {
    return ({ "not-allowed": "Le micro est bloqué. Autorisez-le dans les réglages du navigateur (icône 🔒 à côté de l'adresse).", "service-not-allowed": "La reconnaissance vocale n'est pas autorisée sur ce navigateur.", "no-speech": "Je n'ai rien entendu. Rapprochez-vous du micro et réessayez.", "audio-capture": "Aucun micro détecté.", "network": "La reconnaissance vocale a besoin d'internet sur ce navigateur.", "unsupported": "Ce navigateur ne propose pas la reconnaissance vocale. Utilisez Chrome (ordinateur ou Android) ou Safari récent, ou le mode enregistrement ci-dessous.", "aborted": "Écoute interrompue.", "busy": "Le micro est déjà en cours d'utilisation." })[code] || "La reconnaissance vocale a échoué (" + code + ").";
  };

  /* Enregistrement (solution de repli : se réécouter) */
  NE.canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  NE.record5s = function (sec) {
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      return new Promise(function (res) {
        var chunks = [], mr = new MediaRecorder(stream);
        mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        mr.onstop = function () { stream.getTracks().forEach(function (t) { t.stop(); }); res(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" }))); };
        mr.start(); setTimeout(function () { if (mr.state !== "inactive") mr.stop(); }, (sec || 3) * 1000);
      });
    });
  };

  /* Compare ce qui a été entendu au mot attendu */
  NE.matchSpoken = function (alts, target) {
    var t = NE.normEn(target).join(" ");
    var best = null;
    alts.forEach(function (a) {
      var g = NE.normEn(a.t).join(" ");
      var ok = g === t || (" " + g + " ").indexOf(" " + t + " ") >= 0;
      var sim = 1 - lev(g, t) / Math.max(g.length, t.length, 1);
      var sc = ok ? 1 : sim;
      if (!best || sc > best.sc) best = { sc: sc, heard: a.t, ok: ok, conf: a.c };
    });
    return best;
  };

  /* ---------- Professeur IA (optionnel, via serveur) ---------- */
  NE.sample = null;
  NE.aiOn = function () { return !!NE.sample || !!(NE.state.settings.aiUrl || "").trim(); };
  NE.aiSource = function () { return NE.sample ? "claude" : (NE.state.settings.aiUrl || "").trim() ? "server" : null; };
  var HONEST = "Be honest and direct, like a demanding but kind private tutor. Never praise a sentence that contains a mistake. Mark a message 'correct' only if a native speaker would find nothing wrong or unnatural in it.";
  NE.PROMPTS = {
    check_translation: function (d, L) { return "You are an English teacher for a French speaker at CEFR level " + L + ". " + HONEST + "\nThe student translated this French sentence into English.\nFrench: " + JSON.stringify(d.french) + "\nReference answers: " + JSON.stringify(d.references) + "\nStudent: " + JSON.stringify(d.answer) + "\nDecide if the student's sentence is a correct and natural translation, even if it differs from the references.\nReply ONLY with JSON: {\"status\":\"correct\"|\"partial\"|\"incorrect\",\"corrected\":\"best corrected version of the student's sentence\",\"explanation\":\"short explanation in French (2 sentences max), naming the error type: grammaire, vocabulaire, orthographe, ou formulation moins naturelle\"}"; },
    check_meaning: function (d, L) { return "You are an English teacher for a French speaker at CEFR level " + L + ".\nEnglish sentence heard: " + JSON.stringify(d.english) + "\nReference French: " + JSON.stringify(d.reference) + "\nStudent's French translation: " + JSON.stringify(d.answer) + "\nJudge only whether the MEANING is understood; different French wording is fine.\nReply ONLY with JSON: {\"status\":\"correct\"|\"partial\"|\"incorrect\",\"explanation\":\"short explanation in French, pointing out any misunderstood expression\"}"; },
    chat: function (d, L) { return NE.PROMPTS.tutor({ history: d.history, message: (d.history[d.history.length - 1] || {}).content, mode: "free", explain: d.explain }, L); },
    tutor: function (d, L) {
      var lang = d.explain === "en" ? "English" : "French";
      return "You are Naomie, the friendly English tutor of the NaoEnglish app (a woman; sign as Naomie if you sign), available 24/7, for a French speaker at CEFR level " + L + ". " + HONEST + "\n" +
        (d.name ? "The student's first name is " + JSON.stringify(d.name) + ". Address them by this first name sometimes in your reply (not every time), naturally, the way a friendly tutor would.\n" : "") +
        (d.mode === "roleplay" ? "We are doing a role-play. Situation: " + d.scenario + ". Stay in your role in your reply.\n" : d.mode === "text" ? "The student sends you a text to correct. Correct it thoroughly.\n" : "This is a free conversation. Topic suggestion: " + (d.scenario || "anything the student wants") + ".\n") +
        "Conversation so far (JSON): " + JSON.stringify((d.history || []).slice(-14)) + "\n" +
        "Student's latest message: " + JSON.stringify(d.message) + "\n" +
        "Tasks:\n1. Evaluate ONLY the student's latest message. List EVERY error (grammar, vocabulary, spelling, word order, wrong tense, false friend, unnatural phrasing). For each: the wrong fragment, the correction, and a short explanation in " + lang + ".\n2. Say clearly and concretely what the student must improve (one or two points, in " + lang + ").\n3. Give a more natural version of the whole message, the way a native speaker would say it.\n4. Then reply in English to continue the conversation (1 to 3 sentences, adapted to level " + L + ", ending with a question). In text-correction mode, the reply is one short comment in English.\n" +
        "Reply ONLY with JSON: {\"verdict\":\"correct\"|\"minor\"|\"incorrect\",\"score\":0-10,\"errors\":[{\"wrong\":\"\",\"right\":\"\",\"why\":\"\"}],\"improve\":\"\",\"natural\":\"\",\"reply\":\"\"}";
    },
    describe: function (d, L) {
      var lang = d.explain === "en" ? "English" : "French";
      return "You are Naomie, the honest English tutor of the NaoEnglish app, for a French speaker at CEFR level " + L + ". " + HONEST +
        (d.name ? "\nThe student's first name is " + JSON.stringify(d.name) + ". Address them by this first name sometimes in your reply (not every time), naturally." : "") +
        "\nThe student is looking at an illustrated picture and has described it in English" + (d.spoken ? " ORALLY: the text below is an automatic speech transcription, so ignore punctuation and capital letters, and if a word looks like a transcription mistake of a similar-sounding word, say so instead of counting it as an error" : " in writing") + "." +
        "\nYou cannot see the picture, but here is an exact, complete description of what it shows. Treat it as the truth about the picture:\nPICTURE: " + JSON.stringify(d.facts) +
        "\nScene title: " + JSON.stringify(d.scene) + "\nKey vocabulary: " + JSON.stringify(d.elements) +
        "\nStudent's description: " + JSON.stringify(d.answer) +
        "\nTasks:\n1. ACCURACY: compare each statement with the PICTURE. List every statement that is false or not visible (wrong action, wrong person, wrong place, wrong colour, wrong number, invented object), with what the picture really shows. Do not invent details that are not in PICTURE.\n2. SENTENCES: go through the student's description sentence by sentence (split run-on speech into sentences). For each one give: the original, a minimally corrected version (grammar, vocabulary, spelling, tense, word order), a better and more natural way a native speaker would phrase it (vocabulary and structure slightly above " + L + ", e.g. present continuous for actions, 'in the foreground', 'there are', precise verbs), and a short explanation in " + lang + " of each correction and why the better phrasing sounds more natural. If a sentence is already perfect, corrected and better may be identical and why says so.\n3. List important things in the PICTURE the student did not mention (in English, short).\n4. Give concrete advice in " + lang + ".\n5. Rewrite the whole description correctly and naturally, keeping the student's ideas but fixing false facts.\nScore /10: accuracy 30%, grammar 30%, phrasing/vocabulary 20%, completeness 20%.\nReply ONLY with JSON: {\"verdict\":\"correct\"|\"minor\"|\"incorrect\",\"score\":0-10,\"wrong_facts\":[{\"said\":\"\",\"actual\":\"\"}],\"sentences\":[{\"student\":\"\",\"corrected\":\"\",\"better\":\"\",\"why\":\"\"}],\"missed\":[\"\"],\"improve\":\"\",\"natural\":\"\"}";
    },
    writing: function (d, L) {
      var lang = d.explain === "en" ? "English" : "French";
      return "You are Naomie, the honest English tutor of the NaoEnglish app, for a French speaker at CEFR level " + L + ". " + HONEST +
        (d.name ? "\nThe student's first name is " + JSON.stringify(d.name) + ". Address them by this first name sometimes in your reply (not every time), naturally." : "") +
        "\nWriting topic given to the student: " + JSON.stringify(d.topic) +
        "\nStudent's text: " + JSON.stringify(d.answer) +
        "\nTasks:\n1. SENTENCES: go through the student's text sentence by sentence. For each one give: the original, a minimally corrected version (grammar, vocabulary, spelling, tense, word order), a better and more natural way a native speaker would phrase it (vocabulary and structure slightly above " + L + "), and a short explanation in " + lang + " of each correction and why the better phrasing sounds more natural. If a sentence is already perfect, corrected and better may be identical and why says so.\n2. Judge briefly (in " + lang + ") whether the text actually answers the topic and is well organised.\n3. Give concrete advice in " + lang + ".\n4. Rewrite the whole text correctly and naturally, keeping the student's ideas.\nScore /10: grammar 35%, vocabulary/phrasing 25%, relevance & organisation 20%, length/effort 20%.\nReply ONLY with JSON: {\"verdict\":\"correct\"|\"minor\"|\"incorrect\",\"score\":0-10,\"sentences\":[{\"student\":\"\",\"corrected\":\"\",\"better\":\"\",\"why\":\"\"}],\"onTopic\":\"\",\"improve\":\"\",\"natural\":\"\"}";
    },
    summary: function (d, L) { return "You are an honest English tutor for a French speaker at CEFR level " + L + ". Here are all the messages the student wrote in English during a conversation, with the errors found: " + JSON.stringify(d.items).slice(0, 6000) + "\nWrite an honest assessment in French. Reply ONLY with JSON: {\"level\":\"estimated CEFR level\",\"summary\":\"2-3 sentences, honest\",\"strengths\":[\"...\"],\"recurring\":[{\"issue\":\"recurring problem\",\"example\":\"student's wrong example\",\"fix\":\"how to fix it\"}],\"next\":[\"concrete exercise to do next\"]}"; }
  };
  function parseJson(t) { var m = String(t || "").match(/\{[\s\S]*\}/); if (!m) throw new Error("bad answer"); return JSON.parse(m[0]); }
  NE.ai = function (task, payload) {
    var L = NE.state.level || "B1";
    if (NE.sample) {
      if (task === "ping") return Promise.resolve({ ok: true });
      var prompt = NE.PROMPTS[task](payload, L);
      return NE.sample(prompt, { cache: false, modelTier: task === "summary" || task === "describe" || task === "writing" ? "default" : "quick" }).then(function (r) { return parseJson(r && r.text); });
    }
    var url = (NE.state.settings.aiUrl || "").trim();
    if (!url) return Promise.reject(new Error("off"));
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { ctrl && ctrl.abort(); }, 25000);
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task: task, level: L, data: payload }), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { clearTimeout(to); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  };
  /* Capacités offertes quand l'application est ouverte dans Claude */
  if (window.claude && typeof window.claude.use === "function") {
    try {
      window.claude.use("sample").then(function (s) { if (s) { NE.sample = s; document.dispatchEvent(new Event("ne-ai-ready")); } }).catch(function () {});
      window.claude.use("dictation").then(function (d) {
        if (!d) return; NE.dict = d; NE.canRecognize = true;
        d.onFinal(function (e) { NE._dictCb && NE._dictCb("final", e); });
        d.onState(function (e) { NE._dictCb && NE._dictCb("state", e); });
        document.dispatchEvent(new Event("ne-ai-ready"));
      }).catch(function () {});
    } catch (e) {}
  }

  /* Langue des explications selon le niveau */
  NE.explainLang = function () {
    var m = NE.state.settings.explain;
    if (m === "fr" || m === "en" || m === "both") return m;
    var L = NE.lvlIndex(NE.state.level || "A2");
    return L <= 2 ? "fr" : L === 3 ? "both" : "en";
  };
})();
