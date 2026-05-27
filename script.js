// ⬦ ── DONNEES DU PORTFOLIO (textes, infos perso, etc.) ── ⬦

// Messages du dialogue "À Propos"
const MESSAGES_DIALOGUE = [
  {
    personnage: 'VICTOR GOLDAS',
    icone: '<i class="bx bx-user"></i>',
    texte: 'Salut et bienvenue sur mon portfolio ! Je suis Victor Goldas, j\'ai 22 ans, et suis actuellement étudiant à Epitech Nancy en Bachelor informatique.'
  },
  {
    personnage: 'VICTOR GOLDAS',
    icone: '<i class="bx bx-user"></i>',
    texte: 'J\'ai toujours été passionné par les technologies innovantes, j\'aime essayer de nouvelles choses et crée des expériences digitales interactives et ludiques. Chaque projet devient alors pour moi une opportunité d\'apprendre, d\'expérimenter et d\'innover.'
  },
  {
    personnage: 'VICTOR GOLDAS',
    icone: '<i class="bx bx-user"></i>',
    texte: 'Après deux ans de CPGE ECG au Lycée Henri Poincaré de Nancy, j\'ai choisi de suivre mon coeur en intégrant Epitech Nancy en 2025 où depuis j\'apprends le Web, le développement Full-Stack, l\'IA, la Cybersécurité, le Business and Tech ou encore bientôt le Cloud. Chacun de ces domaines m\'a permis de développer des outils qui m\'ont porté jusqu\'à aujourd\'hui !'
  },
  {
    personnage: 'VICTOR GOLDAS',
    icone: '<i class="bx bx-user"></i>',
    texte: 'En dehors du code, je fais un peu de musique (guitare, basse, chant, composition), je suis amateur de manga et de littérature, et apprécie faire du basket à mes heures perdues ou encore du montage vidéo et photo.'
  },
  {
    personnage: 'CE QUE J\'AI APPRIS',
    icone: '<i class="bx bx-trophy"></i>',
    texte: 'Cette année à Epitech, j\'ai appris à coder pour de vrai : poser un problème, l\'idéer, le découper et le faire aboutir. J\'ai touché au full-stack, aux bases de la cybersécurité, à l\'IA, et compris comment un projet vit de l\'idée à la livraison. J\'ai aussi appris à me remettre en question, à rebondir sur l\'échec et à voir chaque bug comme une étape, pas comme un mur.'
  },
  {
    personnage: 'MA STACK TECHNIQUE',
    icone: '<i class="bx bx-code-curly"></i>',
    texte: 'Côté outils, je me suis construit un vrai bagage : Docker pour conteneuriser, Laravel et Node pour le back, React/Vite/Tailwind pour le front, OWASP ZAP pour la sécu. Côté langages : JavaScript, HTML/CSS, Python, PHP et SQL. Chaque techno apprise en projet, pas dans un cours théorique.'
  },
  {
    personnage: 'COMMENT JE M\'AMÉLIORE',
    icone: '<i class="bx bx-trending-up"></i>',
    texte: 'Je progresse en multipliant les projets perso (ce portfolio, le Visual Novel MARVIN N\'OUT, mon ancien CV-Digital) et en me fixant à chaque fois un défi technique nouveau. Ce portfolio évoluera avec moi tout au long de l\'année : nouvelles sections, nouveaux projets, nouvelles compétences. C\'est un work in progress, comme moi.'
  },
  {
    personnage: 'SYSTÈME',
    icone: '<i class="bx bx-chip"></i>',
    texte: 'PROFIL CHARGÉ | Tu trouveras mes contacts ci-dessous. N\'hésite pas à me contacter !'
  },
];

// Diplômes et formations
const DIPLOMES = [
  {
    icone: 'bx-code-alt',
    titre: 'Epitech Nancy',
    date: '2025 - 2028',
    ecole: 'École Européenne d\'Informatique',
    ville: 'Nancy',
    description: 'Développement Web, Full-Stack, Intelligence Artificielle, Cloud et Cybersécurité. Architecture Web & Algorithmique. Gestion de Projets. Formation par la pédagogie active.',
    tags: ['Web', 'Full-Stack', 'IA', 'Cloud', 'Cybersécurité', 'Algo']
  },
  {
    icone: 'bx-math',
    titre: 'CPGE ECG',
    date: '2022 - 2024',
    ecole: 'Lycée Henri Poincaré',
    ville: 'Nancy',
    description: 'Maths Appliquées et Histoire-Géographie Géopolitique du Monde Contemporain. Admission à KEDGE Business School. Concours Ecricome, IENA, HEC, EDHEC.',
    tags: ['Maths Appliquées', 'HGGMC', 'Ecricome', 'KEDGE', 'HEC']
  },
  {
    icone: 'bx-graduation',
    titre: 'Baccalauréat Général',
    date: '2022',
    ecole: 'Lycée Arthur Varoquaux',
    ville: 'Nancy',
    description: 'Spécialité Mathématiques et Sciences Économiques et Sociales. Mention Bien. Section Européenne Anglais.',
    tags: ['Maths', 'SES', 'Mention Bien', 'Sec. Européenne']
  },
  {
    icone: 'bx-book-bookmark',
    titre: 'Diplôme National du Brevet',
    date: '2019',
    ecole: 'Collège Jean de La Fontaine',
    ville: 'France',
    description: 'Mention Très Bien.',
    tags: ['Mention Très Bien']
  },
];

// Certifications
const CERTIFICATIONS = [
  {
    icone: 'bx-bar-chart-alt-2',
    titre: 'Score IAE Message',
    organisme: 'IAE · 2025',
    description: '239/400 | Test aptitude management & gestion.'
  },
  {
    icone: 'bx-world',
    titre: 'Cambridge English Certificate',
    organisme: 'Cambridge · 2022',
    description: 'Niveau B2 | First Certificate in English.'
  },
];

