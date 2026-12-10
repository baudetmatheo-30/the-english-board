/* English Quest — contenu des quêtes.
   Types de questions :
   mcq   : { t:'mcq', q, c:[choix], a:index de la bonne réponse, w:'pourquoi (fr)', f:{ 'choix faux':'pourquoi c\'est faux' } }
   tf    : { t:'tf', q, a:true|false, w }
   type  : { t:'type', q (avec ___), a:['réponse', 'variante'], h:'indice', w }
   order : { t:'order', q:'consigne', a:'phrase dans le bon ordre', w }            */
window.QUEST = {
  worlds: [
    { id: 'everybody', titre: '#everyBODY', sousTitre: 'Beauty standards in the USA', classe: '2nde', couleur: '#e0607f',
      photo: 'documents/beauty/good-american.jpg', sq: 'sq-2nde-1-1', vocab: 'everybody', quiz: 'beauty-2nde',
      ouvert: 4, // séances jouables (les suivantes s'affichent « bientôt »)
      bossOuvert: false,
      quests: [
        { id: 'eb-1', seance: '2nde-bs-1', icon: '💖', titre: "What's beautiful about you?", questions: [
          { t: 'mcq', q: 'Kindness and personality are examples of…', c: ['inner beauty', 'outer beauty', 'body shape', 'fashion'], a: 0,
            w: "inner = intérieur : la gentillesse (kindness) et la personnalité ne se voient pas, c'est la beauté intérieure.",
            f: { 'outer beauty': "outer = extérieur : la beauté extérieure, c'est ce qu'on voit (le corps, le visage).", 'body shape': 'body shape = la silhouette, la forme du corps.', 'fashion': 'fashion = la mode.' } },
          { t: 'mcq', q: 'Eyes, hair and face are examples of…', c: ['outer beauty', 'inner beauty', 'personality', 'kindness'], a: 0,
            w: "Les yeux, les cheveux et le visage se voient : c'est la beauté extérieure (outer beauty).",
            f: { 'inner beauty': "inner beauty, c'est ce qui ne se voit pas : la gentillesse, la personnalité.", 'personality': 'personality = la personnalité : ce n\'est pas physique.', 'kindness': 'kindness = la gentillesse : ce n\'est pas physique.' } },
          { t: 'tf', q: 'In the video, most people talk about outer beauty (their body, their face).', a: false,
            w: "C'est la surprise de la vidéo : la plupart des gens parlent de beauté intérieure (kindness, personality), pas de leur corps." },
          { t: 'mcq', q: 'Which adjective describes inner beauty?', c: ['kind', 'tall', 'blond', 'slender'], a: 0,
            w: 'kind = gentil(le) : c\'est une qualité intérieure.',
            f: { 'tall': 'tall = grand(e) : ça décrit le corps.', 'blond': 'blond = blond(e) : ça décrit les cheveux.', 'slender': 'slender = mince : ça décrit le corps.' } },
          { t: 'type', q: 'Beauty is ___ : it depends on the person who is looking.', a: ['subjective'], h: 'subjectif / subjective',
            w: 'subjective = subjectif : la beauté dépend du regard de chacun.' },
          { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'Most people talk about inner beauty',
            w: 'Sujet (Most people) + verbe (talk) + about + complément (inner beauty).' },
          { t: 'mcq', q: '"What\'s beautiful about you?" means…', c: ["Qu'est-ce qui est beau chez toi ?", 'Pourquoi es-tu beau ?', 'Qui est beau ?', 'Tu me trouves beau ?'], a: 0,
            w: 'What = qu\'est-ce que, beautiful about you = beau chez toi.',
            f: { 'Pourquoi es-tu beau ?': 'Pourquoi = Why.', 'Qui est beau ?': 'Qui = Who.', 'Tu me trouves beau ?': 'Ce serait : Do you think I\'m beautiful?' } }
        ]},
        { id: 'eb-2', seance: '2nde-bs-2', icon: '👗', titre: 'Good American', questions: [
          { t: 'mcq', q: 'Good American is…', c: ['an inclusive fashion brand', 'a TV show', 'a magazine', 'a model agency'], a: 0,
            w: 'Good American est une marque de mode inclusive (brand = marque).',
            f: { 'a TV show': 'a TV show = une émission de télé.', 'a magazine': 'Le magazine de la séquence, c\'est Teen Vogue (pour la tâche finale).', 'a model agency': 'a model agency = une agence de mannequins.' } },
          { t: 'mcq', q: 'Who founded Good American?', c: ['Khloé Kardashian and Emma Grede', 'Marilyn Monroe', 'Billie Eilish', 'Ashley Graham'], a: 0,
            w: 'La marque a été fondée par Khloé Kardashian et Emma Grede.',
            f: { 'Marilyn Monroe': 'Marilyn Monroe, c\'est l\'icône des années 1950 (séance 3).', 'Billie Eilish': 'Billie Eilish, c\'est la chanteuse de la séance 6.', 'Ashley Graham': 'Ashley Graham, c\'est la mannequin de la séance 5.' } },
          { t: 'mcq', q: 'The collaboration with Zara was a big deal because it included…', c: ['larger sizes', 'only one size', 'no models', 'only actresses'], a: 0,
            w: '« It is really a big deal for Zara to do this and include larger sizes. » : des tailles plus grandes.',
            f: { 'only one size': 'Une seule taille, c\'est le contraire de l\'inclusivité (c\'est Brandy Melville, séance 6).', 'no models': 'La campagne montre justement des mannequins.', 'only actresses': 'Ce sont des mannequins (curve models), pas des actrices.' } },
          { t: 'tf', q: '"Slender" means very curvy.', a: false,
            w: 'slender = mince. curvy = qui a des formes. Ce sont presque des contraires !' },
          { t: 'type', q: 'In the campaign, the models have different body ___ .', a: ['shapes', 'shape'], h: 'silhouettes, formes de corps',
            w: 'body shape = la silhouette. Au pluriel : body shapes.' },
          { t: 'mcq', q: '"Height" means…', c: ['la taille (combien on mesure)', 'la taille de vêtement', 'le poids', 'la silhouette'], a: 0,
            w: 'height = la hauteur, combien on mesure. Attention : la taille de vêtement, c\'est size !',
            f: { 'la taille de vêtement': 'La taille de vêtement, c\'est size (larger sizes).', 'le poids': 'le poids = weight.', 'la silhouette': 'la silhouette = body shape / figure.' } },
          { t: 'mcq', q: 'Many students first guessed that a thin, white young woman was a model. This idea is a…', c: ['stereotype', 'campaign', 'brand', 'size'], a: 0,
            w: 'Un stereotype, c\'est une idée toute faite : « un mannequin est forcément mince ».',
            f: { 'campaign': 'campaign = une campagne publicitaire.', 'brand': 'brand = une marque.', 'size': 'size = une taille de vêtement.' } }
        ]},
        { id: 'eb-3', seance: '2nde-bs-3', icon: '⭐', titre: 'Iconic beauties', questions: [
          { t: 'mcq', q: 'Marilyn Monroe was a beauty icon of the…', c: ['1950s', '1990s', '2010s', '1920s'], a: 0,
            w: 'Marilyn Monroe est l\'icône de beauté des années 1950 (the 1950s).',
            f: { '1990s': 'Dans les années 1990, la mode était aux mannequins très minces.', '2010s': 'Les années 2010, c\'est l\'époque des réseaux sociaux et des filtres.', '1920s': 'Marilyn Monroe est née en 1926 : elle était bébé !' } },
          { t: 'type', q: 'Michelle Williams, Lana Del Rey and Violet Chachki ___ Marilyn Monroe. (to copy, past)', a: ['copied'], h: 'copier, au prétérit',
            w: 'copy → copied : consonne + y → ied au prétérit.' },
          { t: 'mcq', q: '"Timeless beauty" means…', c: ['une beauté intemporelle', 'une beauté pressée', 'une beauté démodée', 'une beauté sans temps libre'], a: 0,
            w: 'time = le temps, -less = sans → timeless = qui ne vieillit pas, intemporel.',
            f: { 'une beauté démodée': 'C\'est le contraire : timeless = toujours à la mode.', 'une beauté pressée': 'pressé = in a hurry.', 'une beauté sans temps libre': 'Le suffixe -less veut dire « sans », mais timeless = qui traverse le temps.' } },
          { t: 'mcq', q: 'In the 1950s, Marilyn Monroe ___ the beauty ideal.', c: ['was', 'is', 'has been', 'be'], a: 0,
            w: 'In the 1950s = une époque passée et terminée → prétérit : was.',
            f: { 'is': 'is = présent, or les années 1950 sont terminées.', 'has been': 'Le present perfect ne s\'emploie pas avec une date passée précise.', 'be': 'be est la base verbale : il faut conjuguer.' } },
          { t: 'tf', q: 'Being iconic means influencing only one period of time.', a: false,
            w: 'Being iconic means lasting through generations : une icône traverse les générations.' },
          { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'Marilyn Monroe remains an icon of beauty',
            w: 'to remain = rester, demeurer : elle est toujours une icône aujourd\'hui (présent).' },
          { t: 'mcq', q: 'How do you pronounce the -ed in "copied"?', c: ['/d/', '/t/', '/ɪd/'], a: 0,
            w: 'Après un son voisé (ici le son /i/), -ed se prononce /d/.',
            f: { '/t/': '/t/, c\'est après un son sourd : liked, watched.', '/ɪd/': '/ɪd/, c\'est seulement après t ou d : posted, rejected.' } }
        ]},
        { id: 'eb-4', seance: '2nde-bs-4', icon: '🎬', titre: 'Timothée Chalamet', questions: [
          { t: 'mcq', q: 'At the beginning of his career, Chalamet asked for…', c: ['big action roles', 'singing roles', 'cooking shows', 'no roles at all'], a: 0,
            w: 'Il voulait de grands rôles dans des films d\'action.',
            f: { 'singing roles': 'Ce n\'est pas ce qu\'il raconte dans l\'interview.', 'cooking shows': 'cooking shows = émissions de cuisine.', 'no roles at all': 'Au contraire, il demandait des rôles !' } },
          { t: 'mcq', q: 'He was repeatedly rejected by agents because of his…', c: ['body', 'voice', 'accent', 'age'], a: 0,
            w: 'Les agents le refusaient à cause de son corps : il ne correspondait pas au physique attendu.',
            f: { 'voice': 'Ce n\'est pas sa voix qui posait problème.', 'accent': 'Ce n\'est pas son accent.', 'age': 'Ce n\'est pas son âge.' } },
          { t: 'type', q: 'He was considered too ___ .', a: ['skinny', 'thin'], h: 'maigre',
            w: 'skinny = maigre (thin = mince).' },
          { t: 'mcq', q: 'So he decided to try ___ instead.', c: ['indie projects', 'sports', 'politics', 'fashion design'], a: 0,
            w: 'indie projects = des films indépendants, plus petits.',
            f: { 'sports': 'Il est resté acteur !', 'politics': 'Il est resté acteur !', 'fashion design': 'Il est resté acteur !' } },
          { t: 'mcq', q: 'This brought him ___ .', c: ['stardom', 'rejection', 'anxiety', 'a size'], a: 0,
            w: 'stardom = le statut de star, la célébrité.',
            f: { 'rejection': 'rejection = le rejet : c\'était avant.', 'anxiety': 'anxiety = l\'anxiété.', 'a size': 'a size = une taille de vêtement.' } },
          { t: 'mcq', q: 'Chalamet ___ rejected many times at the beginning of his career.', c: ['was', 'is', 'has been', 'will be'], a: 0,
            w: 'Le début de sa carrière est terminé → prétérit : was rejected (passif).',
            f: { 'is': 'is = présent : ce n\'est plus le cas aujourd\'hui.', 'has been': 'Le present perfect relie au présent ; ici, c\'est une période terminée.', 'will be': 'will = futur.' } },
          { t: 'mcq', q: 'Today, he has managed to ___ in blockbuster movies.', c: ['star', 'starred', 'starring', 'stars'], a: 0,
            w: 'Après to (to manage to…), on met la base verbale : to star.',
            f: { 'starred': 'Après to, pas de -ed.', 'starring': 'Après to, pas de -ing.', 'stars': 'Après to, pas de -s.' } },
          { t: 'tf', q: 'The message of his story is: his path was different, not worse.', a: true,
            w: 'Oui : son parcours a été différent, pas moins bon.' }
        ]},
        { id: 'eb-5', seance: '2nde-bs-5', icon: '💪', titre: 'Ashley Graham', questions: [
          { t: 'mcq', q: 'Ashley Graham is a…', c: ['plus-size model', 'singer', 'Hollywood actor', 'fashion brand'], a: 0,
            w: 'Ashley Graham est une mannequin grande taille (plus-size model).',
            f: { 'singer': 'La chanteuse de la séquence, c\'est Billie Eilish.', 'Hollywood actor': 'L\'acteur de la séquence, c\'est Timothée Chalamet.', 'fashion brand': 'La marque, c\'est Good American.' } },
          { t: 'mcq', q: 'Ashley Graham answers trolls with…', c: ['love', 'anger', 'insults', 'lawyers'], a: 0,
            w: 'Elle répond aux trolls avec bienveillance (love), pas avec de la colère.',
            f: { 'anger': 'anger = la colère : ce n\'est pas son choix.', 'insults': 'Elle ne répond pas par des insultes.', 'lawyers': 'lawyers = des avocats.' } },
          { t: 'tf', q: 'Ashley Graham retouches all her photos.', a: false,
            w: 'Au contraire : elle refuse de retoucher ses photos (she refuses to retouch her photos).' },
          { t: 'mcq', q: 'A troll is…', c: ['someone who harasses people online', 'a fashion designer', 'a filter', 'a supermodel'], a: 0,
            w: 'Un troll, c\'est une personne qui harcèle ou provoque les autres en ligne.',
            f: { 'a fashion designer': 'Un styliste = a fashion designer.', 'a filter': 'Un filtre = a filter.', 'a supermodel': 'Un top-modèle = a supermodel.' } },
          { t: 'type', q: 'Ashley Graham ___ her body. (to embrace, present)', a: ['embraces'], h: 'accepter pleinement, au présent',
            w: 'She → -s au présent simple : she embraces.' },
          { t: 'mcq', q: 'Where is the stress? plus-size', c: ['PLUS-size', 'plus-SIZE', 'no stress'], a: 1,
            w: 'Dans les adjectifs composés, l\'accent tombe souvent sur le 2e élément : plus-SIZE, self-CONfident, well-KNOWN.',
            f: { 'PLUS-size': 'On accentue le 2e élément de l\'adjectif composé.', 'no stress': 'Tout mot de plusieurs syllabes a une syllabe accentuée.' } },
          { t: 'mcq', q: 'In a listening test, what should you do first?', c: ['Read the questions and make hypotheses', 'Write every word you hear', 'Translate everything', 'Wait for the end'], a: 0,
            w: 'Avant d\'écouter, on lit les consignes et on fait des hypothèses : on sait alors quoi chercher.',
            f: { 'Write every word you hear': 'Impossible et inutile : on repère les mots-clés.', 'Translate everything': 'On ne traduit pas mot à mot, on cherche le sens.', 'Wait for the end': 'On écoute de façon active dès le début.' } }
        ]},
        { id: 'eb-6', seance: '2nde-bs-6', icon: '📱', titre: "Accepting one's body", questions: [
          { t: 'mcq', q: 'Filters give the illusion that people are…', c: ['more beautiful than in reality', 'older than in reality', 'less popular', 'invisible'], a: 0,
            w: 'Les filtres font croire que les gens sont plus beaux qu\'en réalité.',
            f: { 'older than in reality': 'Les filtres rajeunissent plutôt.', 'less popular': 'Ce n\'est pas l\'effet des filtres.', 'invisible': 'Ce n\'est pas l\'effet des filtres.' } },
          { t: 'mcq', q: 'Brandy Melville is a brand that…', c: ['offers only one size', 'is very inclusive', 'sells filters', 'makes movies'], a: 0,
            w: 'Brandy Melville ne propose qu\'une seule taille : c\'est une marque non inclusive.',
            f: { 'is very inclusive': 'L\'exemple de marque inclusive, c\'est Good American.', 'sells filters': 'C\'est une marque de vêtements.', 'makes movies': 'C\'est une marque de vêtements.' } },
          { t: 'tf', q: 'Billie Eilish says that Brandy Melville distorted her body image when she was a child.', a: true,
            w: 'Oui : enfant, elle n\'était pas mince, et cette marque « une seule taille » a déformé l\'image qu\'elle avait de son corps.' },
          { t: 'type', q: 'Filters can damage teenagers\' self-___ .', a: ['esteem'], h: 'l\'estime de soi',
            w: 'self-esteem = l\'estime de soi.' },
          { t: 'mcq', q: '"Retouched" is a synonym of…', c: ['edited', 'natural', 'flawless', 'curvy'], a: 0,
            w: 'retouched = edited : modifié(e), retouché(e).',
            f: { 'natural': 'natural = naturel : c\'est le contraire.', 'flawless': 'flawless = sans défaut : c\'est souvent le RÉSULTAT d\'une retouche.', 'curvy': 'curvy = qui a des formes.' } },
          { t: 'mcq', q: 'Billie Eilish ___ her opinion about her body since she was a child.', c: ['has changed', 'changed', 'changes', 'is change'], a: 0,
            w: 'since + point de départ, avec un lien au présent → present perfect : has changed.',
            f: { 'changed': 'Avec since, on garde le lien avec aujourd\'hui → present perfect.', 'changes': 'Le présent simple ne montre pas l\'évolution depuis l\'enfance.', 'is change': '« is change » n\'existe pas.' } },
          { t: 'mcq', q: '"To empower" means…', c: ['donner de la force, de la confiance', 'vider', 'filtrer', 'complexer'], a: 0,
            w: 'power = le pouvoir → to empower = donner du pouvoir, de la confiance.',
            f: { 'vider': 'vider = to empty.', 'filtrer': 'filtrer = to filter.', 'complexer': 'complexé = self-conscious.' } }
        ]},
        { id: 'eb-7', seance: '2nde-bs-7', icon: '🔍', titre: 'Spot and fix the mistakes', questions: [
          { t: 'mcq', q: 'Which word is wrong? "In the 1950s, beauty standards are very strict."', c: ['are', 'In', 'standards', 'strict'], a: 0,
            w: 'In the 1950s = passé terminé → were, pas are.',
            f: { 'In': 'In the 1950s est correct.', 'standards': 'standards est correct (pluriel).', 'strict': 'strict est correct.' } },
          { t: 'type', q: 'Corrige : "Today, Ashley Graham embrace her body." → Today, Ashley Graham ___ her body.', a: ['embraces'], h: 'accord du verbe',
            w: 'Ashley Graham = she → -s au présent simple : embraces.' },
          { t: 'mcq', q: 'Choose the correct sentence.', c: ['Beauty standards changed in 1990.', 'Beauty standards have changed in 1990.', 'Beauty standards has changed in 1990.', 'Beauty standards change in 1990.'], a: 0,
            w: 'Avec une date précise du passé (in 1990) → prétérit.',
            f: { 'Beauty standards have changed in 1990.': 'Pas de present perfect avec une date passée précise.', 'Beauty standards has changed in 1990.': 'standards est pluriel → have, et de toute façon pas de present perfect avec une date.', 'Beauty standards change in 1990.': 'Le présent ne convient pas pour 1990.' } },
          { t: 'mcq', q: 'Choose the correct sentence.', c: ['Beauty is subjective.', 'The beauty is subjective.', 'A beauty is subjective.', 'Beauty are subjective.'], a: 0,
            w: 'Pour une idée générale, pas d\'article en anglais : Beauty is subjective.',
            f: { 'The beauty is subjective.': 'the = une beauté précise. Pour une idée générale : pas d\'article.', 'A beauty is subjective.': 'a beauty = une belle personne.', 'Beauty are subjective.': 'Beauty est singulier → is.' } },
          { t: 'mcq', q: 'Since the 1950s, beauty standards ___ a lot.', c: ['have changed', 'changed', 'has changed', 'are changing since'], a: 0,
            w: 'since + lien avec aujourd\'hui → present perfect ; standards est pluriel → have changed.',
            f: { 'changed': 'Le prétérit coupe le lien avec aujourd\'hui.', 'has changed': 'standards est pluriel → have.', 'are changing since': 'Avec since, on utilise le present perfect.' } },
          { t: 'type', q: 'Corrige : "She are a plus-size model." → She ___ a plus-size model.', a: ['is'], h: 'to be',
            w: 'she → is.' },
          { t: 'mcq', q: 'Ashley Graham is a model ___ an activist.', c: ['as well as', 'whereas', 'despite', 'because'], a: 0,
            w: 'as well as = ainsi que : on AJOUTE une information.',
            f: { 'whereas': 'whereas = alors que : il OPPOSE deux idées.', 'despite': 'despite = malgré.', 'because': 'because = parce que : une cause.' } }
        ]}
      ],
      boss: { id: 'eb-boss', icon: '👑', titre: 'Final boss: the Teen Vogue challenge', questions: [
        { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'Back then beauty standards were very strict',
          w: 'Back then = à l\'époque → prétérit : were.' },
        { t: 'mcq', q: 'Nowadays, many brands ___ diversity.', c: ['promote', 'promoted', 'promoting', 'has promote'], a: 0,
          w: 'Nowadays = aujourd\'hui, une habitude → présent simple ; brands = they → promote.',
          f: { 'promoted': 'Le prétérit ne va pas avec nowadays.', 'promoting': 'Il manque l\'auxiliaire (are promoting).', 'has promote': '« has promote » n\'existe pas.' } },
        { t: 'mcq', q: 'Which example shows inclusivity?', c: ['the Good American campaign', 'Brandy Melville\'s one size', 'filtered photos', 'retouched ads'], a: 0,
          w: 'La campagne Good American montre des corps et des origines variés.',
          f: { 'Brandy Melville\'s one size': 'Une seule taille, c\'est exclure.', 'filtered photos': 'Les filtres imposent un idéal irréaliste.', 'retouched ads': 'Les pubs retouchées imposent un idéal irréaliste.' } },
        { t: 'type', q: 'Marilyn Monroe ___ traditional beauty standards. (to defy, past)', a: ['defied'], h: 'défier, au prétérit',
          w: 'defy → defied : consonne + y → ied.' },
        { t: 'mcq', q: 'How do you pronounce the final -s in "models"?', c: ['/z/', '/s/', '/ɪz/'], a: 0,
          w: 'Après un son voisé (ici /l/), le -s se prononce /z/.',
          f: { '/s/': '/s/, c\'est après un son sourd : hats, books.', '/ɪz/': '/ɪz/, c\'est après s, z, sh, ch : sizes, brushes.' } },
        { t: 'mcq', q: 'Which one is a NEGATIVE impact of beauty standards?', c: ['anxiety', 'self-acceptance', 'inclusivity', 'diversity'], a: 0,
          w: 'anxiety = l\'anxiété : c\'est un effet négatif.',
          f: { 'self-acceptance': 'L\'acceptation de soi est un effet positif.', 'inclusivity': 'L\'inclusivité est un effet positif.', 'diversity': 'La diversité est un effet positif.' } },
        { t: 'tf', q: 'In American English, "homely" means attractive.', a: false,
          w: 'Piège ! En anglais américain, homely = peu attirant (plain, unattractive).' },
        { t: 'mcq', q: '"Body positivity" means…', c: ['accepting all kinds of bodies', 'criticizing bodies', 'going on a diet', 'using filters'], a: 0,
          w: 'body positivity = accepter tous les corps, avoir une image positive de son corps.',
          f: { 'criticizing bodies': 'Ça, c\'est le body shaming.', 'going on a diet': 'to go on a diet = faire un régime.', 'using filters': 'Les filtres vont plutôt contre la body positivity.' } },
        { t: 'mcq', q: 'In your Teen Vogue article, how many precise examples must you give at least?', c: ['2', '1', '5', '10'], a: 0,
          w: 'Au moins 2 exemples précis : Marilyn Monroe, Good American, Ashley Graham, Timothée Chalamet ou Billie Eilish.',
          f: { '1': 'Il en faut au moins 2.', '5': '5, c\'est le nombre de mots de vocabulaire à utiliser.', '10': 'Il en faut au moins 2.' } },
        { t: 'type', q: 'Teen Vogue is a ___ for teenagers.', a: ['magazine'], h: 'un magazine',
          w: 'magazine = un magazine (même mot qu\'en français, mais prononcé /ˌmæɡəˈziːn/).' }
      ]}
    }
  ]
};

