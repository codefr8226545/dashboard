// ===============================================================
// CATALOGUE DES PROJETS — Nyrvek
// Ajoute ou modifie les entrées de cette liste.
// Liens acceptés : URL https://discord.gg/..., GitHub ou site web.
// Laisse une chaîne vide "" tant que tu n'as pas encore le lien.
// ===============================================================

window.PORTFOLIO_PROJECTS = [
  {
    id: "aegis-dyson",
    name: "Aegis Zenith Dyson",
    category: "Anti-cheat",
    icon: "⬡",
    status: "En développement",
    description: "Anti-cheat serveur Minecraft Paper 26.3 : 73 checks configurés en 5 familles, moteur central EvidenceEngine, profils de sévérité et outils staff.",
    details: "Aegis Zenith Dyson 4.0.1 sépare l'observation d'un comportement de la confirmation d'une preuve. Les checks remontent des candidats ; ViolationManager et EvidenceEngine vérifient le contexte, les confirmations et la cohérence avant les alertes ou blocages autorisés. Le catalogue documenté compte 73 checks : 27 mouvement, 21 combat, 11 construction, 13 actions et 1 monde. Le projet comprend cinq profils de sévérité, des commandes de diagnostic et de modération, une journalisation CSV, une persistance renforcée des données et une migration des anciennes installations Aegis. La version source cible Java 25 et Paper 26.3. Les 56 scénarios du laboratoire sont un plan théorique ; compilation complète et tests Paper en jeu ne sont pas déclarés comme exécutés dans l'archive consultée.",
    tags: ["Java 25", "Paper 26.3", "73 checks", "EvidenceEngine", "Anti-Xray"],
    links: { discord: "", github: "", website: "https://codefr8226545.github.io/dashboard/aegis/" }
  },
  {
    id: "xeode",
    name: "Xeode",
    category: "Organisation",
    icon: "✦",
    status: "Projet fondateur",
    description: "Projet fondé par Nyrvek, avec une identité propre et un espace pour concevoir et faire évoluer de nouvelles idées.",
    details: "Xeode est l'un des projets fondateurs de Nyrvek. Cette fiche peut être complétée avec la présentation officielle, les activités, les annonces et le lien du serveur Discord de Xeode.",
    tags: ["Founder", "Projet", "Communauté"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "zenixosmp",
    name: "ZenixOSMP",
    category: "Minecraft",
    icon: "◇",
    status: "Serveur Minecraft",
    description: "Projet de serveur Minecraft dont Nyrvek assure le rôle d'Owner, avec des plugins, des systèmes de jeu et une communauté.",
    details: "ZenixOSMP regroupe le travail autour du serveur, de son administration, de ses mécaniques personnalisées et de son écosystème de plugins. Cette fiche peut recevoir l'invitation Discord officielle et l'adresse du serveur.",
    tags: ["Owner", "Paper", "Minecraft", "Communauté"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "valdoream",
    name: "Valdoream",
    category: "Organisation",
    icon: "✧",
    status: "Co-Founder",
    description: "Projet auquel Nyrvek contribue en tant que co-fondateur. Ajoute ici sa présentation officielle et ses liens communautaires.",
    details: "Cette fiche est prévue pour présenter Valdoream, ses objectifs, ses activités et les ressources associées. Tu peux ajouter ici le lien d'invitation Discord, le site et le dépôt public.",
    tags: ["Co-Founder", "Projet", "Équipe"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "valdoream-engine",
    name: "Valdoream Engine",
    category: "Logiciel",
    icon: "⌘",
    status: "Projet technique",
    description: "Moteur / mod majeur associé à l'univers Valdoream, destiné à regrouper des fonctionnalités et systèmes personnalisés.",
    details: "Utilise cette fiche pour détailler les fonctionnalités du Valdoream Engine, ses compatibilités, sa documentation et son évolution. Les liens externes peuvent être ajoutés dans la section links.",
    tags: ["Java", "Minecraft", "Engine", "Mod"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "zenix-client",
    name: "Zenix Client",
    category: "Minecraft",
    icon: "◈",
    status: "En développement",
    description: "Client Minecraft moddé avec une interface moderne, des fonctionnalités pratiques et une expérience pensée pour être claire.",
    details: "Le projet Zenix Client est orienté Fabric et interface utilisateur. La fiche peut accueillir les fonctionnalités, les versions compatibles, les notes de mise à jour et les liens de téléchargement.",
    tags: ["Java", "Fabric", "Client", "UI"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "zenix-inferno",
    name: "ZenixInferno",
    category: "Minecraft",
    icon: "♨",
    status: "Plugin serveur",
    description: "Plugin Paper autour des effets de feu et de la propagation, avec paramètres configurables, effets retravaillés et optimisations.",
    details: "ZenixInferno vise à proposer des effets de feu personnalisables sur un serveur Minecraft. Le projet comprend notamment la configuration de la propagation, des effets visuels et des paramètres du briquet.",
    tags: ["Java", "Paper API", "Plugin", "Effets"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "admin-abuse-event",
    name: "AdminAbuseEvent",
    category: "Minecraft",
    icon: "⚡",
    status: "Plugin serveur",
    description: "Plugin d'événements pour serveur Minecraft : événements configurables, effets, interactions et outils d'administration.",
    details: "AdminAbuseEvent regroupe des événements personnalisables et des outils d'administration pour animer un serveur. La configuration permet d'adapter les messages, les durées, les effets et les options de chaque événement.",
    tags: ["Java", "Paper", "Events", "Configuration"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "gestion-pro",
    name: "Gestion Pro",
    category: "Application",
    icon: "▦",
    status: "Application",
    description: "Application de gestion scolaire inspirée des outils de suivi éducatif, avec plusieurs rôles et une interface adaptée au quotidien.",
    details: "Gestion Pro est un concept d'application avec des espaces utilisateur, professeur, développeur et administrateur. Le projet s'appuie sur une architecture Python / FastAPI / SQL et vise une interface claire pour ordinateur.",
    tags: ["Python", "FastAPI", "SQL", "Application"],
    links: { discord: "", github: "", website: "" }
  },
  {
    id: "solea-pixel",
    name: "SOLEA PIXEL",
    category: "Organisation",
    icon: "▣",
    status: "Responsable",
    description: "Univers SOLEA PIXEL autour d'un launcher Minecraft : accueil, catalogue, Discover, téléchargements, FAQ et espace de découverte Modrinth.",
    details: "Je suis responsable au sein de SOLEA PIXEL. Le site officiel présente SOLEA PIXEL Launcher, son univers, un catalogue et une section Discover, ainsi que des pages de téléchargement, FAQ et informations légales. La section Discover renvoie vers l'espace SOLEA PIXEL sur Modrinth. Découvre les informations et les rubriques du projet directement sur son site officiel.",
    tags: ["Responsable", "Minecraft Launcher", "Catalogue", "Discover", "Modrinth"],
    links: { discord: "", github: "", website: "https://soleapixel.com/#hub" }
  }
];