// Expériences professionnelles
const EXPERIENCES = [
  {
    type: 'EXPÉRIENCE PRO · RESTAURATION',
    titre: 'Serveur',
    lieu: 'PopKfé · Nancy',
    date: 'Sept. 2025 - Maintenant',
    icone: 'bx-coffee',
    description: 'Travail en salle dans un café-restaurant de Nancy. Relation client, encaissement et animation.',
    taches: ['Réception et accueil de la clientèle', 'Gestion des caisses et encaissements', 'Animation et ambiance de la salle'],
    tags: ['Service', 'Animation', 'Caisse'],
    xp: 70
  },
  {
    type: 'EXPÉRIENCE PRO · INDUSTRIE',
    titre: 'Agent de Fabrication',
    lieu: 'CETAL · Nancy',
    date: 'Juin 2025 - Aout 2025',
    icone: 'bx-building',
    description: 'Mission en environnement industriel. Travail en atelier sur des lignes de production.',
    taches: ['Emballage de portails, clôtures et colis', 'Taraudage et montage de pièces', 'Gestion des stocks et accessoires'],
    tags: ['Industrie', 'Fabrication', 'Stocks'],
    xp: 60
  },
  {
    type: 'EXPÉRIENCE PRO · COMMERCE',
    titre: 'Employé Polyvalent',
    lieu: 'H&M · Nancy',
    date: 'Décembre 2025',
    icone: 'bx-shopping-bag',
    description: 'Poste polyvalent en période de fêtes dans un magasin H&M de Nancy.',
    taches: ['Réception et conseil clientèle', 'Étiquetage et mise en rayons'],
    tags: ['Commerce', 'Vente', 'Polyvalence'],
    xp: 50
  },
  {
    type: 'CLUB SCOLAIRE · LYCÉE',
    titre: 'President & Community Manager Club Manga',
    lieu: 'Lycée Henri Poincaré · Nancy',
    date: 'Sept. 2022 - Sept. 2024',
    icone: 'bx-book-open',
    description: 'Président et CM du club manga du lycée pendant deux ans. Gestion d\'une communauté de passionnés et organisation d\'événements culturels.',
    taches: ['Organisation d\'événements manga & culture japonaise', 'Gestion des réseaux sociaux du club', 'Rédaction d\'articles et de contenus', 'Réception d\'un artiste Mangaka professionnel'],
    tags: ['Leadership', 'CM', 'Event', 'Manga'],
    xp: 85
  },
  {
    type: 'CLUB SCOLAIRE · LYCÉE',
    titre: 'Membre Club Metal',
    lieu: 'Lycée Henri Poincaré · Nancy',
    date: 'Sept. 2023 - Sept. 2024',
    icone: 'bx-music',
    description: 'Membre actif du club métal du lycée en tant que musicien multi-instrumentiste.',
    taches: ['Bassiste, guitariste, chanteur et compositeur', 'Répétitions et prestations live'],
    tags: ['Musique', 'Scène', 'Composition'],
    xp: 75
  },
  {
    type: 'EXPÉRIENCE ASSOCIATIVE',
    titre: 'Assistant Trésorier',
    lieu: 'HEC Initiative',
    date: 'Sept. 2022 - Sept. 2023',
    icone: 'bx-line-chart',
    description: 'Participation aux activités de l\'association étudiante HEC Initiative, en appui à la gestion financière.',
    taches: ['Suivi et aide à la gestion de la trésorerie', 'Participation aux réunions associatives'],
    tags: ['Finance', 'Asso', 'Gestion'],
    xp: 55
  },
];

// Catégories de compétences techniques
const COMPETENCES = [
  {
    icone: 'bx-terminal',
    titre: 'LANGAGES INFORMATIQUES',
    noeuds: [
      { icone: 'bxl-python',     nom: 'Python',     bulle: 'Apprentissage en cours à Epitech. Scripts, algorithmique et projets.' },
      { icone: 'bxl-html5',      nom: 'HTML/CSS',   bulle: 'Maîtrise solide. Ce portfolio en est la preuve !' },
      { icone: 'bxl-javascript', nom: 'JavaScript', bulle: 'Bases acquises. Utilisé pour interactions web et aussi dans ce portfolio.' },
      { icone: 'bx-terminal',    nom: 'Bash',       bulle: 'Notions : scripting shell, terminal, automatisation.' },
    ]
  },
  {
    icone: 'bx-palette',
    titre: 'CRÉATION & MONTAGE',
    noeuds: [
      { icone: 'bx-film',    nom: 'CapCut',  bulle: 'Montage vidéo mobile & desktop. Usage régulier.' },
      { icone: 'bx-palette', nom: 'Krita',   bulle: 'Dessin numérique. Illustrations personnelles.' },
      { icone: 'bx-layout',  nom: 'Canva',   bulle: 'Bonne maîtrise. Présentations et visuels.' },
      { icone: 'bx-music',   nom: 'Capella', bulle: 'Bande-rythmo pour synchro audio/vidéo.' },
    ]
  },
  {
    icone: 'bx-brain',
    titre: 'SOFT SKILLS',
    noeuds: [
      { icone: 'bx-group',       nom: 'Équipe',      bulle: 'Clubs, associations, projets collectifs, toujours à l\'aise en groupe.' },
      { icone: 'bx-target-lock', nom: 'Rigueur',     bulle: 'Forgée par deux ans de CPGE, khôlles et DS.' },
      { icone: 'bx-bulb',        nom: 'Créativité',  bulle: 'Composition musicale, dessin, montage, dev, créatif de nature.' },
      { icone: 'bx-transfer',    nom: 'Adaptation',  bulle: 'De la prépa éco à l\'info, j\'apprends vite.' },
      { icone: 'bx-shuffle',     nom: 'Polyvalence', bulle: 'Musicien, dev, serveur, agent industriel… toujours partant.' },
      { icone: 'bx-planet',      nom: 'Éclectisme',  bulle: 'Des langues à la musique en passant par le code : curiosité sans frontières.' },
    ]
  },
];

// Langues parlées
const LANGUES = [
  { drapeau: 'fr',  nom: 'Français', niveau: 'Natif', natif: true,  description: 'Langue maternelle' },
  { drapeau: 'ru',  nom: 'Russe',    niveau: 'Natif', natif: true,  description: 'Langue maternelle' },
  { drapeau: 'en',  nom: 'Anglais',  niveau: 'B2',    natif: false, description: 'Courant pro & tech' },
  { drapeau: 'de',  nom: 'Allemand', niveau: 'B2',    natif: false, description: 'Intermediaire avance' },
  { drapeau: 'lsf', nom: 'LSF',      niveau: 'A2',    natif: false, description: 'Notions acquises' },
];