/* Activités en plus du Challenge, pour chaque séance :
   mots   : [anglais, français] → activité « Words » générée automatiquement (associer, traduire, QCM)
   lesson : questions sur la trace écrite / le cours (mêmes types que plus haut) */
window.QUEST_EXTRA = {
  'eb-1': {
    mots: [['inner beauty', 'la beauté intérieure'], ['outer beauty', 'la beauté extérieure'], ['kindness', 'la gentillesse'], ['personality', 'la personnalité'], ['face', 'le visage'], ['body', 'le corps'], ['subjective', 'subjectif'], ['eyes', 'les yeux'], ['smile', 'le sourire'], ['beautiful', 'beau, belle']],
    lesson: [
      { t: 'type', q: 'In this video, most people talk about ___ beauty.', a: ['inner'], h: 'intérieure', w: 'inner beauty = la beauté intérieure.' },
      { t: 'type', q: 'Inner beauty: kindness and ___ .', a: ['personality'], h: 'la personnalité', w: 'personality = la personnalité.' },
      { t: 'type', q: 'Outer beauty: the body and the ___ .', a: ['face'], h: 'le visage', w: 'face = le visage.' },
      { t: 'tf', q: 'Most people in the video talk about their body and their face.', a: false, w: 'Non : la plupart parlent de beauté intérieure (inner beauty).' },
      { t: 'mcq', q: '"Instead of" means…', c: ['au lieu de', 'à cause de', 'en plus de', 'grâce à'], a: 0, w: 'instead of = au lieu de.',
        f: { 'à cause de': 'à cause de = because of.', 'en plus de': 'en plus de = in addition to.', 'grâce à': 'grâce à = thanks to.' } },
      { t: 'order', q: 'Remets la phrase de la trace écrite dans l\'ordre.', a: 'Outer beauty is about the body and the face', w: 'Outer beauty (sujet) + is about (parle de) + the body and the face.' }
    ]
  },
  'eb-2': {
    mots: [['brand', 'une marque'], ['inclusive', 'inclusif, inclusive'], ['plus-size', 'grande taille'], ['curvy', 'qui a des formes'], ['slender', 'mince'], ['body shape', 'la silhouette'], ['height', 'la taille (hauteur)'], ['weight', 'le poids'], ['larger sizes', 'des tailles plus grandes'], ['self-conscious', 'complexé(e)'], ['to feel confident', 'se sentir sûr(e) de soi'], ['skin color', 'la couleur de peau']],
    lesson: [
      { t: 'type', q: 'Good American is an ___ fashion brand.', a: ['inclusive'], h: 'inclusive', w: 'inclusive = qui inclut tout le monde.' },
      { t: 'type', q: 'It was founded by Emma Grede and Khloe ___ .', a: ['kardashian'], h: 'K…', w: 'Khloé Kardashian et Emma Grede ont fondé Good American.' },
      { t: 'type', q: 'They worked with ___ for the first time on a major collaboration.', a: ['zara'], h: 'une marque espagnole', w: 'La collaboration avec Zara incluait des tailles plus grandes.' },
      { t: 'mcq', q: 'The campaign was cast with well-known curve models, including Precious Lee and…', c: ['Devyn Garcia', 'Marilyn Monroe', 'Billie Eilish', 'Lana Del Rey'], a: 0, w: 'Precious Lee et Devyn Garcia sont des curve models.',
        f: { 'Marilyn Monroe': 'Marilyn Monroe, c\'est la séance 3.', 'Billie Eilish': 'Billie Eilish, c\'est la séance 6.', 'Lana Del Rey': 'Lana Del Rey a copié Marilyn Monroe (séance 3).' } },
      { t: 'type', q: 'Different body shapes: from slender to ___ .', a: ['curvy'], h: 'qui a des formes', w: 'slender (mince) ≠ curvy (qui a des formes).' },
      { t: 'mcq', q: 'The brand wants people to feel ___ instead of self-conscious.', c: ['confident', 'ashamed', 'skinny', 'filtered'], a: 0, w: 'to feel confident = se sentir sûr(e) de soi.',
        f: { 'ashamed': 'ashamed = honteux : c\'est le contraire.', 'skinny': 'skinny = maigre.', 'filtered': 'filtered = filtré.' } },
      { t: 'mcq', q: '"By showing this range of bodies" means…', c: ['En montrant cette variété de corps', 'Pour cacher ces corps', 'Après avoir montré un seul corps', 'Sans montrer de corps'], a: 0, w: 'by + V-ing = en + participe présent : en montrant.',
        f: { 'Pour cacher ces corps': 'cacher = to hide.', 'Après avoir montré un seul corps': 'range = une gamme, une variété : il y en a plusieurs.', 'Sans montrer de corps': 'sans = without.' } },
      { t: 'order', q: 'Remets la phrase de la trace écrite dans l\'ordre.', a: 'Good American defies traditional beauty standards', w: 'to defy = défier, aller contre.' }
    ]
  },
  'eb-3': {
    mots: [['timeless beauty', 'la beauté intemporelle'], ['iconic', 'emblématique, culte'], ['to copy', 'copier'], ['to remain', 'rester, demeurer'], ['to last', 'durer'], ['a generation', 'une génération'], ['looks', 'l\'apparence physique'], ['an actress', 'une actrice'], ['nowadays', 'de nos jours'], ['beauty standards', 'les normes de beauté']],
    lesson: [
      { t: 'mcq', q: 'They copied Marilyn Monroe because of her timeless beauty and her iconic ___ .', c: ['style', 'size', 'brand', 'filter'], a: 0, w: 'her iconic style = son style culte.',
        f: { 'size': 'size = une taille de vêtement.', 'brand': 'brand = une marque.', 'filter': 'filter = un filtre.' } },
      { t: 'type', q: 'Nowadays, Marilyn Monroe ___ an icon of beauty. (to remain)', a: ['remains'], h: 'au présent, avec she', w: 'she → remains (-s au présent simple).' },
      { t: 'type', q: 'Being iconic means lasting through ___ .', a: ['generations'], h: 'des générations', w: 'lasting through generations = traverser les générations.' },
      { t: 'mcq', q: 'She is the beauty ___ in the USA.', c: ['standard', 'stardom', 'troll', 'height'], a: 0, w: 'the beauty standard = la norme de beauté.',
        f: { 'stardom': 'stardom = la célébrité.', 'troll': 'troll = un harceleur en ligne.', 'height': 'height = la taille (hauteur).' } },
      { t: 'tf', q: 'People will remember her for her looks and for being an actress.', a: true, w: 'Oui : pour son apparence (her looks) et pour sa carrière d\'actrice.' },
      { t: 'mcq', q: '"Because of" means…', c: ['à cause de, grâce à', 'au lieu de', 'malgré', 'ensuite'], a: 0, w: 'because of + nom = à cause de / grâce à.',
        f: { 'au lieu de': 'au lieu de = instead of.', 'malgré': 'malgré = despite.', 'ensuite': 'ensuite = then.' } },
      { t: 'order', q: 'Remets la phrase de la trace écrite dans l\'ordre.', a: 'Being iconic means lasting through generations', w: 'Being iconic (sujet en -ing) + means + lasting through generations.' }
    ]
  },
  'eb-4': {
    mots: [['a challenge', 'un défi, une difficulté'], ['a career', 'une carrière'], ['to reject', 'rejeter, refuser'], ['skinny', 'maigre'], ['indie projects', 'des films indépendants'], ['stardom', 'la célébrité'], ['a blockbuster', 'un film à gros budget'], ['a path', 'un parcours'], ['to manage to', 'réussir à'], ['despite', 'malgré'], ['discouraging', 'décourageant'], ['to prove oneself', 'faire ses preuves']],
    lesson: [
      { t: 'type', q: 'Timothée Chalamet ___ many challenges at the beginning of his career. (to face, past)', a: ['faced'], h: 'prétérit de to face', w: 'face → faced (prétérit régulier).' },
      { t: 'type', q: 'He was repeatedly ___ by agents. (to reject)', a: ['rejected'], h: 'participe passé', w: 'was rejected = a été refusé (passif) ; -ed se prononce /ɪd/ après t.' },
      { t: 'mcq', q: 'He was rejected because of his ___ ; he was considered too skinny.', c: ['body', 'voice', 'family', 'age'], a: 0, w: 'À cause de son corps : trop maigre (too skinny).',
        f: { 'voice': 'Ce n\'est pas sa voix.', 'family': 'Ce n\'est pas sa famille.', 'age': 'Ce n\'est pas son âge.' } },
      { t: 'type', q: 'He decided to try ___ projects instead.', a: ['indie'], h: 'indépendants', w: 'indie projects = des films indépendants.' },
      { t: 'type', q: 'This brought him ___ .', a: ['stardom'], h: 'la célébrité', w: 'stardom = le statut de star.' },
      { t: 'mcq', q: 'Today, he has also managed to star in blockbuster movies, like…', c: ['Dune', 'Titanic', 'Grease', 'Jaws'], a: 0, w: 'Dune (2021) est un blockbuster avec Timothée Chalamet.',
        f: { 'Titanic': 'Titanic (1997) : Chalamet avait 2 ans !', 'Grease': 'Grease date de 1978.', 'Jaws': 'Jaws (Les Dents de la mer) date de 1975.' } },
      { t: 'mcq', q: '"Despite asking for big action roles" means…', c: ['Malgré ses demandes de grands rôles d\'action', 'Parce qu\'il demandait des rôles d\'action', 'Sans jamais demander de rôles', 'Après avoir joué des rôles d\'action'], a: 0, w: 'despite + V-ing = malgré le fait de…',
        f: { 'Parce qu\'il demandait des rôles d\'action': 'parce que = because.', 'Sans jamais demander de rôles': 'sans = without.', 'Après avoir joué des rôles d\'action': 'après = after.' } },
      { t: 'order', q: 'Remets la phrase de la trace écrite dans l\'ordre.', a: 'This shows that his path was different', w: 'This shows that… = cela montre que…' }
    ]
  },
  'eb-5': {
    mots: [['a plus-size model', 'une mannequin grande taille'], ['a troll', 'un harceleur en ligne'], ['self-confident', 'sûr(e) de soi'], ['to retouch', 'retoucher'], ['proud', 'fier, fière'], ['ashamed', 'honteux, honteuse'], ['to embrace', 'accepter pleinement'], ['to answer', 'répondre'], ['love', 'l\'amour, la bienveillance'], ['body image', 'l\'image de son corps']],
    lesson: [
      { t: 'mcq', q: 'Ashley Graham is a ___ model.', c: ['plus-size', 'skinny', 'curve-less', 'retouched'], a: 0, w: 'plus-size model = mannequin grande taille.',
        f: { 'skinny': 'skinny = maigre.', 'curve-less': 'Ce mot n\'est pas employé.', 'retouched': 'retouched = retouché.' } },
      { t: 'tf', q: 'Ashley Graham feels ashamed of her body.', a: false, w: 'Non : elle est fière de son corps (proud) et sûre d\'elle (self-confident).' },
      { t: 'type', q: 'She answers trolls with ___ .', a: ['love'], h: 'l\'amour', w: 'She answers trolls with love : elle répond avec bienveillance.' },
      { t: 'type', q: 'She refuses to ___ her photos.', a: ['retouch'], h: 'retoucher', w: 'refuse to + base verbale : to retouch.' },
      { t: 'type', q: 'Ashley Graham is self-___ .', a: ['confident'], h: 'sûre d\'elle', w: 'self-confident = sûr(e) de soi. Accent : self-CONfident.' },
      { t: 'mcq', q: 'What is her message?', c: ['Every body is beautiful', 'You must be skinny', 'Hide your body', 'Always use filters'], a: 0, w: 'Son message : tous les corps sont beaux.',
        f: { 'You must be skinny': 'C\'est l\'ancienne norme qu\'elle combat.', 'Hide your body': 'Au contraire, elle montre son corps.', 'Always use filters': 'Elle refuse les retouches.' } },
      { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'She is proud of her body', w: 'to be proud of = être fier de.' }
    ]
  },
  'eb-6': {
    mots: [['a filter', 'un filtre'], ['filtered', 'filtré(e)'], ['retouched', 'retouché(e)'], ['unretouched', 'non retouché(e)'], ['self-esteem', 'l\'estime de soi'], ['to empower', 'donner confiance, du pouvoir'], ['a distortion', 'une déformation'], ['a disorder', 'un trouble'], ['cosmetic surgery', 'la chirurgie esthétique'], ['social media', 'les réseaux sociaux'], ['flawless', 'sans défaut']],
    lesson: [
      { t: 'type', q: 'Filters give the ___ that people are more beautiful than in reality.', a: ['illusion'], h: 'l\'illusion', w: 'illusion = l\'illusion (même mot qu\'en français).' },
      { t: 'tf', q: 'Brandy Melville offers many different sizes.', a: false, w: 'Non : Brandy Melville ne propose qu\'une seule taille (one size).' },
      { t: 'mcq', q: 'Aerie is a brand that shows ___ photos.', c: ['unretouched', 'filtered', 'retouched', 'edited'], a: 0, w: 'Aerie montre des photos non retouchées : c\'est le contre-exemple de Brandy Melville.',
        f: { 'filtered': 'filtered = filtré.', 'retouched': 'retouched = retouché : c\'est le contraire.', 'edited': 'edited = modifié : c\'est le contraire.' } },
      { t: 'type', q: 'Billie Eilish\'s body image was ___ by Brandy Melville. (to distort)', a: ['distorted'], h: 'déformée', w: 'distort → distorted : son image d\'elle-même a été déformée.' },
      { t: 'mcq', q: 'Filtered photos can damage…', c: ['self-esteem', 'sizes', 'brands', 'cameras'], a: 0, w: 'Les photos filtrées peuvent abîmer l\'estime de soi.',
        f: { 'sizes': 'sizes = les tailles.', 'brands': 'brands = les marques.', 'cameras': 'cameras = les appareils photo.' } },
      { t: 'mcq', q: '"Cosmetic surgery" means…', c: ['la chirurgie esthétique', 'le maquillage', 'un produit de beauté', 'un régime'], a: 0, w: 'cosmetic surgery = la chirurgie esthétique.',
        f: { 'le maquillage': 'le maquillage = make-up.', 'un produit de beauté': 'un produit de beauté = a beauty product.', 'un régime': 'un régime = a diet.' } },
      { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'Social media can damage self-esteem', w: 'can + base verbale : can damage.' }
    ]
  },
  'eb-7': {
    mots: [['a mistake', 'une erreur'], ['to spot', 'repérer'], ['to fix', 'corriger'], ['spelling', 'l\'orthographe'], ['a tense', 'un temps (de conjugaison)'], ['in addition to', 'en plus de'], ['as well as', 'ainsi que'], ['whereas', 'alors que (opposition)'], ['while', 'tandis que'], ['however', 'cependant'], ['back then', 'à l\'époque']],
    lesson: [
      { t: 'mcq', q: 'Action terminée dans le passé (in 1950, back then) →', c: ['prétérit', 'present perfect', 'présent simple'], a: 0, w: 'Passé terminé, coupé du présent → prétérit (were, copied…).',
        f: { 'present perfect': 'Le present perfect garde un lien avec aujourd\'hui (since, so far).', 'présent simple': 'Le présent simple, c\'est pour aujourd\'hui ou une habitude.' } },
      { t: 'mcq', q: 'Changement lié au présent (since, so far) →', c: ['present perfect', 'prétérit', 'présent simple'], a: 0, w: 'have / has + participe passé : have changed.',
        f: { 'prétérit': 'Le prétérit coupe le lien avec aujourd\'hui.', 'présent simple': 'Le présent simple ne montre pas l\'évolution.' } },
      { t: 'mcq', q: 'Situation actuelle, habitude (nowadays, today) →', c: ['présent simple', 'prétérit', 'present perfect'], a: 0, w: 'Nowadays, brands show diversity → présent simple.',
        f: { 'prétérit': 'Le prétérit, c\'est pour le passé terminé.', 'present perfect': 'Le present perfect, c\'est pour un changement lié au présent.' } },
      { t: 'type', q: 'Back then, models ___ very thin. (to be)', a: ['were'], h: 'prétérit, pluriel', w: 'Back then → prétérit ; models = they → were.' },
      { t: 'type', q: 'Nowadays, many brands ___ diversity. (to show)', a: ['show'], h: 'présent, pluriel', w: 'brands = they → show, sans -s.' },
      { t: 'mcq', q: 'Au présent simple, avec he / she / it, on ajoute…', c: ['-s', 'rien', '-ed', '-ing'], a: 0, w: 'He / she / it → -s : she embraces, it shows.',
        f: { 'rien': 'Sans -s, c\'est l\'erreur la plus fréquente !', '-ed': '-ed, c\'est le prétérit.', '-ing': '-ing, c\'est la forme be + V-ing.' } },
      { t: 'mcq', q: 'Le connecteur qui veut dire « alors que » (opposition) :', c: ['whereas', 'as well as', 'in addition to', 'because'], a: 0, w: 'whereas = alors que, tandis que.',
        f: { 'as well as': 'as well as = ainsi que (ajout).', 'in addition to': 'in addition to = en plus de (ajout).', 'because': 'because = parce que (cause).' } }
    ]
  }
};

