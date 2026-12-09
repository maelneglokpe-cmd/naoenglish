# Professeur IA de NaoEnglish (optionnel)

L'application fonctionne entièrement sans ce serveur. Il ajoute trois choses :

- la vérification des **traductions libres** (une phrase juste mais différente des réponses prévues) ;
- la vérification du **sens** dans « Écouter et traduire » ;
- la **conversation libre** avec un professeur IA.

## Pourquoi un serveur ?

Une clé API ne doit jamais se trouver dans l'application : n'importe qui pourrait la lire et l'utiliser à vos frais. Le serveur garde la clé secrète et ne fait que relayer les questions.

## Installation (environ 10 minutes, gratuit chez Cloudflare)

1. Créez une clé API sur https://console.anthropic.com (l'utilisation est payante à la consommation : quelques centimes pour des centaines de corrections avec le modèle Haiku).
2. Créez un compte gratuit sur https://dash.cloudflare.com, puis allez dans **Workers & Pages → Create → Create Worker**. Nommez-le par exemple `naoenglish-prof`.
3. Cliquez sur **Edit code**, remplacez tout le contenu par celui du fichier `worker.js`, puis cliquez sur **Deploy**.
4. Dans **Settings → Variables and Secrets**, ajoutez :
   - `ANTHROPIC_API_KEY` (type **Secret**) : votre clé ;
   - `ALLOWED_ORIGIN` : `https://maelneglokpe-cmd.github.io` (seule votre application pourra utiliser le serveur).
5. Copiez l'adresse du Worker (ex. `https://naoenglish-prof.votre-compte.workers.dev`).
6. Dans NaoEnglish : **Réglages → Professeur IA**, collez l'adresse, puis **Tester la connexion**.

Pour le désactiver, effacez l'adresse dans les réglages.