// Centres d'intérêts
const INTERETS = [
  {
    icone: 'bx-music',
    titre: 'MUSIQUE',
    description: 'Guitariste classique et électrique, bassiste, chanteur et compositeur. Kalimba et violon en autodidacte. La musique du Title Screen de mon ancien portfolio est composée par mes soins.',
    tags: ['Guitare', 'Basse', 'Chant', 'Composition', 'Kalimba', 'Violon']
  },
  {
    icone: 'bx-book',
    titre: 'LITTÉRATURE',
    description: 'Grand lecteur aux goûts éclectiques : Roman, Bande-dessinée, Manga, Essai, Atlas, Biographie. La curiosité intellectuelle avant tout.',
    tags: ['Roman', 'BD', 'Manga', 'Essai', 'Atlas', 'Biographie']
  },
  {
    icone: 'bx-film',
    titre: 'MONTAGE',
    description: 'Montage vidéo et photo comme pratique créative régulière. CapCut, Premiere, Photoshop et Krita.',
    tags: ['Vidéo', 'Photo', 'CapCut', 'Premiere', 'Photoshop']
  },
  {
    icone: 'bx-pencil',
    titre: 'DESSIN & ANIMATION',
    description: 'Pratique du dessin traditionnel et numérique. Krita, Clip Studio Paint et Medibang pour l\'illustration et l\'animation.',
    tags: ['Krita', 'Clip Studio', 'Medibang', 'Numérique', 'Traditionnel']
  },
  {
    icone: 'bx-run',
    titre: 'SPORTS',
    description: 'Basketball en pratique régulière, jeu collectif, esprit d\'équipe. Musculation pour le dépassement de soi.',
    tags: ['Basketball', 'Musculation']
  },
];

// Projets personnels & scolaires (avec réflexion sur chaque projet)
// → Pour ajouter une vidéo d'aperçu sur un projet, ajouter :
//   video: 'assets/videos/nom-du-fichier.mp4'
//   Un bouton "APERÇU VIDÉO" apparaîtra automatiquement sur la carte
//   et ouvrira la vidéo dans un modal centré.
const PROJETS = [

  // ── Projets personnels ──
  {
    categorie: 'PERSO',
    iconeStatut: 'bx-wrench',
    nom: 'Portfolio Interactif v2',
    statut: 'EN COURS · 2025',
    description: 'Ce portfolio en HTML/CSS/JS pur, une expérience de type jeu vidéo rétro avec écran titre, parallaxe, menu Select Level et niveaux interactifs.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Game UI', 'Pixel Art'],
    reflexion: {
      pourquoi: 'Sortir du portfolio "template" classique et faire un objet qui me ressemble, à la croisée du dev, du game design et de l\'illustration.',
      defi: 'Concilier l\'esthétique jeu rétro avec la lisibilité d\'un vrai portfolio pro, sans framework et en restant responsive.',
      appris: 'Architecture d\'une SPA sans framework, parallaxe à la souris, gestion d\'états d\'écrans, génération dynamique de contenu.'
    },
    lien: null
  },
  {
    categorie: 'PERSO',
    iconeStatut: 'bx-wrench',
    nom: 'MARVIN N\'OUT',
    statut: 'EN COURS · 2025',
    description: 'Un Visual/Sound Novel horrifique court mais intense, réalisé avec Ren\'Py. Écriture, dessins et ambiance sonore originaux.',
    tags: ['Ren\'Py', 'Krita', 'Visual Novel', 'Game UI'],
    reflexion: {
      pourquoi: 'Explorer la narration interactive et l\'horreur ambiante dans un format court et maîtrisable seul.',
      defi: 'Tenir un rythme narratif sur une durée limitée tout en produisant tous les assets (écriture, illustration, son) en solo.',
      appris: 'Scripting Ren\'Py, direction artistique cohérente, dosage du rythme dans la narration interactive.'
    },
    video: 'media/videos/MARVIN_N_OUT.mp4'
  },
  {
    categorie: 'PERSO',
    iconeStatut: 'bx-check-circle',
    nom: 'CV Digital v1 (Visual Novel)',
    statut: 'TERMINÉ · 2025',
    description: 'Premier portfolio sous forme de Visual Novel interactif. Musique originale composée et intégrée. Découverte du développement web par la pratique.',
    tags: ['HTML', 'CSS', 'Visual Novel', 'Musique'],
    reflexion: {
      pourquoi: 'Faire mes premiers pas en dev web sans suivre un tuto, en livrant un vrai objet fini.',
      defi: 'Tout coder à la main sans framework et intégrer une bande-son que j\'ai composée moi-même.',
      appris: 'Bases solides HTML/CSS, gestion d\'événements JS, et surtout : qu\'on apprend en faisant, pas en regardant.'
    },
    lien: 'https://goldasvictor-epi.github.io/CV-Digital-V.Goldas/VN%20Title%20Screen.html'
  },

  // ── Projets Epitech ──
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'E-LEAF (E-Todo)',
    statut: 'TERMINÉ · Nov. 2025',
    description: 'Site E-Todo full-stack avec frontend React, backend Node.js et conteneurisation Docker. Premier vrai projet full-stack de l\'année.',
    tags: ['React', 'Node.js', 'Docker', 'Full-Stack', 'API'],
    reflexion: {
      pourquoi: 'Premier projet pour comprendre concrètement le cycle complet d\'une application web.',
      defi: 'Dockeriser un site full-stack : faire dialoguer front, back et services dans des conteneurs séparés.',
      appris: 'Architecture full-stack, gestion des API REST, Docker Compose, communication entre conteneurs.'
    },
    video: 'media/videos/E-LEAF.mp4'
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'Hack & Juice',
    statut: 'TERMINÉ · Déc. 2025',
    description: 'Audit white-hat de l\'OWASP Juice Shop : exploitation contrôlée des failles avec Burp Suite, puis documentation complète des vulnérabilités, risques et contre-mesures.',
    tags: ['Cybersécurité', 'Burp Suite', 'OWASP', 'Python', 'White-Hat'],
    reflexion: {
      pourquoi: 'Comprendre la sécurité web en se mettant dans la peau de l\'attaquant pour mieux protéger en tant que dev.',
      defi: 'Documenter rigoureusement chaque faille trouvée : méthode, impact, remédiation.',
      appris: 'Utilisation de Burp Suite, méthodologie pentest, anticipation des failles dans mes propres projets.'
    },
    lien: null
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'ExpatConnect (YOWL)',
    statut: 'TERMINÉ · Jan. 2026',
    description: 'Conception complète d\'un MVP : idéation, étude de marché, personas, wireframes Balsamiq, prototype Figma puis MVP fonctionnel en Tailwind.',
    tags: ['Figma', 'Balsamiq', 'Tailwind', 'UX', 'MVP', 'Design Thinking'],
    reflexion: {
      pourquoi: 'Vivre le cycle produit complet, de l\'idée au MVP, comme un vrai chef de projet / product designer.',
      defi: 'Passer de l\'abstrait (besoin utilisateur) au concret (interface fonctionnelle) sans perdre la cohérence en route.',
      appris: 'Wireframing, prototypage Figma, Tailwind en production, importance des retours utilisateurs.'
    },
    video: 'media/videos/expatconnect.mp4'
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'Détritout (Hackathon)',
    statut: 'TERMINÉ · Jan. 2026',
    description: 'Application interactive pour l\'association The Shifters permettant aux citoyens de signaler les déchets en ville pour optimiser les tournées de ramassage et réduire l\'empreinte carbone.',
    tags: ['Hackathon', 'Tailwind', 'Leaflet', 'API Overpass', 'OpenStreetMap'],
    reflexion: {
      pourquoi: 'Mettre la tech au service d\'un enjeu écologique concret, dans le format intense d\'un hackathon.',
      defi: 'Intégrer une carte interactive (Leaflet + Overpass) et gérer la dimension juridique liée aux signalements citoyens.',
      appris: 'Cartographie web, consommation d\'API géospatiales, travail en équipe sous contrainte temporelle forte.'
    },
    video: 'media/videos/detritout.mp4'
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'ChogokinPredict (Tardis)',
    statut: 'TERMINÉ · Fév. 2026',
    description: 'Modèle d\'IA prédisant les retards des trains SNCF : nettoyage des données, entraînement scikit-learn, visualisation seaborn, déploiement Streamlit.',
    tags: ['Python', 'scikit-learn', 'pandas', 'seaborn', 'Streamlit', 'IA'],
    reflexion: {
      pourquoi: 'Apprendre le ML appliqué sur un dataset réel et bruité, pas un dataset jouet.',
      defi: 'Pousser la précision du modèle aussi loin que possible : feature engineering, choix d\'algo, tuning.',
      appris: 'Pipeline ML complet (clean → train → evaluate → deploy), Streamlit pour exposer un modèle, lecture critique des métriques.'
    },
    lien: null
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'Alice in Wonderland (NLP)',
    statut: 'TERMINÉ · Mars 2026',
    description: 'Scraping d\'une librairie externe puis pipeline NLP complet : tokenisation, vectorisation, résumé automatique et comparaison de l\'œuvre avec des titres proches.',
    tags: ['Python', 'NLP', 'scikit-learn', 'Scraping'],
    reflexion: {
      pourquoi: 'Découvrir le traitement automatique du langage et toucher à des techniques concrètes (résumé, similarité).',
      defi: 'Produire un résumé satisfaisant : la qualité dépend de chaque étape de la chaîne NLP.',
      appris: 'Pipeline NLP complet, scraping propre, métriques de similarité textuelle.'
    },
    lien: null
  },
  {
    categorie: 'EPITECH',
    iconeStatut: 'bx-check-circle',
    nom: 'Athén.ai (ELIZA)',
    statut: 'TERMINÉ · Avril 2026',
    description: 'Chatbot répondant à un besoin commercial réel, conçu de A à Z : idéation, prompt engineering, intégration LLM via Ollama, et stratégie marketing.',
    tags: ['Ollama', 'LLM', 'Chatbot', 'API', 'Marketing'],
    reflexion: {
      pourquoi: 'Mêler tech (LLM) et stratégie produit/marketing pour livrer un chatbot avec une vraie raison d\'être.',
      defi: 'Croiser plusieurs API et faire en sorte que le bot comprenne les intentions, pas juste les mots.',
      appris: 'Intégration Ollama, prompt engineering, conception de chatbot orienté usage, croisement d\'API.'
    },
    lien: null
  },
];

