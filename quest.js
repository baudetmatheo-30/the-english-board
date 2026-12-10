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