/* Production écrite de chaque séance : vérifiée automatiquement avec une liste de critères.
   critère : { l:'libellé', mots:[…], n } (au moins n mots de la liste) · { l, re:'regex', n } · { l, pret:n } (verbes au prétérit) · { l, pp:n } (present perfect) */
window.QUEST_PROD = {
  'eb-1': { q: "What's beautiful about you? Write about your inner beauty and your outer beauty.", min: 30,
    checks: [ { l: 'Au moins 2 qualités (kind, funny, generous…)', mots: ['kind','funny','generous','smart','clever','honest','friendly','creative','brave','patient','caring','nice','polite','curious','loyal','calm','confident','helpful','positive','beautiful','strong','hard-working','sensitive','cheerful'], n: 2 },
      { l: 'Les mots inner et outer', mots: ['inner','outer'], n: 2 },
      { l: 'Au moins 2 phrases avec I am / I\'m / I have', re: "\\bI\\s*(am|'m|have|'ve)\\b", n: 2 },
      { l: 'Un mot pour donner ton avis (I think, for me…)', re: '\\b(I think|for me|in my opinion|I believe|I feel)\\b', n: 1 } ],
    exemple: "I think my inner beauty is my kindness: I am kind and generous with my friends. I'm also funny. For me, my outer beauty is my smile and my eyes." },
  'eb-2': { q: 'Describe the Good American campaign with Zara. What does the brand want to show?', min: 40,
    checks: [ { l: 'Au moins 4 mots de la séance', mots: ['inclusive','brand','curvy','slender','plus-size','plus size','body shape','body shapes','figure','height','heights','sizes','larger sizes','confident','self-conscious','models','campaign','skin','origins'], n: 4 },
      { l: 'Un connecteur d\'ajout (also, alongside, as well as, in addition)', mots: ['also','alongside','as well as','in addition','moreover'], n: 1 },
      { l: 'By + V-ing (by showing, by doing…)', re: '\\bby \\w+ing\\b', n: 1 },
      { l: 'Le nom de la marque', mots: ['good american'], n: 1 } ],
    exemple: 'Good American is an inclusive brand. In the campaign with Zara, there are curvy models alongside slender models, with different heights and origins. By showing this range of bodies, the brand wants people to feel confident instead of self-conscious.' },
  'eb-3': { q: 'Why is Marilyn Monroe still an icon today?', min: 40,
    checks: [ { l: 'Au moins 2 verbes au prétérit (was, copied…)', pret: 2 },
      { l: 'Au moins 3 mots de la séance', mots: ['iconic','icon','timeless','remains','remain','generations','generation','standard','standards','looks','copied','style','actress','beauty'], n: 3 },
      { l: 'Nowadays / today / to this day', mots: ['nowadays','today','to this day'], n: 1 },
      { l: 'Because / because of', mots: ['because','because of'], n: 1 } ],
    exemple: 'Marilyn Monroe was a famous actress in the 1950s. Many stars copied her because of her timeless beauty and her iconic style. Nowadays, she remains an icon of beauty because being iconic means lasting through generations.' },
  'eb-4': { q: "Tell Timothée Chalamet's story: his difficult beginnings and his success today.", min: 50,
    checks: [ { l: 'Au moins 2 verbes au prétérit (asked, was…)', pret: 2 },
      { l: 'Un present perfect (he has managed…)', pp: 1 },
      { l: 'Au moins 3 mots de la séance', mots: ['rejected','skinny','indie','stardom','career','challenges','challenge','blockbuster','blockbusters','agents','roles','path','discouraging'], n: 3 },
      { l: 'Un connecteur (despite, although, however, instead, but)', mots: ['despite','although','however','instead','but','even though'], n: 1 } ],
    exemple: 'Timothée Chalamet faced many challenges at the beginning of his career. He asked for big action roles, but agents rejected him because he was too skinny. Instead, he tried indie projects and they brought him stardom. Today, he has managed to star in blockbusters like Dune.' }
};