// SVG des drapeaux pour la section Langues
const DRAPEAUX = {
  fr:  `<svg viewBox="0 0 30 20" width="32" height="22"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ED2939"/></svg>`,
  ru:  `<svg viewBox="0 0 30 20" width="32" height="22"><rect width="30" height="7" fill="#fff"/><rect y="7" width="30" height="7" fill="#0039A6"/><rect y="14" width="30" height="6" fill="#D52B1E"/></svg>`,
  en:  `<svg viewBox="0 0 60 30" width="32" height="16"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V30 M0,15 H60" stroke="#C8102E" stroke-width="6"/></svg>`,
  de:  `<svg viewBox="0 0 30 20" width="32" height="22"><rect width="30" height="7" fill="#000"/><rect y="7" width="30" height="7" fill="#DD0000"/><rect y="14" width="30" height="6" fill="#FFCE00"/></svg>`,
  lsf: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#00e5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
};


// ⬦ ── ETOILES (décoration de l'écran titre) ── ⬦
(function creerEtoiles() {
  const conteneur = document.getElementById('conteneur-etoiles');
  for (let i = 0; i < 70; i++) {
    const etoile = document.createElement('div');
    etoile.className = 'etoile';
    etoile.style.cssText =
      `left:${Math.random() * 100}%;` +
      `top:${Math.random() * 55}%;` +
      `--d:${2 + Math.random() * 4}s;` +
      `--dl:${Math.random() * 3}s;` +
      `opacity:${Math.random() * 0.4}`;
    conteneur.appendChild(etoile);
  }
})();


