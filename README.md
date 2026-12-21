# Nyrvek — Portfolio

Portfolio personnel de développeur, réalisé en HTML, CSS et JavaScript, publié avec GitHub Pages.

## Profil

- **Nom affiché :** Nyrvek
- **Discord :** `neiliv1509`
- **Devise :** “Il n'y a aucune honte à espérer un monde meilleur, même quand celui-ci nous donne toutes les raisons d'en douter.”
- **Owner :** ZenixOSMP
- **Responsable :** SOLEA PIXEL
- **Co-Founder :** Valdoream
- **Founder :** Xeode

SOLEA PIXEL : [site officiel du launcher](https://soleapixel.com/#hub). Le site présente le launcher Minecraft, le catalogue, Discover, les téléchargements et la FAQ.

## Domaines

- Java, Rust et C++
- Software Engineering
- Backend Development

## Catalogue des projets

Tous les projets sont centralisés dans **`projects.js`**. Pour en ajouter un, ouvre [Modifier projects.js](https://github.com/codefr8226545/dashboard/edit/main/projects.js) et ajoute un objet dans `window.PORTFOLIO_PROJECTS`.

Chaque objet accepte les champs suivants :

- `id` : identifiant unique du projet.
- `name` : nom affiché.
- `category` : catégorie utilisée par les filtres.
- `icon` : symbole affiché sur la carte.
- `status` : état ou type du projet.
- `description` : description courte affichée dans le catalogue.
- `details` : description longue affichée dans la fiche détaillée.
- `tags` : liste des technologies ou mots-clés.
- `links.discord` : lien d'invitation Discord.
- `links.github` : lien du dépôt GitHub.
- `links.website` : site web du projet.

Exemple de liens à renseigner :

```js
links: {
  discord: "https://discord.gg/TON-INVITATION",
  github: "https://github.com/TON-COMPTE/TON-REPO",
  website: "https://ton-site.fr"
}
```

Laisse une valeur vide (`""`) pour masquer un lien qui n'est pas encore disponible. Le catalogue ajoute automatiquement les cartes, les filtres et la fenêtre de détails.

## Photo Discord

La photo issue de la capture fournie est enregistrée dans `assets/discord-avatar.webp` et utilisée dans la carte de profil Discord.

## Aegis Zenith Dyson

La page dédiée à **Aegis Zenith Dyson 4.0.1** est publiée à l'adresse : https://codefr8226545.github.io/dashboard/aegis/ .

La documentation issue de l'ancien site présente notamment :
- 73 checks configurés dans cinq familles : mouvement (27), combat (21), construction (11), actions (13) et monde (1).
- Le pipeline CheckModule → ViolationManager / EvidenceEngine → journalisation CSV / blocage temporaire → revue staff.
- Cinq profils de sévérité, L1 à L5, avec L3 équilibré par défaut.
- Les commandes de diagnostic et de modération `/aegis`.
- Les journaux, la persistance, la migration et les précisions Anti-Xray.

La source consultée cible Java 25 et Paper 26.3. Les 56 scénarios du laboratoire sont théoriques ; la compilation Maven/Java 25 et les tests Paper 26.3 en jeu ne sont pas marqués comme exécutés dans le statut de cette archive.

## Publication

Site : https://codefr8226545.github.io/dashboard/

Dépôt : https://github.com/codefr8226545/dashboard

Le workflow `.github/workflows/pages.yml` déploie automatiquement les changements sur GitHub Pages.
