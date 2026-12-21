# Nyrvek — Portfolio

Portfolio personnel de développeur, réalisé en HTML, CSS et JavaScript, publié avec GitHub Pages.

## Profil

- **Nom affiché :** Nyrvek
- **Discord :** `neiliv1509`
- **Devise :** “No shame in seeking a better world.”
- **Owner :** ZenixOSMP
- **Responsable :** SOLEA PIXEL
- **Co-Founder :** Valdoream
- **Founder :** Xeode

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

La page de présentation dédiée à **Aegis Zenith Dyson 4.0.1** est publiée à l'adresse : https://codefr8226545.github.io/dashboard/aegis/ . Elle présente la vision, les familles de checks, l'architecture et l'état réel de validation du projet.

## Publication

Site : https://codefr8226545.github.io/dashboard/

Dépôt : https://github.com/codefr8226545/dashboard

Le workflow `.github/workflows/pages.yml` déploie automatiquement les changements sur GitHub Pages.