// ⬦ ── PARALLAXE (effet de profondeur avec la souris) ── ⬦
(function initParallaxe() {
  const chambre  = document.getElementById('chambre');
  const calques  = Array.from(document.querySelectorAll('.calque-parallaxe'));

  let sourisX = 0, sourisY = 0;
  let cibleX  = 0, cibleY  = 0;

  const centreX = () => window.innerWidth  / 2;
  const centreY = () => window.innerHeight / 2;

  chambre.addEventListener('mousemove', e => {
    sourisX = (e.clientX - centreX()) / centreX();
    sourisY = (e.clientY - centreY()) / centreY();
  });

  (function boucle() {
    cibleX += (sourisX - cibleX) * 0.06;
    cibleY += (sourisY - cibleY) * 0.06;

    calques.forEach(calque => {
      const profondeur = parseFloat(calque.dataset.profondeur || 0.05);
      const dx = -cibleX * profondeur * 100;
      const dy = -cibleY * profondeur * 50;
      calque.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    requestAnimationFrame(boucle);
  })();
})();


// ⬦ ── SEQUENCE DE BOOT (animation au démarrage) ── ⬦
const LIGNES_BOOT = [
  'BIOS v3.14 ............. OK',
  'CPU: CREATIVE_CORE ...... OK',
  'RAM: 8192K .............. OK',
  'GPU: PIXEL_CHIP ......... OK',
  'LOADING ASSETS ..........',
  '████████████ 100%',
  'ALL SYSTEMS READY.',
];

function lancerBoot() {
  const zoneBoot   = document.getElementById('zone-boot');
  const ecranDemarrage = document.getElementById('ecran-demarrage');

  document.getElementById('lueur-moniteur').classList.add('allume');

  let index = 0;

  function ajouterLigne() {
    if (index < LIGNES_BOOT.length) {
      const ligne = document.createElement('div');
      ligne.className = 'ligne-boot';
      ligne.textContent = LIGNES_BOOT[index];
      ligne.style.animationDelay = (index * 0.08) + 's';
      zoneBoot.appendChild(ligne);
      index++;
      setTimeout(ajouterLigne, 210);
    } else {
      setTimeout(() => {
        zoneBoot.style.transition = 'opacity .3s';
        zoneBoot.style.opacity = '0';
        setTimeout(() => {
          zoneBoot.style.display = 'none';
          ecranDemarrage.classList.add('visible');
          activerDemarrage();
        }, 320);
      }, 500);
    }
  }

  ajouterLigne();
}

function activerDemarrage() {
  const moniteur = document.getElementById('moniteur');

  // Le démarrage peut être déclenché soit par un clic sur le moniteur,
  // soit par une touche du clavier. Dès que l'un est utilisé, on retire
  // l'autre — sinon le listener keydown resté actif déclenche allerAuMenu()
  // au premier caractère tapé dans le formulaire de contact, ce qui fait
  // réapparaître le menu par-dessus la page courante.
  const declencher = () => {
    moniteur.removeEventListener('click',   declencher);
    document.removeEventListener('keydown', declencher);
    allerAuMenu();
  };

  moniteur.addEventListener('click',   declencher);
  document.addEventListener('keydown', declencher);
}


// ⬦ ── TRANSITIONS ENTRE ECRANS ── ⬦
function flash(callback) {
  const flashEl = document.getElementById('flash');
  flashEl.classList.add('on');
  setTimeout(() => {
    flashEl.classList.remove('on');
    if (callback) callback();
  }, 100);
}

function allerAuMenu() {
  flash(() => {
    document.getElementById('ecran-titre').classList.add('cache');
    document.getElementById('ecran-menu').classList.remove('cache');
    animerScore();
  });
}

function animerScore() {
  const affichage = document.getElementById('affichage-score');
  let compteur = 0;
  const cible  = 14800;
  (function etape() {
    compteur = Math.min(compteur + 380, cible);
    affichage.textContent = String(compteur).padStart(5, '0');
    if (compteur < cible) requestAnimationFrame(etape);
  })();
}


// ⬦ ── NAVIGATION AU CLAVIER DANS LE MENU ── ⬦
const cartesMenu = Array.from(document.querySelectorAll('.carte-niveau'));
let indexFocus   = 0;

cartesMenu.forEach(carte => {
  carte.addEventListener('click', () => ouvrirNiveau(parseInt(carte.dataset.niveau)));
});

document.addEventListener('keydown', e => {
  // Ne rien faire si on n'est pas sur l'écran menu
  if (document.getElementById('ecran-menu').classList.contains('cache')) return;

  // Ne pas intercepter quand on tape dans un champ (sécurité supplémentaire)
  const cible = e.target;
  if (cible && (cible.tagName === 'INPUT' || cible.tagName === 'TEXTAREA')) return;

  if (['ArrowRight', 'ArrowDown'].includes(e.key)) {
    indexFocus = (indexFocus + 1) % cartesMenu.length;
    mettreAJourFocus();
  } else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) {
    indexFocus = (indexFocus - 1 + cartesMenu.length) % cartesMenu.length;
    mettreAJourFocus();
  } else if (e.key === 'Enter') {
    cartesMenu[indexFocus].click();
  }
});

function mettreAJourFocus() {
  cartesMenu.forEach((carte, i) => {
    carte.style.outline = i === indexFocus ? '2px solid #fff' : '';
  });
}


// ⬦ ── OUVERTURE / FERMETURE DES NIVEAUX ── ⬦
document.getElementById('bouton-retour').addEventListener('click', () => {
  flash(() => {
    document.getElementById('ecran-contenu').classList.add('cache');
    document.getElementById('ecran-menu').classList.remove('cache');
    cacherTousLesNiveaux();
  });
});

function cacherTousLesNiveaux() {
  [1, 2, 3, 4, 5, 6].forEach(n => {
    const page = document.getElementById('page-' + n);
    page.style.display = 'none';
    page.innerHTML = '';
  });
}

// Infos de chaque niveau (titre affiché dans la barre, couleur, fonction d'init)
const INFOS_NIVEAUX = {
  1: { titre: 'LVL 01', numero: '01 / 06', couleur: 'var(--cyan)',   init: initPageApropos   },
  2: { titre: 'LVL 02', numero: '02 / 06', couleur: 'var(--jaune)',  init: initPageFormation },
  3: { titre: 'LVL 03', numero: '03 / 06', couleur: 'var(--rose)',   init: initPageExperiences },
  4: { titre: 'LVL 04', numero: '04 / 06', couleur: 'var(--vert)',   init: initPageCompetences },
  5: { titre: 'LVL 05', numero: '05 / 06', couleur: 'var(--violet)', init: initPageInterets  },
  6: { titre: 'BONUS',  numero: '* / 06',  couleur: 'var(--orange)', init: initPageContact   },
};

function ouvrirNiveau(numero) {
  const infos = INFOS_NIVEAUX[numero];
  flash(() => {
    document.getElementById('ecran-menu').classList.add('cache');
    cacherTousLesNiveaux();
    document.getElementById('ecran-contenu').classList.remove('cache');

    document.getElementById('titre-barre').textContent  = infos.titre;
    document.getElementById('numero-barre').textContent = infos.numero;

    // Change la couleur active (utilisée par le CSS pour les bordures, etc.)
    document.documentElement.style.setProperty('--couleur-active', infos.couleur);

    const page = document.getElementById('page-' + numero);
    page.style.display = 'flex';
    infos.init(page);
  });
}


// ⬦ ── TYPEWRITER (effet machine à écrire) ── ⬦
let timerTypewriter = null;

function typewriter(element, texte, vitesse, callback) {
  if (timerTypewriter !== null) {
    clearTimeout(timerTypewriter);
    timerTypewriter = null;
  }
  element.textContent = '';
  let i = 0;
  function ecrire() {
    if (i < texte.length) {
      element.textContent += texte[i++];
      timerTypewriter = setTimeout(ecrire, vitesse);
    } else {
      timerTypewriter = null;
      if (callback) callback();
    }
  }
  ecrire();
}


// ⬦ ── PAGE 1 — A PROPOS ── ⬦
function initPageApropos(page) {
  page.style.padding  = '0';
  page.style.gap      = '0';
  page.style.overflow = 'hidden';

  // Sprite pixel du personnage
  const spriteHTML = `
    <svg width="64" height="80" viewBox="0 0 12 16" style="image-rendering:pixelated">
      <rect x="3" y="0"  width="6" height="6"  fill="#4422aa"/>
      <rect x="4" y="1"  width="2" height="2"  fill="#00e5ff"/>
      <rect x="7" y="1"  width="2" height="2"  fill="#00e5ff"/>
      <rect x="4" y="4"  width="5" height="1"  fill="#ff2d78"/>
      <rect x="2" y="6"  width="8" height="6"  fill="#5533cc"/>
      <rect x="0" y="7"  width="2" height="4"  fill="#5533cc"/>
      <rect x="10" y="7" width="2" height="4"  fill="#5533cc"/>
      <rect x="3" y="12" width="3" height="4"  fill="#4422aa"/>
      <rect x="7" y="12" width="3" height="4"  fill="#4422aa"/>
      <rect x="2" y="15" width="3" height="1"  fill="#2a1888"/>
      <rect x="7" y="15" width="3" height="1"  fill="#2a1888"/>
    </svg>`;

  // Points de progression (un par message)
  const pointsHTML = MESSAGES_DIALOGUE
    .map((_, i) => `<div class="point" id="point-${i}"></div>`)
    .join('');

  page.innerHTML = `
    <div class="apropos-fond"><div class="apropos-grille"></div></div>

    <div class="apropos-interieur">

      <div class="infos-flottantes">
        <div class="badge-info"><i class='bx bx-map-pin'></i> <span>Jarville-la-Malgrange, FR</span></div>
        <div class="badge-info"><i class='bx bx-cake'></i>    <span>22 ans</span></div>
        <div class="badge-info"><i class='bx bx-laptop'></i>  <span>Epitech Nancy 2025-2028</span></div>
        <div class="badge-info"><i class='bx bx-bulb'></i>    <span>Dev Web, Full-Stack, IA, Cybersécurité, Business & Tech</span></div>
      </div>

      <div class="sprite-perso">${spriteHTML}</div>

      <div class="boite-dialogue" id="boite-dialogue">
        <div class="dialogue-personnage">
          <div class="portrait-personnage" id="portrait"></div>
          <span id="nom-dialogue">VICTOR GOLDAS</span>
        </div>
        <div class="texte-dialogue" id="texte-dialogue">
          <span class="curseur"></span>
        </div>
        <div class="invite-suite" id="invite-suite" style="display:none">
          &#9660; CLIQUER POUR CONTINUER
        </div>
        <div class="points-progression">${pointsHTML}</div>
      </div>

      <div class="liens-sociaux" id="liens-sociaux" style="display:none">
        <a class="lien-social" href="mailto:victor.goldas@epitech.eu">
          <i class='bx bx-envelope'></i> victor.goldas@epitech.eu
        </a>
        <a class="lien-social" href="tel:+33**********">
          <i class='bx bx-phone'></i> +33 * ** ** ** **
        </a>
        <a class="lien-social" href="https://github.com/goldasvictor-epi" target="_blank">
          <i class='bx bxl-github'></i> GitHub
        </a>
        <a class="lien-social" href="https://www.linkedin.com/in/victor-goldas-616b633b6/" target="_blank">
          <i class='bx bxl-linkedin'></i> LinkedIn
        </a>
      </div>

    </div>`;

  let messageActuel = 0;
  let enTrainDEcrire = false;

  function afficherMessage(index) {
    if (index >= MESSAGES_DIALOGUE.length) {
      document.getElementById('boite-dialogue').style.borderColor = 'var(--vert)';
      document.getElementById('texte-dialogue').innerHTML = '<span style="color:var(--vert)">PROFIL CHARGÉ</span>';
      document.getElementById('invite-suite').style.display = 'none';
      document.getElementById('liens-sociaux').style.display = 'flex';
      document.querySelectorAll('.point').forEach(p => p.classList.remove('actif'));
      return;
    }

    const msg = MESSAGES_DIALOGUE[index];
    document.getElementById('portrait').innerHTML    = msg.icone;
    document.getElementById('nom-dialogue').textContent = msg.personnage;

    // Mettre à jour le point actif
    document.querySelectorAll('.point').forEach((p, j) => {
      p.classList.toggle('actif', j === index);
    });

    const zoneTexte = document.getElementById('texte-dialogue');
    zoneTexte.innerHTML = '';
    document.getElementById('invite-suite').style.display = 'none';
    enTrainDEcrire = true;

    typewriter(zoneTexte, msg.texte, 22, () => {
      enTrainDEcrire = false;
      zoneTexte.innerHTML += `<span class="curseur"></span>`;
      document.getElementById('invite-suite').style.display = 'block';
    });
  }

  afficherMessage(0);

  document.getElementById('boite-dialogue').addEventListener('click', () => {
    if (enTrainDEcrire) {
      // Skip : afficher le texte complet immédiatement
      if (timerTypewriter !== null) {
        clearTimeout(timerTypewriter);
        timerTypewriter = null;
      }
      const msg = MESSAGES_DIALOGUE[messageActuel];
      document.getElementById('texte-dialogue').innerHTML =
        msg.texte + `<span class="curseur"></span>`;
      document.getElementById('invite-suite').style.display = 'block';
      enTrainDEcrire = false;
    } else {
      messageActuel++;
      afficherMessage(messageActuel);
    }
  });
}


// ⬦ ── PAGE 2 — FORMATION ── ⬦
function initPageFormation(page) {
  const cartesHTML = DIPLOMES.map((d, i) => `
    <div class="carte-diplome" id="diplome-${i}">
      <div class="carte-interieur">
        <div class="carte-face">
          <i class="bx bx-${d.icone} icone-diplome"></i>
          <div class="nom-diplome">${d.titre}</div>
          <div class="date-diplome">${d.date}</div>
          <div class="info-cliquer">[ CLIQUER POUR RETOURNER ]</div>
        </div>
        <div class="carte-dos">
          <div class="ecole-dos">${d.titre}</div>
          <div class="date-dos">${d.ecole} &middot; ${d.ville} &middot; ${d.date}</div>
          <div class="description-dos">${d.description}</div>
          <div class="tags-dos">${d.tags.map(t => `<span class="tag-diplome">${t}</span>`).join('')}</div>
        </div>
      </div>
    </div>`
  ).join('');

  const certifsHTML = CERTIFICATIONS.map(c => `
    <div class="carte-certif">
      <div class="nom-certif"><i class="bx bx-${c.icone}"></i> ${c.titre}</div>
      <div class="org-certif">${c.organisme}</div>
      <div style="font-size:12px;color:var(--blanc);font-family:monospace;margin-top:8px;line-height:1.8">${c.description}</div>
    </div>`
  ).join('');

  page.innerHTML = `
    <div style="text-align:center;font-size:16px;color:var(--jaune);text-shadow:0 0 10px var(--jaune)">MA FORMATION</div>
    <div class="info-retourner">[ CLIQUER SUR UNE CARTE POUR LA RETOURNER ]</div>
    <div class="grille-cartes">${cartesHTML}</div>
    <div class="section-certifs">
      <div class="titre-certifs">CERTIFICATIONS &amp; FORMATIONS COMPLEMENTAIRES</div>
      <div class="grille-certifs">${certifsHTML}</div>
    </div>`;

  DIPLOMES.forEach((_, i) => {
    document.getElementById('diplome-' + i).addEventListener('click', function () {
      this.classList.toggle('retournee');
    });
  });
}


// ⬦ ── PAGE 3 — EXPERIENCES ── ⬦
function initPageExperiences(page) {
  const missionsHTML = EXPERIENCES.map((e, i) => `
    <div class="mission" id="mission-${i}">
      <div class="mission-entete" onclick="ouvrirMission(${i})">
        <div class="mission-icone"><i class="bx bx-${e.icone}"></i></div>
        <div class="mission-infos">
          <div class="mission-type">${e.type}</div>
          <div class="mission-titre">${e.titre}</div>
          <div class="mission-lieu">${e.lieu}</div>
        </div>
        <div class="mission-date">${e.date}</div>
        <div class="mission-fleche">&#9658;</div>
      </div>
      <div class="mission-corps">
        <div class="mission-corps-interieur">
          <div class="mission-description">${e.description}</div>
          <ul class="mission-liste">
            ${e.taches.map(t => `<li>${t}</li>`).join('')}
          </ul>
          <div class="mission-tags">
            ${e.tags.map(t => `<span class="tag-mission">${t}</span>`).join('')}
          </div>
          <div class="barre-xp">
            <div class="label-xp">XP</div>
            <div class="piste-xp"><div class="remplissage-xp" style="width:${e.xp}%"></div></div>
            <div class="label-xp">${e.xp}/100</div>
          </div>
        </div>
      </div>
    </div>`
  ).join('');

  page.innerHTML = `
    <div style="text-align:center;font-size:16px;color:var(--rose);text-shadow:0 0 10px var(--rose)">MES EXPÉRIENCES</div>
    <div class="info-cliquer-mission">[ CLIQUER SUR UNE MISSION POUR L'OUVRIR ]</div>
    <div class="liste-missions">${missionsHTML}</div>`;
}

window.ouvrirMission = function(i) {
  const el      = document.getElementById('mission-' + i);
  const etaitOuverte = el.classList.contains('ouverte');
  document.querySelectorAll('.mission').forEach(m => m.classList.remove('ouverte'));
  if (!etaitOuverte) el.classList.add('ouverte');
};


// ⬦ ── PAGE 4 — COMPETENCES ── ⬦
function initPageCompetences(page) {
  const categoriesHTML = COMPETENCES.map(cat => {
    const noeudsHTML = cat.noeuds.map(n => `
      <div class="noeud">
        <i class="bx bx-${n.icone} noeud-icone"></i>
        <div class="noeud-nom">${n.nom}</div>
        <div class="bulle-info">${n.bulle}</div>
      </div>`
    ).join('');

    return `
      <div class="categorie-competence">
        <div class="titre-categorie"><i class="bx bx-${cat.icone}"></i> ${cat.titre}</div>
        <div class="liste-noeuds">${noeudsHTML}</div>
      </div>`;
  }).join('');

  const languesHTML = LANGUES.map(l => `
    <div class="carte-langue">
      <div class="entete-langue">
        <div class="drapeau-langue">${DRAPEAUX[l.drapeau]}</div>
        <div class="nom-langue">${l.nom}</div>
      </div>
      <div class="niveau-langue ${l.natif ? 'natif' : ''}">${l.niveau}</div>
      <div class="description-langue">${l.description}</div>
    </div>`
  ).join('');

  page.innerHTML = `
    <div style="text-align:center;font-size:16px;color:var(--vert);text-shadow:0 0 10px var(--vert)">MES COMPÉTENCES</div>
    <div class="info-survol">[ SURVOLER UN NOEUD POUR VOIR LE DÉTAIL ]</div>
    <div class="arbre-competences">${categoriesHTML}</div>
    <div class="categorie-competence" style="max-width:900px;width:100%">
      <div class="titre-categorie"><i class='bx bx-world'></i> LANGUES</div>
      <div class="grille-langues">${languesHTML}</div>
    </div>`;
}


// ⬦ ── PAGE 5 — INTERETS ── ⬦
function initPageInterets(page) {
  const interetsHTML = INTERETS.map((item, i) => `
    <div class="carte-interet" id="interet-${i}" onclick="ouvrirInteret(${i})">
      <div class="entete-interet">
        <i class="bx bx-${item.icone} icone-interet"></i>
        <div class="titre-interet">${item.titre}</div>
        <div class="fleche-interet">&#9658;</div>
      </div>
      <div class="corps-interet">
        <div class="texte-interet">
          ${item.description}
          <div class="tags-interet">
            ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>`
  ).join('');

  // Helper : rend une carte projet avec son bloc réflexion
  const carteProjet = (p, idx) => `
    <div class="carte-projet">
      <div class="projet-nom">${p.nom}</div>
      <div class="projet-statut"><i class="bx bx-${p.iconeStatut}"></i> ${p.statut}</div>
      <div class="projet-desc">${p.description}</div>
      ${p.reflexion ? `
        <div class="projet-reflexion">
          <div class="reflexion-ligne"><span class="reflexion-label">▸ POURQUOI</span> ${p.reflexion.pourquoi}</div>
          <div class="reflexion-ligne"><span class="reflexion-label">▸ DÉFI</span> ${p.reflexion.defi}</div>
          <div class="reflexion-ligne"><span class="reflexion-label">▸ APPRIS</span> ${p.reflexion.appris}</div>
        </div>` : ''}
      <div class="projet-tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="projet-actions">
        ${p.lien
          ? `<a href="${p.lien}" target="_blank" class="projet-lien">
               <i class='bx bx-link-external'></i> VOIR LE PROJET
             </a>`
          : ''
        }
        ${p.video
          ? `<button type="button" class="projet-lien projet-apercu"
                     onclick="ouvrirVideoProjet(${idx})">
               <i class='bx bx-play-circle'></i> APERÇU VIDÉO
             </button>`
          : ''
        }
      </div>
    </div>`;

  const projetsPerso   = PROJETS.filter(p => p.categorie === 'PERSO');
  const projetsEpitech = PROJETS.filter(p => p.categorie === 'EPITECH');
  // On garde l'index global dans PROJETS pour que ouvrirVideoProjet retrouve le bon
  const projetsPersoHTML   = projetsPerso.map(p => carteProjet(p, PROJETS.indexOf(p))).join('');
  const projetsEpitechHTML = projetsEpitech.map(p => carteProjet(p, PROJETS.indexOf(p))).join('');

  page.innerHTML = `
    <div style="text-align:center;font-size:16px;color:var(--violet);text-shadow:0 0 10px var(--violet)">CENTRES D'INTÉRÊTS</div>
    <div class="info-cliquer-interet">[ CLIQUER POUR DÉVELOPPER ]</div>
    <div class="grille-interets">${interetsHTML}</div>

    <div class="section-projets">
      <div class="titre-projets">PROJETS PERSONNELS</div>
      <div class="grille-projets">${projetsPersoHTML}</div>
    </div>

    <div class="section-projets">
      <div class="titre-projets">PROJETS EPITECH</div>
      <div class="grille-projets">${projetsEpitechHTML}</div>
    </div>`;
}

window.ouvrirInteret = function(i) {
  document.getElementById('interet-' + i).classList.toggle('ouverte');
};


// ⬦ ── MODAL VIDÉO PROJET ── ⬦
window.ouvrirVideoProjet = function(idx) {
  const projet  = PROJETS[idx];
  if (!projet || !projet.video) return;

  const modal   = document.getElementById('modal-video');
  const lecteur = document.getElementById('modal-video-lecteur');
  const titre   = document.getElementById('modal-video-titre');

  titre.textContent  = projet.nom;
  lecteur.src        = projet.video;
  modal.classList.remove('cache');

  // Tentative de lecture auto (silencieuse si bloquée par le navigateur)
  lecteur.play().catch(() => {});
};

window.fermerVideoProjet = function() {
  const modal   = document.getElementById('modal-video');
  const lecteur = document.getElementById('modal-video-lecteur');

  lecteur.pause();
  lecteur.removeAttribute('src');
  lecteur.load();
  modal.classList.add('cache');
};

// Listeners pour fermer le modal : clic sur fond, bouton fermer, touche Echap
(function initModalVideo() {
  document.getElementById('modal-video-fond').addEventListener('click', fermerVideoProjet);
  document.getElementById('modal-video-fermer').addEventListener('click', fermerVideoProjet);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('modal-video').classList.contains('cache')) {
      fermerVideoProjet();
    }
  });
})();


