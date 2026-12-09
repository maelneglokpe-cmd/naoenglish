# NaoEnglish

Application pour apprendre l'anglais (A1 → C1) : test de niveau, séance du jour, 8 jeux, corrections détaillées, révision espacée, tableau de bord.

- **Ouvrir** : https://maelneglokpe-cmd.github.io/naoenglish/ (une fois GitHub Pages activé), puis « Ajouter à l'écran d'accueil ».
- **En local** : ouvrir `index.html` dans Chrome, ou lancer `python3 -m http.server` dans ce dossier puis aller sur http://localhost:8000.
- **Professeur IA (optionnel)** : voir `server/README.md`.

Architecture : application web installable (PWA), HTML/CSS/JavaScript sans dépendance. Audio via les API du navigateur (synthèse et reconnaissance vocale). Progression enregistrée dans le navigateur. Contenu dans `js/data-words.js` et `js/data-content.js`.
