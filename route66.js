/* Route 66 — jeu de plateau pour la classe (projeté).
   Les prénoms restent en mémoire, dans la page : rien n'est enregistré ni envoyé. */
(() => {
const css = `
.r6set{max-width:1080px;margin:28px auto 60px}
.r6hero{display:flex;gap:22px;align-items:center;margin-bottom:18px}
.r6hero svg{width:110px;flex:none}
.r6hero h1{font-size:clamp(34px,5vw,54px)}.r6hero p{margin:8px 0 0;color:var(--soft);font-size:18px;max-width:640px}
.r6grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:18px}
@media (max-width:820px){.r6grid{grid-template-columns:1fr}}
.r6box{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px 20px;box-shadow:0 10px 30px -20px rgba(120,40,70,.35)}
.r6box h2{font-size:22px;margin-bottom:10px}
.r6box{display:flex;flex-direction:column}.r6box textarea{width:100%;height:auto;flex:1 1 auto;min-height:250px;max-height:none;font:inherit;font-size:17px;border:2px solid var(--line);border-radius:14px;padding:10px 12px;resize:vertical;background:var(--paper);color:var(--ink)}
.r6note{font-size:14px;color:var(--soft);margin:8px 0 0}
.r6src{display:grid;gap:6px;margin-bottom:12px}.r6src h3{font-size:15px;font-family:inherit;color:var(--soft);text-transform:uppercase;letter-spacing:.05em;margin:6px 0 2px}
.r6src label{display:flex;gap:10px;align-items:center;padding:7px 10px;border-radius:12px;border:1px solid var(--line);background:var(--paper);cursor:pointer;font-size:16px}
.r6src label:has(input:checked){border-color:var(--accent2);background:color-mix(in srgb,var(--accent) 18%,var(--paper))}
.r6src input{width:20px;height:20px;accent-color:var(--accent2)}.r6src small{color:var(--soft);margin-left:auto;white-space:nowrap}
.r6opts{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}.r6opts label{display:flex;gap:8px;align-items:center;font-weight:600}
.r6opts select{font:inherit;padding:6px 8px;border-radius:10px;border:2px solid var(--line);background:var(--paper);color:var(--ink)}
.r6go{margin-top:18px;font-size:22px;padding:14px 28px;background:#1d3557;color:#fff;border-color:#1d3557;border-radius:16px}
.r6go:hover{background:#264b77}
.r6g{position:fixed;inset:0;z-index:15;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#cfe7f3;color:#1d2433;font-family:inherit;user-select:none}
.r6top{display:flex;align-items:center;gap:12px;padding:8px 14px;background:#1d3557;color:#fff}
.r6top b{font-family:Fraunces,Georgia,serif;font-size:22px;letter-spacing:.02em}
.r6top .sp{flex:1}.r6top button{min-height:38px;padding:4px 12px;border-color:rgba(255,255,255,.5);background:transparent;color:#fff;font-size:15px}
.r6top button:hover{background:rgba(255,255,255,.12)}
.r6race{display:flex;gap:14px;align-items:center;font-weight:700;font-size:16px}
.r6race span{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.12);padding:4px 10px;border-radius:99px}
.r6map{position:relative;min-height:0}
.r6map>svg{width:100%;height:100%;display:block}
.r6sq{transition:transform .2s}.r6tok{transition:transform .32s cubic-bezier(.3,1.6,.5,1)}
.r6tok text{font-size:17px}
.r6bar{display:grid;grid-template-columns:minmax(0,1.3fr) auto minmax(0,1fr);gap:16px;align-items:center;padding:10px 18px 10px 84px;background:#fff8ec;border-top:4px solid #f4a261}
.r6who{display:flex;align-items:center;gap:14px;min-height:64px}
.r6who .nm{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(28px,3.6vw,46px);line-height:1}
.r6who .lb{font-size:14px;color:#7a6650;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.r6who .nm.spin{color:#9a8a75}
.r6act{display:flex;gap:10px;align-items:center}
.r6act button{font-size:22px;padding:12px 22px;border-radius:16px}
.r6act .pri{background:#e63946;border-color:#e63946;color:#fff}.r6act .pri:hover{background:#c92f3b}
.r6act .pri.cl{background:#1d3557;border-color:#1d3557}
.r6mvp{justify-self:end;text-align:right;font-size:15px;color:#7a6650}.r6mvp b{color:#1d2433}
.r6die{width:64px;height:64px;flex:none;border-radius:14px;background:#fff;border:3px solid #1d2433;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:7px;box-shadow:0 5px 0 #1d2433}
.r6die i{width:12px;height:12px;border-radius:50%;background:#1d2433;place-self:center;visibility:hidden}
.r6die.roll{animation:r6roll .12s linear infinite}
@keyframes r6roll{50%{transform:rotate(12deg) scale(1.08)}}
.r6ov{position:absolute;inset:0;display:grid;place-items:center;background:rgba(20,30,50,.35);padding:2vh 3vw;z-index:2}
.r6ov[hidden]{display:none}
.r6card{width:min(1100px,94vw);max-height:100%;overflow:auto;background:#fffdf8;border-radius:26px;border:4px solid #1d2433;box-shadow:0 12px 0 #1d2433,0 30px 60px -20px rgba(0,0,0,.5);padding:22px 28px 24px;position:relative}
.r6card .chip{display:inline-flex;gap:8px;align-items:center;font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:.06em;padding:5px 12px;border-radius:99px;background:#f4a261;color:#1d2433}
.r6hd{display:flex;align-items:center;gap:12px}.r6card .for{margin-left:auto;font-weight:700;color:#7a6650;font-size:18px}
.r6card .qq{font-family:Fraunces,Georgia,serif;font-weight:700;font-size:clamp(26px,3.3vw,44px);line-height:1.15;margin:16px 0 18px;clear:both}
.r6card .qq .bl{display:inline-block;min-width:3.5em;border-bottom:4px solid #1d2433;margin:0 .15em}
.r6ch{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.r6ch button{justify-content:flex-start;text-align:left;font-size:clamp(19px,2.1vw,28px);padding:12px 16px;border-radius:16px;min-height:64px;border-width:3px;background:#fff}
.r6ch button kbd{font:inherit;font-weight:800;width:1.6em;height:1.6em;display:inline-grid;place-items:center;border-radius:10px;background:#1d3557;color:#fff;flex:none;font-size:.8em}
.r6ch button.ok{background:#d8f3dc;border-color:#2d6a4f}.r6ch button.ok kbd{background:#2d6a4f}
.r6ch button.no{background:#fde2e4;border-color:#c1121f}.r6ch button.no kbd{background:#c1121f}
.r6ch button:disabled{opacity:1;cursor:default}.r6ch button.dim{opacity:.45}
.r6words{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px}.r6words span{font-size:clamp(20px,2.2vw,30px);font-weight:700;padding:6px 14px;border-radius:12px;background:#e9f1f7;border:2px solid #1d3557}
.r6ans{font-size:clamp(22px,2.6vw,34px);font-weight:800;color:#2d6a4f;margin:6px 0}
.r6ans[hidden]{display:none}
.r6w{font-size:clamp(16px,1.6vw,21px);color:#4a4036;margin:10px 0 0;padding:10px 14px;border-radius:14px;background:#f6efe2}
.r6w[hidden]{display:none}
.r6res{font-family:Fraunces,Georgia,serif;font-size:clamp(26px,3vw,40px);font-weight:800;margin:14px 0 0}
.r6res.ok{color:#2d6a4f}.r6res.no{color:#c1121f}
.r6btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;align-items:center}
.r6btns button{font-size:21px;padding:10px 20px;border-radius:14px}
.r6btns .yes{background:#2d6a4f;border-color:#2d6a4f;color:#fff}.r6btns .nope{background:#c1121f;border-color:#c1121f;color:#fff}
.r6btns .roll{background:#1d3557;border-color:#1d3557;color:#fff;font-size:24px}.r6btns .roll.t{background:#e63946;border-color:#e63946}
.r6btns .sm{font-size:15px;padding:6px 12px;min-height:36px;border-width:1px;color:#7a6650;border-color:#d9c9b0;background:transparent}
.r6btns .sp{flex:1}
.r6card .r6clock{width:56px;height:56px;flex:none;pointer-events:none}
.r6clock circle{fill:none;stroke-width:6}.r6clock text{font:800 22px/1 system-ui,sans-serif;fill:#1d2433}
.r6card.timeup .r6clock text{fill:#c1121f}
.r6big{text-align:center}.r6big .em{font-size:clamp(60px,9vw,120px);line-height:1}
.r6big h2{font-size:clamp(34px,4.5vw,60px);margin:8px 0}
.r6big p{font-size:clamp(18px,2vw,26px);margin:6px 0}
.r6pod{display:flex;justify-content:center;gap:14px;margin:18px 0 6px;flex-wrap:wrap}
.r6pod div{background:#f6efe2;border-radius:16px;padding:10px 18px;font-size:clamp(18px,2vw,26px);font-weight:800}
.r6post{position:absolute;left:16px;top:14px;max-width:min(520px,60%);background:#fffdf8;border:3px solid #1d2433;border-radius:16px;box-shadow:0 6px 0 #1d2433;padding:10px 16px 12px;transform:rotate(-1.5deg);cursor:pointer;animation:r6in .4s ease-out}
.r6post b{display:block;font-family:Fraunces,Georgia,serif;font-size:21px}.r6post p{margin:4px 0 0;font-size:17px}
@keyframes r6in{from{transform:translateY(30px) rotate(-1.5deg);opacity:0}}
.r6dieBig{display:flex;justify-content:center;margin:16px 0 4px}.r6dieBig .r6die{width:120px;height:120px;padding:14px;border-radius:24px;box-shadow:0 8px 0 #1d2433}.r6dieBig .r6die i{width:22px;height:22px}
`;
document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

/* ---------- Banques de questions intégrées ---------- */
// M(question, [bonne, fausse, fausse, fausse], explication) · O(question, réponse) · S(défi oral) · T(vrai/faux, bool, explication)
const M = (q, c, w) => ({k: 'mcq', q, c, a: 0, w, mix: true}), O = (q, ans, w) => ({k: 'open', q, ans, w}), S = q => ({k: 'speak', q}), T = (q, a, w) => ({k: 'tf', q, a, w});
const USA = [
  M('Where does Route 66 start?', ['Chicago', 'New York', 'Miami', 'Boston'], 'Route 66 starts in Chicago, Illinois.'),
  M('Where does Route 66 end?', ['Santa Monica, California', 'Seattle, Washington', 'Houston, Texas', 'Denver, Colorado'], 'It ends at Santa Monica Pier, on the Pacific Ocean.'),
  M('Route 66 is about… long.', ['3,940 km', '394 km', '39,400 km', '940 km'], '2,448 miles = about 3,940 km.'),
  M('Route 66 opened in…', ['1926', '1776', '1999', '1850']),
  M('The nickname of Route 66 is…', ['the Mother Road', 'the Father Road', 'the Fast Road', 'the Long Way'], 'The writer John Steinbeck called it "the Mother Road".'),
  M('What is the capital of the USA?', ['Washington, D.C.', 'New York', 'Los Angeles', 'Chicago']),
  M('How many states are there in the USA?', ['50', '52', '13', '48']),
  M('How many stars are there on the American flag?', ['50', '13', '51', '48'], 'One star for each state.'),
  M('The 13 stripes on the flag stand for…', ['the 13 original colonies', '13 presidents', '13 rivers', '13 big cities']),
  M('Which ocean is on the west coast of the USA?', ['the Pacific Ocean', 'the Atlantic Ocean', 'the Indian Ocean', 'the Arctic Ocean']),
  M('Which is the biggest state?', ['Alaska', 'Texas', 'California', 'Montana']),
  M('The famous arch in St. Louis is called…', ['the Gateway Arch', 'the Golden Arch', 'the Liberty Arch', 'the Grand Arch']),
  M('The Grand Canyon is in…', ['Arizona', 'Texas', 'Florida', 'Ohio']),
  M('Hollywood is in…', ['Los Angeles', 'Chicago', 'Dallas', 'Boston']),
  M('The Statue of Liberty was a gift from…', ['France', 'England', 'Spain', 'Germany']),
  M('Independence Day in the USA is on…', ['July 4th', 'December 25th', 'November 11th', 'May 1st']),
  M('Route 66 crosses a very big river at St. Louis. Which one?', ['the Mississippi', 'the Thames', 'the Amazon', 'the Nile']),
  M('The money of the USA is the…', ['dollar', 'pound', 'euro', 'peso']),
  M('In California, Route 66 crosses a desert. Which one?', ['the Mojave Desert', 'the Sahara', 'the Gobi Desert', 'the Atacama Desert']),
  M('"Howdy!" means…', ['Hello!', 'Goodbye!', 'Thank you!', 'Sorry!'], 'Howdy = how do you do: a cowboy way to say hello.'),
  M('In American English, "petrol" is…', ['gas', 'oil', 'fuel tank', 'diesel car'], 'British: petrol · American: gas (a gas station).'),
  M('In British English, a "truck" is…', ['a lorry', 'a van', 'a bus', 'a taxi']),
  M('In American English, "autumn" is…', ['fall', 'spring', 'winter', 'summer'], 'The leaves fall in autumn: Americans say "fall".'),
  M('In American English, a "biscuit" is…', ['a cookie', 'a cake', 'a candy', 'a cracker']),
  M('In American English, "holidays" are…', ['a vacation', 'a weekend', 'a journey', 'a holiday camp']),
  M('In American English, "the underground" is…', ['the subway', 'the tunnel', 'the metro line', 'the tube']),
  T('Route 66 is still an official US highway today.', false, 'No: it was removed in 1985, but you can still drive on many old parts.'),
  T('Texas is bigger than France.', true, 'Yes! Texas is about 695,000 km², France about 550,000 km².'),
  T('There are 13 stripes on the American flag.', true),
  T('Chicago is in California.', false, 'Chicago is in Illinois.'),
];
const SPEAK = [
  'Spell your first name in English.', 'Count from 11 to 20.', 'Say the days of the week.', 'Say the months of the year, from January to June.',
  'Name 5 colors.', 'Name 5 animals.', 'Name 4 things in your schoolbag.', 'Introduce yourself in 3 sentences.',
  'Say what you did last weekend (2 sentences).', 'Describe the weather today.', 'Say 3 things you like and 1 thing you hate.',
  'Name 3 English-speaking countries.', 'Tongue twister! Say: "She sells seashells by the seashore."', 'Tongue twister! Say: "Peter Piper picked a peck of pickled peppers."',
  'Mime an action: the class says what you are doing ("He\'s… / She\'s…").', 'Give the opposite: big, hot, happy, fast.',
  'Give 3 irregular verbs with their preterit.', 'Spell the word "Wednesday".', 'Spell the word "beautiful".', 'Ask the teacher a question in English.',
  'Say what time it is now, in English.', 'Say your favorite food and why.', 'Name 3 jobs in English.', 'Name 4 parts of the body (and touch them!).',
  'Say the alphabet from A to M.', 'What would you do with one million dollars? (1 sentence)', 'Name 3 famous Americans.',
  'Say 3 words with "th" — watch your tongue!', 'Make a sentence with "because".', 'Describe your bedroom in 2 sentences.',
  'Say what you are going to do tonight.', 'Give 3 adjectives to describe yourself.', 'You are in an American diner: order a meal ("Can I have…?").',
  'Count by tens from 10 to 100.', 'Say your birthday in English.', 'Name 3 sports in English.', 'Say "Sorry, I don\'t understand. Can you repeat, please?"',
  'Name 3 things you can see in the classroom.', 'Say 3 things you can do and 1 thing you can\'t do.', 'Describe a famous person — the class guesses who!',
].map(S);
const BASICS = [
  M('"Mercredi" in English is…', ['Wednesday', 'Thursday', 'Tuesday', 'Monday']), M('"Jeudi" in English is…', ['Thursday', 'Tuesday', 'Friday', 'Wednesday']),
  M('The month after April is…', ['May', 'March', 'June', 'August']), M('"Février" in English is…', ['February', 'January', 'November', 'December']),
  M('12 in English is…', ['twelve', 'twenty', 'two', 'eleven']), M('15 in English is…', ['fifteen', 'fifty', 'five', 'fourteen']),
  M('Purple + yellow… what color is "jaune"?', ['yellow', 'purple', 'orange', 'pink']), M('"Gris" in English is…', ['grey / gray', 'green', 'brown', 'blue']),
  M('Your mother\'s mother is your…', ['grandmother', 'aunt', 'sister', 'cousin']), M('Your father\'s brother is your…', ['uncle', 'aunt', 'nephew', 'grandfather']),
  M('"Une trousse" in English is…', ['a pencil case', 'a ruler', 'a schoolbag', 'a rubber']), M('"Une règle" in English is…', ['a ruler', 'a rule book', 'a pen', 'a glue stick']),
  M('I ___ 12 years old.', ['am', 'have', 'is', 'are'], 'En anglais, on dit « je suis 12 ans » : I am 12.'), M('She ___ a cat.', ['has got', 'have got', 'is', 'am']),
  M('How do you ask someone\'s age?', ['How old are you?', 'How are you?', 'What\'s your name?', 'Where are you from?']),
  M('"I\'m hungry" means…', ['J\'ai faim', 'J\'ai soif', 'J\'ai chaud', 'Je suis fatigué']),
  M('What time is it? It\'s 7:30 →', ['half past seven', 'half past six', 'seven fifteen', 'a quarter to seven']),
  M('Which one is an animal?', ['a horse', 'a house', 'a horn', 'a hose']), M('"Le petit déjeuner" is…', ['breakfast', 'lunch', 'dinner', 'snack']),
  M('Where do you sleep?', ['in the bedroom', 'in the kitchen', 'in the garden', 'in the bathroom']),
  M('The opposite of "tall" is…', ['short', 'small', 'thin', 'young']), M('The opposite of "cheap" is…', ['expensive', 'easy', 'big', 'old']),
  M('"Il pleut" in English is…', ['It\'s raining', 'It\'s snowing', 'It\'s sunny', 'It\'s windy']),
  M('Choose the right plural: one child, two…', ['children', 'childs', 'childrens', 'childes']), M('One mouse, two…', ['mice', 'mouses', 'mices', 'meese']),
  O('Say it in English: « J\'ai 12 ans ».', 'I\'m 12 (years old).'), O('Say it in English: « J\'ai faim et soif ».', 'I\'m hungry and thirsty.'),
  O('Translate: « Mon anniversaire est le 3 mai ».', 'My birthday is on May 3rd.'), O('Spell the number 40.', 'F-O-R-T-Y (forty, without "u"!)'),
  O('Give the 4 seasons in English.', 'spring, summer, autumn (fall), winter'),
];
const GRAM = [
  M('Yesterday, I ___ to the cinema.', ['went', 'go', 'have gone', 'goes']), M('Look! It ___ .', ['is raining', 'rains', 'rained', 'rain']),
  M('She ___ football every Saturday.', ['plays', 'is playing', 'play', 'played']), M('I have lived here ___ 2015.', ['since', 'for', 'ago', 'during']),
  M('I have lived here ___ ten years.', ['for', 'since', 'ago', 'from']), M('He arrived two days ___ .', ['ago', 'since', 'for', 'before ago']),
  M('Have you ever ___ to London?', ['been', 'went', 'go', 'gone to']), M('If I ___ rich, I would travel.', ['were', 'am', 'will be', 'would be']),
  M('Tomorrow, it ___ rain.', ['will', 'is', 'did', 'has']), M('She is ___ than her brother.', ['taller', 'more tall', 'tallest', 'the taller']),
  M('It\'s the ___ movie of the year!', ['best', 'better', 'goodest', 'most good']), M('You ___ smoke here. It\'s forbidden.', ['mustn\'t', 'don\'t have to', 'can', 'should']),
  M('The man ___ lives next door is a pilot.', ['who', 'which', 'what', 'whose']), M('I\'m looking forward to ___ you.', ['seeing', 'see', 'saw', 'seen']),
  M('This book ___ written in 1925.', ['was', 'is', 'has', 'were']), M('There isn\'t ___ milk left.', ['any', 'some', 'no', 'many']),
  M('How ___ money do you have?', ['much', 'many', 'lot', 'more']), M('I\'m good ___ English.', ['at', 'in', 'on', 'for']),
  M('While I ___ TV, the phone rang.', ['was watching', 'watched', 'am watching', 'watch']), M('She asked me where I ___ .', ['lived', 'do live', 'live I', 'did live']),
  O('Put in the preterit: "I buy a car."', 'I bought a car.'), O('Make it negative: "She likes pizza."', 'She doesn\'t like pizza.'),
  O('Ask the question: "He lives in Texas." → Where…?', 'Where does he live?'), O('Translate: « Je viens de manger ».', 'I have just eaten.'),
  O('Translate: « Il faut que tu partes » (have to).', 'You have to leave.'),
];
const CHANCE = [
  ['🛞 Flat tire!', 'The teacher\'s car goes back 2 squares.', g => mv('car', -2)],
  ['💨 Tailwind!', 'The bus moves forward 2 squares.', g => mv('bus', 2)],
  ['🚓 Speed trap!', 'The bus goes back 1 square.', g => mv('bus', -1)],
  ['⛽ Free gas!', 'The bus moves forward 1 square.', g => mv('bus', 1)],
  ['🚗🚗🚗 Traffic jam!', 'The teacher\'s car is stuck: it misses its next move.', g => { g.carSkip = true; }],
  ['🤠 Yee-haw!', 'Everybody says "Yee-haw!" together → the bus moves forward 1 square.', g => mv('bus', 1)],
  ['🌪️ Tornado warning!', 'Both vehicles go back 1 square.', g => { mv('bus', -1); mv('car', -1); }],
  ['👍 Hitchhiker!', 'The next player can ask a friend for help.', g => { g.help = true; }],
  ['↩️ Wrong turn!', 'The bus goes back 2 squares.', g => mv('bus', -2)],
  ['🍔 Diner break!', 'Name 3 foods in English, all together → the bus moves forward 1 square.', g => mv('bus', 1)],
];
const SQ = {start: ['🚩', '#ffffff'], end: ['🏁', '#ffffff'], q: ['', '#ffffff'], bonus: ['🎁', '#ffd166'], block: ['🚧', '#ef8a62'], chance: ['🃏', '#a9d6e5'], team: ['👥', '#c7b8ea']};
const SQTXT = {bonus: ['🎁 Bonus!', 'The bus moves forward 2 more squares.'], block: ['🚧 Road works!', 'The bus goes back 2 squares.'], team: ['👥 Team time!', 'The next question is for the whole class.']};
const CITIES = [['Chicago', 'Illinois', 638, 226, 'Route 66 starts here, in Chicago! It is 2,448 miles long (about 3,940 km).'],
  ['Springfield', 'Illinois', 608, 276, 'Springfield is the capital of Illinois. Abraham Lincoln lived here.'],
  ['St. Louis', 'Missouri', 600, 304, 'St. Louis is famous for the Gateway Arch (192 m high): the "Gateway to the West".'],
  ['Springfield', 'Missouri', 547, 338, 'This Springfield is the "Birthplace of Route 66": the name was chosen here in 1926.'],
  ['Joplin', 'Missouri', 525, 342, 'After Joplin, Route 66 crosses only 13 miles of Kansas!'],
  ['Tulsa', 'Oklahoma', 498, 363, 'Tulsa was once called the "Oil Capital of the World".'],
  ['Oklahoma City', 'Oklahoma', 470, 379, 'Oklahoma City is the capital of Oklahoma: cowboys and cattle are part of its history.'],
  ['Amarillo', 'Texas', 391, 381, 'At the Cadillac Ranch near Amarillo, ten old Cadillacs are buried nose-down. Visitors spray-paint them!'],
  ['Tucumcari', 'New Mexico', 356, 380, 'Tucumcari is famous for its colorful neon motel signs.'],
  ['Santa Fe', 'New Mexico', 317, 365, 'Santa Fe, the capital of New Mexico, was founded in 1610: one of the oldest cities in the USA.'],
  ['Albuquerque', 'New Mexico', 302, 377, 'Every October, Albuquerque has the biggest hot-air balloon festival in the world.'],
  ['Gallup', 'New Mexico', 266, 362, 'Gallup is close to the Navajo Nation, the largest Native American reservation in the USA.'],
  ['Winslow', 'Arizona', 228, 368, '"Standin\' on the corner in Winslow, Arizona…": a famous line from the song "Take It Easy".'],
  ['Flagstaff', 'Arizona', 212, 362, 'From Flagstaff, the Grand Canyon is about one hour and a half by car.'],
  ['Kingman', 'Arizona', 168, 354, 'Near Kingman, the road crosses the desert: it is very, very hot in summer!'],
  ['Barstow', 'California', 113, 349, 'Barstow is in the Mojave Desert, between Los Angeles and Las Vegas.'],
  ['San Bernardino', 'California', 104, 366, 'The first McDonald\'s restaurant opened in San Bernardino in 1940.'],
  ['Santa Monica', 'California', 82, 363, 'The end of the trail! Route 66 ends at Santa Monica Pier, on the Pacific Ocean.']];
// position des étiquettes (en rayons de case) : [dx, dy, ancrage] ; null = pas d'étiquette (la carte postale s'affiche quand même)
const LAB = [[-2.2, .5, 'end'], null, [-1.6, .5, 'end'], [0, 2.4, 'middle'], [0, -1.6, 'middle'], [1.2, 2.3, 'start'], [0, -1.6, 'middle'], [0, 2.4, 'middle'], [0, -1.6, 'middle'],
  [0, 2.4, 'middle'], [0, -1.6, 'middle'], [0, 2.4, 'middle'], [0, -1.6, 'middle'], [0, 2.4, 'middle'], [0, -1.6, 'middle'], [0, -1.6, 'middle'], null, [-1.4, 3, 'start']];
const DECO = [['🌽', 590, 245], ['🏙️', 662, 214], ['🌉', 622, 312], ['🛢️', 500, 395], ['🤠', 405, 405], ['🐄', 430, 352], ['🌵', 250, 395], ['🏜️', 330, 405], ['🎈', 296, 343], ['🏞️', 200, 330], ['🌵', 150, 380], ['🎡', 70, 388], ['🌊', 56, 330], ['🌲', 230, 300], ['🐎', 360, 340]];
const R66STATES = ['Illinois', 'Missouri', 'Kansas', 'Oklahoma', 'Texas', 'New Mexico', 'Arizona', 'California'];
const SHIELD = `<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M8 6h84l-2 14c6 8 8 18 6 28-3 22-22 40-46 56C26 88 7 70 4 48 2 38 4 28 10 20z" fill="#fff" stroke="#1d2433" stroke-width="5"/>
  <text x="50" y="36" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="17" fill="#1d2433">ROUTE</text><path d="M14 42h72" stroke="#1d2433" stroke-width="3"/>
  <text x="50" y="86" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="44" fill="#1d2433">66</text></svg>`;

/* ---------- Utilitaires ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const K = 'teb-r66';
let B, $, esc, store, renderNav, toggleFull, SFX; // fournis par la page au premier affichage
let opt = {src: ['usa', 'speak', 'basics'], len: 36, vs: true, timer: 0};
let optLoaded = false;
let NAMES = ''; // la liste reste seulement en mémoire
let G = null, busy = false;

function vocabQs(words, label){ // words: [[en, fr]]
  const ok = words.filter(w => w[0] && w[1]);
  return ok.map(w => {
    const others = shuffle(ok.filter(o => o !== w)).slice(0, 3);
    if (others.length < 3) return O(`Say it in English: « ${w[1]} »`, w[0]);
    return Math.random() < .6 ? M(`How do you say « ${w[1]} » in English?`, [w[0], ...others.map(o => o[0])]) : M(`What does "${w[0]}" mean?`, [w[1], ...others.map(o => o[1])]);
  });
}
function questQs(wd){
  const out = [];
  wd.quests.forEach(q => (q.questions || []).forEach(x => {
    if (x.t === 'mcq') out.push({k: 'mcq', q: x.q, c: x.c, a: x.a, w: x.w});
    else if (x.t === 'tf') out.push(T(x.q, x.a, x.w));
    else if (x.t === 'type') out.push(O(x.q, (x.a || [])[0], x.w));
    else if (x.t === 'order') out.push({k: 'order', q: 'Put the words in the right order.', words: shuffle(x.a.replace(/[.!?]$/, '').split(/\s+/)), ans: x.a, w: x.w});
  }));
  const X = window.QUEST_EXTRA || {};
  wd.quests.forEach(q => { if (X[q.id] && X[q.id].mots) out.push(...vocabQs(X[q.id].mots)); });
  return out;
}
function verbQs(){
  const V = (window.QUEST_VERBS || []).flat();
  return V.map(([b, p, pp, fr]) => { const r = Math.random();
    return r < .4 ? O(`Preterit of "${b}"?`, p) : r < .7 ? O(`Past participle of "${b}"?`, pp) : O(`« ${fr} » in English: base verb, preterit, past participle?`, `${b} – ${p} – ${pp}`); });
}
function sources(){
  const S = [];
  S.push({id: 'usa', g: 'Tous niveaux', l: '🇺🇸 Culture : USA & Route 66', get: () => USA});
  S.push({id: 'speak', g: 'Tous niveaux', l: '🎤 Défis à l\'oral (tu valides ✓ ou ✗)', get: () => SPEAK});
  S.push({id: 'basics', g: 'Tous niveaux', l: '🔤 Les bases (6e – 5e)', get: () => BASICS});
  S.push({id: 'gram', g: 'Tous niveaux', l: '🧩 Grammaire (4e – lycée)', get: () => GRAM});
  if ((window.QUEST_VERBS || []).length) S.push({id: 'verbs', g: 'Tous niveaux', l: '⏳ Verbes irréguliers', get: verbQs});
  (B.quiz || []).forEach(q => S.push({id: 'quiz:' + q.id, g: 'Quiz du site', l: q.titre, cl: q.classe, get: () => q.questions.map(x => ({k: 'mcq', q: x.q, c: x.choix, a: x.bonne, w: x.pourquoi}))}));
  (B.vocab || []).forEach(v => S.push({id: 'vocab:' + v.id, g: 'Vocabulaire des séquences', l: v.titre, cl: v.classe, get: () => vocabQs(v.themes.flatMap(t => t.mots))}));
  ((window.QUEST || {}).worlds || []).forEach(w => S.push({id: 'quest:' + w.id, g: 'English Quest', l: w.titre + (w.sousTitre ? ' · ' + w.sousTitre : ''), cl: w.classe, get: () => questQs(w)}));
  return S;
}
const parseNames = t => [...new Set(String(t).split(/[\n,;\t]+/).map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean))].slice(0, 60);

/* ---------- Écran de préparation ---------- */
function setup(){
  if (!optLoaded) { optLoaded = true; try { Object.assign(opt, JSON.parse(store.get(K) || '{}')); } catch(e) {} }
  renderNav('outils');
  const S = sources(), groups = [...new Set(S.map(s => s.g))];
  $('#app').innerHTML = `<div class="r6set">
    <div class="r6hero">${SHIELD}<div><h1>Route 66 · Class Road Trip</h1>
      <p>Un jeu de plateau à projeter. Les élèves répondent chacun leur tour pour faire avancer le bus de la classe de Chicago jusqu'à Santa Monica… avant la voiture du prof !</p></div></div>
    <div class="r6grid">
      <section class="r6box"><h2>👩‍🎓 Les élèves</h2>
        <textarea id="r6names" placeholder="Un prénom par ligne (ou séparés par des virgules)&#10;&#10;Tu peux coller la liste depuis Pronote ou un tableur." spellcheck="false">${esc(NAMES)}</textarea>
        <p class="r6note"><b id="r6n">0 élève</b> · 🔒 Rien n'est enregistré : la liste reste seulement dans cette page et disparaît quand tu la fermes.</p></section>
      <section class="r6box"><h2>❓ Les questions</h2>
        ${groups.map(g => `<div class="r6src"><h3>${esc(g)}</h3>${S.filter(s => s.g === g).map(s => `<label><input type="checkbox" value="${esc(s.id)}" ${opt.src.includes(s.id) ? 'checked' : ''}> <span>${esc(s.l)}</span>${s.cl ? `<small>${esc(s.cl)}</small>` : ''}</label>`).join('')}</div>`).join('')}
        <h2 style="margin-top:14px">⚙️ Options</h2>
        <div class="r6opts">
          <label>Durée <select id="r6len"><option value="24">Courte (≈ 15 min)</option><option value="36">Normale (≈ 30 min)</option><option value="50">Longue (≈ 45 min)</option></select></label>
          <label>Chrono <select id="r6tm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60">1 min</option></select></label>
          <label><input type="checkbox" id="r6vs" ${opt.vs ? 'checked' : ''}> La classe contre le prof 🚗</label>
        </div>
        <p class="r6note">Bonne réponse : le bus de la classe avance. Mauvaise réponse : c'est la voiture du prof qui avance !</p>
      </section></div>
    <button type="button" class="r6go" id="r6go">🚌 Start the road trip!</button>
    ${G && !G.over ? `<button type="button" class="r6go" id="r6back" style="background:#e63946;border-color:#e63946;margin-left:10px">▶ Reprendre la partie en cours</button>` : ''}
  </div>`;
  $('#r6len').value = String(opt.len); $('#r6tm').value = String(opt.timer);
  const ta = $('#r6names'), cnt = () => { const n = parseNames(ta.value).length; $('#r6n').textContent = n + (n > 1 ? ' élèves' : ' élève'); };
  ta.addEventListener('input', () => { NAMES = ta.value; cnt(); }); cnt();
  if ($('#r6back')) $('#r6back').addEventListener('click', () => game());
  $('#r6go').addEventListener('click', () => {
    opt.src = [...document.querySelectorAll('.r6src input:checked')].map(i => i.value);
    opt.len = +$('#r6len').value; opt.timer = +$('#r6tm').value; opt.vs = $('#r6vs').checked;
    store.set(K, JSON.stringify(opt));
    if (!opt.src.length) { alert('Choisis au moins une série de questions.'); return; }
    const pool = shuffle(S.filter(s => opt.src.includes(s.id)).flatMap(s => s.get()));
    if (!pool.length) { alert('Ces séries ne contiennent pas encore de questions.'); return; }
    const names = parseNames(ta.value);
    G = {names, bag: [], stars: Object.fromEntries(names.map(n => [n, 0])), N: opt.len, vs: opt.vs, timer: opt.timer, pool, qi: 0,
      bus: 0, car: 0, cur: null, team: false, help: false, carSkip: false, hist: [], asked: 0, right: 0, seen: new Set([0]), over: false, phase: 'draw', types: []};
    game();
  });
}

/* ---------- Plateau ---------- */
let SV = null, PTS = [], CITYSQ = [];
function smooth(p){ // Catmull-Rom → Bézier
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
function types(N){
  const t = Array(N + 1).fill('q'), seq = ['chance', 'bonus', 'team', 'block', 'chance', 'bonus', 'block', 'team'];
  t[0] = 'start'; t[N] = 'end';
  for (let i = 4, k = 0; i < N - 1; i += 4, k++) t[i] = seq[k % seq.length];
  return t;
}
function drawBoard(){
  const N = G.N; G.types = types(N);
  const states = (window.USMAP || []).map(s => `<path d="${s.d}" fill="${R66STATES.includes(s.n) ? '#f6e7c8' : '#eef0e4'}" stroke="#fff" stroke-width="1.3"/>`).join('');
  const lab = (window.USMAP || []).filter(s => R66STATES.includes(s.n)).map(s => `<text x="${s.c[0]}" y="${s.c[1] - (s.n === 'California' ? 40 : s.n === 'Illinois' ? -18 : 32)}" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1.5" fill="#b49a6c" opacity=".8">${s.n.toUpperCase()}</text>`).join('');
  const road = smooth(CITIES.filter((c, k) => k !== 1 && k !== 16).map(c => [c[2], c[3]]));
  $('#r6map').innerHTML = `<svg viewBox="40 175 650 250" preserveAspectRatio="xMidYMid meet" aria-label="Plateau Route 66">
    <rect x="0" y="0" width="975" height="610" fill="#cfe7f3"/>${states}${lab}
    ${DECO.map(([e, x, y]) => `<text x="${x}" y="${y}" font-size="15" text-anchor="middle" opacity=".55">${e}</text>`).join('')}
    <path id="r6road" d="${road}" fill="none" stroke="#5b5f6b" stroke-width="13" stroke-linecap="round"/>
    <path d="${road}" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4 4"/>
    <g id="r6sqs"></g><g id="r6cities"></g><g id="r6toks"></g></svg>
    <div class="r6ov" id="r6ov" hidden></div>`;
  const path = $('#r6road'), L = path.getTotalLength(), r = Math.min(7.2, L / N * .42);
  PTS = Array.from({length: N + 1}, (_, i) => { const p = path.getPointAtLength(L * i / N); return [+p.x.toFixed(1), +p.y.toFixed(1)]; });
  CITYSQ = CITIES.map(c => { let b = 0, bd = 1e9; PTS.forEach((p, i) => { const d = (p[0] - c[2]) ** 2 + (p[1] - c[3]) ** 2; if (d < bd) { bd = d; b = i; } }); return b; });
  CITYSQ[0] = 0; CITYSQ[CITIES.length - 1] = N;
  for (let k = 1; k < CITIES.length - 1; k++) CITYSQ[k] = Math.min(N - (CITIES.length - 1 - k), Math.max(CITYSQ[k], CITYSQ[k - 1] + 1));
  $('#r6sqs').innerHTML = PTS.map((p, i) => { const [ic, col] = SQ[G.types[i]], big = i === 0 || i === N;
    return `<g class="r6sq" transform="translate(${p[0]} ${p[1]})"><circle r="${big ? r * 1.45 : r}" fill="${col}" stroke="#1d2433" stroke-width="1.4"/>${ic ? `<text y="${(big ? r * .5 : r * .38).toFixed(1)}" font-size="${(big ? r * 1.4 : r * 1.05).toFixed(1)}" text-anchor="middle">${ic}</text>` : `<text y="2.2" font-size="6" font-weight="800" text-anchor="middle" fill="#9a8a75">${i}</text>`}</g>`; }).join('');
  $('#r6cities').innerHTML = CITIES.map((c, k) => { const L = LAB[k]; if (!L) return '';
    const p = PTS[CITYSQ[k]], end = k === 0 || k === CITIES.length - 1, [dx, dy, an] = L;
    return `<text x="${(p[0] + dx * r).toFixed(1)}" y="${(p[1] + dy * r).toFixed(1)}" text-anchor="${an}" font-size="${end ? 10 : 7.5}" font-weight="800" fill="#1d2433" stroke="#fff" stroke-width="2.5" paint-order="stroke">${esc(end ? c[0].toUpperCase() : c[0])}</text>`; }).join('');
  $('#r6toks').innerHTML = `<g class="r6tok" id="r6car"><circle r="9.5" fill="#e63946" stroke="#fff" stroke-width="1.6"/><text y="4.6" text-anchor="middle" font-size="12">🚗</text></g>
    <g class="r6tok" id="r6bus"><circle r="10.5" fill="#ffd166" stroke="#1d2433" stroke-width="1.6"/><text y="5" text-anchor="middle" font-size="13">🚌</text></g>`;
  $('#r6car').style.display = G.vs ? '' : 'none';
  place();
}
function place(){
  const at = (id, i, dy) => { const p = PTS[Math.max(0, Math.min(G.N, i))]; $(id).setAttribute('transform', `translate(${p[0]} ${p[1] + dy})`); };
  const same = G.bus === G.car && G.vs;
  at('#r6bus', G.bus, same ? -9 : -12); at('#r6car', G.car, same ? 9 : 12);
  const left = G.N - G.bus;
  $('#r6race').innerHTML = `<span>🚌 Class: ${G.bus}/${G.N}</span>${G.vs ? `<span>🚗 Teacher: ${G.car}/${G.N}</span>` : ''}<span>${left > 0 ? `🏁 ${left} to go` : '🏁'}</span>`;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function mv(tok, d){
  const k = tok === 'bus' ? 'bus' : 'car', s = Math.sign(d);
  for (let i = 0; i < Math.abs(d); i++) {
    const nx = G[k] + s; if (nx < 0 || nx > G.N) break;
    G[k] = nx; place(); await wait(330);
    if (k === 'bus' && s > 0) postcard();
  }
}
function postcard(){
  const k = CITYSQ.findIndex(i => i === G.bus); if (k < 0 || G.seen.has(k)) return; G.seen.add(k);
  const c = CITIES[k], old = document.querySelector('.r6post'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'r6post'; el.innerHTML = `<b>📮 Greetings from ${esc(c[0])}, ${esc(c[1])}!</b><p>${esc(c[4])}</p>`;
  el.addEventListener('click', () => el.remove()); $('#r6map').appendChild(el); setTimeout(() => el.remove(), 11000);
}

/* ---------- Partie ---------- */
function game(){
  if (!G) { setup(); return; }
  renderNav('outils');
  $('#app').innerHTML = `<section class="r6g" id="r6g">
    <div class="r6top"><span style="width:34px;display:flex">${SHIELD}</span><b>Route 66 · Class Road Trip</b><div class="r6race" id="r6race"></div><span class="sp"></span>
      <button type="button" id="r6undo" title="Annuler le dernier tour">↩️ Annuler</button><button type="button" id="r6full" title="Plein écran">⛶</button><button type="button" id="r6quit" title="Retour au menu du jeu">✕</button></div>
    <div class="r6map" id="r6map"></div>
    <div class="r6bar"><div class="r6who" id="r6who"></div><div class="r6act" id="r6act"></div><div class="r6mvp" id="r6mvp"></div></div></section>`;
  drawBoard();
  $('#r6full').addEventListener('click', () => toggleFull($('#r6g')));
  $('#r6quit').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); setup(); });
  $('#r6undo').addEventListener('click', undo);
  if (G.over) end(); else bar();
}
const dieHTML = n => { if (!n) return '<div class="r6die" style="visibility:hidden"></div>'; const P = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]}[n] || [];
  return `<div class="r6die">${Array.from({length: 9}, (_, i) => `<i style="${P.includes(i) ? 'visibility:visible' : ''}"></i>`).join('')}</div>`; };