// ⬦ ── PAGE 6 — CONTACT ── ⬦
function initPageContact(page) {
  page.innerHTML = `
    <div style="text-align:center;font-size:16px;color:var(--orange);text-shadow:0 0 10px var(--orange)">CONTACT</div>

    <div class="grille-contact">

      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="bloc-contact" style="border-color:var(--orange)">
          <div class="titre-bloc"><i class='bx bx-broadcast'></i> INFORMATIONS</div>
          <div class="ligne-contact">
            <div class="icone-contact"><i class='bx bx-envelope'></i></div>
            <span>victor.goldas@epitech.eu</span>
          </div>
          <div class="ligne-contact">
            <div class="icone-contact"><i class='bx bx-phone'></i></div>
            <span>+33 * ** ** ** **</span>
          </div>
          <div class="ligne-contact">
            <div class="icone-contact"><i class='bx bxl-github'></i></div>
            <span>
              <a href="https://github.com/goldasvictor-epi" target="_blank"
                 style="color:var(--blanc);text-decoration:none">goldasvictor-epi</a>
            </span>
          </div>
          <div class="ligne-contact">
            <div class="icone-contact"><i class='bx bxl-linkedin'></i></div>
            <span>
              <a href="https://www.linkedin.com/in/victor-goldas-616b633b6/" target="_blank"
                 style="color:var(--blanc);text-decoration:none">victor-goldas</a>
            </span>
          </div>
          <div class="ligne-contact">
            <div class="icone-contact"><i class='bx bx-map-pin'></i></div>
            <span>Jarville-la-Malgrange, France</span>
          </div>
        </div>

        <div class="bloc-contact" style="text-align:center;border-color:var(--orange)">
          <div style="font-size:16px;color:var(--orange);text-shadow:0 0 12px var(--orange)">OPEN TO WORK</div>
          <div style="font-size:12px;color:var(--gris);margin-top:8px">Étudiant Epitech &middot; Recherche de Stage</div>
          <a href="CV_Victor_Goldas.pdf" download class="bouton-mail" style="margin-top:14px">
            <i class='bx bx-download'></i> TÉLÉCHARGER MON CV
          </a>
        </div>
      </div>

      <div class="bloc-contact" style="border-color:var(--orange);display:flex;flex-direction:column;gap:14px">
        <div class="titre-bloc" style="margin-bottom:0"><i class='bx bx-message-square-dots'></i> ENVOYER UN MESSAGE</div>
        <div style="font-size:10px;color:var(--gris);font-family:'Courier New',monospace;line-height:1.8">
          Remplis le formulaire, le bouton ouvre ton client mail avec le message déjà prêt.
        </div>

        <input type="text"  id="contact-nom"    placeholder="Ton nom"
               class="champ-contact"/>
        <input type="email" id="contact-email"  placeholder="Ton email"
               class="champ-contact"/>
        <input type="text"  id="contact-sujet"  placeholder="Sujet"
               class="champ-contact"/>
        <textarea id="contact-message" rows="5" placeholder="Ton message..."
               class="champ-contact"></textarea>

        <button type="button" onclick="envoyerMail()" class="bouton-mail">
          <i class='bx bx-envelope'></i> ENVOYER LE MAIL
        </button>
      </div>

    </div>`;
}

window.envoyerMail = function() {
  const nom     = document.getElementById('contact-nom').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const sujet   = document.getElementById('contact-sujet').value.trim();
  const message = document.getElementById('contact-message').value.trim();

  if (!nom || !email || !message) {
    alert('Merci de remplir au moins ton nom, ton email et ton message.');
    return;
  }

  const sujetFinal = sujet ? sujet : 'Contact depuis le portfolio';
  const corps = `Nom : ${nom}\nEmail : ${email}\n\n${message}`;

  const url = 'mailto:victor.goldas@epitech.eu'
            + '?subject=' + encodeURIComponent(sujetFinal)
            + '&body='    + encodeURIComponent(corps);

  window.location.href = url;
};


// ⬦ ── LANCEMENT ── ⬦
setTimeout(lancerBoot, 500);