/* ============================================================
   THE ENGLISH BOARD — contenu du site

   Organisation : classe → axe du programme → séquence → séance → ressources

   Types de ressources :
     { type: "document", titre: "...", fichier: "documents/mon-fichier.pdf" }
     { type: "image",    titre: "...", fichier: "documents/mon-image.jpg" }
     { type: "video",    titre: "...", youtube: "6awYQud4bEo" }  (code après "v=" dans le lien)
     { type: "lien",     titre: "...", url: "https://..." }
   ============================================================ */

window.BOARD = {
  accueil: [
    {
        "url": "photos/accueil.jpg",
        "legende": "Connemara, Ireland · Teacher's Gallery"
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Tower_Bridge%2CLondon_Getting_Opened_2.jpg/1280px-Tower_Bridge%2CLondon_Getting_Opened_2.jpg",
        "legende": "Tower Bridge, England",
        "credit": {
            "auteur": "Mvkulkarni23",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=16088292",
            "titre": "Tower Bridge,London Getting Opened 2"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg/1280px-NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg",
        "legende": "Manhattan, New York, USA",
        "credit": {
            "auteur": "Fred Hsu on en.wikipedia",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=112382958",
            "titre": "NYC Downtown Manhattan Skyline seen from Paulus Hook 2019-12-20 IMG 7347 FRD (cropped)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/1280px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
        "legende": "Sydney, Australia",
        "credit": {
            "auteur": "Benh LIEU SONG (Flickr)",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=82284289",
            "titre": "Sydney Opera House and Harbour Bridge Dusk (2) 2019-06-21"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Piper_at_Eilean_Donan_Castle%2C_Scotland.JPG/1280px-Piper_at_Eilean_Donan_Castle%2C_Scotland.JPG",
        "legende": "Eilean Donan, Scotland",
        "credit": {
            "auteur": "Marshallhenrie",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=44371817",
            "titre": "Piper at Eilean Donan Castle, Scotland"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Moraine_Lake%2C_Canada_%28Unsplash_O1lz53oVK2M%29.jpg/1280px-Moraine_Lake%2C_Canada_%28Unsplash_O1lz53oVK2M%29.jpg",
        "legende": "Moraine Lake, Canada",
        "credit": {
            "auteur": "Redd Angelo reddangelo16",
            "licence": "CC0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=61849922",
            "titre": "Moraine Lake, Canada (Unsplash O1lz53oVK2M)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Big_Ben%2C_Westminster_Abbey%2C_London.jpg/1280px-Big_Ben%2C_Westminster_Abbey%2C_London.jpg",
        "legende": "Big Ben & Westminster Abbey, England",
        "credit": {
            "auteur": "Naturpuur",
            "licence": "CC BY 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=131422485",
            "titre": "Big Ben, Westminster Abbey, London"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/1280px-Taj_Mahal_%28Edited%29.jpeg",
        "legende": "Taj Mahal, India",
        "credit": {
            "auteur": "Yann; edited by Jim Carter",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=36310839",
            "titre": "Taj Mahal (Edited)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/1280px-Milford_Sound_%28New_Zealand%29.JPG",
        "legende": "Milford Sound, New Zealand",
        "credit": {
            "auteur": "Maros M r a z (Maros)",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=996862",
            "titre": "Milford Sound (New Zealand)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/ABSA_Centre_and_Table_Mountain%2C_Cape_Town_%282017%29.jpg/1280px-ABSA_Centre_and_Table_Mountain%2C_Cape_Town_%282017%29.jpg",
        "legende": "Table Mountain, South Africa",
        "credit": {
            "auteur": "Olga Ernst",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=71871427",
            "titre": "ABSA Centre and Table Mountain, Cape Town (2017)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Giants_Causeway_looking_northwards.jpg/1280px-Giants_Causeway_looking_northwards.jpg",
        "legende": "Giant's Causeway, Northern Ireland",
        "credit": {
            "auteur": "Martinvl",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=64878936",
            "titre": "Giants Causeway looking northwards"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Petermann_Ranges_%28AU%29%2C_Uluru-Kata_Tjuta_National_Park%2C_Uluru_--_2019_--_3688.jpg/1280px-Petermann_Ranges_%28AU%29%2C_Uluru-Kata_Tjuta_National_Park%2C_Uluru_--_2019_--_3688.jpg",
        "legende": "Uluru, Australia",
        "credit": {
            "auteur": "Dietmar Rabich",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=84651727",
            "titre": "Petermann Ranges (AU), Uluru-Kata Tjuta National Park, Uluru -- 2019 -- 3688"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Toronto_Skyline_viewed_from_Algonquin_Island_%2816-9_crop%29.jpg/1280px-Toronto_Skyline_viewed_from_Algonquin_Island_%2816-9_crop%29.jpg",
        "legende": "Toronto, Canada",
        "credit": {
            "auteur": "K6ka",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=166883713",
            "titre": "Toronto Skyline viewed from Algonquin Island (16-9 crop)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/1280px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg",
        "legende": "Golden Gate Bridge, USA",
        "credit": {
            "auteur": "Frank Schulenburg",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=60353189",
            "titre": "Golden Gate Bridge as seen from Battery East"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Mount_Kenya_2010.jpg/1280px-Mount_Kenya_2010.jpg",
        "legende": "Mount Kenya, Kenya",
        "credit": {
            "auteur": "Radu Vatcu, uploaded by Utilizator:Radu.vatcu at ro.wikipedia",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=14933087",
            "titre": "Mount Kenya 2010"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sunset_over_Snowdonia%26Padarn_country_park._%2816661612713%29.jpg/1280px-Sunset_over_Snowdonia%26Padarn_country_park._%2816661612713%29.jpg",
        "legende": "Snowdonia, Wales",
        "credit": {
            "auteur": "Hefin Owen from Wales",
            "licence": "CC BY-SA 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=104865982",
            "titre": "Sunset over Snowdonia&Padarn country park. (16661612713)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Aerial_of_Marina_Bay_Singapore_%2835925244794%29.jpg/1280px-Aerial_of_Marina_Bay_Singapore_%2835925244794%29.jpg",
        "legende": "Marina Bay, Singapore",
        "credit": {
            "auteur": "dronepicr",
            "licence": "CC BY 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=61959026",
            "titre": "Aerial of Marina Bay Singapore (35925244794)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Grand_Canyon_Powell_Point_Evening_Light_02_2013.jpg/1280px-Grand_Canyon_Powell_Point_Evening_Light_02_2013.jpg",
        "legende": "Grand Canyon, USA",
        "credit": {
            "auteur": "Tuxyso",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=28512316",
            "titre": "Grand Canyon Powell Point Evening Light 02 2013"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Edinburgh_old_town_dsc06355.jpg/1280px-Edinburgh_old_town_dsc06355.jpg",
        "legende": "Edinburgh, Scotland",
        "credit": {
            "auteur": "David Monniaux",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=228032",
            "titre": "Edinburgh old town dsc06355"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Valletta%2C_Malta_-_2018_%2839570984425%29.jpg/1280px-Valletta%2C_Malta_-_2018_%2839570984425%29.jpg",
        "legende": "Valletta, Malta",
        "credit": {
            "auteur": "Dion Hinchcliffe",
            "licence": "CC BY-SA 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=66777466",
            "titre": "Valletta, Malta - 2018 (39570984425)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/The_Cutty_Sark_-_Greenwich_%2826751847811%29.jpg/1280px-The_Cutty_Sark_-_Greenwich_%2826751847811%29.jpg",
        "legende": "The Cutty Sark, Greenwich, London",
        "credit": {
            "auteur": "Mark from Brighton",
            "licence": "CC BY 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=158662206",
            "titre": "The Cutty Sark - Greenwich (26751847811)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Stonehenge_cloudy_sunset.jpg/1280px-Stonehenge_cloudy_sunset.jpg",
        "legende": "Stonehenge, England",
        "credit": {
            "auteur": "Jeffrey Pfau",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=1233708",
            "titre": "Stonehenge cloudy sunset"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mount_Rushmore_Closeup_2017.jpg/1280px-Mount_Rushmore_Closeup_2017.jpg",
        "legende": "Mount Rushmore, USA",
        "credit": {
            "auteur": "Winkelvi",
            "licence": "CC BY 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=68401245",
            "titre": "Mount Rushmore Closeup 2017"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg/1280px-Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg",
        "legende": "Yosemite Valley, USA",
        "credit": {
            "auteur": "Diliff",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=26413820",
            "titre": "Tunnel View, Yosemite Valley, Yosemite NP - Diliff"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Niagara_Falls-_Horseshoe_Falls_%281%29.jpg/1280px-Niagara_Falls-_Horseshoe_Falls_%281%29.jpg",
        "legende": "Niagara Falls, Canada",
        "credit": {
            "auteur": "Mhsheikholeslami",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=92139659",
            "titre": "Niagara Falls- Horseshoe Falls (1)"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Hadrian%27s_Wall_and_path%2C_section_near_Crag_Lough.jpg/1280px-Hadrian%27s_Wall_and_path%2C_section_near_Crag_Lough.jpg",
        "legende": "Hadrian's Wall, England",
        "credit": {
            "auteur": "Johnnie Shannon",
            "licence": "CC BY 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=14988093",
            "titre": "Hadrian's Wall and path, section near Crag Lough"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Patchy_Sunshine_in_Glen_Coe_Valley.jpg/1280px-Patchy_Sunshine_in_Glen_Coe_Valley.jpg",
        "legende": "Glen Coe, Scotland",
        "credit": {
            "auteur": "Charlie From Bristol",
            "licence": "CC BY 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=130438737",
            "titre": "Patchy Sunshine in Glen Coe Valley"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Dublin_-_The_Temple_Bar%2C_Dublin_-_20191126161201.jpg/1280px-Dublin_-_The_Temple_Bar%2C_Dublin_-_20191126161201.jpg",
        "legende": "Temple Bar, Dublin, Ireland",
        "credit": {
            "auteur": "Olliebailie",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=110085658",
            "titre": "Dublin - The Temple Bar, Dublin - 20191126161201"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Colourful_houses_in_Lancaster_Road%2C_Notting_Hill_2020-07-05.jpg/1280px-Colourful_houses_in_Lancaster_Road%2C_Notting_Hill_2020-07-05.jpg",
        "legende": "Notting Hill, London",
        "credit": {
            "auteur": "Bex Walton",
            "licence": "CC BY 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=145078262",
            "titre": "Colourful houses in Lancaster Road, Notting Hill 2020-07-05"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/The_Iron_Bridge%2C_Shropshire_08.jpg/1280px-The_Iron_Bridge%2C_Shropshire_08.jpg",
        "legende": "The Iron Bridge, England",
        "credit": {
            "auteur": "Harry Mitchell",
            "licence": "CC BY 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=119568205",
            "titre": "The Iron Bridge, Shropshire 08"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/1_chinatown_san_francisco_arch_gateway.JPG/1280px-1_chinatown_san_francisco_arch_gateway.JPG",
        "legende": "Chinatown, San Francisco, USA",
        "credit": {
            "auteur": "chensiyuan",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=14918451",
            "titre": "1 chinatown san francisco arch gateway"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Duke_Humfrey%27s_Library_Interior_6%2C_Bodleian_Library%2C_Oxford%2C_UK_-_Diliff.jpg/1280px-Duke_Humfrey%27s_Library_Interior_6%2C_Bodleian_Library%2C_Oxford%2C_UK_-_Diliff.jpg",
        "legende": "Bodleian Library, Oxford",
        "credit": {
            "auteur": "Diliff",
            "licence": "CC BY-SA 3.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=39687711",
            "titre": "Duke Humfrey's Library Interior 6, Bodleian Library, Oxford, UK - Diliff"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Hollywood_sign_hill_view.jpg/1280px-Hollywood_sign_hill_view.jpg",
        "legende": "Hollywood, Los Angeles, USA",
        "credit": {
            "auteur": "Caleb George (https://unsplash.com/seemoris)",
            "licence": "CC0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=47441819",
            "titre": "Hollywood sign hill view"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Hubbard_Glacier_Alaska.jpg/1280px-Hubbard_Glacier_Alaska.jpg",
        "legende": "Hubbard Glacier, Alaska, USA",
        "credit": {
            "auteur": "Bernard Spragg. NZ",
            "licence": "CC0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=77671889",
            "titre": "Hubbard Glacier Alaska"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Loch_Ness-_Urquhart_Castle.jpg/1280px-Loch_Ness-_Urquhart_Castle.jpg",
        "legende": "Loch Ness, Scotland",
        "credit": {
            "auteur": "Yair Haklai",
            "licence": "CC BY-SA 4.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=122310009",
            "titre": "Loch Ness- Urquhart Castle"
        }
    },
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Notting_Hill_Carnival_2015_%2820408408623%29.jpg/1280px-Notting_Hill_Carnival_2015_%2820408408623%29.jpg",
        "legende": "Notting Hill Carnival, London",
        "credit": {
            "auteur": "Adrian Scottow from London, England",
            "licence": "CC BY-SA 2.0",
            "source": "https://commons.wikimedia.org/w/index.php?curid=77807377",
            "titre": "Notting Hill Carnival 2015 (20408408623)"
        }
    }
],
  groupes: [
    { id: "college", titre: "Collège", texte: "De la 6e à la 3e." },
    { id: "lycee", titre: "Lycée", texte: "Seconde, Première, Terminale." },
    { id: "specialites", titre: "Spécialités", texte: "LLCER anglais et Anglais, monde contemporain.", dans: "lycee" }
  ],
  classes: [
    /* ---------------- COLLÈGE ---------------- */
    {
      id: "6e", nom: "6e", groupe: "college", sousTitre: "Cycle 3", decor: "village", couleur: "#2f7d4f",
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Castle_combe_cotswolds.jpg/1280px-Castle_combe_cotswolds.jpg", credit: {"auteur": "Saffron Blaze", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/w/index.php?curid=18256670", "titre": "Castle combe cotswolds"},
      revision: { titre: "Révisions du primaire", sousTitre: "Les bases vues du CE2 au CM2, pour réviser en s'amusant.", activites: [
        { titre: "Hello! Good morning!", emoji: "👋", texte: "Dire bonjour et au revoir, du matin jusqu'au soir.", fichier: "documents/primaire/greetings.html", couleur: "#f2668b" },
        { titre: "Numbers 1 to 20", emoji: "🔢", texte: "Compter de one à twenty, avec des ballons à éclater.", fichier: "documents/primaire/numbers.html", couleur: "#3a86ff" }
      ]},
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
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Tower_Bridge%2CLondon_Getting_Opened_2.jpg/1280px-Tower_Bridge%2CLondon_Getting_Opened_2.jpg", credit: {"auteur": "Mvkulkarni23", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/w/index.php?curid=16088292", "titre": "Tower Bridge,London Getting Opened 2"},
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
      photo: "photos/4e.jpg",
      
      galerieTitre: "Teacher's Gallery · Ireland",
      galerie: [
        { fichier: "photos/irlande/17.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/16.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/14.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/37.jpg", legende: "Cliffs of Moher" },
        { fichier: "photos/irlande/38.jpg", legende: "O'Brien's Tower, Cliffs of Moher" },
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
        { fichier: "photos/irlande/32.jpg", legende: "St Patrick's Day parade, Galway" },
        { fichier: "photos/irlande/33.jpg", legende: "St Patrick's Day on Eyre Square, Galway" },
        { fichier: "photos/irlande/31.jpg", legende: "Irish flags in the streets of Galway" },
        { fichier: "photos/irlande/21.jpg", legende: "A canal walk in Galway at dusk" },
        { fichier: "photos/irlande/28.jpg", legende: "Rowing on the River Corrib, Galway" },
        { fichier: "photos/irlande/30.jpg", legende: "Menlo Castle on the River Corrib" },
        { fichier: "photos/irlande/40.jpg", legende: "A frosty morning by the river" },
        { fichier: "photos/irlande/27.jpg", legende: "A bilingual sign: Irish and English, University of Galway" },
        { fichier: "photos/irlande/34.jpg", legende: "Daffodils at the University of Galway" },
        { fichier: "photos/irlande/22.jpg", legende: "A pint of Guinness" },
        { fichier: "photos/irlande/19.jpg", legende: "Menlo Castle, Galway" },
        { fichier: "photos/irlande/24.jpg", legende: "Kilronan, Inis Mór, Aran Islands" },
        { fichier: "photos/irlande/26.jpg", legende: "A Celtic cross in Kilronan, Inis Mór" },
        { fichier: "photos/irlande/25.jpg", legende: "The shore of Inis Mór" },
        { fichier: "photos/irlande/23.jpg", legende: "Seaweed at low tide, Aran Islands" },
        { fichier: "photos/irlande/39.jpg", legende: "A colourful shop front in an Irish town" },
        { fichier: "photos/irlande/29.jpg", legende: "A Calvary in an Irish cemetery" },
        { fichier: "photos/irlande/20.jpg", legende: "An old stone ruin" },
        { fichier: "photos/irlande/36.jpg", legende: "St Stephen's Green, Dublin" },
        { fichier: "photos/irlande/35.jpg", legende: "St Stephen's Green Shopping Centre, Dublin" },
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
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg/1280px-NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg", credit: {"auteur": "Fred Hsu on en.wikipedia", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=112382958", "titre": "NYC Downtown Manhattan Skyline seen from Paulus Hook 2019-12-20 IMG 7347 FRD (cropped)"},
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
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/1280px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg", credit: {"auteur": "Benh LIEU SONG (Flickr)", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=82284289", "titre": "Sydney Opera House and Harbour Bridge Dusk (2) 2019-06-21"},
      axes: [
        { titre: "Représentation de soi et rapport à autrui", sequences: [
          { titre: "#everyBODY", prof: "prive/everybody.json", sousTitre: "How are beauty standards in the USA being questioned?", photo: "documents/beauty/good-american.jpg", photoPos: "center 30%", seances: [
            { id: "2nde-bs-1", titre: "Séance 1 : What's beautiful about you?", objectif: "Anticipation. Critères de beauté physiques et non physiques : inner beauty / outer beauty.", trace: {"p": ["In this video, most people talk about inner beauty (kindness, personality) instead of outer beauty (body, face)."]}, ressources: [
              { type: "video", titre: "What's Beautiful About You?", youtube: "CTf9x0DB8M4" }
            ]},
            { id: "2nde-bs-2", titre: "Séance 2 : Good American", objectif: "Repérer les stéréotypes liés à l'apparence. Lexique : curvy, plus-size, inclusive, body shape.", trace: {"p": ["Good American is an <b class=\"r\">inclusive</b> fashion <b class=\"r\">brand</b> founded by Emma Grede and Khloe Kardashian. They worked with Zara for the first time on a major collaboration that included <b class=\"r\">larger sizes</b>.", "The campaign was <b class=\"r\">cast</b> with <b class=\"g\">well-known</b> <b class=\"r\">curve models/plus size models</b>, including Precious Lee and Devyn Garcia, <b class=\"g\">alongside</b> girls with different <b class=\"r\">bodyshapes/figures</b> : from <b class=\"r\">slender</b> to <b class=\"r\">curvy</b>, and <b class=\"g\">also</b> different <b class=\"r\">heights</b>.", "There were different types of women with <b class=\"r\">different skin color/origins</b> : white, <b class=\"r\">native American</b>, <b class=\"r\">asian</b>, and black.", "<b class=\"g\">By showing this</b> <b class=\"r\">range of bodies</b>, the <b class=\"r\">brand</b> wants people <b class=\"b\">to feel confident</b>, instead of <b class=\"b\">feeling self-conscious about</b> their <b class=\"r\">height</b>, <b class=\"r\">weight</b> or <b class=\"r\">figure</b>.", "<b class=\"g\">By doing this</b>, Good American <b class=\"b\">defies traditional beauty standards</b> and <b class=\"b\">redefines what beauty can look like/the definition of beauty.</b>"]}, ressources: [
              { type: "image", titre: "Campagne Good American", fichier: "documents/beauty/good-american.jpg" },
              { type: "lien", titre: "Kahoot : Everybody, Good American!", url: "https://create.kahoot.it/share/everybody-good-american/6211258e-22f8-4b25-aacc-4ac336e8dd65" }
            ]},
            { id: "2nde-bs-3", titre: "Séance 3 : Iconic beauties", objectif: "Marilyn Monroe, icône des années 1950. Installer le vocabulaire, relever le prétérit.", trace: {"p": ["Michelle Williams, Lana Del Rey, Violet Chachki <span class=\"r\">copied</span> Marilyn Monroe <span class=\"g\">because of</span> her <span class=\"r\">timeless beauty</span>, her <span class=\"r\">iconic style</span>. <span class=\"g\">Nowadays/ to this day</span>, Marilyn Monroe <span class=\"r\">remains an icon of beauty</span>, she <span class=\"r\">defines beauty standards</span>, she is the beauty standard in the USA.", "<span class=\"r\">Being iconic</span> means <span class=\"r\">lasting through generations</span>, not just <span class=\"r\">influencing one period of time</span>. People will <span class=\"r\">remember her</span> for <span class=\"r\">her looks</span> and being an actress."]}, ressources: [
              { type: "lien", titre: "Kahoot : Iconic beauties", url: "https://create.kahoot.it/share/everybody-iconic-beauties/9ae93cbb-0f61-4e6c-bd4e-06b2a93b47f5" }
            ]},
            { id: "2nde-bs-4", titre: "Séance 4 : Timothée Chalamet", objectif: "Compréhension de l'oral (entraînement) : raconter une évolution. Prétérit, present perfect, présent.", trace: {"fill": true, "p": ["Timothée Chalamet is __________________ who ____________ many challenges at the beginning of his career. Despite asking for big action roles like ______________________ , Chalamet was repeatedly ________________ by agents because of his ________________ ; he was considered too ________________ .", "Although this was discouraging, he decided to try ____________________ instead, like ______________________ . This brought him ____________________ .", "Today, he has also managed to __________________ in blockbuster movies/films, like ____________________ . This shows that his path was different, not worse."], "consigne": "Use the words from Exercise 6 and your notes.", "corr": ["an actor", "faced", "The Maze Runner or Divergent", "shut down", "body", "skinny / thin", "indie projects", "Call Me by Your Name", "stardom", "prove himself", "Dune"]}, ressources: [
              { type: "video", titre: "Interview de Timothée Chalamet", youtube: "qNypmouyqe0" },
              { type: "document", titre: "Fiche d'écoute", fichier: "documents/beauty/fiche-co-chalamet.pdf" },
              { type: "lien", titre: "Kahoot : Timothée Chalamet", url: "https://create.kahoot.it/share/everybody-timothee-chalamet/d858a19c-e3f3-478c-bc7f-f92c7a875097" }
            ]},
            { id: "2nde-bs-5", titre: "Séance 5 : Ashley Graham (évaluation de CO)", objectif: "Test de compréhension de l'oral, puis reconstitution du sens du document en anglais.", ressources: [
              { type: "video", titre: "Ashley Graham", youtube: "Gw4Gk9GEEGM" }
            ]},
            { id: "2nde-bs-6", titre: "Séance 6 : Accepting one's body", objectif: "Filtres et réseaux sociaux, puis Billie Eilish. Lexique : filtered, retouched, self-esteem, to embrace.", ressources: [
              { type: "lien", titre: "Kahoot : Accepting one's body", url: "https://create.kahoot.it/share/everybody-accepting-one-s-body/da434473-e090-464d-99bf-156e43a1d397" }
            ]},
            { id: "2nde-bs-7", titre: "Séance 7 : Spot and fix the mistakes", objectif: "Remédiation à partir des copies de la tâche intermédiaire. Présentation de la tâche finale.", ressources: [
              { type: "image", titre: "Spot and fix the mistakes", fichier: "documents/beauty/spot-and-fix-the-mistakes.png" }
            ]},
            { id: "2nde-bs-8", titre: "Séance 8 : Tâche finale, article pour Teen Vogue", objectif: "Expression écrite en classe, 1 h, 100 mots minimum.", ressources: [
              { type: "document", titre: "Sujet et grille d'évaluation", fichier: "documents/beauty/bareme-tache-finale.pdf" }
            ]}
          ]}
        ]},
        { titre: "Vivre entre générations", sequences: [] },
        { titre: "Le passé dans le présent", sequences: [
          { titre: "The Red Ribbon Against Ignorance", sousTitre: "How has the way people see HIV changed since the 1980s?", photo: "documents/red-ribbon/cover.svg", couleur: "#b3182a", prof: "prive/red-ribbon.json", tags: ["United States", "United Kingdom", "South Africa"], seances: [
            { id: "2nde-rr-1", titre: "Séance 1 : What does the red ribbon mean?", objectif: "Accroche : le ruban rouge, puis la campagne britannique Don't Die of Ignorance (1987). Used to / today.", ressources: [] },
            { id: "2nde-rr-2", titre: "Séance 2 : Hydeia Broadbent", objectif: "Fil rouge de la séquence, à partir de reportages authentiques.", ressources: [] },
            { id: "2nde-rr-3", titre: "Séance 3 : Changing the way people see HIV", objectif: "Ryan White, Lady Diana (1987), Nkosi Johnson (Durban, 2000).", ressources: [] },
            { id: "2nde-rr-4", titre: "Séance 4 : Tâche finale, poster + oral", objectif: "Create a poster to fight prejudice about HIV. Include a slogan, two sentences about the past with used to, two sentences about today.", ressources: [] }
          ]}
        ]},
        { titre: "Défis et transitions", sequences: [
          { titre: "Breaking news", seances: [
            { id: "2nde-s1-1", titre: "Séance 1 : Surprising news", objectif: "Rituel de l'événement surprenant dans un pays anglophone.", ressources: [
              { type: "document", titre: "Consigne du rituel « Surprising news »", fichier: "documents/surprising-news.html" },
              { type: "lien", titre: "BBC Newsround", url: "https://www.bbc.co.uk/newsround" }
            ]}
          ]}
        ]},
        { titre: "Créer et recréer", sequences: [] },
        { titre: "Les pays du Commonwealth : héritages, unité, diversité", sequences: [
          { titre: "The Commonwealth: Repairing the Past", sousTitre: "Héritages, unité, diversité", photo: "documents/commonwealth/cover.svg", couleur: "#7a3b6e", tags: ["The Caribbean", "West and Central Africa", "East and Southern Africa", "South Asia", "Indigenous voices and the Pacific", "The mediators"], seances: [
            { id: "2nde-cw-0", titre: "Séance 0 : Your Commonwealth country", objectif: "Chaque élève reçoit un pays du Commonwealth.", ressources: [
              { type: "document", titre: "Les pays par région (avec tirage au sort)", fichier: "documents/commonwealth/pays.html" }
            ]},
            { id: "2nde-cw-1", titre: "Séance 1 : What is the Commonwealth?", objectif: "Compréhension de l'oral : vidéo BBC What's New.", ressources: [
              { type: "video", titre: "What is the Commonwealth? (BBC What's New)", youtube: "aWsvHuuV-qE" },
              { type: "document", titre: "Transcript de la vidéo", fichier: "documents/commonwealth/transcript-what-is-the-commonwealth.html" }
            ]}
          ]}
        ]}
      ]
    },
    {
      id: "1re", nom: "1re", groupe: "lycee", sousTitre: "Première", decor: "canada", couleur: "#0f6e7a",
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Moraine_Lake%2C_Canada_%28Unsplash_O1lz53oVK2M%29.jpg/1280px-Moraine_Lake%2C_Canada_%28Unsplash_O1lz53oVK2M%29.jpg", credit: {"auteur": "Redd Angelo reddangelo16", "licence": "CC0", "source": "https://commons.wikimedia.org/w/index.php?curid=61849922", "titre": "Moraine Lake, Canada (Unsplash O1lz53oVK2M)"},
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
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Piper_at_Eilean_Donan_Castle%2C_Scotland.JPG/1280px-Piper_at_Eilean_Donan_Castle%2C_Scotland.JPG", credit: {"auteur": "Marshallhenrie", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=44371817", "titre": "Piper at Eilean Donan Castle, Scotland"},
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
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Radcliffe_Camera_Oxford_2018_03.jpg/1280px-Radcliffe_Camera_Oxford_2018_03.jpg", credit: {"auteur": "Julian Herzog (Website)", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=137711161", "titre": "Radcliffe Camera Oxford 2018 03"}, motAxe: "Thématique",
      axes: [
        { titre: "Imaginaires", sequences: [] },
        { titre: "Rencontres", sequences: [] }
      ]
    },
    {
      id: "llcer-tle", nom: "LLCER Tle", groupe: "specialites", sousTitre: "Langues, littératures et cultures étrangères", decor: "ireland", couleur: "#6d2a8a",
      photo: "photos/llcer-tle.jpg", photoPos: "center 70%", motAxe: "Thématique",
      axes: [
        { titre: "Arts et débats d'idées", sequences: [] },
        { titre: "Expression et construction de soi", sequences: [] },
        { titre: "Voyages, territoires, frontières", sequences: [] }
      ]
    },
    {
      id: "amc-1re", nom: "AMC 1re", groupe: "specialites", sousTitre: "Anglais, monde contemporain", decor: "usa", couleur: "#20507a",
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD.jpg/1280px-NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD.jpg", credit: {"auteur": "Fred Hsu on en.wikipedia", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=87090471", "titre": "NYC Downtown Manhattan Skyline seen from Paulus Hook 2019-12-20 IMG 7347 FRD"}, motAxe: "Thématique",
      axes: [
        { titre: "Savoirs, création, innovation", sequences: [] },
        { titre: "Représentations", sequences: [] }
      ]
    },
    {
      id: "amc-tle", nom: "AMC Tle", groupe: "specialites", sousTitre: "Anglais, monde contemporain", decor: "london", couleur: "#9c3d1c",
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bushfire_smoke_over_the_Sydney_Opera_House_and_Harbour_Bridge_in_December_2019.jpg/1280px-Bushfire_smoke_over_the_Sydney_Opera_House_and_Harbour_Bridge_in_December_2019.jpg", credit: {"auteur": "Nick-D", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/w/index.php?curid=85718721", "titre": "Bushfire smoke over the Sydney Opera House and Harbour Bridge in December 2019"}, motAxe: "Thématique",
      axes: [
        { titre: "Faire société", sequences: [] },
        { titre: "Environnements en mutation", sequences: [] },
        { titre: "Relation au monde", sequences: [] }
      ]
    }
  ],

  /* Liens vers des outils externes (rubrique Outils) */
  /* Photos des axes (classe-numéro de l'axe) : Wikimedia Commons, licences libres. */
  photosAxes: {
    "6e-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Punch_and_Judy_show_on_Swanage_beach%2C_Dorset%2C_England.jpg/960px-Punch_and_Judy_show_on_Swanage_beach%2C_Dorset%2C_England.jpg",
      "credit": {
        "auteur": "ITookSomePhotos",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=176905917",
        "titre": "Punch and Judy show on Swanage beach, Dorset, England"
      }
    },
    "6e-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Loch_Ness-_Urquhart_Castle.jpg/960px-Loch_Ness-_Urquhart_Castle.jpg",
      "credit": {
        "auteur": "Yair Haklai",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=122310009",
        "titre": "Loch Ness- Urquhart Castle"
      }
    },
    "5e-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/National_Portrait_Gallery%2C_London%2C_June_2023_34.jpg/960px-National_Portrait_Gallery%2C_London%2C_June_2023_34.jpg",
      "credit": {
        "auteur": "No Swan So Fine",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=133783649",
        "titre": "National Portrait Gallery, London, June 2023 34"
      }
    },
    "5e-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Autumn_leaves_in_St._James%27s_Park.jpg/960px-Autumn_leaves_in_St._James%27s_Park.jpg",
      "credit": {
        "auteur": "Keven Law",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=22480076",
        "titre": "Autumn leaves in St. James's Park"
      }
    },
    "5e-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Cmglee_London_Kings_Cross_Platform_9_3_4.jpg/960px-Cmglee_London_Kings_Cross_Platform_9_3_4.jpg",
      "credit": {
        "auteur": "Cmglee",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=52776192",
        "titre": "Cmglee London Kings Cross Platform 9 3 4"
      }
    },
    "5e-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/2016-11_Yellow_School_bus_Quebec.jpg/960px-2016-11_Yellow_School_bus_Quebec.jpg",
      "credit": {
        "auteur": "0x010C",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=56914102",
        "titre": "2016-11 Yellow School bus Quebec"
      }
    },
    "5e-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/A487_directional_signs_by_Machynlleth_clock_tower%2C_September_2024.jpg/960px-A487_directional_signs_by_Machynlleth_clock_tower%2C_September_2024.jpg",
      "credit": {
        "auteur": "Tk420",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=153376838",
        "titre": "A487 directional signs by Machynlleth clock tower, September 2024"
      }
    },
    "5e-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/London_Regent_Street_22_May_2022_01.jpg/960px-London_Regent_Street_22_May_2022_01.jpg",
      "credit": {
        "auteur": "Ad Meskens You are free to use this picture for any purpose as long as you credit its author, Ad Meskens. Example: © Ad Meskens / Wikimedia Commons If you use this work outside of the Wikimedia projects, a message or a copy is very much appreciated. This image is not in the public domain. A statement such as 'From Wikimedia Commons' or similar is not by itself sufficient. If you do not provide clear attribution to the author you didn't comply with the terms of the file's license and may not use this file. If you are unable or unwilling to provide attribution you should contact Ad Meskens to negotiate a different license.",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=118533650",
        "titre": "London Regent Street 22 May 2022 01"
      }
    },
    "4e-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Wimbledon_Centre_Court_2017_cropped.jpg/960px-Wimbledon_Centre_Court_2017_cropped.jpg",
      "credit": {
        "auteur": "Gabinho",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=119659033",
        "titre": "Wimbledon Centre Court 2017 cropped"
      }
    },
    "4e-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/The_Cutty_Sark_-_Greenwich_%2826751847811%29.jpg/960px-The_Cutty_Sark_-_Greenwich_%2826751847811%29.jpg",
      "credit": {
        "auteur": "Mark from Brighton",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=158662206",
        "titre": "The Cutty Sark - Greenwich (26751847811)"
      }
    },
    "4e-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Colourful_houses_in_Lancaster_Road%2C_Notting_Hill_2020-07-05.jpg/960px-Colourful_houses_in_Lancaster_Road%2C_Notting_Hill_2020-07-05.jpg",
      "credit": {
        "auteur": "Bex Walton",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=145078262",
        "titre": "Colourful houses in Lancaster Road, Notting Hill 2020-07-05"
      }
    },
    "4e-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/The_Iron_Bridge%2C_Shropshire_08.jpg/960px-The_Iron_Bridge%2C_Shropshire_08.jpg",
      "credit": {
        "auteur": "Harry Mitchell",
        "licence": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=119568205",
        "titre": "The Iron Bridge, Shropshire 08"
      }
    },
    "4e-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Banksy_mural_%27Girl_on_a_Swing%27.jpg/960px-Banksy_mural_%27Girl_on_a_Swing%27.jpg",
      "credit": {
        "auteur": "Gb321",
        "licence": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=178458642",
        "titre": "Banksy mural 'Girl on a Swing'"
      }
    },
    "4e-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Dublin_-_The_Temple_Bar%2C_Dublin_-_20191126161201.jpg/960px-Dublin_-_The_Temple_Bar%2C_Dublin_-_20191126161201.jpg",
      "credit": {
        "auteur": "Olliebailie",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=110085658",
        "titre": "Dublin - The Temple Bar, Dublin - 20191126161201"
      }
    },
    "3e-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Notting_Hill_Carnival_2015_%2820408408623%29.jpg/960px-Notting_Hill_Carnival_2015_%2820408408623%29.jpg",
      "credit": {
        "auteur": "Adrian Scottow from London, England",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=77807377",
        "titre": "Notting Hill Carnival 2015 (20408408623)"
      }
    },
    "3e-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Big_Pit_National_Coal_Museum._Wales_%287879351588%29.jpg/960px-Big_Pit_National_Coal_Museum._Wales_%287879351588%29.jpg",
      "credit": {
        "auteur": "Loco Steve from Bromley , UK",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=85352615",
        "titre": "Big Pit National Coal Museum. Wales (7879351588)"
      }
    },
    "3e-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Ellis_Island_-_Great_Hall.JPG/960px-Ellis_Island_-_Great_Hall.JPG",
      "credit": {
        "auteur": "Jean-Christophe BENOIST",
        "licence": "CC BY 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=19420026",
        "titre": "Ellis Island - Great Hall"
      }
    },
    "3e-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Times_Square_Billboards.jpg/960px-Times_Square_Billboards.jpg",
      "credit": {
        "auteur": "Eden, Janine and Jim",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=107666238",
        "titre": "Times Square Billboards"
      }
    },
    "3e-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/16a.Rally.RealizeTheDream.MOW50.WDC.23August2013_%289629821157%29.jpg/960px-16a.Rally.RealizeTheDream.MOW50.WDC.23August2013_%289629821157%29.jpg",
      "credit": {
        "auteur": "Elvert Barnes",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=55792717",
        "titre": "16a.Rally.RealizeTheDream.MOW50.WDC.23August2013 (9629821157)"
      }
    },
    "3e-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Statue_of_Liberty%2C_NY.jpg/960px-Statue_of_Liberty%2C_NY.jpg",
      "credit": {
        "auteur": "William Warby",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=4800579",
        "titre": "Statue of Liberty, NY"
      }
    },
    "2nde-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Portrait%2C_woman%2C_mirror%2C_reflection%2C_smile%2C_headscarf_Fortepan_29523.jpg/960px-Portrait%2C_woman%2C_mirror%2C_reflection%2C_smile%2C_headscarf_Fortepan_29523.jpg",
      "credit": {
        "auteur": "FOTO:Fortepan — ID 29523: Adományozó/Donor: Korenchy László. archive copy at the Wayback Machine",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=49871303",
        "titre": "Portrait, woman, mirror, reflection, smile, headscarf Fortepan 29523"
      }
    },
    "2nde-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Grandmother_and_grandchild%2C_Kabala%2C_Sierra_Leone_%28West_Africa%29_%28429386055%29.jpg/960px-Grandmother_and_grandchild%2C_Kabala%2C_Sierra_Leone_%28West_Africa%29_%28429386055%29.jpg",
      "credit": {
        "auteur": "John Atherton",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=29751154",
        "titre": "Grandmother and grandchild, Kabala, Sierra Leone (West Africa) (429386055)"
      }
    },
    "2nde-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Stonehenge_cloudy_sunset.jpg/960px-Stonehenge_cloudy_sunset.jpg",
      "credit": {
        "auteur": "Jeffrey Pfau",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=1233708",
        "titre": "Stonehenge cloudy sunset"
      }
    },
    "2nde-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Gunfleet_Sands_Offshore_Wind_Farm_UK_2013.jpg/960px-Gunfleet_Sands_Offshore_Wind_Farm_UK_2013.jpg",
      "credit": {
        "auteur": "Tim Sheerman-Chase",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=75559206",
        "titre": "Gunfleet Sands Offshore Wind Farm UK 2013"
      }
    },
    "2nde-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/View_of_Shakespeare%27s_Globe_Theatre_from_the_top_deck_of_a_City_Cruises_vessel_%22Millennium_Time%22_-_geograph.org.uk_-_5415877.jpg/960px-View_of_Shakespeare%27s_Globe_Theatre_from_the_top_deck_of_a_City_Cruises_vessel_%22Millennium_Time%22_-_geograph.org.uk_-_5415877.jpg",
      "credit": {
        "auteur": "Robert Lamb",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=137228759",
        "titre": "View of Shakespeare's Globe Theatre from the top deck of a City Cruises vessel 'Millennium Time' - geograph.org.uk - 5415877"
      }
    },
    "2nde-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Gold_Coast_2018_Commonwealth_Games.jpg/960px-Gold_Coast_2018_Commonwealth_Games.jpg",
      "credit": {
        "auteur": "stephenk1977",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=73525320",
        "titre": "Gold Coast 2018 Commonwealth Games"
      }
    },
    "1re-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/1_chinatown_san_francisco_arch_gateway.JPG/960px-1_chinatown_san_francisco_arch_gateway.JPG",
      "credit": {
        "auteur": "chensiyuan",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=14918451",
        "titre": "1 chinatown san francisco arch gateway"
      }
    },
    "1re-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Pridelondonparadeandflag.jpg/960px-Pridelondonparadeandflag.jpg",
      "credit": {
        "auteur": "Truthmonkey (talk)",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=9571261",
        "titre": "Pridelondonparadeandflag"
      }
    },
    "1re-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mount_Rushmore_Closeup_2017.jpg/960px-Mount_Rushmore_Closeup_2017.jpg",
      "credit": {
        "auteur": "Winkelvi",
        "licence": "CC BY 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=68401245",
        "titre": "Mount Rushmore Closeup 2017"
      }
    },
    "1re-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/SES-10_Launch_-_world%27s_first_reflight_of_an_orbital_class_rocket_%2833361035200%29.jpg/960px-SES-10_Launch_-_world%27s_first_reflight_of_an_orbital_class_rocket_%2833361035200%29.jpg",
      "credit": {
        "auteur": "SpaceX",
        "licence": "CC0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=57565631",
        "titre": "SES-10 Launch - world's first reflight of an orbital class rocket (33361035200)"
      }
    },
    "1re-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg/960px-Tunnel_View%2C_Yosemite_Valley%2C_Yosemite_NP_-_Diliff.jpg",
      "credit": {
        "auteur": "Diliff",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=26413820",
        "titre": "Tunnel View, Yosemite Valley, Yosemite NP - Diliff"
      }
    },
    "1re-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Niagara_Falls-_Horseshoe_Falls_%281%29.jpg/960px-Niagara_Falls-_Horseshoe_Falls_%281%29.jpg",
      "credit": {
        "auteur": "Mhsheikholeslami",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=92139659",
        "titre": "Niagara Falls- Horseshoe Falls (1)"
      }
    },
    "tle-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Speakers%27_Corner%2C_Hyde_Park_-_geograph.org.uk_-_7615441.jpg/960px-Speakers%27_Corner%2C_Hyde_Park_-_geograph.org.uk_-_7615441.jpg",
      "credit": {
        "auteur": "Anthony O'Neil",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=164436397",
        "titre": "Speakers' Corner, Hyde Park - geograph.org.uk - 7615441"
      }
    },
    "tle-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Hadrian%27s_Wall_and_path%2C_section_near_Crag_Lough.jpg/960px-Hadrian%27s_Wall_and_path%2C_section_near_Crag_Lough.jpg",
      "credit": {
        "auteur": "Johnnie Shannon",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=14988093",
        "titre": "Hadrian's Wall and path, section near Crag Lough"
      }
    },
    "tle-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sherlock_Holmes_Museum_2.jpg/960px-Sherlock_Holmes_Museum_2.jpg",
      "credit": {
        "auteur": "Cezary p at Polish Wikipedia",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=8303377",
        "titre": "Sherlock Holmes Museum 2"
      }
    },
    "tle-4": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/2016-02_Red_telephone_box_london.jpg/960px-2016-02_Red_telephone_box_london.jpg",
      "credit": {
        "auteur": "0x010C",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=48512601",
        "titre": "2016-02 Red telephone box london"
      }
    },
    "tle-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Social_Media_App_Icons_On_The_Screen_of_A_Smartphone.jpg/960px-Social_Media_App_Icons_On_The_Screen_of_A_Smartphone.jpg",
      "credit": {
        "auteur": "mikemacmarketing",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=95608122",
        "titre": "Social Media App Icons On The Screen of A Smartphone"
      }
    },
    "tle-6": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Edinburgh_%2C_Scottish_Parliament_Building_-_geograph.org.uk_-_4960201.jpg/960px-Edinburgh_%2C_Scottish_Parliament_Building_-_geograph.org.uk_-_4960201.jpg",
      "credit": {
        "auteur": "Lewis Clarke",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=133284083",
        "titre": "Edinburgh , Scottish Parliament Building - geograph.org.uk - 4960201"
      }
    },
    "llcer-1re-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Duke_Humfrey%27s_Library_Interior_6%2C_Bodleian_Library%2C_Oxford%2C_UK_-_Diliff.jpg/960px-Duke_Humfrey%27s_Library_Interior_6%2C_Bodleian_Library%2C_Oxford%2C_UK_-_Diliff.jpg",
      "credit": {
        "auteur": "Diliff",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=39687711",
        "titre": "Duke Humfrey's Library Interior 6, Bodleian Library, Oxford, UK - Diliff"
      }
    },
    "llcer-1re-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Mayflower_II_ship_1956.jpg/960px-Mayflower_II_ship_1956.jpg",
      "credit": {
        "auteur": "EgorovaSvetlana",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=136028051",
        "titre": "Mayflower II ship 1956"
      }
    },
    "llcer-tle-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/The_Tate_Modern_Turbine_Hall_-_2012-12-28.jpg/960px-The_Tate_Modern_Turbine_Hall_-_2012-12-28.jpg",
      "credit": {
        "auteur": "Daniel X. O'Neil",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=157278457",
        "titre": "The Tate Modern Turbine Hall - 2012-12-28"
      }
    },
    "llcer-tle-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Bronte_Parsonage%2C_Haworth_-_geograph.org.uk_-_6303337.jpg/960px-Bronte_Parsonage%2C_Haworth_-_geograph.org.uk_-_6303337.jpg",
      "credit": {
        "auteur": "Bill Harrison",
        "licence": "CC BY-SA 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=148133964",
        "titre": "Bronte Parsonage, Haworth - geograph.org.uk - 6303337"
      }
    },
    "llcer-tle-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Route_66_sign_at_Santa_Monica_Pier.jpg/960px-Route_66_sign_at_Santa_Monica_Pier.jpg",
      "credit": {
        "auteur": "APK",
        "licence": "CC BY-SA 4.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=115691687",
        "titre": "Route 66 sign at Santa Monica Pier"
      }
    },
    "amc-1re-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Great_Dome%2C_Massachusetts_Institute_of_Technology%2C_Aug_2019_%283_by_2%29.jpg/960px-Great_Dome%2C_Massachusetts_Institute_of_Technology%2C_Aug_2019_%283_by_2%29.jpg",
      "credit": {
        "auteur": "Mys 721tx",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=101237507",
        "titre": "Great Dome, Massachusetts Institute of Technology, Aug 2019 (3 by 2)"
      }
    },
    "amc-1re-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Hollywood_sign_hill_view.jpg/960px-Hollywood_sign_hill_view.jpg",
      "credit": {
        "auteur": "Caleb George (https://unsplash.com/seemoris)",
        "licence": "CC0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=47441819",
        "titre": "Hollywood sign hill view"
      }
    },
    "amc-tle-1": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/United_States_Capitol%2C_Washington_DC.jpg/960px-United_States_Capitol%2C_Washington_DC.jpg",
      "credit": {
        "auteur": "John Phelan",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=20033451",
        "titre": "United States Capitol, Washington DC"
      }
    },
    "amc-tle-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Hubbard_Glacier_Alaska.jpg/960px-Hubbard_Glacier_Alaska.jpg",
      "credit": {
        "auteur": "Bernard Spragg. NZ",
        "licence": "CC0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=77671889",
        "titre": "Hubbard Glacier Alaska"
      }
    },
    "amc-tle-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/United_Nations_Headquarters_in_New_York_City%2C_view_from_Roosevelt_Island.jpg/960px-United_Nations_Headquarters_in_New_York_City%2C_view_from_Roosevelt_Island.jpg",
      "credit": {
        "auteur": "Neptuul",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=31552107",
        "titre": "United Nations Headquarters in New York City, view from Roosevelt Island"
      }
    },
    "6e-2": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Prairie_Village%2C_Kansas_-_Franklin_Park_playground.JPG/960px-Prairie_Village%2C_Kansas_-_Franklin_Park_playground.JPG",
      "credit": {
        "auteur": "Paulmcdonald",
        "licence": "CC BY-SA 3.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=26463259",
        "titre": "Prairie Village, Kansas - Franklin Park playground"
      }
    },
    "6e-3": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Patchy_Sunshine_in_Glen_Coe_Valley.jpg/960px-Patchy_Sunshine_in_Glen_Coe_Valley.jpg",
      "credit": {
        "auteur": "Charlie From Bristol",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=130438737",
        "titre": "Patchy Sunshine in Glen Coe Valley"
      }
    },
    "6e-5": {
      "photo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Shoreditch_street_art_2014.jpg/960px-Shoreditch_street_art_2014.jpg",
      "credit": {
        "auteur": "Berit Watkin",
        "licence": "CC BY 2.0",
        "source": "https://commons.wikimedia.org/w/index.php?curid=171486066",
        "titre": "Shoreditch street art 2014"
      }
    }
  },

  outils: [],

  /* Quiz (rubrique Quiz). "bonne" = numéro de la bonne réponse, en partant de 0. */
  tous: [
    { id: "tous-eval", titre: "Évaluation", texte: "Pour toutes les classes.", ressources: [
      { type: "document", titre: "Grille d'auto-évaluation de l'oral (note de participation)", fichier: "documents/tous/grille-auto-evaluation-oral.pdf" }
    ]},
    { id: "tous-gram", titre: "Grammaire", texte: "Révisions pour toutes les classes.", ressources: [
      { type: "lien", titre: "Kahoot : Verbes irréguliers", url: "https://create.kahoot.it/share/verbes-irreguliers-1/9616fd75-91b0-44b7-a8da-885eb9bf8dea" }
    ]}
  ],
  hangmanBg: {"columbus": {"lieu": "Santa María replica · Madeira", "credit": {"titre": "Madeira - Câmara de Lobos - Santa Maria de Colombo ship (32689530004)", "auteur": "Mike Finn (muffinn) from Worcester, UK", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Madeira_-_C%C3%A2mara_de_Lobos_-_Santa_Maria_de_Colombo_ship_(32689530004).jpg"}}, "soldier": {"lieu": "Omaha Beach · D-Day, 6 June 1944", "credit": {"titre": "1944 NormandyLST", "auteur": "Chief Photographer's Mate (CPHOM) Robert F. Sargent, U.S. Coast Guard", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:1944_NormandyLST.jpg"}}, "cowboy": {"lieu": "Monument Valley · Arizona / Utah", "credit": {"titre": "Monument Valley 2", "auteur": "Huebi", "licence": "CC BY 2.0 de", "source": "https://commons.wikimedia.org/wiki/File:Monument_Valley_2.jpg"}}, "sherlock": {"lieu": "Baker Street · London", "credit": {"titre": "Baker Street, London (January 2024) 03", "auteur": "DiscoA340", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Baker_Street,_London_(January_2024)_03.jpg"}}, "astronaut": {"lieu": "Apollo 17 · The Moon, 1972", "credit": {"titre": "Apollo 17 Harrison H. Schmitt and Tracy's Rock - AS17-140-21493+AS17-140-21497 2025", "auteur": "Eugene A. CernanPhotomontage by User:Grunpfnul", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Apollo_17_Harrison_H._Schmitt_and_Tracy%27s_Rock_-_AS17-140-21493%2BAS17-140-21497_2025.jpg"}}, "king": {"lieu": "Buckingham Palace · London", "credit": {"titre": "Buckingham Palace, London - April 2009", "auteur": "Diliff", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Buckingham_Palace,_London_-_April_2009.jpg"}}, "pirate": {"lieu": "Seven Mile Beach · Cayman Islands, Caribbean Sea", "credit": {"titre": "Seven Mile Beach Facing West", "auteur": "Coolcaesar", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Seven_Mile_Beach_Facing_West.jpg"}}},
  hushAnimaux: {"butterfly": {"emoji": "🦋", "ratio": 1.59, "taille": 0.8, "credit": {"titre": "Le Vulcain (Vanessa atalanta) red admiral", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Le_Vulcain_(Vanessa_atalanta)_red_admiral.jpg"}}, "camel": {"emoji": "🐪", "ratio": 1.56, "credit": {"titre": "Dromedary in Thar desert", "auteur": "Clément Bardot", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Dromedary_in_Thar_desert.jpg"}}, "deer": {"emoji": "🦌", "ratio": 0.81, "credit": {"titre": "Red deer (Cervus elaphus) young stag", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Red_deer_(Cervus_elaphus)_young_stag.jpg"}}, "dolphin": {"emoji": "🐬", "ratio": 1.41, "credit": {"titre": "010 Atlantic bottlenose dolphin jumping at Pelican point Photo by Giles Laurent", "auteur": "Giles Laurent", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:010_Atlantic_bottlenose_dolphin_jumping_at_Pelican_point_Photo_by_Giles_Laurent.jpg"}}, "duck": {"emoji": "🦆", "ratio": 1.19, "credit": {"titre": "Male mallard duck 2", "auteur": "Acarpentier", "licence": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Male_mallard_duck_2.jpg"}}, "eagle": {"emoji": "🦅", "ratio": 1.23, "credit": {"titre": "Golden Eagle flying (53657503722)", "auteur": "BLMUtah", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Golden_Eagle_flying_(53657503722).jpg"}}, "elephant": {"emoji": "🐘", "ratio": 0.92, "taille": 1.15, "credit": {"titre": "Desert elephant (Loxodonta africana) spraying sand", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Desert_elephant_(Loxodonta_africana)_spraying_sand.jpg"}}, "fish": {"emoji": "🐟", "ratio": 3.37, "taille": 0.9, "credit": {"titre": "Atlantic salmon fish", "auteur": "Timothy Knepp, U.S. Fish and Wildlife Service", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Atlantic_salmon_fish.jpg"}}, "fox": {"emoji": "🦊", "ratio": 1.45, "credit": {"titre": "Vulpes vulpes standing in snow", "auteur": "Wikimedia Commons", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Vulpes_vulpes_standing_in_snow.jpg"}}, "giraffe": {"emoji": "🦒", "ratio": 0.58, "taille": 1.2, "credit": {"titre": "Giraffe Standing Lupande Zambia Jul23 A7C 06176", "auteur": "This Photo was taken by Timothy A. Gonsalves. Feel free to use my phot", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Giraffe_Standing_Lupande_Zambia_Jul23_A7C_06176.jpg"}}, "goat": {"emoji": "🐐", "ratio": 0.69, "credit": {"titre": "Capra aegagrus hircus in isla Margarita", "auteur": "Wilfredo Rodríguez (Wilfredor)", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Capra_aegagrus_hircus_in_isla_Margarita.jpg"}}, "hedgehog": {"emoji": "🦔", "ratio": 1.3, "credit": {"titre": "Erinaceus europaeus in Avesta 07", "auteur": "Calle Eklund/V-wolf", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Erinaceus_europaeus_in_Avesta_07.jpg"}}, "horse": {"emoji": "🐎", "ratio": 1.36, "credit": {"titre": "Gentle Dancer Irlande", "auteur": "Sophiesl", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Gentle_Dancer_Irlande.jpg"}}, "kangaroo": {"emoji": "🦘", "ratio": 0.56, "credit": {"titre": "Osphranter rufus.002 - Zoo Aquarium de Madrid", "auteur": "Fernando Losada Rodríguez", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Osphranter_rufus.002_-_Zoo_Aquarium_de_Madrid.jpg"}}, "koala": {"emoji": "🐨", "ratio": 0.9, "credit": {"titre": "Koala in Zoo Duisburg", "auteur": "Till Niermann", "licence": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Koala_in_Zoo_Duisburg.jpg"}}, "leopard": {"emoji": "🐆", "ratio": 1.04, "credit": {"titre": "Leopard (Panthera pardus pardus) Kruger", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Leopard_(Panthera_pardus_pardus)_Kruger.jpg"}}, "lion": {"emoji": "🦁", "ratio": 1.44, "credit": {"titre": "Lion (Panthera leo) old male Chobe", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo)_old_male_Chobe.jpg"}}, "lizard": {"emoji": "🦎", "ratio": 1.92, "credit": {"titre": "Pogona vitticeps close-up 2009 G3", "auteur": "George Chernilevsky", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Pogona_vitticeps_close-up_2009_G3.jpg"}}, "monkey": {"emoji": "🐒", "ratio": 1.2, "credit": {"titre": "Cercopiteco verde (Chlorocebus pygerythrus), parque nacional del lago Nakuru, Kenia, 2024-05-18, DD 25", "auteur": "Diego Delso", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Cercopiteco_verde_(Chlorocebus_pygerythrus),_parque_nacional_del_lago_Nakuru,_Kenia,_2024-05-18,_DD_25.jpg"}}, "otter": {"emoji": "🦦", "ratio": 1.09, "credit": {"titre": "European otter 01", "auteur": "Alexander Leisser", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:European_otter_01.jpg"}}, "owl": {"emoji": "🦉", "ratio": 0.61, "credit": {"titre": "American Barn Owl (Tyto furcata guatemalae), Orange Walk", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:American_Barn_Owl_(Tyto_furcata_guatemalae),_Orange_Walk.jpg"}}, "rabbit": {"emoji": "🐰", "ratio": 1.08, "credit": {"titre": "European rabbit (Oryctolagus cuniculus) Heligan", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:European_rabbit_(Oryctolagus_cuniculus)_Heligan.jpg"}}, "raccoon": {"emoji": "🦝", "ratio": 1.3, "credit": {"titre": "Raccoon in Central Park (35264)", "auteur": "Rhododendrites", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Raccoon_in_Central_Park_(35264).jpg"}}, "rhino": {"emoji": "🦏", "ratio": 1.75, "credit": {"titre": "109 Male White rhinoceros walking in the Kalahari Desert of Namibia Photo by Giles Laurent", "auteur": "Giles Laurent", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:109_Male_White_rhinoceros_walking_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg"}}, "robin": {"emoji": "🐦", "ratio": 1.25, "taille": 0.8, "credit": {"titre": "Erithacus rubecula with cocked head", "auteur": "Francis C. Franklin", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Erithacus_rubecula_with_cocked_head.jpg"}}, "squirrel": {"emoji": "🐿", "ratio": 0.93, "credit": {"titre": "Red squirrel (21808)", "auteur": "Rhododendrites", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Red_squirrel_(21808).jpg"}}, "zebra": {"emoji": "🦓", "ratio": 1.25, "credit": {"titre": "Equus quagga burchellii - Etosha, 2014", "auteur": "Yathin S Krishnappa", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Equus_quagga_burchellii_-_Etosha,_2014.jpg"}}, "sheep": {"emoji": "🐑", "ratio": 1.07, "credit": {"titre": "Sheep in a field in Alsager 02", "auteur": "Dominic Nelson", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Sheep_in_a_field_in_Alsager_02.jpg"}}, "buffalo": {"emoji": "🐃", "ratio": 1.63, "credit": {"titre": "An African buffalo standing2", "auteur": "Jozef020", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:An_African_buffalo_standing2.jpg"}}, "seal": {"emoji": "🦭", "ratio": 3.05, "credit": {"titre": "Harbour Seals on the beach at Horsey Gap (53324581319)", "auteur": "Steve Knight from Halstead, United Kingdom", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Harbour_Seals_on_the_beach_at_Horsey_Gap_(53324581319).jpg"}}, "turtle": {"emoji": "🐢", "ratio": 1.33, "credit": {"titre": "Green turtle swimming out for a breath at the GBR", "auteur": "Ppmh21", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_out_for_a_breath_at_the_GBR.jpg"}}, "whale": {"emoji": "🐳", "ratio": 1.86, "credit": {"titre": "Killerwhales jumping", "auteur": "Robert Pittman", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Killerwhales_jumping.jpg"}}, "cockatoo": {"emoji": "🦜", "ratio": 1.62, "credit": {"titre": "Sulphur-crested cockatoo (Cacatua galerita galerita) Sydney", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Sulphur-crested_cockatoo_(Cacatua_galerita_galerita)_Sydney.jpg"}}, "ladybird": {"emoji": "🐞", "ratio": 0.73, "taille": 0.6, "credit": {"titre": "20210409 Coccinella septempunctata 01", "auteur": "Flocci Nivis", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:20210409_Coccinella_septempunctata_01.jpg"}}, "cow": {"emoji": "🐄", "ratio": 1.61, "credit": {"titre": "Hereford cattle Big Sur May 2011 002", "auteur": "King of Hearts", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Hereford_cattle_Big_Sur_May_2011_002.jpg"}}, "bear": {"emoji": "🐻", "ratio": 0.91, "credit": {"titre": "Eurasian brown bear (Ursus arctos arctos) cub 14 months", "auteur": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Eurasian_brown_bear_(Ursus_arctos_arctos)_cub_14_months.jpg"}}, "beaver": {"emoji": "🦫", "ratio": 0.92, "credit": {"titre": "Biber am Fahrländer See", "auteur": "Stephan Sprinz", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Biber_am_Fahrl%C3%A4nder_See.jpg"}}},
  hush: {"savanna": {"titre": "Kruger National Park (ZA), Landschaft -- 2024 -- 0043", "auteur": "Dietmar Rabich", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Kruger_National_Park_(ZA),_Landschaft_--_2024_--_0043.jpg"}, "coast": {"titre": "Coast path near Towanroath shaft, St Agnes, Cornwall - 2 (14776820968)", "auteur": "Thomas Tolkien from Yorkshire, UK", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Coast_path_near_Towanroath_shaft,_St_Agnes,_Cornwall_-_2_(14776820968).jpg"}, "highlands": {"titre": "Glen Coe stone bridge 20211022", "auteur": "Daniel Kraft", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Glen_Coe_stone_bridge_20211022.jpg"}, "outback": {"titre": "Petermann Ranges (AU), Uluru-Kata Tjuta National Park, Uluru, Kuniya Walk -- 2019 -- 3636", "auteur": "Dietmar Rabich", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru,_Kuniya_Walk_--_2019_--_3636.jpg"}, "rockies": {"titre": "Moraine Lake-Banff NP", "auteur": "Tobias Alt, Tobi 87", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Moraine_Lake-Banff_NP.JPG"}, "countryside": {"titre": "Cotswolds Landscape Cottage", "auteur": "Saffron Blaze", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Cotswolds_Landscape_Cottage.jpg"}},
  vocab: [
    {"id": "everybody", "titre": "#everyBODY", "sousTitre": "Beauty standards in the USA", "classe": "2nde", "sq": "sq-2nde-1-1", "couleur": "#c2571a", "photo": "documents/beauty/good-american.jpg", "photoPos": "center 30%", "themes": [{"nom": "Describing bodies and appearance", "mots": [["skinny", "maigre", "Chalamet was considered too skinny."], ["fair skin", "peau claire", "Fair skin was often the ideal."], ["skin tone", "teint, couleur de peau", "Brands now show many skin tones."], ["blond", "blond(e)", "The traditional ideal was a blond woman."], ["to look like", "ressembler à", "Teenagers want to look like celebrities."], ["natural look", "aspect naturel", "Some celebrities show their natural look."], ["flawless", "impeccable, sans défaut", "Filters make skin look flawless."], ["cosmetic surgery", "chirurgie esthétique", "Some celebrities have cosmetic surgery."], ["timeless beauty", "beauté intemporelle", "Marilyn Monroe is a symbol of timeless beauty."]]}, {"nom": "Feelings and self-image", "mots": [["self-confident", "sûr(e) de soi", "Ashley Graham is self-confident."], ["self-conscious", "gêné(e) par son apparence, complexé(e)", "Many teenagers feel self-conscious on social media."], ["self-esteem", "estime de soi", "Filtered photos can damage self-esteem."], ["insecure", "qui manque de confiance en soi", "Trolls are often insecure."], ["confident", "confiant(e)", "She looks confident in the photo."], ["proud", "fier / fière", "She is proud of her body."], ["ashamed", "honteux / honteuse", "Nobody should feel ashamed of their body."], ["body image", "image que l'on a de son corps", "Social media affects body image."], ["troll", "personne qui harcèle en ligne", "Ashley Graham answers trolls with love."]]}, {"nom": "Questioning standards", "mots": [["to challenge", "remettre en question", "Some brands challenge beauty standards."], ["to defy", "défier, aller contre", "Marilyn Monroe defied traditional beauty standards."], ["to defy traditional beauty standards", "défier les standards de beauté traditionnels", "Many celebrities defy traditional beauty standards."], ["to embrace", "accepter pleinement, assumer", "Ashley Graham embraces her body."], ["mainstream", "courant dominant", "Mainstream media used to show one type of body."], ["to reinforce", "renforcer", "Some images reinforce stereotypes."], ["standard", "norme, standard", "Beauty standards change with time."]]}, {"nom": "Media and social media", "mots": [["advertisement / campaign", "publicité / campagne", "The Good American campaign features diverse models."], ["influencer", "influenceur / influenceuse", "Many influencers post filtered photos."], ["to feature", "mettre en avant, montrer", "The campaign features plus-size models."], ["to promote", "promouvoir", "The brand promotes self-acceptance."], ["to represent / representation", "représenter / représentation", "Representation matters for teenagers."], ["filtered", "filtré(e)", "Many photos are filtered."], ["retouched", "retouché(e)", "Ashley Graham refuses to retouch her photos."], ["stardom", "célébrité, statut de star", "Stardom puts a lot of pressure on appearance."]]}]}
  ],
  quiz: [
    {
      id: "weather-6e", titre: "What's the weather like?", classe: "6e",
      texte: "Weather vocabulary. Quiz d'exemple.",
      questions: [
        { q: "The sun is shining. It's…", choix: ["sunny", "rainy", "snowy", "foggy"], bonne: 0 , pourquoi: "The sun is shining = le soleil brille → it's sunny (sun + y = ensoleillé).", faux: {"rainy": "rainy = pluvieux (rain = la pluie).", "snowy": "snowy = neigeux (snow = la neige).", "foggy": "foggy = brumeux (fog = le brouillard)."} },
        { q: "Take your umbrella! It's…", choix: ["windy", "raining", "sunny", "hot"], bonne: 1 , pourquoi: "On prend un parapluie (umbrella) quand il pleut : it's raining.", faux: {"windy": "windy = il y a du vent : le parapluie ne sert pas à grand-chose !", "sunny": "sunny = ensoleillé : pas besoin de parapluie.", "hot": "hot = il fait chaud : ça ne parle pas de la pluie."} },
        { q: "Brr! It's very…", choix: ["hot", "warm", "cold", "sunny"], bonne: 2 , pourquoi: "« Brr! » exprime le froid → it's very cold.", faux: {"hot": "hot = chaud : c'est le contraire de cold.", "warm": "warm = doux, tiède : on ne dit pas « Brr! » quand il fait doux.", "sunny": "sunny parle du soleil, pas de la température."} },
        { q: "Which question asks about the weather?", choix: ["How are you?", "What's the weather like?", "What time is it?", "Where are you from?"], bonne: 1 , pourquoi: "Pour demander le temps qu'il fait : What's the weather like? (= Quel temps fait-il ?).", faux: {"How are you?": "How are you? = Comment vas-tu ?", "What time is it?": "What time is it? = Quelle heure est-il ?", "Where are you from?": "Where are you from? = D'où viens-tu ?"} },
        { q: "There are lots of clouds. It's…", choix: ["cloudy", "snowing", "sunny", "stormy"], bonne: 0 , pourquoi: "clouds = nuages → cloudy = nuageux (cloud + y).", faux: {"snowing": "it's snowing = il neige.", "sunny": "sunny = ensoleillé : avec beaucoup de nuages, on ne voit pas le soleil.", "stormy": "stormy = orageux (storm = l'orage)."} },
        { q: "\"It's snowing\" in French is…", choix: ["Il pleut", "Il neige", "Il fait beau", "Il y a du vent"], bonne: 1 , pourquoi: "snow = la neige → it's snowing = il neige (en ce moment).", faux: {"Il pleut": "Il pleut = it's raining.", "Il fait beau": "Il fait beau = it's sunny / it's nice.", "Il y a du vent": "Il y a du vent = it's windy."} }
      ]
    },
    {
      id: "beauty-2nde", titre: "Beauty standards in the USA", classe: "2nde", sq: "sq-2nde-1-1",
      texte: "Vocabulary and tenses of the unit.",
      questions: [
        { q: "A model who wears bigger sizes is a…", choix: ["plus-size model", "slender model", "fair model", "homely model"], bonne: 0 , pourquoi: "plus-size = grande taille : on parle des mannequins qui portent des tailles plus grandes.", faux: {"slender model": "slender = mince : c'est le contraire !", "fair model": "fair = clair (de peau, de cheveux) ou juste, équitable.", "homely model": "homely = peu attirant (en anglais américain) : rien à voir avec la taille."} },
        { q: "\"Self-esteem\" means…", choix: ["l'estime de soi", "la timidité", "la célébrité", "la jalousie"], bonne: 0 , pourquoi: "self = soi-même, esteem = l'estime → self-esteem = l'estime de soi.", faux: {"la timidité": "la timidité = shyness.", "la célébrité": "la célébrité = fame.", "la jalousie": "la jalousie = jealousy."} },
        { q: "A photo that has been changed on a computer is…", choix: ["unretouched", "retouched", "inclusive", "curvy"], bonne: 1 , pourquoi: "retouched = retouché(e) : la photo a été modifiée.", faux: {"unretouched": "Attention au préfixe un- (= non) : unretouched = NON retouchée, c'est le contraire.", "inclusive": "inclusive = qui inclut tout le monde : ça ne décrit pas une photo modifiée.", "curvy": "curvy = qui a des formes (pour un corps)."} },
        { q: "\"To embrace your body\" means…", choix: ["to hide it", "to change it", "to accept and love it", "to compare it"], bonne: 2 , pourquoi: "to embrace = accueillir, accepter pleinement (et aussi serrer dans ses bras).", faux: {"to hide it": "to hide = cacher : c'est le contraire d'embrace.", "to change it": "to change = changer : embrace, c'est accepter tel quel.", "to compare it": "to compare = comparer."} },
        { q: "A brand that sells clothes for all bodies is…", choix: ["exclusive", "inclusive", "skinny", "filtered"], bonne: 1 , pourquoi: "inclusive = inclusif : qui inclut tout le monde, toutes les morphologies.", faux: {"exclusive": "exclusive = exclusif, réservé à certains : c'est le contraire.", "skinny": "skinny = très mince : un adjectif pour une personne, pas pour une marque.", "filtered": "filtered = filtré (une photo avec un filtre)."} },
        { q: "In the 1950s, Marilyn Monroe ___ a beauty icon.", choix: ["is", "has been", "was", "were"], bonne: 2 , pourquoi: "In the 1950s = une période passée et terminée → prétérit : was.", faux: {"is": "is = présent : or les années 1950 sont terminées.", "has been": "Le present perfect ne s'emploie pas avec une date passée précise comme « in the 1950s ».", "were": "were = pluriel (they were). Marilyn Monroe = she → was."} },
        { q: "Beauty standards ___ a lot since the 1950s.", choix: ["changed", "have changed", "change", "are change"], bonne: 1 , pourquoi: "since + point de départ : l'action commence dans le passé et continue jusqu'à aujourd'hui → present perfect : have changed.", faux: {"changed": "Le prétérit coupe l'action du présent. Avec since, on garde le lien avec aujourd'hui → present perfect.", "change": "change = présent simple : il ne montre pas l'évolution depuis les années 1950.", "are change": "« are change » n'existe pas : be + V-ing (are changing) ou have + participe passé (have changed)."} },
        { q: "Today, many teenagers ___ filters on social media.", choix: ["use", "used", "uses", "have use"], bonne: 0 , pourquoi: "Today = une habitude d'aujourd'hui → présent simple. many teenagers = they → use (sans -s).", faux: {"used": "used = prétérit : or la phrase commence par Today.", "uses": "Le -s du présent ne va qu'avec he / she / it. many teenagers = they.", "have use": "« have use » n'existe pas : il faudrait have used (present perfect)."} },
        { q: "Timothée Chalamet was ___ because he didn't have \"the right body\".", choix: ["empowered", "rejected", "embraced", "retouched"], bonne: 1 , pourquoi: "to reject = rejeter, refuser : on ne l'a pas choisi à cause de son corps.", faux: {"empowered": "empowered = rendu plus fort, plus confiant : c'est l'inverse du sens de la phrase.", "embraced": "embraced = accepté, accueilli : ce n'est pas ce qui lui est arrivé.", "retouched": "retouched = retouché : on retouche une photo, pas une personne."} },
        { q: "\"Body shaming\" is…", choix: ["loving your body", "criticizing someone's body", "a fashion brand", "a type of filter"], bonne: 1 , pourquoi: "to shame = faire honte → body shaming = critiquer ou se moquer du corps de quelqu'un.", faux: {"loving your body": "C'est le contraire : aimer son corps, c'est la body positivity.", "a fashion brand": "Ce n'est pas une marque : c'est un comportement.", "a type of filter": "Ce n'est pas un filtre : c'est un comportement blessant."} },
        { q: "Where is the stress? self-confident", choix: ["SELF-confident", "self-CONfident", "self-confiDENT", "no stress"], bonne: 1 , pourquoi: "Avec self-, l'accent tombe sur le mot principal : self-CONfident (comme CONfident).", faux: {"SELF-confident": "self- est un préfixe : on accentue le mot principal, CONfident.", "self-confiDENT": "-dent est une syllabe faible : on dit CONfident.", "no stress": "Tout mot anglais de plusieurs syllabes a une syllabe accentuée."} },
        { q: "Choose the right linker: Marilyn Monroe was curvy, ___ models were very thin in the 1990s.", choix: ["whereas", "because", "so", "as well as"], bonne: 0 , pourquoi: "whereas = alors que : il oppose deux faits (des formes dans les années 50 ≠ très minces dans les années 90).", faux: {"because": "because = parce que : il exprime une cause, pas une opposition.", "so": "so = donc : il exprime une conséquence.", "as well as": "as well as = ainsi que : il ajoute, il n'oppose pas."} }
      ]
    }
  ]
};
