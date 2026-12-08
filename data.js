/* ============================================================
   THE ENGLISH BOARD — le contenu du site
   C'est le SEUL fichier à modifier pour ajouter tes cours
   (ou demande simplement à Claude de le faire).

   Organisation : classe → axe du programme → séquence → séance → ressources

   Types de ressources :
     { type: "document", titre: "...", fichier: "documents/mon-fichier.pdf" }
     { type: "image",    titre: "...", fichier: "documents/mon-image.jpg" }
     { type: "video",    titre: "...", youtube: "6awYQud4bEo" }  (code après "v=" dans le lien)
     { type: "lien",     titre: "...", url: "https://..." }

   Photos : dépose tes photos dans le dossier "photos" avec le nom
   indiqué par "photo" (ex. photos/4e.jpg). Sans photo, une illustration s'affiche.

   Programmes : BO n°22 du 29 mai 2025 (collège et lycée, tronc commun).
   ============================================================ */

window.BOARD = {
  photoAccueil: "photos/accueil.jpg",
  legendeAccueil: "Connemara, Irlande (photo perso)",
  groupes: [
    { id: "college", titre: "Collège", texte: "Programmes de langues vivantes 2025, de la 6e à la 3e." },
    { id: "lycee", titre: "Lycée", texte: "Tronc commun, nouveaux programmes 2025." },
    { id: "specialites", titre: "Spécialités", texte: "LLCER anglais et Anglais, monde contemporain." }
  ],
  classes: [
    /* ---------------- COLLÈGE ---------------- */
    {
      id: "6e", nom: "6e", groupe: "college", sousTitre: "Cycle 3", decor: "village", couleur: "#2f7d4f",
      photo: "photos/6e.jpg", programme: "Nouveau programme depuis la rentrée 2025",
      axes: [
        { titre: "Personnes et personnages", sequences: [
          { titre: "Hello, nice to meet you!", seances: [
            { id: "6e-s1-1", titre: "Séance 1 : Greetings", objectif: "Se présenter et saluer. Mise en place du rituel du menu.", ressources: [
              { type: "document", titre: "Menu de la séance (rituel)", fichier: "documents/menu-6e-s1.html" },
              { type: "document", titre: "Cartes de structures : the weather", fichier: "documents/weather-cards.html" },
              { type: "video", titre: "Vidéo d'exemple (à remplacer par ta vidéo)", youtube: "6awYQud4bEo" },
              { type: "lien", titre: "Webcams du monde (rituel météo)", url: "https://www.earthcam.com/" }
            ]},
            { id: "6e-s1-2", titre: "Séance 2 : My family", objectif: "Présenter sa famille. Rebrassage des salutations.", ressources: [
              { type: "document", titre: "Menu de la séance (rituel)", fichier: "documents/menu-6e-s1.html" }
            ]}
          ]}
        ]},
        { titre: "Le quotidien : vivre, jouer, apprendre", sequences: [] },
        { titre: "Pays et paysages", sequences: [] },
        { titre: "Imaginaire, contes et légendes", sequences: [] },
        { titre: "Arts et expression des sentiments", sequences: [] }
      ]
    },
    {
      id: "5e", nom: "5e", groupe: "college", sousTitre: "Cycle 4", decor: "london", couleur: "#b3261e",
      photo: "photos/5e.jpg", programme: "Nouveau programme depuis la rentrée 2026",
      axes: [
        { titre: "Portrait, autoportrait", sequences: [] },
        { titre: "Le quotidien : lieux, rythmes, saisons", sequences: [] },
        { titre: "Le réel et l'imaginaire", sequences: [] },
        { titre: "École et loisirs", sequences: [] },
        { titre: "Des langues, des lieux, des histoires", sequences: [] },
        { titre: "Le Royaume-Uni", sequences: [] }
      ]
    },
    {
      id: "4e", nom: "4e", groupe: "college", sousTitre: "Cycle 4", decor: "ireland", couleur: "#1f7a5a",
      photo: "photos/4e.jpg", programme: "Nouveau programme à la rentrée 2027",
      /* Galerie : tes photos d'Irlande, projetables en classe. Corrige les légendes si besoin. */
      galerieTitre: "L'Irlande en photos",
      galerie: [
        { fichier: "photos/irlande/17.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/16.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/14.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/07.jpg", legende: "Kylemore Abbey, Connemara" },
        { fichier: "photos/irlande/03.jpg", legende: "Connemara" },
        { fichier: "photos/irlande/04.jpg", legende: "Diamond Hill, Connemara National Park" },
        { fichier: "photos/irlande/02.jpg", legende: "Hiking in Connemara National Park" },
        { fichier: "photos/irlande/09.jpg", legende: "Looking over the Connemara mountains" },
        { fichier: "photos/irlande/01.jpg", legende: "Connemara ponies" },
        { fichier: "photos/irlande/05.jpg", legende: "A sheep in Connemara" },
        { fichier: "photos/irlande/06.jpg", legende: "Rhododendron" },
        { fichier: "photos/irlande/08.jpg", legende: "Boats in a harbour" },
        { fichier: "photos/irlande/12.jpg", legende: "Sunset over Galway Bay" },
        { fichier: "photos/irlande/13.jpg", legende: "Mutton Light Famine Memorial, Galway" },
        { fichier: "photos/irlande/19.jpg", legende: "Menlo Castle, Galway" },
        { fichier: "photos/irlande/20.jpg", legende: "An old stone ruin" },
        { fichier: "photos/irlande/18.jpg", legende: "The Campanile, Trinity College Dublin" },
        { fichier: "photos/irlande/10.jpg", legende: "Glasnevin Cemetery, Dublin" },
        { fichier: "photos/irlande/11.jpg", legende: "National Botanic Gardens, Dublin" },
        { fichier: "photos/irlande/15.jpg", legende: "A small memorial by the path" }
      ],
      axes: [
        { titre: "Sport et société", sequences: [] },
        { titre: "Voyages et explorations", sequences: [] },
        { titre: "Villes, villages, quartiers", sequences: [] },
        { titre: "Inventer, innover, créer", sequences: [] },
        { titre: "Langages et messages artistiques", sequences: [] },
        { titre: "L'Irlande", sequences: [] }
      ]
    },
    {
      id: "3e", nom: "3e", groupe: "college", sousTitre: "Cycle 4", decor: "usa", couleur: "#1d4fa8",
      photo: "photos/3e.jpg", programme: "Nouveau programme à la rentrée 2028",
      axes: [
        { titre: "À la rencontre de l'autre", sequences: [] },
        { titre: "Travailler hier, aujourd'hui, demain", sequences: [] },
        { titre: "Voyages et migrations", sequences: [] },
        { titre: "Langages et médias", sequences: [] },
        { titre: "Formes de l'engagement", sequences: [] },
        { titre: "Les États-Unis", sequences: [] }
      ]
    },

    /* ---------------- LYCÉE ---------------- */
    {
      id: "2nde", nom: "2nde", groupe: "lycee", sousTitre: "Seconde", decor: "sydney", couleur: "#c2571a",
      photo: "photos/2nde.jpg", programme: "Nouveau programme depuis la rentrée 2025",
      axes: [
        { titre: "Représentation de soi et rapport à autrui", sequences: [] },
        { titre: "Vivre entre générations", sequences: [] },
        { titre: "Le passé dans le présent", sequences: [] },
        { titre: "Défis et transitions", sequences: [
          { titre: "Breaking news", seances: [
            { id: "2nde-s1-1", titre: "Séance 1 : Surprising news", objectif: "Rituel de l'événement surprenant dans un pays anglophone.", ressources: [
              { type: "document", titre: "Consigne du rituel « Surprising news »", fichier: "documents/surprising-news.html" },
              { type: "lien", titre: "BBC Newsround", url: "https://www.bbc.co.uk/newsround" }
            ]}
          ]}
        ]},
        { titre: "Créer et recréer", sequences: [] },
        { titre: "Les pays du Commonwealth : héritages, unité, diversité", sequences: [] }
      ]
    },
    {
      id: "1re", nom: "1re", groupe: "lycee", sousTitre: "Première", decor: "canada", couleur: "#0f6e7a",
      photo: "photos/1re.jpg", programme: "Nouveau programme depuis la rentrée 2026",
      axes: [
        { titre: "Identités et échanges", sequences: [] },
        { titre: "Diversité et inclusion", sequences: [] },
        { titre: "Art et pouvoir", sequences: [] },
        { titre: "Innovations scientifiques et responsabilité", sequences: [] },
        { titre: "L'être humain et la nature", sequences: [] },
        { titre: "Les aires anglophones américaines", sequences: [] }
      ]
    },
    {
      id: "tle", nom: "Tle", groupe: "lycee", sousTitre: "Terminale", decor: "scotland", couleur: "#5b3f9a",
      photo: "photos/tle.jpg", programme: "Nouveau programme depuis la rentrée 2026",
      axes: [
        { titre: "Espace privé et espace public", sequences: [] },
        { titre: "Territoire et mémoire", sequences: [] },
        { titre: "Fictions et réalités", sequences: [] },
        { titre: "Enjeux et formes de la communication", sequences: [] },
        { titre: "Citoyenneté et mondes virtuels", sequences: [] },
        { titre: "Le Royaume-Uni et ses nations", sequences: [] }
      ]
    },

    /* ---------------- SPÉCIALITÉS ---------------- */
    {
      id: "llcer-1re", nom: "LLCER 1re", groupe: "specialites", sousTitre: "Langues, littératures et cultures étrangères", decor: "library", couleur: "#8a2c4f",
      photo: "photos/llcer-1re.jpg", programme: "Thématiques du programme de spécialité", motAxe: "Thématique",
      axes: [
        { titre: "Imaginaires", sequences: [] },
        { titre: "Rencontres", sequences: [] }
      ]
    },
    {
      id: "llcer-tle", nom: "LLCER Tle", groupe: "specialites", sousTitre: "Langues, littératures et cultures étrangères", decor: "ireland", couleur: "#6d2a8a",
      photo: "photos/llcer-tle.jpg", photoPos: "center 70%", programme: "Thématiques du programme de spécialité", motAxe: "Thématique",
      axes: [
        { titre: "Arts et débats d'idées", sequences: [] },
        { titre: "Expression et construction de soi", sequences: [] },
        { titre: "Voyages, territoires, frontières", sequences: [] }
      ]
    },
    {
      id: "amc-1re", nom: "AMC 1re", groupe: "specialites", sousTitre: "Anglais, monde contemporain", decor: "usa", couleur: "#20507a",
      photo: "photos/amc-1re.jpg", programme: "Thématiques du programme de spécialité", motAxe: "Thématique",
      axes: [
        { titre: "Savoirs, création, innovation", sequences: [] },
        { titre: "Représentations", sequences: [] }
      ]
    },
    {
      id: "amc-tle", nom: "AMC Tle", groupe: "specialites", sousTitre: "Anglais, monde contemporain", decor: "london", couleur: "#9c3d1c",
      photo: "photos/amc-tle.jpg", programme: "Thématiques du programme de spécialité", motAxe: "Thématique",
      axes: [
        { titre: "Faire société", sequences: [] },
        { titre: "Environnements en mutation", sequences: [] },
        { titre: "Relation au monde", sequences: [] }
      ]
    }
  ]
};
