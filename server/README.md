# Professeur IA de NaoEnglish (optionnel)

L'application fonctionne entièrement sans ce serveur. Il ajoute trois choses :

- la vérification des **traductions libres** (une phrase juste mais différente des réponses prévues) ;
- la vérification du **sens** dans « Écouter et traduire » ;
- la **conversation libre** avec un professeur IA.

## Pourquoi un serveur ?

Ce serveur relaie les questions vers l'IA intégrée de Cloudflare (Workers AI). Il est **entièrement gratuit** : pas de clé API à payer, pas de carte bancaire.

## Installation (environ 5 minutes, gratuit chez Cloudflare)

1. Créez un compte gratuit sur https://dash.cloudflare.com, puis allez dans **Workers & Pages → Create → Create Worker**. Nommez-le par exemple `naoenglish-prof`.
2. Cliquez sur **Edit code**, remplacez tout le contenu par celui du fichier `worker.js`, puis cliquez sur **Deploy**.
3. Dans **Settings → Variables and Secrets → Bindings**, cliquez sur **Add binding**, choisissez **Workers AI**, et nommez la liaison `AI`.
4. (Optionnel) Ajoutez la variable `ALLOWED_ORIGIN` : `https://maelneglokpe-cmd.github.io` (seule votre application pourra utiliser le serveur).
5. Copiez l'adresse du Worker (ex. `https://naoenglish-prof.votre-compte.workers.dev`).
6. Dans NaoEnglish : **Réglages → Professeur IA**, collez l'adresse, puis **Tester la connexion**.

Pour le désactiver, effacez l'adresse dans les réglages.
