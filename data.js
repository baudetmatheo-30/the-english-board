/* ============================================================
   THE ENGLISH BOARD — le contenu du site
   C'est le SEUL fichier à modifier pour ajouter tes cours.

   Types de ressources possibles :
     { type: "document", titre: "...", fichier: "documents/mon-fichier.pdf" }   (PDF, page HTML)
     { type: "image",    titre: "...", fichier: "documents/mon-image.jpg" }
     { type: "video",    titre: "...", youtube: "6awYQud4bEo" }   (le code après "v=" dans le lien YouTube)
     { type: "lien",     titre: "...", url: "https://..." }        (s'ouvre dans un nouvel onglet)

   Pour ajouter un document : dépose le fichier dans le dossier "documents",
   puis ajoute une ligne dans la bonne séance ci-dessous.
   ============================================================ */

window.BOARD = {
  classes: [
    {
      id: "6e",
      nom: "6e",
      couleur: "#1d4ed8",
      sequences: [
        {
          titre: "Séquence 1 : Hello, nice to meet you!",
          seances: [
            {
              id: "6e-s1-1",
              titre: "Séance 1 : Greetings",
              objectif: "Se présenter et saluer. Mise en place du rituel du menu.",
              ressources: [
                { type: "document", titre: "Menu de la séance (rituel)", fichier: "documents/menu-6e-s1.html" },
                { type: "document", titre: "Cartes de structures : the weather", fichier: "documents/weather-cards.html" },
                { type: "video", titre: "Vidéo d'exemple (à remplacer par ta vidéo)", youtube: "6awYQud4bEo" },
                { type: "lien", titre: "Webcams du monde (rituel météo)", url: "https://www.earthcam.com/" }
              ]
            },
            {
              id: "6e-s1-2",
              titre: "Séance 2 : My family",
              objectif: "Présenter sa famille. Rebrassage des salutations.",
              ressources: [
                { type: "document", titre: "Menu de la séance (rituel)", fichier: "documents/menu-6e-s1.html" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "2nde",
      nom: "2nde",
      couleur: "#c2185b",
      sequences: [
        {
          titre: "Séquence 1 : Breaking news",
          seances: [
            {
              id: "2nde-s1-1",
              titre: "Séance 1 : Surprising news",
              objectif: "Rituel de l'événement surprenant dans un pays anglophone.",
              ressources: [
                { type: "document", titre: "Consigne du rituel « Surprising news »", fichier: "documents/surprising-news.html" },
                { type: "lien", titre: "BBC Newsround", url: "https://www.bbc.co.uk/newsround" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