/* Rubriques d'entraînement : chaque unité s'ouvre à un niveau donné (lvl). */
window.QUEST_VERBS = [
  // base, prétérit, participe passé, français
  [['be','was / were','been','être'],['have','had','had','avoir'],['do','did','done','faire'],['go','went','gone','aller'],['get','got','got / gotten','obtenir, devenir'],['make','made','made','fabriquer, faire'],['say','said','said','dire'],['see','saw','seen','voir'],['come','came','come','venir'],['take','took','taken','prendre'],['know','knew','known','savoir, connaître'],['think','thought','thought','penser']],
  [['give','gave','given','donner'],['find','found','found','trouver'],['tell','told','told','dire, raconter'],['become','became','become','devenir'],['leave','left','left','partir, quitter'],['feel','felt','felt','ressentir, se sentir'],['bring','brought','brought','apporter'],['begin','began','begun','commencer'],['keep','kept','kept','garder'],['hold','held','held','tenir'],['write','wrote','written','écrire'],['stand','stood','stood','être debout']],
  [['hear','heard','heard','entendre'],['let','let','let','laisser'],['mean','meant','meant','signifier'],['put','put','put','mettre'],['meet','met','met','rencontrer'],['run','ran','run','courir'],['pay','paid','paid','payer'],['sit','sat','sat','être assis'],['speak','spoke','spoken','parler'],['lose','lost','lost','perdre'],['buy','bought','bought','acheter'],['understand','understood','understood','comprendre']],
  [['grow','grew','grown','grandir, pousser'],['build','built','built','construire'],['send','sent','sent','envoyer'],['fall','fell','fallen','tomber'],['choose','chose','chosen','choisir'],['wear','wore','worn','porter (un vêtement)'],['forget','forgot','forgotten','oublier'],['eat','ate','eaten','manger'],['drink','drank','drunk','boire'],['teach','taught','taught','enseigner'],['sing','sang','sung','chanter'],['win','won','won','gagner']]
];
window.QUEST_TRAIN = [
  { id: 'grammar', titre: 'Tenses & irregular verbs', sousTitre: 'Les temps et les verbes irréguliers', couleur: '#4a86e0', emoji: '⏳',
    units: [
      { id: 'iv1', icon: '🧱', titre: 'Irregular verbs · 1', sous: 'be, have, do, go…', lvl: 1, verbs: 0 },
      { id: 'tn1', icon: '🔄', titre: 'Present simple or present continuous?', sous: 'habitude ou action en cours', lvl: 1, questions: [
        { t: 'mcq', q: 'Every day, she ___ to school by bus.', c: ['goes', 'is going', 'go', 'going'], a: 0, w: 'Every day = une habitude → présent simple ; she → -s : goes.',
          f: { 'is going': 'be + V-ing, c\'est pour une action en cours, maintenant.', 'go': 'Avec she, il faut le -s : goes.', 'going': 'Il manque l\'auxiliaire be.' } },
        { t: 'mcq', q: 'Look! The models ___ on the stage right now.', c: ['are walking', 'walk', 'walks', 'walked'], a: 0, w: 'Look! / right now = action en cours → be + V-ing : are walking.',
          f: { 'walk': 'Le présent simple, c\'est pour les habitudes.', 'walks': 'Le présent simple, c\'est pour les habitudes (et models = they, pas de -s).', 'walked': 'walked = prétérit, c\'est du passé.' } },
        { t: 'type', q: 'He ___ (not / like) filters.', a: ["doesn't like", 'does not like'], h: 'négation au présent simple avec he', w: 'he → does not (doesn\'t) + base verbale : doesn\'t like.' },
        { t: 'type', q: 'What ___ you ___ (do) at the moment? (écris les 2 mots : ex. « are doing »)', a: ['are doing'], h: 'be + V-ing', w: 'at the moment → présent be + V-ing : What are you doing?' },
        { t: 'mcq', q: '___ your brother like fashion?', c: ['Does', 'Do', 'Is', 'Are'], a: 0, w: 'Question au présent simple avec he/she : Does + sujet + base verbale.',
          f: { 'Do': 'Do s\'emploie avec I, you, we, they.', 'Is': 'Is + V-ing serait pour une action en cours, et like s\'emploie rarement en -ing.', 'Are': 'your brother = he → pas are.' } },
        { t: 'tf', q: '"I am knowing the answer" is correct.', a: false, w: 'Les verbes d\'état (know, like, love, want, believe…) s\'emploient au présent simple : I know the answer.' },
        { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'She is wearing a red dress today', w: 'today + action visible maintenant → be + V-ing : is wearing.' },
        { t: 'mcq', q: 'Many teenagers ___ social media every day.', c: ['use', 'uses', 'are use', 'using'], a: 0, w: 'Habitude + sujet pluriel (they) → use, sans -s.',
          f: { 'uses': 'teenagers = they : pas de -s.', 'are use': 'are use n\'existe pas.', 'using': 'Il manque l\'auxiliaire.' } }
      ]},
      { id: 'tn2', icon: '⏪', titre: 'The preterite', sous: 'raconter une action passée', lvl: 2, questions: [
        { t: 'type', q: 'Yesterday, I ___ (watch) a video about beauty standards.', a: ['watched'], h: 'verbe régulier', w: 'Verbe régulier : base + -ed → watched.' },
        { t: 'type', q: 'In 2016, Khloé Kardashian ___ (start) a fashion brand.', a: ['started'], h: 'verbe régulier', w: 'In 2016 = date passée → prétérit : started.' },
        { t: 'type', q: 'She ___ (study) fashion when she was young.', a: ['studied'], h: 'consonne + y', w: 'Consonne + y → -ied : studied.' },
        { t: 'type', q: 'They ___ (stop) the campaign last year.', a: ['stopped'], h: 'on double la consonne', w: 'stop → stopped : on double la consonne finale (consonne-voyelle-consonne).' },
        { t: 'mcq', q: 'Chalamet ___ big action roles at the beginning.', c: ['wanted', 'wants', 'has wanted', 'want'], a: 0, w: 'At the beginning (of his career) = passé terminé → prétérit.',
          f: { 'wants': 'Présent : ce n\'est plus le cas.', 'has wanted': 'Le present perfect garde le lien avec aujourd\'hui.', 'want': 'Il faut conjuguer au passé.' } },
        { t: 'type', q: 'He ___ (not / get) the roles. (forme courte)', a: ["didn't get", 'did not get'], h: 'négation au prétérit', w: 'Négation au prétérit : didn\'t + base verbale (pas de -ed, pas de got) : didn\'t get.' },
        { t: 'mcq', q: '___ Marilyn Monroe live in Los Angeles?', c: ['Did', 'Was', 'Does', 'Has'], a: 0, w: 'Question au prétérit : Did + sujet + base verbale.',
          f: { 'Was': 'Was + base verbale n\'existe pas.', 'Does': 'Does = présent.', 'Has': 'Has + base verbale n\'existe pas.' } },
        { t: 'mcq', q: 'Which word goes with the preterite?', c: ['ago', 'since', 'never', 'yet'], a: 0, w: 'ago (il y a), yesterday, last…, in 1950 → prétérit.',
          f: { 'since': 'since va avec le present perfect.', 'never': 'never va souvent avec le present perfect.', 'yet': 'yet va avec le present perfect.' } }
      ]},
      { id: 'iv2', icon: '🧱', titre: 'Irregular verbs · 2', sous: 'give, find, tell…', lvl: 3, verbs: 1 },
      { id: 'tn3', icon: '🔗', titre: 'The present perfect', sous: 'un passé lié au présent', lvl: 4, questions: [
        { t: 'mcq', q: 'Present perfect = …', c: ['have / has + participe passé', 'did + base verbale', 'be + V-ing', 'will + base verbale'], a: 0, w: 'have / has + participe passé : she has changed, they have seen.',
          f: { 'did + base verbale': 'did, c\'est le prétérit (questions et négations).', 'be + V-ing': 'be + V-ing, c\'est la forme progressive.', 'will + base verbale': 'will, c\'est pour le futur.' } },
        { t: 'type', q: 'Beauty standards ___ (change) a lot since the 1950s.', a: ['have changed'], h: 'have / has + participe passé', w: 'since + lien avec aujourd\'hui → have changed (standards = they).' },
        { t: 'type', q: 'She ___ (be) a model for ten years.', a: ['has been'], h: 'elle l\'est toujours', w: 'for ten years, et elle l\'est encore → has been.' },
        { t: 'type', q: 'I ___ (never / see) this film.', a: ['have never seen', "'ve never seen"], h: 'never se place après have', w: 'have + never + participe passé : I have never seen.' },
        { t: 'mcq', q: 'Have you ___ finished your article?', c: ['already', 'ago', 'yesterday', 'last week'], a: 0, w: 'already (déjà) va avec le present perfect.',
          f: { 'ago': 'ago va avec le prétérit.', 'yesterday': 'yesterday va avec le prétérit.', 'last week': 'last week va avec le prétérit.' } },
        { t: 'mcq', q: 'He has lived in New York ___ 2019.', c: ['since', 'for', 'ago', 'during'], a: 0, w: 'since + point de départ (2019) ; for + durée (for five years).',
          f: { 'for': 'for + durée : for five years.', 'ago': 'ago va avec le prétérit.', 'during': 'during = pendant (un événement).' } },
        { t: 'type', q: 'Chalamet ___ (manage) to star in blockbusters.', a: ['has managed'], h: 'have / has + participe passé', w: 'Résultat aujourd\'hui → has managed.' },
        { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'Brands have become more inclusive', w: 'have become : become est irrégulier (become, became, become).' }
      ]},
      { id: 'iv3', icon: '🧱', titre: 'Irregular verbs · 3', sous: 'hear, let, mean…', lvl: 5, verbs: 2 },
      { id: 'tn4', icon: '⚖️', titre: 'Preterite or present perfect?', sous: 'le grand duel', lvl: 6, questions: [
        { t: 'mcq', q: 'Marilyn Monroe ___ in 1962.', c: ['died', 'has died', 'dies', 'is dying'], a: 0, w: 'in 1962 = date passée → prétérit.',
          f: { 'has died': 'Pas de present perfect avec une date.', 'dies': 'Présent : ça ne va pas avec 1962.', 'is dying': 'Action en cours : ça ne va pas.' } },
        { t: 'mcq', q: 'Since then, many stars ___ her.', c: ['have copied', 'copied', 'copy', 'are copying'], a: 0, w: 'Since then = depuis, jusqu\'à aujourd\'hui → present perfect.',
          f: { 'copied': 'Le prétérit coupe le lien avec aujourd\'hui.', 'copy': 'Le présent ne montre pas ce qui s\'est passé depuis.', 'are copying': 'Ce n\'est pas une action en cours.' } },
        { t: 'mcq', q: 'Last year, Good American ___ a campaign with Zara.', c: ['launched', 'has launched', 'launches', 'launch'], a: 0, w: 'Last year → prétérit.',
          f: { 'has launched': 'Pas de present perfect avec last year.', 'launches': 'Présent : ça ne va pas avec last year.', 'launch': 'Il faut conjuguer.' } },
        { t: 'mcq', q: 'I ___ my homework. Look, it\'s finished!', c: ['have done', 'did', 'do', 'done'], a: 0, w: 'Résultat visible maintenant → present perfect : have done.',
          f: { 'did': 'Le prétérit raconte, sans lien avec le résultat présent.', 'do': 'Présent : ça ne montre pas que c\'est fini.', 'done': 'Il manque have.' } },
        { t: 'type', q: 'When ___ you ___ (start) English? (écris les 2 mots : ex. « did start »)', a: ['did start'], h: 'When ? → question précise sur le passé', w: 'When = moment précis du passé → prétérit : When did you start?' },
        { t: 'type', q: 'How long ___ you ___ (know) your best friend? (2 mots)', a: ['have known'], h: 'How long… jusqu\'à aujourd\'hui', w: 'How long + jusqu\'à maintenant → present perfect : have known.' },
        { t: 'tf', q: '"I have seen this film yesterday" is correct.', a: false, w: 'yesterday → prétérit : I saw this film yesterday.' },
        { t: 'mcq', q: 'Back then, models ___ very thin. Today, brands ___ more inclusive.', c: ['were / are', 'have been / were', 'are / were', 'were / were'], a: 0, w: 'Back then → prétérit (were) ; Today → présent (are).',
          f: { 'have been / were': 'Back then = passé terminé → prétérit ; today → présent.', 'are / were': 'C\'est l\'inverse !', 'were / were': 'Today → présent.' } }
      ]},
      { id: 'iv4', icon: '🧱', titre: 'Irregular verbs · 4', sous: 'grow, build, send…', lvl: 7, verbs: 3 },
      { id: 'tn5', icon: '🔮', titre: 'Talking about the future', sous: 'will et be going to', lvl: 8, questions: [
        { t: 'mcq', q: 'Look at the clouds! It ___ rain.', c: ['is going to', 'will', 'rains', 'rained'], a: 0, w: 'Un indice visible maintenant → be going to.',
          f: { 'will': 'will, c\'est plutôt une prédiction ou une décision sur le moment.', 'rains': 'Présent simple : ce n\'est pas le futur.', 'rained': 'Prétérit : c\'est le passé.' } },
        { t: 'type', q: 'I think beauty standards ___ (change) in the future. (2 mots)', a: ['will change'], h: 'will + base verbale', w: 'Prédiction (I think…) → will + base verbale : will change.' },
        { t: 'type', q: 'Next week, we ___ (write) an article for Teen Vogue. (3 mots, avec going)', a: ['are going to write', "'re going to write"], h: 'be going to + base verbale', w: 'Projet déjà décidé → be going to : we are going to write.' },
        { t: 'mcq', q: 'After will, you use…', c: ['the base verb', 'the -ing form', 'the past participle', 'to + verb'], a: 0, w: 'will + base verbale : will change, will be.',
          f: { 'the -ing form': 'Pas de -ing après will.', 'the past participle': 'Pas de participe passé après will (sauf will have…).', 'to + verb': 'Pas de to après will.' } },
        { t: 'type', q: 'She ___ (not / buy) that brand anymore. (forme courte, 2 mots)', a: ["won't buy", 'will not buy'], h: 'will not = won\'t', w: 'Négation de will : won\'t (will not) + base verbale.' },
        { t: 'tf', q: '"I will to call you" is correct.', a: false, w: 'Pas de to après will : I will call you.' },
        { t: 'order', q: 'Remets la phrase dans l\'ordre.', a: 'More brands will show real bodies', w: 'Sujet + will + base verbale + complément.' },
        { t: 'mcq', q: '"I\'m going to" se prononce souvent…', c: ["I'm gonna", "I'm goin'", 'I will', 'I wanna'], a: 0, w: 'À l\'oral, going to se dit souvent gonna (mais on l\'écrit going to).',
          f: { "I'm goin'": 'Non, c\'est gonna.', 'I will': 'C\'est une autre forme.', 'I wanna': 'wanna = want to.' } }
      ]}
    ]},
  { id: 'sounds', titre: 'Sounds & pronunciation', sous: 'Écoute, prononce, entraîne ton oreille', sousTitre: 'Écoute, prononce, entraîne ton oreille', couleur: '#2f9e8f', emoji: '🎧',
    units: [
      { id: 'ed', icon: '🔚', titre: 'The -ED ending', sous: '/t/, /d/ ou /ɪd/ ?', lvl: 1, gen: 'ed' },
      { id: 'ss', icon: '🐍', titre: 'The -S ending', sous: '/s/, /z/ ou /ɪz/ ?', lvl: 1, gen: 's' },
      { id: 'say', icon: '🎤', titre: 'Say it!', sous: 'prononce, le site t\'écoute', lvl: 2, gen: 'say' },
      { id: 'stress', icon: '💥', titre: 'Word stress', sous: 'quelle syllabe est accentuée ?', lvl: 2, gen: 'stress' },
      { id: 'pairs', icon: '👂', titre: 'Ship or sheep?', sous: 'des mots qui se ressemblent', lvl: 3, gen: 'pairs' },
      { id: 'dict', icon: '✍️', titre: 'Dictation', sous: 'écoute et écris la phrase', lvl: 4, gen: 'dict' }
    ]}
];
window.QUEST_SOUNDS = {
  ed: { t: ['liked','watched','helped','looked','stopped','laughed','kissed','washed','worked','danced','talked','asked','embraced','dressed'],
        d: ['played','loved','lived','called','tried','cleaned','opened','changed','smiled','copied','enjoyed','listened','studied','showed'],
        id: ['wanted','needed','started','posted','rejected','decided','created','visited','waited','ended','painted','founded','included'] },
  s: { s: ['books','hats','cats','makes','likes','stops','laughs','walks','writes','shops','types','cuts'],
       z: ['models','dogs','plays','lives','sings','girls','brands','songs','calls','trees','bodies','shows'],
       iz: ['sizes','watches','washes','buses','kisses','faces','changes','roses','boxes','uses','dresses','pages'] },
  stress: [['beau·ti·ful',0],['per·so·na·li·ty',2],['in·clu·sive',1],['i·co·nic',1],['ca·reer',1],['chal·lenge',0],['con·fi·dent',0],['ge·ne·ra·tion',2],['pho·to·graph',0],['pho·to·gra·pher',1],['A·me·ri·can',1],['im·por·tant',1],['in·te·rest·ing',0],['ce·le·bri·ty',1],['cam·paign',1],['mo·del',0],['fa·shion',0],['stan·dard',0],['sub·jec·tive',1],['de·ve·lop',1],['Ho·lly·wood',0],['ac·tress',0],['tech·no·lo·gy',1],['ho·tel',1],['e·ve·ry·bo·dy',0],['com·for·ta·ble',0],['self-con·fi·dent',1],['plus-size',1],['well-known',1]],
  pairs: [['ship','sheep'],['live','leave'],['fill','feel'],['full','fool'],['hit','heat'],['think','sink'],['three','tree'],['thin','sin'],['hair','air'],['heat','eat'],['hill','ill'],['hand','and'],['walk','work'],['cut','cat'],['bed','bad'],['hate','eight'],['bath','bus'],['law','low']],
  dict: ['Beauty is subjective.','Good American is an inclusive brand.','Marilyn Monroe was a beauty icon.','He was rejected by agents.','Most people talk about inner beauty.','The campaign shows different body shapes.','She is proud of her body.','Today, he stars in blockbusters.','Beauty standards have changed.','Being iconic means lasting through generations.','The brand wants people to feel confident.','Filters can damage self-esteem.'],
  say: ['beautiful','personality','inclusive','curvy','height','iconic','generation','career','rejected','stardom','confident','subjective','three','think','the brand','weight','Beauty is subjective','I am confident','She is a model','Thank you very much','What\'s beautiful about you?','He has managed to star in blockbusters']
};

