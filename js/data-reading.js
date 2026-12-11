/* NaoEnglish — rubrique « Compréhension écrite » : textes à lire + mini-test de questions */
(function () {
  var NE = window.NE || (window.NE = {});
  NE.readingTexts = [
    { id: "r1", lvl: "A1", title: "Une journée au parc",
      text: "Tom is nine years old. Every Saturday, he goes to the park with his dog, Max. They play with a ball and run together. After that, Tom sits on a bench and eats an apple. His dog waits next to him. They go home at twelve o'clock.",
      questions: [
        { q: "Quel âge a Tom ?", options: ["Huit ans", "Neuf ans", "Dix ans"], correct: 1 },
        { q: "Comment s'appelle son chien ?", options: ["Rex", "Max", "Ball"], correct: 1 },
        { q: "Que mange Tom sur le banc ?", options: ["Une pomme", "Un sandwich", "Un gâteau"], correct: 0 },
        { q: "À quelle heure rentrent-ils à la maison ?", options: ["À midi", "Le soir", "L'après-midi"], correct: 0 }
      ] },
    { id: "r2", lvl: "A1", title: "La famille de Léa",
      text: "Léa lives in a small flat with her mother and her little brother. Her father works in another city, so he comes home only on weekends. Léa likes to cook with her mother on Sundays. Her brother is five and he loves cartoons.",
      questions: [
        { q: "Avec qui vit Léa ?", options: ["Sa mère et son frère", "Son père et sa sœur", "Ses grands-parents"], correct: 0 },
        { q: "Pourquoi le père ne rentre-t-il pas tous les jours ?", options: ["Il travaille dans une autre ville", "Il est malade", "Il n'aime pas sa famille"], correct: 0 },
        { q: "Que fait Léa le dimanche ?", options: ["Elle regarde la télé", "Elle cuisine avec sa mère", "Elle va à l'école"], correct: 1 },
        { q: "Quel âge a le petit frère ?", options: ["Trois ans", "Cinq ans", "Sept ans"], correct: 1 }
      ] },
    { id: "r3", lvl: "A2", title: "Un week-end à la montagne",
      text: "Last weekend, Marc and his friends went hiking in the mountains. They left early in the morning and walked for four hours before reaching a small lake. They had a picnic there and took a lot of photos. On the way back, it started to rain, so they ran to the car. Everyone was tired but happy.",
      questions: [
        { q: "Qui est allé en montagne ?", options: ["Marc seul", "Marc et ses amis", "Toute sa famille"], correct: 1 },
        { q: "Combien de temps ont-ils marché avant d'arriver au lac ?", options: ["Deux heures", "Quatre heures", "Toute la journée"], correct: 1 },
        { q: "Qu'ont-ils fait près du lac ?", options: ["Ils ont nagé", "Ils ont pique-niqué", "Ils ont dormi"], correct: 1 },
        { q: "Pourquoi ont-ils couru vers la voiture ?", options: ["Il commençait à pleuvoir", "Ils étaient en retard", "Un animal les a surpris"], correct: 0 }
      ] },
    { id: "r4", lvl: "A2", title: "Le nouveau travail de Sophie",
      text: "Sophie started a new job in a bookshop three weeks ago. She works five days a week and she really enjoys talking to customers about books. Her boss is very patient and explains everything clearly. The only problem is that the bookshop is far from her house, so she has to wake up very early.",
      questions: [
        { q: "Où travaille Sophie maintenant ?", options: ["Dans un restaurant", "Dans une librairie", "Dans une école"], correct: 1 },
        { q: "Qu'est-ce qu'elle aime dans son travail ?", options: ["Parler aux clients", "Ranger les étagères", "Travailler seule"], correct: 0 },
        { q: "Comment est son patron ?", options: ["Impatient", "Patient", "Absent"], correct: 1 },
        { q: "Quel est le problème avec ce travail ?", options: ["Le salaire est bas", "La librairie est loin de chez elle", "Les horaires changent tout le temps"], correct: 1 }
      ] },
    { id: "r5", lvl: "B1", title: "Un changement de carrière",
      text: "After working as an accountant for ten years, Julien decided to change careers completely. He had always been passionate about cooking, so he enrolled in a culinary school. His family was surprised at first, but they quickly saw how happy he was. Today, Julien works in a small restaurant in town, and although the hours are longer and the pay is lower than before, he says he has never regretted his decision.",
      questions: [
        { q: "Quel était l'ancien métier de Julien ?", options: ["Cuisinier", "Comptable", "Professeur"], correct: 1 },
        { q: "Pourquoi a-t-il changé de carrière ?", options: ["Il a perdu son emploi", "Il était passionné de cuisine", "Son salaire était trop bas"], correct: 1 },
        { q: "Comment sa famille a-t-elle réagi au début ?", options: ["Elle était surprise", "Elle était furieuse", "Elle n'était pas au courant"], correct: 0 },
        { q: "Que pense Julien de sa décision aujourd'hui ?", options: ["Il la regrette", "Il ne la regrette pas", "Il hésite encore"], correct: 1 }
      ] },
    { id: "r6", lvl: "B1", title: "Le problème des déchets en ville",
      text: "Many cities around the world are struggling with the amount of waste produced every day. In response, some local governments have started new recycling programmes and have reduced the use of plastic bags in shops. Residents are encouraged to sort their rubbish into different bins, and fines are sometimes given to people who do not follow the rules. Although these measures have improved the situation, experts say much more needs to be done.",
      questions: [
        { q: "Quel est le problème décrit dans le texte ?", options: ["Le bruit en ville", "La quantité de déchets", "Le manque de logements"], correct: 1 },
        { q: "Que font certaines municipalités ?", options: ["Elles interdisent les voitures", "Elles lancent des programmes de recyclage", "Elles augmentent les impôts"], correct: 1 },
        { q: "Que risquent les habitants qui ne trient pas leurs déchets ?", options: ["Une amende", "La prison", "Rien du tout"], correct: 0 },
        { q: "Que pensent les experts de la situation actuelle ?", options: ["Tout est résolu", "Il faut encore faire plus", "Le problème n'existe plus"], correct: 1 }
      ] },
    { id: "r7", lvl: "B2", title: "Le télétravail, pour ou contre",
      text: "Since the pandemic, remote work has become far more common, and many employees now expect at least some flexibility in where they work. Supporters argue that it reduces commuting time, improves work-life balance, and can even increase productivity. However, critics point out that it can isolate workers, make collaboration harder, and blur the line between professional and personal life. Several companies have therefore adopted a hybrid model, allowing staff to split their time between home and the office, in an attempt to combine the benefits of both approaches.",
      questions: [
        { q: "Qu'est-ce qui a rendu le télétravail plus courant ?", options: ["La pandémie", "Une nouvelle loi", "Le manque de bureaux"], correct: 0 },
        { q: "Quel avantage les partisans du télétravail mentionnent-ils ?", options: ["Un meilleur équilibre vie pro/vie perso", "Un salaire plus élevé", "Moins de réunions"], correct: 0 },
        { q: "Quel inconvénient est cité par les critiques ?", options: ["Trop de trajets", "L'isolement des employés", "Des bureaux trop grands"], correct: 1 },
        { q: "Que font certaines entreprises pour concilier les deux approches ?", options: ["Elles interdisent le télétravail", "Elles adoptent un modèle hybride", "Elles ferment leurs bureaux"], correct: 1 }
      ] },
    { id: "r8", lvl: "B2", title: "L'essor du commerce en ligne",
      text: "Online shopping has transformed the retail industry over the past two decades. Consumers now expect fast delivery, easy returns, and detailed product reviews before making a purchase. While this convenience has clearly benefited customers, many small, independent shops have struggled to compete with large online retailers, leading to the closure of numerous high-street businesses. Some analysts believe that a mix of online and in-person shopping, often called 'phygital' retail, may offer the best path forward for traditional stores.",
      questions: [
        { q: "Qu'est-ce que les consommateurs attendent aujourd'hui ?", options: ["Des prix plus élevés", "Une livraison rapide et des avis détaillés", "Moins de choix"], correct: 1 },
        { q: "Quel effet le commerce en ligne a-t-il eu sur les petits commerces ?", options: ["Ils ont davantage prospéré", "Beaucoup ont eu du mal à survivre", "Aucun effet"], correct: 1 },
        { q: "Que signifie le terme « phygital » dans le texte ?", options: ["Un mélange de commerce en ligne et physique", "Un nouveau type de paiement", "Une application de livraison"], correct: 0 },
        { q: "Que pensent certains analystes de l'avenir du commerce traditionnel ?", options: ["Il va disparaître", "Un mélange des deux formats pourrait l'aider", "Il doit rester uniquement physique"], correct: 1 }
      ] },
    { id: "r9", lvl: "C1", title: "L'intelligence artificielle et l'emploi",
      text: "As artificial intelligence becomes increasingly capable of performing tasks once thought to require human judgement, concerns about job displacement have intensified. Some economists warn that entire sectors, from manufacturing to customer service, could see significant workforce reductions within the next decade. Others, however, argue that technological revolutions have historically created as many jobs as they destroyed, pointing to the emergence of entirely new industries following previous waves of automation. What remains uncertain is whether the transition this time will be smooth enough to avoid widespread social disruption, particularly for workers whose skills become obsolete faster than they can be retrained.",
      questions: [
        { q: "Pourquoi les inquiétudes concernant l'emploi se sont-elles intensifiées ?", options: ["L'IA accomplit des tâches jugées auparavant humaines", "Les salaires baissent partout", "Les usines ferment en masse"], correct: 0 },
        { q: "Que soutiennent certains économistes plus optimistes ?", options: ["Les révolutions technologiques créent aussi des emplois", "L'IA ne changera rien", "Il faut interdire l'IA"], correct: 0 },
        { q: "Quel est l'élément d'incertitude évoqué à la fin du texte ?", options: ["Le coût de l'IA", "La fluidité de la transition pour les travailleurs", "La vitesse d'Internet"], correct: 1 },
        { q: "Quel risque est mentionné pour certains travailleurs ?", options: ["Leurs compétences deviennent obsolètes trop vite", "Ils gagneront moins d'argent dès maintenant", "Ils devront déménager"], correct: 0 }
      ] },
    { id: "r10", lvl: "C2", title: "La régulation des géants du numérique",
      text: "The growing dominance of a handful of technology companies over global digital infrastructure has prompted renewed debate about the adequacy of existing regulatory frameworks. Proponents of stricter oversight contend that unchecked market power stifles competition, enables the exploitation of personal data on an unprecedented scale, and concentrates disproportionate influence over public discourse in the hands of a few private entities. Detractors, meanwhile, caution that heavy-handed regulation risks curbing innovation and could inadvertently entrench incumbents even further, since only the largest firms possess the resources to navigate increasingly complex compliance requirements. Reconciling these competing imperatives, many argue, will require regulatory approaches that are both adaptive and proportionate, rather than reactive measures crafted in response to isolated controversies.",
      questions: [
        { q: "Qu'est-ce qui a relancé le débat sur la régulation ?", options: ["La domination croissante de quelques géants technologiques", "Une nouvelle loi sur les impôts", "La fermeture d'entreprises"], correct: 0 },
        { q: "Que craignent les partisans d'une régulation plus stricte ?", options: ["Une concurrence trop intense", "L'exploitation massive des données et une influence disproportionnée", "Une baisse des prix"], correct: 1 },
        { q: "Quel est l'argument des opposants à une régulation stricte ?", options: ["Elle pourrait renforcer encore les plus grandes entreprises", "Elle coûterait trop cher à l'État", "Elle est impossible techniquement"], correct: 0 },
        { q: "Que recommande-t-on à la fin du texte ?", options: ["Des réponses ponctuelles à chaque scandale", "Une approche réglementaire adaptative et proportionnée", "La suppression totale des régulations existantes"], correct: 1 }
      ] }
  ];
})();