function mvp(){
  const top = Object.entries(G.stars).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
  $('#r6mvp').innerHTML = (top.length ? `⭐ ${top.map(([n, s]) => `<b>${esc(n)}</b> ${s}`).join(' · ')}<br>` : '') + `${G.asked ? `${G.right}/${G.asked} good answers` : 'Ready?'}${G.names.length ? ` · ${G.names.length - G.bag.length}/${G.names.length} played this round` : ''}`;
}
function bar(){
  G.phase = 'draw'; mvp();
  const tm = G.team || !G.names.length;
  $('#r6who').innerHTML = `${dieHTML(G.die || 0)}<div><div class="lb">${G.team ? '👥 Team time' : 'Next player'}</div><div class="nm">${G.team ? 'Whole class!' : G.names.length ? '?' : 'A volunteer!'}</div></div>`;
  $('#r6act').innerHTML = `<button type="button" class="pri ${tm ? 'cl' : ''}" id="r6next" data-p>${tm ? '❓ Question!' : '🎯 Next player'}</button>`;
  $('#r6next').addEventListener('click', draw);
}
async function draw(){
  if (busy) return; busy = true;
  if (G.team || !G.names.length) { G.cur = null; busy = false; $('#r6act').innerHTML = ''; ask(); return; }
  $('#r6act').innerHTML = '';
  if (!G.bag.length) G.bag = shuffle(G.names.slice());
  const nm = $('#r6who .nm'); nm.classList.add('spin');
  for (let i = 0; i < 14; i++) { nm.textContent = pick(G.names); await wait(50 + i * 9); }
  G.cur = G.bag.pop(); nm.textContent = G.cur; nm.classList.remove('spin');
  $('#r6who .lb').textContent = 'Your turn!'; busy = false;
  await wait(500); ask();
}
let clockT = 0;
function ask(){
  G.phase = 'question';
  if (G.qi >= G.pool.length) { G.pool = shuffle(G.pool); G.qi = 0; }
  const q = G.q = Object.assign({}, G.pool[G.qi++]);
  if (q.mix) { const right = q.c[q.a], c = shuffle(q.c.slice()); q.c = c; q.a = c.indexOf(right); }
  const who = G.team ? '👥 The whole class' : G.cur ? '🎤 ' + G.cur : '🎤 A volunteer';
  const chip = {mcq: '❓ Question', tf: '✔️ True or false?', open: '✍️ Answer', order: '🔀 Word order', speak: '🎤 Speaking challenge'}[q.k];
  const qtxt = esc(q.q).replace(/_{2,}/g, '<span class="bl"></span>');
  const ov = $('#r6ov'); ov.hidden = false;
  ov.innerHTML = `<div class="r6card" id="r6card"><div class="r6hd"><span class="chip">${chip}</span><span class="for">${esc(who)}${G.help ? ' · 👍 can ask a friend' : ''}</span>${G.timer ? `<svg class="r6clock" viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" stroke="#eee3d0"/><circle id="r6arc" cx="31" cy="31" r="26" stroke="#2d6a4f" stroke-dasharray="163.4" stroke-dashoffset="0" transform="rotate(-90 31 31)" stroke-linecap="round"/><text id="r6sec" x="31" y="39" text-anchor="middle">${G.timer}</text></svg>` : ''}</div>
    <div class="qq">${qtxt}</div>
    ${q.k === 'mcq' ? `<div class="r6ch">${q.c.map((c, i) => `<button type="button" data-i="${i}"><kbd>${'ABCD'[i]}</kbd>${esc(c)}</button>`).join('')}</div>` : ''}
    ${q.k === 'tf' ? `<div class="r6ch"><button type="button" data-b="1"><kbd>A</kbd>True</button><button type="button" data-b="0"><kbd>B</kbd>False</button></div>` : ''}
    ${q.k === 'order' ? `<div class="r6words">${q.words.map(w => `<span>${esc(w)}</span>`).join('')}</div>` : ''}
    ${q.ans ? `<div class="r6ans" id="r6ans" hidden>✅ ${esc(q.ans)}</div>` : ''}
    <p class="r6w" id="r6w" hidden></p><div id="r6res"></div>
    <div class="r6btns" id="r6btns">
      ${q.ans ? `<button type="button" id="r6show">👀 Show the answer</button>` : ''}
      ${q.k === 'open' || q.k === 'order' || q.k === 'speak' ? `<button type="button" class="yes" id="r6yes">✓ Correct</button><button type="button" class="nope" id="r6no">✗ Wrong</button>` : ''}
      <span class="sp"></span><button type="button" class="sm" id="r6skip" title="Une autre question, sans pénalité">⏭ Other question</button>
      ${G.cur ? `<button type="button" class="sm" id="r6abs" title="Retire cet élève de la partie (absent) et tire quelqu'un d'autre">🙈 Absent</button>` : ''}
    </div></div>`;
  ov.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => judge(+b.dataset.i === q.a, b)));
  ov.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => judge((b.dataset.b === '1') === q.a, b)));
  if ($('#r6show')) $('#r6show').addEventListener('click', () => { $('#r6ans').hidden = false; $('#r6show').remove(); if (q.w) { $('#r6w').hidden = false; $('#r6w').textContent = q.w; } });
  if ($('#r6yes')) { $('#r6yes').addEventListener('click', () => judge(true)); $('#r6no').addEventListener('click', () => judge(false)); }
  $('#r6skip').addEventListener('click', () => { stopClock(); ask(); });
  if ($('#r6abs')) $('#r6abs').addEventListener('click', () => { stopClock(); const n = G.cur; G.names = G.names.filter(x => x !== n); delete G.stars[n]; G.cur = null; ov.hidden = true; bar(); draw(); });
  startClock();
}
function startClock(){
  stopClock(); if (!G.timer) return;
  const t0 = Date.now(), T = G.timer * 1000;
  clockT = setInterval(() => {
    const left = Math.max(0, T - (Date.now() - t0)), arc = $('#r6arc'); if (!arc) { stopClock(); return; }
    arc.setAttribute('stroke-dashoffset', (163.4 * (1 - left / T)).toFixed(1)); arc.setAttribute('stroke', left < 5000 ? '#c1121f' : '#2d6a4f');
    $('#r6sec').textContent = Math.ceil(left / 1000);
    if (!left) { stopClock(); $('#r6card').classList.add('timeup'); $('#r6sec').textContent = '0'; if (SFX) SFX('bip'); }
  }, 200);
}
const stopClock = () => { clearInterval(clockT); clockT = 0; };
function judge(ok, btn){
  if (G.phase !== 'question') return; G.phase = 'judged'; stopClock();
  const q = G.q;
  G.hist.push(JSON.stringify({bus: G.bus, car: G.car, stars: G.stars, bag: G.bag, names: G.names, carSkip: G.carSkip, team: G.team, help: G.help, asked: G.asked, right: G.right, seen: [...G.seen]}));
  if (G.hist.length > 30) G.hist.shift();
  G.asked++; if (ok) { G.right++; if (G.cur && G.cur in G.stars) G.stars[G.cur]++; }
  const ov = $('#r6ov');
  if (q.k === 'mcq' || q.k === 'tf') {
    ov.querySelectorAll('.r6ch button').forEach(b => { b.disabled = true; const good = q.k === 'mcq' ? +b.dataset.i === q.a : (b.dataset.b === '1') === q.a; if (good) b.classList.add('ok'); else if (b === btn) b.classList.add('no'); else b.classList.add('dim'); });
  }
  if ($('#r6ans')) $('#r6ans').hidden = false;
  if (q.w) { $('#r6w').hidden = false; $('#r6w').textContent = q.w; }
  const forBus = ok || !G.vs;
  $('#r6res').innerHTML = `<div class="r6res ${ok ? 'ok' : 'no'}">${ok ? pick(['Well done! 🎉', 'Great job! ⭐', 'Awesome! 🙌', 'Correct! 👏', 'Excellent! 🌟']) : pick(['Oops! Not this time.', 'Nice try!', 'Oh no! 😬', 'Not quite!'])}</div>`;
  const carStuck = !ok && G.vs && G.carSkip;
  $('#r6btns').innerHTML = ok ? `<button type="button" class="roll" id="r6roll" data-p>🎲 Roll the die for the class 🚌</button>`
    : !G.vs ? `<button type="button" class="roll" id="r6roll" data-p>➡️ Continue</button>`
    : carStuck ? `<button type="button" class="roll t" id="r6roll" data-p>🚗🚗🚗 The teacher's car is stuck in traffic! ➡️</button>`
    : `<button type="button" class="roll t" id="r6roll" data-p>🎲 Roll the die for the teacher 🚗</button>`;
  G.team = false; G.help = false;
  $('#r6roll').addEventListener('click', () => roll(ok, carStuck), {once: true});
}
async function roll(ok, carStuck){
  const ov = $('#r6ov'); busy = true;
  if (!ok && (!G.vs || carStuck)) { if (carStuck) G.carSkip = false; ov.hidden = true; return next(); }
  $('#r6btns').innerHTML = `<div class="r6dieBig" style="width:100%" id="r6db">${dieHTML(1)}</div>`;
  const db = $('#r6db'); db.firstChild.classList.add('roll');
  let n = 1; for (let i = 0; i < 12; i++) { n = 1 + Math.random() * 6 | 0; db.innerHTML = dieHTML(n); db.firstChild.classList.add('roll'); await wait(60 + i * 12); }
  db.firstChild.classList.remove('roll'); G.die = n;
  $('#r6res').insertAdjacentHTML('beforeend', `<div class="r6res" style="color:#1d2433">${ok ? '🚌 The bus moves' : '🚗 The teacher\'s car moves'} ${n} square${n > 1 ? 's' : ''}!</div>`);
  await wait(1100); ov.hidden = true;
  $('#r6who').innerHTML = `${dieHTML(n)}<div><div class="lb">${ok ? 'Class' : 'Teacher'}</div><div class="nm">${ok ? '🚌' : '🚗'} +${n}</div></div>`;
  $('#r6act').innerHTML = '';
  await mv(ok ? 'bus' : 'car', n);
  if (ok && G.bus < G.N) await square();
  next();
}
async function square(){
  const t = G.types[G.bus];
  if (t === 'chance') { const c = pick(CHANCE); await card(c[0], c[1]); await c[2](G); }
  else if (SQTXT[t]) { await card(...SQTXT[t]); if (t === 'bonus') await mv('bus', 2); else if (t === 'block') await mv('bus', -2); else if (t === 'team') G.team = true; }
}
function card(title, txt){
  return new Promise(res => {
    const ov = $('#r6ov'); ov.hidden = false;
    ov.innerHTML = `<div class="r6card r6big"><div class="em">${esc(title.split(' ')[0])}</div><h2>${esc(title.split(' ').slice(1).join(' '))}</h2><p>${esc(txt)}</p>
      <div class="r6btns" style="justify-content:center"><button type="button" class="roll" id="r6ok" data-p>OK ➡️</button></div></div>`;
    $('#r6ok').addEventListener('click', () => { ov.hidden = true; res(); }, {once: true});
  });
}
async function next(){
  await wait(150); busy = false;
  if (G.bus >= G.N || (G.vs && G.car >= G.N)) { G.over = true; end(); return; }
  bar();
}
function end(){
  document.querySelectorAll('.r6post').forEach(x => x.remove());
  const win = G.bus >= G.N, ov = $('#r6ov'); ov.hidden = false;
  const top = Object.entries(G.stars).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (SFX) SFX(win ? 'bigben-court' : 'gong');
  ov.innerHTML = `<div class="r6card r6big"><div class="em">${win ? '🎉🌴🌊' : '🚗💨'}</div>
    <h2>${win ? 'The class wins! Welcome to Santa Monica!' : 'The teacher wins this time!'}</h2>
    <p>${win ? 'You drove the whole Route 66: 2,448 miles from Chicago to the Pacific Ocean!' : 'The teacher\'s car got to Santa Monica first… Revenge next time? 😉'}</p>
    <p>${G.right} good answers out of ${G.asked} questions.</p>
    ${top.length ? `<div class="r6pod">${top.map(([n, s], i) => `<div>${['🥇', '🥈', '🥉', '⭐', '⭐'][i]} ${esc(n)} · ${s}</div>`).join('')}</div>` : ''}
    <div class="r6btns" style="justify-content:center"><button type="button" class="roll" id="r6again">🔁 Play again (same class)</button><button type="button" id="r6menu">⚙️ Menu</button></div></div>`;
  $('#r6again').addEventListener('click', () => { const n = G.names; G = Object.assign(G, {bag: [], stars: Object.fromEntries(n.map(x => [x, 0])), pool: shuffle(G.pool), qi: 0, bus: 0, car: 0, cur: null, team: false, help: false, carSkip: false, hist: [], asked: 0, right: 0, seen: new Set([0]), over: false, die: 0}); game(); });
  $('#r6menu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); setup(); });
}
function undo(){
  if (busy || !G.hist.length) return;
  const s = JSON.parse(G.hist.pop()); Object.assign(G, s, {seen: new Set(s.seen), over: false}); stopClock();
  $('#r6ov').hidden = true; place(); bar();
}
addEventListener('keydown', e => {
  if (!$('#r6g') || e.target.closest('input,textarea,select')) return;
  const ov = $('#r6ov');
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); const b = (!ov.hidden && ov.querySelector('[data-p]')) || (ov.hidden && $('#r6act [data-p]')); if (b) { e.preventDefault(); b.click(); } }
  const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && !ov.hidden) { const b = ov.querySelectorAll('.r6ch button:not(:disabled)')[i]; if (b) b.click(); }
});
window.R66 = {show(ctx){ ({B, $, esc, store, renderNav, toggleFull, SFX} = ctx); if (G && !G.over) game(); else setup(); }};
})();