/* Rythme du jeu : nombre d'activités par jour, et jours d'attente avant de pouvoir réviser une activité (1re, 2e, 3e révision…) */
window.QUEST_RULES = { energie: 5, attente: [1, 3, 7] };

/* Prononciation dans chaque séance de la séquence : syllabe accentuée (mot coupé avec ·, numéro de la syllabe accentuée en partant de 0),
   dictée (phrases courtes), « Say it! » (mots ou phrases à prononcer au micro). Les mots de la séance servent aussi à « écoute et choisis ». */
window.QUEST_PRON = {
  'eb-1': { stress: [['beau·ti·ful', 0], ['per·so·na·li·ty', 2], ['sub·jec·tive', 1], ['kind·ness', 0], ['ou·ter', 0], ['in·ner', 0]],
            dict: ['Beauty is subjective.', 'My inner beauty is my kindness.', 'She has a beautiful smile.'],
            say: ['inner beauty', 'personality', "What's beautiful about you?", 'Beauty is subjective'] },
  'eb-2': { stress: [['in·clu·sive', 1], ['con·fi·dent', 0], ['self-·con·scious', 1], ['di·ver·si·ty', 1], ['A·me·ri·can', 1], ['cur·vy', 0]],
            dict: ['Good American is an inclusive brand.', 'The campaign shows different body shapes.', 'I feel confident.'],
            say: ['inclusive', 'body shape', 'I feel confident', 'Good American is an inclusive brand'] },
  'eb-3': { stress: [['i·co·nic', 1], ['ge·ne·ra·tion', 2], ['time·less', 0], ['ac·tress', 0], ['now·a·days', 0], ['re·main', 1]],
            dict: ['Marilyn Monroe was a beauty icon.', 'Her beauty is timeless.', 'Beauty standards change.'],
            say: ['iconic', 'generation', 'timeless beauty', 'Nowadays, beauty standards are different'] },
  'eb-4': { stress: [['ca·reer', 1], ['chal·lenge', 0], ['de·spite', 1], ['dis·cou·ra·ging', 1], ['block·bus·ter', 0], ['star·dom', 0]],
            dict: ['He was rejected by agents.', 'Today, he stars in blockbusters.', 'He managed to become a star.'],
            say: ['career', 'challenge', 'stardom', 'He managed to become a star'] },
  'eb-5': { stress: [['self-·con·fi·dent', 1], ['em·brace', 1], ['a·shamed', 1], ['re·touch', 1], ['i·mage', 0], ['mo·del', 0]],
            dict: ['She is proud of her body.', 'Ashley Graham is a plus-size model.', 'Embrace your body.'],
            say: ['proud', 'ashamed', 'self-confident', 'I am proud of my body'] },
  'eb-6': { stress: [['dis·tor·tion', 1], ['dis·or·der', 1], ['cos·me·tic', 1], ['self-·es·teem', 2], ['em·po·wer', 1], ['flaw·less', 0]],
            dict: ['Social media can hurt self-esteem.', 'This photo is not retouched.', 'Nobody is flawless.'],
            say: ['self-esteem', 'flawless', 'social media', 'Nobody is perfect'] },
  'eb-7': { stress: [['mis·take', 1], ['spel·ling', 0], ['how·e·ver', 1], ['where·as', 1], ['ad·di·tion', 1], ['ge·ne·ra·tion', 2]],
            dict: ['However, she was not happy.', 'Back then, beauty standards were different.', 'I fixed my mistakes.'],
            say: ['however', 'whereas', 'a mistake', 'as well as'] }
};
