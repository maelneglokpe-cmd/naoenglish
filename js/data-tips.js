/* Rubrique Conseils : règles essentielles pour construire des phrases, poser des questions et répondre, en anglais */
window.NE_TIPS_CATS = [
  ["phrases", "Construire une phrase"],
  ["questions", "Poser une question"],
  ["reponses", "Répondre (réponses courtes)"],
  ["negation", "La négation"]
];
window.NE_TIPS = [
  { cat: "phrases", t: "L'ordre de base : Sujet + Verbe + Complément",
    fr: "Contrairement au français, l'ordre des mots est presque toujours fixe en anglais : Sujet puis Verbe puis Complément. On ne peut pas inverser comme en français (« Demain, je pars » devient « I leave tomorrow », pas « Tomorrow leave I »).",
    ex: [["I eat an apple every morning.", "Je mange une pomme tous les matins."], ["She speaks English fluently.", "Elle parle anglais couramment."], ["We watched a film last night.", "Nous avons regardé un film hier soir."]] },
  { cat: "phrases", t: "Les adverbes de fréquence : avant le verbe, après « be »",
    fr: "Always, usually, often, sometimes, never, etc. se placent juste avant le verbe principal, mais juste après le verbe « be ».",
    ex: [["I always eat breakfast.", "Je prends toujours le petit déjeuner."], ["She is never late.", "Elle n'est jamais en retard."], ["We often go to the cinema.", "Nous allons souvent au cinéma."]] },
  { cat: "phrases", t: "L'adjectif avant le nom, et il ne s'accorde jamais",
    fr: "En anglais, l'adjectif se place toujours avant le nom (jamais après), et il garde toujours la même forme, qu'il y ait un ou plusieurs noms, masculin ou féminin.",
    ex: [["a red car", "une voiture rouge"], ["two red cars", "deux voitures rouges"], ["an interesting book", "un livre intéressant"]] },
  { cat: "phrases", t: "« Do » comme auxiliaire : un mot qui ne se traduit pas",
    fr: "Avec un verbe ordinaire (pas « be », pas un modal), les phrases négatives et les questions ont besoin d'un auxiliaire « do / does / did » qui ne se traduit pas en français, mais qui est obligatoire en anglais.",
    ex: [["I don't like coffee.", "Je n'aime pas le café."], ["Does she work on Mondays?", "Est-ce qu'elle travaille le lundi ?"], ["We didn't see him.", "Nous ne l'avons pas vu."]] },

  { cat: "questions", t: "Avec un verbe ordinaire : do / does / did + sujet + base verbale",
    fr: "Pour poser une question avec un verbe ordinaire (au présent ou au passé simple), on ajoute l'auxiliaire do (does à la 3e personne), ou did au passé, devant le sujet, et le verbe reste à sa forme de base (sans -s, sans -ed).",
    ex: [["Do you like pizza?", "Est-ce que tu aimes la pizza ?"], ["Does he play tennis?", "Est-ce qu'il joue au tennis ?"], ["Did they call you?", "Est-ce qu'ils t'ont appelé ?"]] },
  { cat: "questions", t: "Avec be, un modal ou have (auxiliaire) : on inverse, pas de « do »",
    fr: "Quand la phrase contient déjà « be », un modal (can, must, should, will…) ou « have » utilisé comme auxiliaire (present perfect), on inverse simplement le sujet et ce verbe : pas besoin de « do ».",
    ex: [["Are you ready?", "Es-tu prêt ?"], ["Can you help me?", "Peux-tu m'aider ?"], ["Have you finished?", "As-tu terminé ?"]] },
  { cat: "questions", t: "Questions avec un mot interrogatif (wh-)",
    fr: "Le mot interrogatif (what, where, when, why, how, who…) se place en premier, suivi de la même structure que pour une question oui/non : auxiliaire + sujet + verbe.",
    ex: [["Where do you live?", "Où habites-tu ?"], ["What time does the train leave?", "À quelle heure part le train ?"], ["Why were you late?", "Pourquoi étais-tu en retard ?"]] },
  { cat: "questions", t: "Question sur le sujet : pas d'inversion, pas de « do »",
    fr: "Quand « who » ou « what » représente le sujet de la phrase (celui qui fait l'action), on n'utilise ni inversion ni auxiliaire « do » : la structure reste normale, comme une phrase affirmative.",
    ex: [["Who called you?", "Qui t'a appelé ?"], ["What happened?", "Qu'est-ce qui s'est passé ?"], ["Who knows the answer?", "Qui connaît la réponse ?"]] },

  { cat: "reponses", t: "La règle d'or : on répond avec l'auxiliaire de la question",
    fr: "En anglais, on ne répond presque jamais par un simple « yes » ou « no » isolé : on reprend l'auxiliaire utilisé dans la question (do, does, did, is, are, can, have…).",
    ex: [["Do you like tea? — Yes, I do.", "Est-ce que tu aimes le thé ? — Oui."], ["Does she drive? — No, she doesn't.", "Est-ce qu'elle conduit ? — Non."], ["Did you sleep well? — Yes, I did.", "As-tu bien dormi ? — Oui."]] },
  { cat: "reponses", t: "Réponses courtes avec be, les modaux et have",
    fr: "Si la question utilise « be », un modal ou « have » (auxiliaire), la réponse courte reprend exactement ce même mot.",
    ex: [["Are you tired? — Yes, I am.", "Es-tu fatigué ? — Oui."], ["Can you swim? — No, I can't.", "Sais-tu nager ? — Non."], ["Have you finished? — Yes, I have.", "As-tu terminé ? — Oui."]] },
  { cat: "reponses", t: "Ne jamais répéter le verbe principal dans la réponse courte",
    fr: "Erreur fréquente : répéter le verbe de la question au lieu de l'auxiliaire. On ne dit jamais « Yes, I like » : on dit « Yes, I do ».",
    ex: [["Do you want some? — Yes, I do.", "En veux-tu ? — Oui."], ["Is she coming? — No, she isn't.", "Vient-elle ? — Non."]] },

  { cat: "negation", t: "Verbe ordinaire : don't / doesn't / didn't + base verbale",
    fr: "Pour nier une phrase avec un verbe ordinaire, on ajoute don't (doesn't à la 3e personne du présent, didn't au passé) devant le verbe, qui reste à sa forme de base.",
    ex: [["I don't smoke.", "Je ne fume pas."], ["She doesn't drive.", "Elle ne conduit pas."], ["We didn't go to the party.", "Nous ne sommes pas allés à la fête."]] },
  { cat: "negation", t: "Be, modaux et have : on ajoute simplement « not »",
    fr: "Avec « be », un modal (can, must, should, will…) ou « have » auxiliaire, on ajoute « not » directement après, souvent sous forme contractée.",
    ex: [["I'm not tired.", "Je ne suis pas fatigué."], ["You can't swim here.", "Tu ne peux pas nager ici."], ["She hasn't finished yet.", "Elle n'a pas encore fini."]] },
  { cat: "negation", t: "Pas de double négation en anglais",
    fr: "Contrairement à certaines langues, l'anglais n'utilise jamais deux mots négatifs dans la même phrase. Après une négation, on utilise anything, anyone, anywhere (jamais nothing, no one…).",
    ex: [["I don't know anything about it.", "Je ne sais rien à ce sujet."], ["She didn't tell anyone.", "Elle n'a dit à personne."]] }
];
