/* NaoEnglish — rubrique Conjugaison : temps, moteur de conjugaison, exercices, verbes irréguliers */
(function () {
  /* Verbes : base | 3e pers. | -ing | prétérit | participe passé | français */
  var V = `work|works|working|worked|worked|travailler
live|lives|living|lived|lived|habiter
play|plays|playing|played|played|jouer
study|studies|studying|studied|studied|étudier
watch|watches|watching|watched|watched|regarder
cook|cooks|cooking|cooked|cooked|cuisiner
call|calls|calling|called|called|appeler
travel|travels|travelling|travelled|travelled|voyager
go|goes|going|went|gone|aller
have|has|having|had|had|avoir
eat|eats|eating|ate|eaten|manger
make|makes|making|made|made|faire / fabriquer
do|does|doing|did|done|faire
take|takes|taking|took|taken|prendre
write|writes|writing|wrote|written|écrire
read|reads|reading|read|read|lire
buy|buys|buying|bought|bought|acheter
see|sees|seeing|saw|seen|voir
speak|speaks|speaking|spoke|spoken|parler
drive|drives|driving|drove|driven|conduire
be|is|being|was|been|être`;
  var VERBS = {};
  V.split("\n").forEach(function (l) { var p = l.split("|"); VERBS[p[0]] = { b: p[0], s: p[1], ing: p[2], past: p[3], pp: p[4], fr: p[5] }; });

  var SUBJ = ["I", "you", "he", "she", "we", "they"];
  var third = function (s) { return s === "he" || s === "she" || s === "it"; };
  var beNow = function (s) { return s === "I" ? "am" : third(s) ? "is" : "are"; };
  var bePast = function (s) { return s === "I" || third(s) ? "was" : "were"; };
  var have = function (s) { return third(s) ? "has" : "have"; };
  var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
  var NEG = { am: "am not", is: "isn't", are: "aren't", was: "wasn't", were: "weren't", have: "haven't", has: "hasn't", had: "hadn't", will: "won't", would: "wouldn't", do: "don't", does: "doesn't", did: "didn't" };

  /* Renvoie [aux, reste] pour construire affirmative / négative / question */
  function parts(t, s, v) {
    var x = VERBS[v];
    switch (t) {
      case "t1": if (v === "be") return { aux: beNow(s), rest: "", beMain: true }; return { aux: third(s) ? "does" : "do", rest: x.b, affVerb: third(s) ? x.s : x.b };
      case "t2": return { aux: beNow(s), rest: x.ing };
      case "t3": if (v === "be") return { aux: bePast(s), rest: "", beMain: true }; return { aux: "did", rest: x.b, affVerb: x.past };
      case "t4": return { aux: bePast(s), rest: x.ing };
      case "t5": return { aux: have(s), rest: x.pp };
      case "t6": return { aux: have(s), rest: "been " + x.ing };
      case "t7": return { aux: "had", rest: x.pp };
      case "t8": return { aux: "had", rest: "been " + x.ing };
      case "t9": return { aux: "will", rest: x.b };
      case "t10": return { aux: beNow(s), rest: "going to " + x.b };
      case "t11": return { aux: "will", rest: "be " + x.ing };
      case "t12": return { aux: "will", rest: "have " + x.pp };
      case "t13": return { aux: "would", rest: x.b };
      case "t14": return { aux: "would", rest: "have " + x.pp };
    }
  }
  function form(t, s, v, kind) {
    var p = parts(t, s, v), r = p.rest ? " " + p.rest : "";
    if (kind === "aff") {
      if (p.affVerb) return s + " " + p.affVerb;
      return s + " " + p.aux + r;
    }
    if (kind === "neg") return s + " " + (NEG[p.aux] || p.aux + " not") + r;
    return cap(p.aux) + " " + s + r;
  }
  function verbPart(t, s, v, kind) { /* la partie verbale seule (pour les trous) */
    var f = form(t, s, v, kind || "aff"); return f.slice(s.length + 1);
  }

  /* Compléments et marqueurs de temps pour générer des phrases naturelles */
  var COMP = { work: ["in a bank", "from home", "late"], live: ["in Geneva", "near the station", "with my parents"], play: ["football", "the piano", "tennis"], study: ["English", "finance", "for the exam"], watch: ["a film", "the news", "TV"], cook: ["dinner", "pasta", "for the family"], call: ["the client", "my mother", "the bank"], travel: ["to London", "by train", "a lot"], go: ["to the gym", "to work by bus", "to the market"], have: ["lunch with Tom", "a meeting", "a coffee"], eat: ["pizza", "a sandwich", "at the restaurant"], make: ["a cake", "a phone call", "dinner"], do: ["the shopping", "my homework", "yoga"], take: ["the bus", "a taxi", "a break"], write: ["an email", "a report", "a letter"], read: ["the newspaper", "a novel", "the contract"], buy: ["a new phone", "some bread", "tickets"], see: ["the doctor", "a friend", "the manager"], speak: ["to the client", "English", "with my boss"], drive: ["to work", "to the airport", "carefully"], be: ["at home", "tired", "in the office"] };
  var MARK = {
    t1: ["every day", "on Mondays", "every weekend", "every morning"], t2: ["right now", "at the moment", "today"], t3: ["yesterday", "last week", "two days ago", "last night"],
    t4: ["when you called", "at eight last night", "when I arrived"], t5: ["this week", "three times", "before", "recently"], t6: ["for two hours", "since this morning", "all day"],
    t7: ["before the meeting", "before you arrived", "by then"], t8: ["for an hour before the meeting", "since the morning", "for weeks before the holiday"],
    t9: ["tomorrow", "next week", "later"], t10: ["tomorrow", "next summer", "tonight"], t11: ["at this time tomorrow", "at ten tomorrow", "all day tomorrow"],
    t12: ["by Friday", "by the end of the year", "by tonight"], t13: ["with more time", "in that case", "if possible"], t14: ["in that case", "with a little more time", "if we had known"]
  };
  var NOCONT = { be: 1, see: 1, have: 0 }; /* verbes peu naturels aux formes continues */

  /* Les temps : pédagogie */
  var T = [
    { id: "t1", en: "Present simple", fr: "Présent simple", lvl: "A1", verb: "work",
      when: ["Habitudes et routines : I work every day.", "Vérités générales : Water boils at 100 °C.", "Goûts et états : I like coffee, she lives in Geneva.", "Horaires fixes : The train leaves at 8."],
      build: ["Sujet + verbe à la base (sans « to »).", "À la 3e personne du singulier (he, she, it), ajoutez -s (-es après s, sh, ch, x, o ; -ies après consonne + y).", "Négation : sujet + don't / doesn't + verbe à la base.", "Question : Do / Does + sujet + verbe à la base ?"],
      marks: "every day, usually, often, always, never, on Mondays", trap: "Après does / doesn't, le verbe ne prend plus de -s : She doesn't work (pas « doesn't works »).",
      ex: [["I work in a bank.", "Je travaille dans une banque."], ["She doesn't eat meat.", "Elle ne mange pas de viande."], ["Do you speak English?", "Parles-tu anglais ?"]] },
    { id: "t2", en: "Present continuous", fr: "Présent continu (be + -ing)", lvl: "A1", verb: "work",
      when: ["Action en cours maintenant : I'm working right now.", "Situation temporaire : She's living with her parents this month.", "Projet proche déjà organisé : We're meeting Tom tonight."],
      build: ["Sujet + am / is / are + verbe en -ing.", "Négation : am not / isn't / aren't + -ing.", "Question : Am / Is / Are + sujet + -ing ?"],
      marks: "now, right now, at the moment, today, this week", trap: "Les verbes d'état (know, like, want, believe…) ne se mettent pas à la forme -ing : I know (pas « I'm knowing »).",
      ex: [["I'm cooking dinner.", "Je prépare le dîner (en ce moment)."], ["They aren't listening.", "Ils n'écoutent pas."], ["Are you working today?", "Tu travailles aujourd'hui ?"]] },
    { id: "t3", en: "Past simple", fr: "Prétérit", lvl: "A2", verb: "work",
      when: ["Action terminée à un moment précis du passé : I went to Rome last year.", "Suite d'actions dans un récit : I got up, had a shower and left.", "Avec yesterday, last…, ago, in 2019."],
      build: ["Verbe régulier : base + -ed (worked, lived, studied, stopped).", "Verbe irrégulier : forme à apprendre (go → went, see → saw).", "Négation : didn't + verbe à la base.", "Question : Did + sujet + verbe à la base ?"],
      marks: "yesterday, last week, two days ago, in 2020, when I was young", trap: "Après did / didn't, on revient à la base verbale : Did you go? (pas « Did you went? »).",
      ex: [["I worked late yesterday.", "J'ai travaillé tard hier."], ["We didn't see the film.", "Nous n'avons pas vu le film."], ["Did she call you?", "Est-ce qu'elle t'a appelé ?"]] },
    { id: "t4", en: "Past continuous", fr: "Passé continu (was / were + -ing)", lvl: "A2", verb: "work",
      when: ["Action en cours à un moment du passé : At 8 pm, I was cooking.", "Décor d'un récit, interrompu par une action courte : I was driving when the phone rang.", "Deux actions en même temps : While she was reading, he was cooking."],
      build: ["Sujet + was / were + verbe en -ing.", "Négation : wasn't / weren't + -ing.", "Question : Was / Were + sujet + -ing ?"],
      marks: "when, while, at 8 o'clock yesterday, all morning", trap: "L'action courte qui interrompt est au prétérit : I was sleeping when you called (pas « when you were calling »).",
      ex: [["I was working when you called.", "Je travaillais quand tu as appelé."], ["They weren't listening.", "Ils n'écoutaient pas."], ["What were you doing at ten?", "Que faisais-tu à dix heures ?"]] },
    { id: "t5", en: "Present perfect", fr: "Present perfect (have + participe)", lvl: "A2", verb: "work",
      when: ["Expérience de vie, sans date : I've been to Japan.", "Résultat visible maintenant : I've lost my keys (je ne les ai pas).", "Action commencée dans le passé qui dure encore : I've lived here for ten years.", "Avec already, yet, ever, never, just."],
      build: ["Sujet + have / has + participe passé.", "Négation : haven't / hasn't + participe.", "Question : Have / Has + sujet + participe ?"],
      marks: "ever, never, already, yet, just, for, since, so far, this week", trap: "Jamais avec une date passée précise : I saw him yesterday (pas « I have seen him yesterday »).",
      ex: [["I've worked here for five years.", "Je travaille ici depuis cinq ans."], ["She hasn't finished yet.", "Elle n'a pas encore fini."], ["Have you ever been to London?", "Es-tu déjà allé à Londres ?"]] },
    { id: "t6", en: "Present perfect continuous", fr: "Present perfect continu (have been + -ing)", lvl: "B1", verb: "work",
      when: ["Action qui a commencé dans le passé et continue, on insiste sur la durée : I've been waiting for an hour.", "Activité récente dont on voit les traces : You're wet, have you been running?"],
      build: ["Sujet + have / has + been + verbe en -ing.", "Négation : haven't / hasn't been + -ing.", "Question : Have / Has + sujet + been + -ing ?"],
      marks: "for, since, all day, how long, lately", trap: "« Depuis » + durée qui continue : I've been learning English for two years (pas « I learn English since two years »).",
      ex: [["I've been working all day.", "Je travaille depuis ce matin / toute la journée."], ["It has been raining since noon.", "Il pleut depuis midi."], ["How long have you been waiting?", "Depuis combien de temps attends-tu ?"]] },
    { id: "t7", en: "Past perfect", fr: "Plus-que-parfait (had + participe)", lvl: "B1", verb: "work",
      when: ["Action antérieure à une autre action passée : When I arrived, the train had left.", "Regret au passé avec wish : I wish I had known.", "Dans le 3e conditionnel : If I had known…"],
      build: ["Sujet + had + participe passé (même forme pour toutes les personnes).", "Négation : hadn't + participe.", "Question : Had + sujet + participe ?"],
      marks: "before, after, already, by the time, when", trap: "Utilisez-le seulement s'il y a deux moments passés à ordonner ; sinon, le prétérit suffit.",
      ex: [["When I arrived, they had left.", "Quand je suis arrivé, ils étaient partis."], ["She hadn't seen the email.", "Elle n'avait pas vu l'e-mail."], ["Had you met him before?", "L'avais-tu déjà rencontré ?"]] },
    { id: "t8", en: "Past perfect continuous", fr: "Plus-que-parfait continu (had been + -ing)", lvl: "B2", verb: "work",
      when: ["Durée d'une action jusqu'à un moment du passé : I had been waiting for an hour when she arrived.", "Cause d'une situation passée : He was tired because he had been working all night."],
      build: ["Sujet + had been + verbe en -ing.", "Négation : hadn't been + -ing.", "Question : Had + sujet + been + -ing ?"],
      marks: "for, since, how long, before, when", trap: "Ne pas confondre avec le present perfect continu : ici, le point de référence est dans le passé.",
      ex: [["I had been working for hours.", "Je travaillais depuis des heures."], ["They hadn't been sleeping well.", "Ils ne dormaient pas bien (depuis un moment)."], ["How long had you been living there?", "Depuis combien de temps habitais-tu là ?"]] },
    { id: "t9", en: "Future with will", fr: "Futur avec will", lvl: "A2", verb: "work",
      when: ["Décision prise sur le moment : I'll call you back.", "Promesse, offre : I'll help you.", "Prédiction, opinion sur l'avenir : I think it will rain."],
      build: ["Sujet + will + verbe à la base (même forme pour tous).", "Négation : won't (= will not) + base.", "Question : Will + sujet + base ?"],
      marks: "tomorrow, next week, soon, I think, probably", trap: "Pas de « will » après if, when, as soon as (sens futur) : When I arrive, I'll call you.",
      ex: [["I'll work tomorrow.", "Je travaillerai demain."], ["She won't be late.", "Elle ne sera pas en retard."], ["Will you help me?", "Tu m'aideras ?"]] },
    { id: "t10", en: "Future with going to", fr: "Futur avec be going to", lvl: "A2", verb: "work",
      when: ["Intention, projet déjà décidé : I'm going to buy a car.", "Prédiction basée sur ce qu'on voit : Look at those clouds, it's going to rain."],
      build: ["Sujet + am / is / are + going to + verbe à la base.", "Négation : am not / isn't / aren't going to + base.", "Question : Am / Is / Are + sujet + going to + base ?"],
      marks: "tomorrow, next summer, tonight, soon", trap: "À l'oral, « going to » devient souvent « gonna », mais on ne l'écrit pas dans un e-mail professionnel.",
      ex: [["I'm going to work from home tomorrow.", "Je vais travailler de chez moi demain."], ["We aren't going to wait.", "Nous n'allons pas attendre."], ["Are you going to call him?", "Tu vas l'appeler ?"]] },
    { id: "t11", en: "Future continuous", fr: "Futur continu (will be + -ing)", lvl: "B2", verb: "work",
      when: ["Action en cours à un moment précis du futur : At ten tomorrow, I'll be working.", "Demande polie sur les projets de quelqu'un : Will you be using the car tonight?"],
      build: ["Sujet + will be + verbe en -ing.", "Négation : won't be + -ing.", "Question : Will + sujet + be + -ing ?"],
      marks: "at this time tomorrow, at 10 tomorrow, all day tomorrow", trap: "Il décrit une action en cours dans le futur, pas une décision : pour décider, utilisez will.",
      ex: [["This time tomorrow, I'll be flying to Rome.", "Demain à cette heure-ci, je serai dans l'avion pour Rome."], ["She won't be working on Friday.", "Elle ne travaillera pas vendredi."], ["Will you be using the car?", "Tu vas utiliser la voiture ?"]] },
    { id: "t12", en: "Future perfect", fr: "Futur antérieur (will have + participe)", lvl: "B2", verb: "work",
      when: ["Action qui sera terminée avant un moment du futur : By Friday, I'll have finished the report.", "Bilan futur : By June, I'll have worked here for ten years."],
      build: ["Sujet + will have + participe passé.", "Négation : won't have + participe.", "Question : Will + sujet + have + participe ?"],
      marks: "by Friday, by the end of the year, by then, by the time", trap: "« D'ici / avant » se traduit par « by » : by Friday (pas « until Friday »).",
      ex: [["By June, I'll have finished my studies.", "D'ici juin, j'aurai fini mes études."], ["They won't have arrived by then.", "Ils ne seront pas arrivés d'ici là."], ["Will you have finished by six?", "Auras-tu fini avant six heures ?"]] },
    { id: "t13", en: "Conditional (would)", fr: "Conditionnel présent (would)", lvl: "B1", verb: "work",
      when: ["Hypothèse imaginaire : If I had more money, I would travel.", "Politesse : I would like a coffee.", "Conseil : I would accept if I were you."],
      build: ["Sujet + would + verbe à la base (même forme pour tous).", "Négation : wouldn't + base.", "Question : Would + sujet + base ?", "Avec if : If + prétérit, would + base."],
      marks: "if, in your place, in that case, I'd like", trap: "Jamais « would » juste après « if » : If I had time (pas « If I would have time »).",
      ex: [["I would work less if I could.", "Je travaillerais moins si je pouvais."], ["She wouldn't say that.", "Elle ne dirait pas ça."], ["Would you help me?", "Tu m'aiderais ?"]] },
    { id: "t14", en: "Conditional perfect (would have)", fr: "Conditionnel passé (would have + participe)", lvl: "B2", verb: "work",
      when: ["Hypothèse sur le passé, qui ne s'est pas réalisée : If I had known, I would have come.", "Regret ou reproche : You would have liked it."],
      build: ["Sujet + would have + participe passé.", "Négation : wouldn't have + participe.", "Question : Would + sujet + have + participe ?", "Avec if : If + had + participe, would have + participe."],
      marks: "if + past perfect, in that case, otherwise", trap: "À l'oral, « would have » devient « would've » : n'écrivez jamais « would of ».",
      ex: [["I would have called you.", "Je t'aurais appelé."], ["We wouldn't have missed the train.", "Nous n'aurions pas raté le train."], ["Would you have accepted?", "Aurais-tu accepté ?"]] }
  ];

  /* Exercices rédigés : [trou avec ___ (verbe), réponse(s) séparées par ||] et traductions [fr, en||en] */
  var FILL = {
    t1: [["She ___ (live) in Lausanne.", "lives"], ["My brother ___ (not / like) coffee.", "doesn't like||does not like"], ["___ you ___ (work) on Saturdays?", "Do|work"], ["The shop ___ (open) at nine.", "opens"], ["He always ___ (watch) the news.", "watches"], ["We ___ (not / go) out on Mondays.", "don't go||do not go"]],
    t2: [["Be quiet, the baby ___ (sleep).", "is sleeping||'s sleeping"], ["I ___ (look) for my keys.", "am looking||'m looking"], ["They ___ (not / listen) to me.", "aren't listening||are not listening"], ["What ___ you ___ (do) right now?", "are|doing"], ["She ___ (study) for an exam this week.", "is studying||'s studying"], ["We ___ (have) lunch at the moment.", "are having||'re having"]],
    t3: [["I ___ (go) to Rome last year.", "went"], ["She ___ (buy) a new car yesterday.", "bought"], ["We ___ (not / see) the film.", "didn't see||did not see"], ["___ you ___ (call) the client?", "Did|call"], ["He ___ (study) law in Paris.", "studied"], ["They ___ (arrive) two hours ago.", "arrived"]],
    t4: [["I ___ (cook) when you called.", "was cooking"], ["They ___ (watch) TV at eight.", "were watching"], ["She ___ (not / sleep) when I arrived.", "wasn't sleeping||was not sleeping"], ["What ___ you ___ (do) at ten last night?", "were|doing"], ["It ___ (rain) all morning.", "was raining"], ["We ___ (drive) home when it happened.", "were driving"]],
    t5: [["I ___ (lose) my keys.", "have lost||'ve lost"], ["She ___ (never / be) to London.", "has never been||'s never been"], ["We ___ (already / eat).", "have already eaten||'ve already eaten"], ["___ you ___ (finish) yet?", "Have|finished"], ["He ___ (work) here since 2019.", "has worked||'s worked||has been working"], ["They ___ (not / call) yet.", "haven't called||have not called"]],
    t6: [["I ___ (wait) for an hour.", "have been waiting||'ve been waiting"], ["It ___ (rain) since this morning.", "has been raining||'s been raining"], ["How long ___ you ___ (learn) English?", "have|been learning"], ["She ___ (work) too much lately.", "has been working||'s been working"], ["We ___ (not / sleep) well recently.", "haven't been sleeping||have not been sleeping"], ["They ___ (talk) on the phone for ages.", "have been talking||'ve been talking"]],
    t7: [["When I arrived, the train ___ (leave).", "had left||'d left||had already left"], ["She ___ (never / see) snow before.", "had never seen||'d never seen"], ["We ___ (not / finish) when he came.", "hadn't finished||had not finished"], ["___ you ___ (meet) him before?", "Had|met"], ["They ___ (already / eat) when I called.", "had already eaten||'d already eaten"], ["I knew him because we ___ (work) together.", "had worked||'d worked"]],
    t8: [["I ___ (wait) for an hour when she arrived.", "had been waiting||'d been waiting"], ["He was tired because he ___ (work) all night.", "had been working||'d been working"], ["They ___ (not / live) there long.", "hadn't been living||had not been living"], ["How long ___ you ___ (study) before the exam?", "had|been studying"], ["It ___ (rain) for days.", "had been raining||'d been raining"], ["She ___ (drive) for hours.", "had been driving||'d been driving"]],
    t9: [["I think it ___ (rain) tomorrow.", "will rain||'ll rain"], ["Don't worry, I ___ (help) you.", "will help||'ll help"], ["She ___ (not / be) late.", "won't be||will not be"], ["___ you ___ (come) to the party?", "Will|come"], ["The phone is ringing. I ___ (answer) it.", "will answer||'ll answer||'ll get||will get"], ["They ___ (probably / win).", "will probably win||'ll probably win"]],
    t10: [["I ___ (buy) a new car next month.", "am going to buy||'m going to buy"], ["Look at the clouds! It ___ (rain).", "is going to rain||'s going to rain"], ["We ___ (not / wait) for him.", "aren't going to wait||are not going to wait"], ["___ you ___ (call) her?", "Are|going to call"], ["She ___ (study) medicine.", "is going to study||'s going to study"], ["They ___ (move) to Zurich.", "are going to move||'re going to move"]],
    t11: [["At ten tomorrow, I ___ (work).", "will be working||'ll be working"], ["This time next week, we ___ (lie) on a beach.", "will be lying||'ll be lying"], ["She ___ (not / use) the car tonight.", "won't be using||will not be using"], ["___ you ___ (go) past the shop?", "Will|be going"], ["They ___ (travel) all day tomorrow.", "will be travelling||'ll be travelling||will be traveling"], ["Don't call at eight, I ___ (have) dinner.", "will be having||'ll be having"]],
    t12: [["By Friday, I ___ (finish) the report.", "will have finished||'ll have finished"], ["By June, she ___ (work) here for ten years.", "will have worked||'ll have worked"], ["They ___ (not / arrive) by then.", "won't have arrived||will not have arrived"], ["___ you ___ (finish) by six?", "Will|have finished"], ["By the end of the year, we ___ (save) enough.", "will have saved||'ll have saved"], ["He ___ (leave) by the time you get there.", "will have left||'ll have left"]],
    t13: [["If I had more time, I ___ (travel) more.", "would travel||'d travel"], ["I ___ (like) a coffee, please.", "would like||'d like"], ["She ___ (not / accept) that offer.", "wouldn't accept||would not accept"], ["___ you ___ (help) me?", "Would|help"], ["If I were you, I ___ (call) him.", "would call||'d call"], ["They ___ (buy) a house if they could.", "would buy||'d buy"]],
    t14: [["If I had known, I ___ (come).", "would have come||'d have come||would've come"], ["She ___ (not / say) that.", "wouldn't have said||would not have said"], ["We ___ (miss) the train without you.", "would have missed||'d have missed"], ["___ you ___ (accept) the offer?", "Would|have accepted"], ["If it had rained, they ___ (stay) at home.", "would have stayed||'d have stayed"], ["He ___ (enjoy) the film.", "would have enjoyed||'d have enjoyed"]]
  };
  var TRAD = {
    t1: [["Je travaille à Genève.", "I work in Geneva."], ["Elle ne parle pas allemand.", "She doesn't speak German."], ["Est-ce que tu habites ici ?", "Do you live here?"]],
    t2: [["Je regarde la télé en ce moment.", "I'm watching TV at the moment.||I'm watching TV right now.||I'm watching television at the moment."], ["Ils ne travaillent pas aujourd'hui.", "They aren't working today.||They're not working today."], ["Qu'est-ce que tu fais ?", "What are you doing?"]],
    t3: [["J'ai acheté une voiture l'année dernière.", "I bought a car last year."], ["Nous ne sommes pas allés au cinéma.", "We didn't go to the cinema.||We didn't go to the movies."], ["Est-ce que tu as vu Paul hier ?", "Did you see Paul yesterday?"]],
    t4: [["Je dormais quand tu as appelé.", "I was sleeping when you called.||I was asleep when you called."], ["Il pleuvait toute la journée.", "It was raining all day."], ["Que faisais-tu à huit heures ?", "What were you doing at eight?||What were you doing at eight o'clock?"]],
    t5: [["J'ai déjà mangé.", "I have already eaten.||I've already eaten."], ["Elle n'est jamais allée en Italie.", "She has never been to Italy.||She's never been to Italy."], ["As-tu déjà vu ce film ?", "Have you ever seen this film?||Have you seen this film?||Have you ever seen this movie?"]],
    t6: [["J'attends depuis vingt minutes.", "I have been waiting for twenty minutes.||I've been waiting for twenty minutes.||I've been waiting for 20 minutes."], ["Il pleut depuis ce matin.", "It has been raining since this morning.||It's been raining since this morning."], ["Depuis combien de temps apprends-tu l'anglais ?", "How long have you been learning English?"]],
    t7: [["Quand je suis arrivé, il était déjà parti.", "When I arrived, he had already left.||When I arrived, he'd already left."], ["Je n'avais jamais vu la mer.", "I had never seen the sea.||I'd never seen the sea."], ["Avait-elle fini ?", "Had she finished?"]],
    t8: [["J'attendais depuis une heure quand le bus est arrivé.", "I had been waiting for an hour when the bus arrived.||I'd been waiting for an hour when the bus came."], ["Elle était fatiguée car elle avait travaillé toute la nuit.", "She was tired because she had been working all night.||She was tired because she'd been working all night."], ["Ils vivaient là depuis dix ans.", "They had been living there for ten years.||They'd been living there for ten years."]],
    t9: [["Je t'appellerai demain.", "I'll call you tomorrow.||I will call you tomorrow."], ["Il ne pleuvra pas.", "It won't rain.||It will not rain."], ["Est-ce que tu viendras ?", "Will you come?"]],
    t10: [["Je vais acheter un vélo.", "I'm going to buy a bike.||I am going to buy a bicycle."], ["Nous n'allons pas partir.", "We aren't going to leave.||We're not going to leave."], ["Tu vas l'inviter ?", "Are you going to invite him?||Are you going to invite her?"]],
    t11: [["Demain à cette heure-ci, je serai en train de travailler.", "This time tomorrow, I'll be working.||At this time tomorrow, I will be working."], ["Elle ne travaillera pas lundi.", "She won't be working on Monday.||She will not be working on Monday."], ["Vas-tu utiliser l'ordinateur ce soir ?", "Will you be using the computer tonight?"]],
    t12: [["D'ici vendredi, j'aurai fini.", "By Friday, I'll have finished.||By Friday, I will have finished."], ["Ils ne seront pas partis d'ici là.", "They won't have left by then.||They will not have left by then."], ["Auras-tu terminé avant midi ?", "Will you have finished by noon?||Will you have finished by twelve?"]],
    t13: [["Je voudrais un thé, s'il vous plaît.", "I would like a tea, please.||I'd like a tea, please.||I'd like some tea, please."], ["Si j'étais riche, j'achèterais une maison.", "If I were rich, I would buy a house.||If I was rich, I'd buy a house.||If I were rich, I'd buy a house."], ["Tu m'aiderais ?", "Would you help me?"]],
    t14: [["Je serais venu.", "I would have come.||I'd have come."], ["Si j'avais su, je ne serais pas parti.", "If I had known, I wouldn't have left.||If I'd known, I wouldn't have left."], ["Aurais-tu accepté ?", "Would you have accepted?"]]
  };

  /* Verbes irréguliers : base | prétérit | participe | français */
  var IRR = `be|was/were|been|être
become|became|become|devenir
begin|began|begun|commencer
break|broke|broken|casser
bring|brought|brought|apporter
build|built|built|construire
buy|bought|bought|acheter
catch|caught|caught|attraper
choose|chose|chosen|choisir
come|came|come|venir
cost|cost|cost|coûter
cut|cut|cut|couper
do|did|done|faire
draw|drew|drawn|dessiner
drink|drank|drunk|boire
drive|drove|driven|conduire
eat|ate|eaten|manger
fall|fell|fallen|tomber
feel|felt|felt|ressentir
fight|fought|fought|se battre
find|found|found|trouver
fly|flew|flown|voler (avion)
forget|forgot|forgotten|oublier
forgive|forgave|forgiven|pardonner
get|got|got|obtenir
give|gave|given|donner
go|went|gone|aller
grow|grew|grown|grandir / pousser
have|had|had|avoir
hear|heard|heard|entendre
hide|hid|hidden|cacher
hit|hit|hit|frapper
hold|held|held|tenir
hurt|hurt|hurt|faire mal
keep|kept|kept|garder
know|knew|known|savoir / connaître
lead|led|led|mener
learn|learnt/learned|learnt/learned|apprendre
leave|left|left|partir / laisser
lend|lent|lent|prêter
let|let|let|laisser / permettre
lose|lost|lost|perdre
make|made|made|faire / fabriquer
mean|meant|meant|signifier
meet|met|met|rencontrer
pay|paid|paid|payer
put|put|put|mettre
read|read|read|lire
ride|rode|ridden|monter (vélo, cheval)
ring|rang|rung|sonner
rise|rose|risen|se lever / augmenter
run|ran|run|courir
say|said|said|dire
see|saw|seen|voir
sell|sold|sold|vendre
send|sent|sent|envoyer
set|set|set|fixer / régler
shut|shut|shut|fermer
sing|sang|sung|chanter
sit|sat|sat|s'asseoir
sleep|slept|slept|dormir
speak|spoke|spoken|parler
spend|spent|spent|dépenser / passer
stand|stood|stood|être debout
steal|stole|stolen|voler (dérober)
swim|swam|swum|nager
take|took|taken|prendre
teach|taught|taught|enseigner
tell|told|told|dire / raconter
think|thought|thought|penser
throw|threw|thrown|lancer
understand|understood|understood|comprendre
wake|woke|woken|se réveiller
wear|wore|worn|porter (vêtement)
win|won|won|gagner
write|wrote|written|écrire`.split("\n").map(function (l) { var p = l.split("|"); return { b: p[0], past: p[1], pp: p[2], fr: p[3] }; });

  window.NE_CONJ = { VERBS: VERBS, SUBJ: SUBJ, T: T, FILL: FILL, TRAD: TRAD, IRR: IRR, COMP: COMP, MARK: MARK, NOCONT: NOCONT, form: form, verbPart: verbPart };
})();
