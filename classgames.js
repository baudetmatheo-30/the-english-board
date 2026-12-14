/* Jeux de classe (espace prof) : Route 66 · Class Road Trip et Showtime! Team Quiz.
   La liste des élèves et leurs niveaux restent seulement en mémoire, dans la page :
   rien n'est enregistré ni envoyé, tout disparaît quand on ferme ou recharge la page. */
(() => {
let B, $, esc, store, renderNav, toggleFull, SFX, GQ;

/* ================= Styles ================= */
const css = `
.cg{max-width:1120px;margin:26px auto 70px}
.cghero{display:flex;gap:20px;align-items:center;margin-bottom:20px}
.cghero .lg{width:84px;height:84px;flex:none;border-radius:24px;display:grid;place-items:center;background:#14213d;font-size:44px;box-shadow:0 14px 30px -14px rgba(20,33,61,.7)}
.cghero h1{font-size:clamp(32px,4.6vw,50px)}.cghero p{margin:6px 0 0;color:var(--soft);font-size:17px;max-width:720px}
.cgstep{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:20px 22px;margin-bottom:16px;box-shadow:0 12px 30px -24px rgba(60,20,40,.4)}
.cgstep>h2{font-size:23px;display:flex;align-items:center;gap:10px;margin-bottom:6px}.cgstep>h2 i{font-style:normal;width:30px;height:30px;border-radius:50%;background:#14213d;color:#fff;display:grid;place-items:center;font:800 16px/1 system-ui,sans-serif}
.cgstep>p.sub{margin:0 0 12px;color:var(--soft);font-size:15px}
.cgroster{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}@media (max-width:820px){.cgroster{grid-template-columns:1fr}}
.cgroster textarea{width:100%;height:230px;font:15px/1.45 ui-monospace,Consolas,monospace;border:2px solid var(--line);border-radius:14px;padding:10px 12px;resize:vertical;background:var(--paper);color:var(--ink)}
.cgnote{font-size:14px;color:var(--soft);margin:8px 0 0}.cgnote b{color:var(--ink)}
.cgsum{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.cgsum>span{padding:5px 12px;border-radius:99px;font-weight:700;font-size:14px;background:var(--paper);border:1px solid var(--line)}
.cglv{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:1px}.cglv.l1{background:#52b788}.cglv.l2{background:#f4a261}.cglv.l3{background:#7b2cbf}.cglv.l0{background:#c9c2b6}
.cgchips{display:flex;flex-wrap:wrap;gap:6px;max-height:230px;overflow:auto;padding:2px}
.cgchips button{min-height:34px;padding:4px 12px;font-size:14px;border-width:1px;border-color:var(--line);background:var(--paper);border-radius:99px;font-weight:600}
.cgchips button:hover{border-color:var(--accent2)}
.cgth{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;font-size:14px;color:var(--soft);margin-top:10px}.cgth input{width:56px;font:inherit;padding:4px 6px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.cgsrc{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
.cgsrc h3{grid-column:1/-1;font:700 13px/1 system-ui,sans-serif;color:var(--soft);text-transform:uppercase;letter-spacing:.07em;margin:8px 0 0}
.cgsrc label{display:flex;gap:10px;align-items:center;padding:9px 12px;border-radius:14px;border:1px solid var(--line);background:var(--paper);cursor:pointer;font-size:15px}
.cgsrc label:has(input:checked){border-color:#14213d;box-shadow:inset 0 0 0 1px #14213d}
.cgsrc input{width:19px;height:19px;accent-color:#14213d}.cgsrc small{color:var(--soft);margin-left:auto;white-space:nowrap}
.cggames{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media (max-width:820px){.cggames{grid-template-columns:1fr}}
.cggame{border-radius:24px;overflow:hidden;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column}
.cggame .art{height:150px;position:relative;overflow:hidden}.cggame .art svg{width:100%;height:100%;display:block}
.cggame .bd{padding:16px 18px 18px;display:flex;flex-direction:column;gap:10px;flex:1}
.cggame h3{font-size:24px}.cggame p{margin:0;color:var(--soft);font-size:15px}
.cgopts{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font-size:15px;font-weight:600}
.cgopts select{font:inherit;font-weight:600;padding:5px 8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.cgopts label{display:flex;gap:6px;align-items:center}
.cgbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:4px}
.cgplay{background:#14213d;border-color:#14213d;color:#fff;font-size:18px;padding:10px 20px;border-radius:14px}.cgplay:hover{background:#22335c}
.cgplay.alt{background:#e63946;border-color:#e63946}
.cglock{max-width:460px;margin:60px auto;text-align:center}.cglock form{display:flex;gap:8px;justify-content:center;margin-top:14px}
.cglock input{font:inherit;padding:10px 14px;border-radius:12px;border:2px solid var(--line);background:var(--paper);color:var(--ink)}

/* ---- Habillage commun des jeux projetés ---- */
.gx{position:fixed;inset:0;z-index:15;display:grid;grid-template-rows:auto minmax(0,1fr) auto;color:#1b1f2a;user-select:none;font-family:inherit;--navy:#14213d;--cream:#fffaf0;--gold:#ffb703;--red:#e63946;--teal:#2a9d8f}
.gxtop{display:flex;align-items:center;gap:14px;padding:8px 16px;background:var(--navy);color:#fff;box-shadow:0 4px 18px rgba(0,0,0,.25);z-index:3}
.gxtop .ttl{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:21px;white-space:nowrap}
.gxtop .sp{flex:1}.gxtop button{min-height:36px;padding:4px 12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff;font-size:14px;border-radius:10px}
.gxtop button:hover{background:rgba(255,255,255,.16)}
.gxov{position:absolute;inset:0;display:grid;place-items:center;background:rgba(14,22,42,.5);backdrop-filter:blur(3px);padding:2vh 3vw;z-index:4}
.gxov[hidden]{display:none}
.gxcard{width:min(1080px,94vw);max-height:100%;overflow:auto;background:var(--cream);border-radius:28px;box-shadow:0 40px 90px -20px rgba(0,0,0,.6);animation:gxpop .28s cubic-bezier(.2,1.4,.4,1)}
@keyframes gxpop{from{transform:scale(.92) translateY(14px);opacity:0}}
.gxhd{display:flex;align-items:center;gap:14px;padding:14px 26px;background:var(--k,#14213d);color:#fff}
.gxhd .kd{font:800 15px/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.09em;opacity:.95}
.gxhd .who{margin-left:auto;font-weight:700;font-size:19px;display:flex;align-items:center;gap:8px}
.gxhd .pts{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:24px;background:rgba(255,255,255,.18);padding:2px 12px;border-radius:10px}
.gxclock{width:52px;height:52px;flex:none}.gxclock circle{fill:none;stroke-width:6}.gxclock text{font:800 20px/1 system-ui,sans-serif;fill:#fff}
.gxbd{padding:22px 28px 26px}
.gxq{font-family:Fraunces,Georgia,serif;font-weight:700;font-size:clamp(26px,3.2vw,44px);line-height:1.15;margin:0 0 20px;color:#14213d}
.gxq .bl{display:inline-block;min-width:3.2em;border-bottom:4px solid #14213d;margin:0 .15em}
.gxch{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.gxch button{justify-content:flex-start;text-align:left;font-size:clamp(19px,2vw,27px);padding:12px 16px;border-radius:18px;min-height:66px;border:2px solid #eadfca;background:#fff;color:#1b1f2a;box-shadow:0 3px 0 #eadfca;transition:transform .12s,box-shadow .12s}
.gxch button:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 6px 0 #eadfca;border-color:#d8c8a8}
.gxch button kbd{font:800 .78em/1 system-ui,sans-serif;width:1.75em;height:1.75em;display:inline-grid;place-items:center;border-radius:50%;background:var(--k,#14213d);color:#fff;flex:none}
.gxch button.ok{background:#e3f6e8;border-color:#40916c;box-shadow:0 3px 0 #40916c}.gxch button.ok kbd{background:#40916c}
.gxch button.no{background:#fde7e9;border-color:#d62839;box-shadow:0 3px 0 #d62839}.gxch button.no kbd{background:#d62839}
.gxch button:disabled{opacity:1;cursor:default}.gxch button.dim{opacity:.4}
.gxwords{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px}.gxwords span{font-size:clamp(20px,2.2vw,30px);font-weight:700;padding:6px 16px;border-radius:12px;background:#fff;border:2px solid #eadfca;box-shadow:0 3px 0 #eadfca}
.gxans{font-size:clamp(22px,2.5vw,34px);font-weight:800;color:#2d6a4f;margin:8px 0 0}.gxans[hidden]{display:none}
.gxw{font-size:clamp(16px,1.6vw,21px);color:#5b4b3a;margin:12px 0 0;padding:10px 14px;border-radius:14px;background:#f3ead8}.gxw[hidden]{display:none}
.gxres{font-family:Fraunces,Georgia,serif;font-size:clamp(26px,3vw,40px);font-weight:800;margin:16px 0 0}.gxres.ok{color:#2d6a4f}.gxres.no{color:#d62839}
.gxbtns{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;align-items:center}
.gxbtns button{font-size:20px;padding:10px 20px;border-radius:99px;border:0;background:#fff;color:#14213d;box-shadow:0 3px 0 #d9ccb3;min-height:50px}
.gxbtns .yes{background:#40916c;color:#fff;box-shadow:0 3px 0 #2d6a4f}.gxbtns .nope{background:#d62839;color:#fff;box-shadow:0 3px 0 #9d1c28}
.gxbtns .go{background:#14213d;color:#fff;font-size:22px;box-shadow:0 4px 0 #000}.gxbtns .go.t{background:#e63946;box-shadow:0 4px 0 #9d1c28}
.gxbtns .sm{font-size:14px;padding:6px 12px;min-height:34px;box-shadow:none;color:#8a7760;background:transparent;border:1px solid #e2d5bd}
.gxbtns .sp{flex:1}
.gxbig{text-align:center;padding:30px 28px}.gxbig .em{font-size:clamp(56px,8vw,110px);line-height:1}
.gxbig h2{font-size:clamp(32px,4.2vw,58px);margin:10px 0;color:#14213d}.gxbig p{font-size:clamp(18px,1.9vw,25px);margin:6px 0;color:#4a4036}
.gxbig .gxbtns{justify-content:center}
.gxpod{display:flex;justify-content:center;gap:12px;margin:18px 0 4px;flex-wrap:wrap}
.gxpod div{background:#fff;border-radius:16px;padding:10px 18px;font-size:clamp(17px,1.9vw,25px);font-weight:800;box-shadow:0 3px 0 #eadfca}
.gxdie{width:66px;height:66px;flex:none;border-radius:16px;background:linear-gradient(#fff,#f1ece2);box-shadow:inset 0 -4px 0 #ddd3c2,0 8px 16px -6px rgba(0,0,0,.35);display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:9px}
.gxdie i{width:11px;height:11px;border-radius:50%;background:#14213d;place-self:center;visibility:hidden}
.gxdie.roll{animation:gxroll .14s linear infinite}@keyframes gxroll{50%{transform:rotate(14deg) scale(1.07)}}
.gxdie.big{width:124px;height:124px;border-radius:28px;padding:16px}.gxdie.big i{width:22px;height:22px}
.gxdiebox{display:flex;justify-content:center;width:100%;margin:6px 0}

/* ---- Route 66 ---- */
.r6map{position:relative;min-height:0;background:#8fd0e8}
.r6map>svg{width:100%;height:100%;display:block}
.r6tok{transition:transform .34s cubic-bezier(.3,1.5,.5,1)}
.r6race{display:flex;gap:10px;align-items:center}
.r6race .tr{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px}
.r6race .bar{width:120px;height:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.r6race .bar b{display:block;height:100%;border-radius:9px;transition:width .4s}
.r6bar{display:grid;grid-template-columns:minmax(0,1.3fr) auto minmax(0,1fr);gap:16px;align-items:center;padding:10px 20px 10px 86px;background:#fffaf0;box-shadow:0 -6px 24px rgba(0,0,0,.18);z-index:3}
.r6who{display:flex;align-items:center;gap:16px;min-height:70px}
.r6who .lb{font:800 13px/1 system-ui,sans-serif;color:#a08a6a;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
.r6who .nm{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(28px,3.4vw,46px);line-height:1;color:#14213d}
.r6who .nm.spin{color:#b9a98f}
.r6act button{font-size:22px;padding:12px 26px;border-radius:99px;border:0;background:#e63946;color:#fff;box-shadow:0 5px 0 #9d1c28;min-height:58px}
.r6act button:hover{transform:translateY(-1px)}.r6act button.cl{background:#14213d;box-shadow:0 5px 0 #000}
.r6mvp{justify-self:end;text-align:right;font-size:15px;color:#8a7760;line-height:1.5}.r6mvp b{color:#14213d}
.r6leg{position:absolute;right:14px;bottom:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:60%}
.r6leg span{display:flex;align-items:center;gap:6px;background:rgba(255,250,240,.92);border-radius:99px;padding:4px 10px 4px 4px;font-size:13px;font-weight:700;color:#14213d;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.r6leg i{font-style:normal;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 12px/1 system-ui,sans-serif}
.r6post{position:absolute;left:18px;top:16px;width:min(470px,46%);background:#fffaf0;padding:12px 16px 14px;border:7px solid transparent;border-image:repeating-linear-gradient(-45deg,#e63946 0 9px,#fffaf0 9px 18px,#1d4e89 18px 27px,#fffaf0 27px 36px) 7;transform:rotate(-1.8deg);box-shadow:0 16px 30px -12px rgba(0,0,0,.45);cursor:pointer;animation:r6in .45s cubic-bezier(.2,1.3,.4,1);z-index:2}
.r6post small{font:italic 600 16px/1 Fraunces,Georgia,serif;color:#a08a6a}.r6post b{display:block;font-family:Fraunces,Georgia,serif;font-size:26px;color:#14213d;line-height:1.05;margin:2px 0 6px}.r6post p{margin:0;font-size:17px;color:#3c342b}
.r6post .stamp{position:absolute;right:10px;top:10px;width:44px;height:52px;border:2px dashed #c9b48f;border-radius:4px;display:grid;place-items:center;background:#fff}
@keyframes r6in{from{transform:translateY(-30px) rotate(-6deg);opacity:0}}

/* ---- Showtime! Team Quiz ---- */
.sh{background:radial-gradient(1200px 520px at 50% -18%,#33508f 0,#14213d 55%,#0b1326 100%);color:#fff}
.shstage{min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);gap:10px;padding:14px 18px 10px;position:relative}
.shcats,.shgrid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px}
.shcats div{text-align:center;font:800 clamp(13px,1.25vw,17px)/1.15 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#ffd166;padding:10px 6px;border-radius:14px;background:rgba(255,255,255,.07);display:grid;place-items:center;min-height:54px}
.shgrid{grid-template-rows:repeat(var(--r),minmax(0,1fr))}
.shgrid button{height:100%;min-height:0;justify-content:center;border:0;border-radius:16px;background:linear-gradient(160deg,#2c4a8a,#1b2f5e);box-shadow:inset 0 0 0 2px rgba(255,209,102,.35),0 8px 18px -8px rgba(0,0,0,.6);color:#ffd166;font:800 clamp(28px,4vw,58px)/1 Fraunces,Georgia,serif;transition:transform .15s,box-shadow .15s}
.shgrid button:hover:not(:disabled){transform:translateY(-3px) scale(1.02);box-shadow:inset 0 0 0 2px #ffd166,0 14px 26px -8px rgba(0,0,0,.7)}
.shgrid button:disabled{background:rgba(255,255,255,.04);box-shadow:none;color:transparent;cursor:default}
.shteams{display:grid;grid-template-columns:repeat(var(--t),minmax(0,1fr));gap:10px;padding:10px 18px 14px;background:rgba(0,0,0,.25)}
.shteam{border-radius:18px;padding:10px 14px;background:rgba(255,255,255,.08);border-top:5px solid var(--c);display:flex;align-items:center;gap:12px;transition:transform .2s,background .2s}
.shteam.on{background:rgba(255,255,255,.18);transform:translateY(-4px);box-shadow:0 0 0 3px var(--c),0 12px 26px -10px rgba(0,0,0,.6)}
.shteam .em{font-size:30px}.shteam .nm{font-weight:800;font-size:clamp(15px,1.4vw,19px);line-height:1.1}.shteam .nm small{display:block;font-weight:600;font-size:12px;opacity:.75}
.shteam .sc{margin-left:auto;font:800 clamp(24px,2.6vw,38px)/1 Fraunces,Georgia,serif}
.shturn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none}
.shsteal{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px;font-weight:700;color:#5b4b3a;font-size:18px}
.shsteal button{font-size:17px;border:0;border-radius:99px;padding:8px 16px;color:#fff;background:var(--c);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.shdouble{display:inline-block;margin-left:10px;background:#ffb703;color:#14213d;padding:3px 10px;border-radius:8px;font-weight:800;font-size:15px;animation:gxpop .4s}
`;
document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

/* ================= Banques de questions ================= */
// d : 1 = accessible, 2 = moyen, 3 = plus difficile
const M = (q, c, w, d = 1) => ({k: 'mcq', q, c, a: 0, w, mix: true, d}), O = (q, ans, w, d = 2) => ({k: 'open', q, ans, w, d}),
  T = (q, a, w, d = 1) => ({k: 'tf', q, a, w, d});
const USA = [
  M('Where does Route 66 start?', ['Chicago', 'New York', 'Miami', 'Boston'], 'Route 66 starts in Chicago, Illinois.'),
  M('Where does Route 66 end?', ['Santa Monica, California', 'Seattle, Washington', 'Houston, Texas', 'Denver, Colorado'], 'It ends at Santa Monica Pier, on the Pacific Ocean.'),
  M('Route 66 is about… long.', ['3,940 km', '394 km', '39,400 km', '940 km'], '2,448 miles = about 3,940 km.', 2),
  M('Route 66 opened in…', ['1926', '1776', '1999', '1850'], null, 2),
  M('The nickname of Route 66 is…', ['the Mother Road', 'the Father Road', 'the Fast Road', 'the Long Way'], 'The writer John Steinbeck called it "the Mother Road".', 2),
  M('Who wrote "The Grapes of Wrath", a novel about families driving on Route 66?', ['John Steinbeck', 'Mark Twain', 'Ernest Hemingway', 'J. K. Rowling'], null, 3),
  M('What is the capital of the USA?', ['Washington, D.C.', 'New York', 'Los Angeles', 'Chicago']),
  M('How many states are there in the USA?', ['50', '52', '13', '48']),
  M('How many stars are there on the American flag?', ['50', '13', '51', '48'], 'One star for each state.'),
  M('The 13 stripes on the flag stand for…', ['the 13 original colonies', '13 presidents', '13 rivers', '13 big cities'], null, 2),
  M('Which ocean is on the west coast of the USA?', ['the Pacific Ocean', 'the Atlantic Ocean', 'the Indian Ocean', 'the Arctic Ocean']),
  M('Which is the biggest state?', ['Alaska', 'Texas', 'California', 'Montana'], null, 2),
  M('The famous arch in St. Louis is called…', ['the Gateway Arch', 'the Golden Arch', 'the Liberty Arch', 'the Grand Arch'], null, 2),
  M('The Grand Canyon is in…', ['Arizona', 'Texas', 'Florida', 'Ohio'], null, 2),
  M('Hollywood is in…', ['Los Angeles', 'Chicago', 'Dallas', 'Boston']),
  M('The Statue of Liberty was a gift from…', ['France', 'England', 'Spain', 'Germany']),
  M('Independence Day in the USA is on…', ['July 4th', 'December 25th', 'November 11th', 'May 1st']),
  M('Route 66 crosses a very big river at St. Louis. Which one?', ['the Mississippi', 'the Thames', 'the Amazon', 'the Nile'], null, 2),
  M('The money of the USA is the…', ['dollar', 'pound', 'euro', 'peso']),
  M('In California, Route 66 crosses a desert. Which one?', ['the Mojave Desert', 'the Sahara', 'the Gobi Desert', 'the Atacama Desert'], null, 3),
  M('"Howdy!" means…', ['Hello!', 'Goodbye!', 'Thank you!', 'Sorry!'], 'Howdy = how do you do: a cowboy way to say hello.'),
  M('In American English, "petrol" is…', ['gas', 'oil', 'fuel tank', 'diesel'], 'British: petrol · American: gas (a gas station).', 2),
  M('In British English, a "truck" is…', ['a lorry', 'a van', 'a bus', 'a taxi'], null, 3),
  M('In American English, "autumn" is…', ['fall', 'spring', 'winter', 'summer'], 'The leaves fall in autumn: Americans say "fall".', 2),
  M('In American English, a "biscuit" is…', ['a cookie', 'a cake', 'a candy', 'a cracker'], null, 2),
  M('In American English, "holidays" are…', ['a vacation', 'a weekend', 'a journey', 'a camp'], null, 3),
  M('In American English, "the underground" is…', ['the subway', 'the tunnel', 'the metro line', 'the tube'], null, 3),
  T('Route 66 is still an official US highway today.', false, 'No: it was removed in 1985, but you can still drive on many old parts.', 2),
  T('Texas is bigger than France.', true, 'Yes! Texas is about 695,000 km², France about 550,000 km².', 2),
  T('There are 13 stripes on the American flag.', true),
  T('Chicago is in California.', false, 'Chicago is in Illinois.'),
  O('Name 3 of the 8 states crossed by Route 66.', 'Illinois, Missouri, Kansas, Oklahoma, Texas, New Mexico, Arizona, California', null, 3),
  O('Give 2 differences between British and American English.', 'e.g. petrol / gas · lorry / truck · autumn / fall · biscuit / cookie · colour / color', null, 3),
];
const SPEAK = [
  [1, 'Spell your first name in English.'], [1, 'Count from 11 to 20.'], [1, 'Say the days of the week.'], [1, 'Say the months of the year, from January to June.'],
  [1, 'Name 5 colors.'], [1, 'Name 5 animals.'], [1, 'Name 4 things in your schoolbag.'], [1, 'Name 3 sports in English.'], [1, 'Name 3 things you can see in the classroom.'],
  [1, 'Name 4 parts of the body (and touch them!).'], [1, 'Say the alphabet from A to M.'], [1, 'Count by tens from 10 to 100.'], [1, 'Say your birthday in English.'],
  [2, 'Introduce yourself in 3 sentences.'], [2, 'Describe the weather today.'], [2, 'Say 3 things you like and 1 thing you hate.'], [2, 'Name 3 English-speaking countries.'],
  [2, 'Tongue twister! Say: "She sells seashells by the seashore."'], [2, 'Mime an action: the class says what you are doing ("He\'s… / She\'s…").'],
  [2, 'Give the opposite: big, hot, happy, fast.'], [2, 'Spell the word "Wednesday".'], [2, 'Spell the word "beautiful".'], [2, 'Ask the teacher a question in English.'],
  [2, 'Say what time it is now, in English.'], [2, 'Say your favorite food and why.'], [2, 'Name 3 jobs in English.'], [2, 'Name 3 famous Americans.'],
  [2, 'Say 3 words with "th" — watch your tongue!'], [2, 'You are in an American diner: order a meal ("Can I have…?").'], [2, 'Say 3 things you can do and 1 thing you can\'t do.'],
  [2, 'Give 3 adjectives to describe yourself.'], [2, 'Say "Sorry, I don\'t understand. Can you repeat, please?"'],
  [3, 'Say what you did last weekend (2 sentences).'], [3, 'Tongue twister! Say: "Peter Piper picked a peck of pickled peppers."'], [3, 'Give 3 irregular verbs with their preterit.'],
  [3, 'What would you do with one million dollars? (1 sentence)'], [3, 'Make a sentence with "because".'], [3, 'Describe your bedroom in 2 sentences.'],
  [3, 'Say what you are going to do tonight.'], [3, 'Describe a famous person — the class guesses who!'], [3, 'Tell a mini story in 3 sentences, starting with "Yesterday…".'],
  [3, 'Give your opinion: is social media good for teenagers? (2 sentences)'], [3, 'Compare two cities you know (bigger than… / more … than…).'],
  [3, 'Imagine: if you were the President of the USA, what would you do?'],
].map(([d, q]) => ({k: 'speak', q, d}));
const BASICS = [
  M('"Mercredi" in English is…', ['Wednesday', 'Thursday', 'Tuesday', 'Monday']), M('"Jeudi" in English is…', ['Thursday', 'Tuesday', 'Friday', 'Wednesday']),
  M('The month after April is…', ['May', 'March', 'June', 'August']), M('"Février" in English is…', ['February', 'January', 'November', 'December']),
  M('12 in English is…', ['twelve', 'twenty', 'two', 'eleven']), M('15 in English is…', ['fifteen', 'fifty', 'five', 'fourteen']),
  M('"Jaune" in English is…', ['yellow', 'purple', 'orange', 'pink']), M('"Gris" in English is…', ['grey / gray', 'green', 'brown', 'blue']),
  M('Your mother\'s mother is your…', ['grandmother', 'aunt', 'sister', 'cousin']), M('Your father\'s brother is your…', ['uncle', 'aunt', 'nephew', 'grandfather'], null, 2),
  M('"Une trousse" in English is…', ['a pencil case', 'a ruler', 'a schoolbag', 'a rubber']), M('"Une règle" in English is…', ['a ruler', 'a rule book', 'a pen', 'a glue stick']),
  M('I ___ 12 years old.', ['am', 'have', 'is', 'are'], 'En anglais, on dit « je suis 12 ans » : I am 12.'), M('She ___ a cat.', ['has got', 'have got', 'is', 'am'], null, 2),
  M('How do you ask someone\'s age?', ['How old are you?', 'How are you?', 'What\'s your name?', 'Where are you from?']),
  M('"I\'m hungry" means…', ['J\'ai faim', 'J\'ai soif', 'J\'ai chaud', 'Je suis fatigué']),
  M('It\'s 7:30. It\'s…', ['half past seven', 'half past six', 'seven fifteen', 'a quarter to seven'], null, 2),
  M('Which one is an animal?', ['a horse', 'a house', 'a horn', 'a hose']), M('"Le petit déjeuner" is…', ['breakfast', 'lunch', 'dinner', 'snack']),
  M('Where do you sleep?', ['in the bedroom', 'in the kitchen', 'in the garden', 'in the bathroom']),
  M('The opposite of "tall" is…', ['short', 'small', 'thin', 'young'], null, 2), M('The opposite of "cheap" is…', ['expensive', 'easy', 'big', 'old'], null, 2),
  M('"Il pleut" in English is…', ['It\'s raining', 'It\'s snowing', 'It\'s sunny', 'It\'s windy']),
  M('One child, two…', ['children', 'childs', 'childrens', 'childes'], null, 2), M('One mouse, two…', ['mice', 'mouses', 'mices', 'meese'], null, 3),
  O('Say it in English: « J\'ai 12 ans ».', 'I\'m 12 (years old).', null, 2), O('Say it in English: « J\'ai faim et soif ».', 'I\'m hungry and thirsty.', null, 2),
  O('Translate: « Mon anniversaire est le 3 mai ».', 'My birthday is on May 3rd.', null, 3), O('Spell the number 40.', 'F-O-R-T-Y (forty, without "u"!)', null, 3),
  O('Give the 4 seasons in English.', 'spring, summer, autumn (fall), winter', null, 2),
];
const GRAM = [
  M('Yesterday, I ___ to the cinema.', ['went', 'go', 'have gone', 'goes'], null, 1), M('Look! It ___ .', ['is raining', 'rains', 'rained', 'rain'], null, 1),
  M('She ___ football every Saturday.', ['plays', 'is playing', 'play', 'played'], null, 1), M('I have lived here ___ 2015.', ['since', 'for', 'ago', 'during'], null, 2),
  M('I have lived here ___ ten years.', ['for', 'since', 'ago', 'from'], null, 2), M('He arrived two days ___ .', ['ago', 'since', 'for', 'before'], null, 2),
  M('Have you ever ___ to London?', ['been', 'went', 'go', 'gone to'], null, 2), M('If I ___ rich, I would travel.', ['were', 'am', 'will be', 'would be'], null, 3),
  M('Tomorrow, it ___ rain.', ['will', 'is', 'did', 'has'], null, 1), M('She is ___ than her brother.', ['taller', 'more tall', 'tallest', 'the taller'], null, 1),
  M('It\'s the ___ movie of the year!', ['best', 'better', 'goodest', 'most good'], null, 2), M('You ___ smoke here. It\'s forbidden.', ['mustn\'t', 'don\'t have to', 'can', 'should'], null, 2),
  M('The man ___ lives next door is a pilot.', ['who', 'which', 'what', 'whose'], null, 2), M('I\'m looking forward to ___ you.', ['seeing', 'see', 'saw', 'seen'], null, 3),
  M('This book ___ written in 1925.', ['was', 'is', 'has', 'were'], null, 3), M('There isn\'t ___ milk left.', ['any', 'some', 'no', 'many'], null, 2),
  M('How ___ money do you have?', ['much', 'many', 'lot', 'more'], null, 1), M('I\'m good ___ English.', ['at', 'in', 'on', 'for'], null, 2),
  M('While I ___ TV, the phone rang.', ['was watching', 'watched', 'am watching', 'watch'], null, 3), M('She asked me where I ___ .', ['lived', 'do live', 'live I', 'did live'], null, 3),
  O('Put in the preterit: "I buy a car."', 'I bought a car.', null, 2), O('Make it negative: "She likes pizza."', 'She doesn\'t like pizza.', null, 2),
  O('Ask the question: "He lives in Texas." → Where…?', 'Where does he live?', null, 3), O('Translate: « Je viens de manger ».', 'I have just eaten.', null, 3),
  O('Translate: « Il faut que tu partes » (have to).', 'You have to leave.', null, 3),
];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));

function vocabQs(words){
  const ok = words.filter(w => w[0] && w[1]), out = [];
  ok.forEach(w => {
    const o = shuffle(ok.filter(x => x !== w)).slice(0, 3);
    if (o.length === 3) {
      out.push(M(`What does "${w[0]}" mean?`, [w[1], ...o.map(x => x[1])], null, 1));
      out.push(M(`How do you say « ${w[1]} » in English?`, [w[0], ...o.map(x => x[0])], null, 2));
    }
    if (w[0].split(' ').length <= 3) out.push(O(`Say it in English: « ${w[1]} »`, w[0], null, 3));
  });
  return out;
}
const mcqD = (q, c) => (q.length > 70 || c.some(x => String(x).length > 28)) ? 2 : 1;
function questQs(wd){
  const out = [];
  wd.quests.forEach(q => (q.questions || []).forEach(x => {
    if (x.t === 'mcq') out.push({k: 'mcq', q: x.q, c: x.c, a: x.a, w: x.w, d: mcqD(x.q, x.c)});
    else if (x.t === 'tf') out.push(T(x.q, x.a, x.w, 1));
    else if (x.t === 'type') out.push(O(x.q, (x.a || [])[0], x.w, 2));
    else if (x.t === 'order') { const ws = x.a.replace(/[.!?]$/, '').split(/\s+/); out.push({k: 'order', q: 'Put the words in the right order.', words: shuffle(ws.slice()), ans: x.a, w: x.w, d: ws.length > 6 ? 3 : 2}); }
  }));
  const X = window.QUEST_EXTRA || {};
  wd.quests.forEach(q => { if (X[q.id] && X[q.id].mots) out.push(...vocabQs(X[q.id].mots)); });
  return out;
}
function verbQs(){
  const out = [];
  (window.QUEST_VERBS || []).forEach((g, gi) => g.forEach(([b, p, pp, fr]) => {
    const d1 = gi === 0 ? 1 : gi < 3 ? 2 : 3;
    out.push(O(`Preterit of "${b}"?`, p, null, d1), O(`Past participle of "${b}"?`, pp, null, Math.min(3, d1 + (gi > 0 ? 1 : 0))),
      O(`« ${fr} » in English: base verb, preterit, past participle?`, `${b} – ${p} – ${pp}`, null, gi === 0 ? 2 : 3));
  }));
  return out;
}
function sources(){
  const S = [];
  S.push({id: 'usa', g: 'Tous niveaux', l: '🗽 Culture : USA & Route 66', c: 'USA', get: () => USA});
  S.push({id: 'speak', g: 'Tous niveaux', l: '🎤 Défis à l\'oral (tu valides ✓ ou ✗)', c: 'Speaking', get: () => SPEAK});
  S.push({id: 'basics', g: 'Tous niveaux', l: '🔤 Les bases (6e – 5e)', c: 'Basics', get: () => BASICS});
  S.push({id: 'gram', g: 'Tous niveaux', l: '🧩 Grammaire (4e – lycée)', c: 'Grammar', get: () => GRAM});
  if ((window.QUEST_VERBS || []).length) S.push({id: 'verbs', g: 'Tous niveaux', l: '⏳ Verbes irréguliers', c: 'Irregular verbs', get: verbQs});
  (B.quiz || []).forEach(q => S.push({id: 'quiz:' + q.id, g: 'Quiz du site', l: q.titre, cl: q.classe, c: q.titre, get: () => q.questions.map(x => ({k: 'mcq', q: x.q, c: x.choix, a: x.bonne, w: x.pourquoi, d: mcqD(x.q, x.choix)}))}));
  (B.vocab || []).forEach(v => S.push({id: 'vocab:' + v.id, g: 'Vocabulaire des séquences', l: v.titre, cl: v.classe, c: 'Vocab · ' + v.titre, get: () => vocabQs(v.themes.flatMap(t => t.mots))}));
  ((window.QUEST || {}).worlds || []).forEach(w => S.push({id: 'quest:' + w.id, g: 'English Quest', l: w.titre + (w.sousTitre ? ' · ' + w.sousTitre : ''), cl: w.classe, c: w.titre, get: () => questQs(w)}));
  return S;
}
// Réserve de questions rangées par difficulté ; on pioche au plus près du niveau demandé.
function pool(items){ const P = {1: [], 2: [], 3: []}; items.forEach(x => P[x.d || 2].push(x)); [1, 2, 3].forEach(d => shuffle(P[d])); return {P, i: {1: 0, 2: 0, 3: 0}, n: items.length}; }
function take(pl, L){
  if (!L) L = Math.random() < .4 ? 1 : Math.random() < .67 ? 2 : 3;
  for (const d of L === 1 ? [1, 2, 3] : L === 3 ? [3, 2, 1] : [2, 1, 3]) {
    const a = pl.P[d]; if (!a.length) continue;
    if (pl.i[d] >= a.length) { shuffle(a); pl.i[d] = 0; }
    const q = Object.assign({}, a[pl.i[d]++]);
    if (q.mix) { const r = q.c[q.a], c = shuffle(q.c.slice()); q.c = c; q.a = c.indexOf(r); }
    return q;
  }
  return null;
}

/* ================= La classe (en mémoire seulement) ================= */
let RAW = '', ROSTER = [], OVR = {}, TH = {lo: 10, hi: 15}, OPT = null;
const loadOpt = () => { if (OPT) return; OPT = {src: ['usa', 'speak', 'basics'], len: 36, vs: true, timer: 0, teams: 4, rows: 4, stimer: 0}; try { Object.assign(OPT, JSON.parse(store.get('teb-cg') || '{}')); } catch(e) {} };
const saveOpt = () => store.set('teb-cg', JSON.stringify(OPT)); // seulement les réglages, jamais les élèves
const FLAG = /diffic|ppre|\bpap\b|\bpps\b|dys|fragile|soutien|aide|^x$|^oui$|^⚠/i, HEAD = /^(nom|noms|pr[ée]noms?|[ée]l[èe]ves?|moyennes?|classe|niveau|remarques?|difficult[ée]s?)$/i;
const caps = w => w.length > 1 && w === w.toUpperCase() && /[A-ZÀ-Ý]/.test(w);
function parseRoster(text){
  const rows = [];
  for (const line0 of String(text).split(/\r?\n/)) {
    const line = line0.trim(); if (!line) continue;
    let cells = line.includes('\t') ? line.split('\t') : line.split(/\s*;\s*/);
    cells = cells.map(c => c.trim()).filter(Boolean);
    if (!line.includes('\t') && cells.length === 1 && line.includes(',') && !/\d/.test(line)) { cells[0].split(/\s*,\s*/).filter(Boolean).forEach(n => rows.push({cells: [n]})); continue; }
    if (cells.filter(c => HEAD.test(c)).length >= 2) continue;
    rows.push({cells});
  }
  const out = [];
  rows.forEach(({cells}) => {
    let note = null, flag = false; const txt = [];
    cells.forEach(c => {
      const m = c.replace(',', '.').match(/^(\d{1,2}(?:\.\d+)?)(?:\s*\/\s*20)?$/);
      if (m && +m[1] <= 20) { if (note === null) note = +m[1]; }
      else if (FLAG.test(c)) flag = true;
      else if (/^(abs|absent|disp|n\.?n\.?|-|—)$/i.test(c)) {}
      else txt.push(c);
    });
    let words = txt.join(' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean); if (!words.length) return;
    let ini = '';
    if (words.some(caps) && words.some(w => !caps(w))) { ini = words.find(caps)[0]; words = words.filter(w => !caps(w)); }
    out.push({n: words.join(' '), ini, lv: flag ? 1 : note === null ? 0 : note < TH.lo ? 1 : note >= TH.hi ? 3 : 2});
  });
  const cnt = {}; out.forEach(s => cnt[s.n] = (cnt[s.n] || 0) + 1);
  const seen = {}; out.forEach(s => { if (cnt[s.n] > 1) { seen[s.n] = (seen[s.n] || 0) + 1; s.n += ' ' + (s.ini ? s.ini + '.' : seen[s.n]); } });
  const uniq = []; const has = new Set(); out.forEach(s => { if (!has.has(s.n)) { has.add(s.n); uniq.push(s); } });
  uniq.forEach(s => { if (s.n in OVR) s.lv = OVR[s.n]; });
  return uniq.slice(0, 60);
}
const LVN = ['non précisé', 'en difficulté → questions accessibles', 'moyen', 'à l\'aise → questions plus dures'];

/* ================= Accès prof ================= */
const isProf = () => (GQ && GQ.profOn && GQ.profOn()) || !!sessionStorage.getItem('teb-prof');
function gate(next){
  renderNav('jeux');
  $('#app').innerHTML = `<div class="cg"><section class="cgstep cglock"><div style="font-size:54px">🔒</div><h2>Jeux de classe</h2>
    <p class="sub">Espace réservé au prof. Entre ton code prof (le même que pour tes documents).</p>
    <form id="cgPf"><input type="password" name="c" placeholder="Code prof" autocomplete="off" aria-label="Code prof"><button type="submit" class="cgplay">Entrer</button></form><p class="cgnote" id="cgPm"></p></section></div>`;
  $('#cgPf').c.focus();
  $('#cgPf').addEventListener('submit', e => { e.preventDefault(); if (GQ.profOK(e.target.c.value)) { GQ.profSet(); next(); } else $('#cgPm').textContent = 'Code incorrect.'; });
}

/* ================= Accueil des jeux ================= */
const ART66 = `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a6s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b"/><stop offset=".6" stop-color="#ffd6a5"/></linearGradient><linearGradient id="a6g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9a15b"/><stop offset="1" stop-color="#c8683b"/></linearGradient></defs>
  <rect width="400" height="150" fill="url(#a6s)"/><circle cx="300" cy="70" r="34" fill="#fff3b0" opacity=".9"/><path d="M0 98 L40 70 L92 70 L120 98 Z M250 98 L270 62 L340 62 L366 98Z" fill="#c8683b" opacity=".75"/>
  <path d="M0 96 Q200 86 400 96 L400 150 L0 150Z" fill="url(#a6g)"/><path d="M150 150 L192 92 L208 92 L250 150Z" fill="#3d405b"/><path d="M200 96 L200 104 M200 112 L200 124 M200 132 L200 150" stroke="#ffd166" stroke-width="3"/>
  <g transform="translate(60 100)"><path d="M0 0v-26a4 4 0 0 1 8 0V0M8-14h6v-8a3 3 0 0 1 6 0v12H8M0-10h-5v-9a3 3 0 0 0-6 0v12H0" fill="#2d6a4f"/></g>
  <g transform="translate(18 18) scale(.9)"><path d="M8 6h84l-2 14c6 8 8 18 6 28-3 22-22 40-46 56C26 88 7 70 4 48 2 38 4 28 10 20z" fill="#fff" stroke="#14213d" stroke-width="5"/><text x="50" y="36" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="17" fill="#14213d">ROUTE</text><text x="50" y="86" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="44" fill="#14213d">66</text></g></svg>`;
const ARTSH = `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ashg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#3b5aa0"/><stop offset=".7" stop-color="#14213d"/></radialGradient></defs><rect width="400" height="150" fill="url(#ashg)"/>
  <path d="M70 0 L130 150 L10 150Z M330 0 L390 150 L270 150Z" fill="#fff" opacity=".06"/>
  ${[0, 1, 2, 3, 4].map(c => [0, 1, 2].map(r => `<rect x="${58 + c * 58}" y="${22 + r * 40}" width="50" height="33" rx="7" fill="#2c4a8a" stroke="#ffd166" stroke-opacity=".5"/><text x="${83 + c * 58}" y="${45 + r * 40}" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="16" fill="#ffd166">${(r + 1) * 100}</text>`).join('')).join('')}</svg>`;
function hub(){
  loadOpt(); renderNav('jeux');
  const S = sources(), groups = [...new Set(S.map(s => s.g))];
  $('#app').innerHTML = `<div class="cg">
    <div class="cghero"><div class="lg">🎲</div><div><h1>Jeux de classe</h1><p>Des jeux à projeter, que tu animes en classe. Prépare ta liste et tes questions, puis lance un jeu. Les élèves ne voient jamais leur niveau.</p></div></div>
    <section class="cgstep"><h2><i>1</i>Ma classe</h2><p class="sub">Colle ta liste depuis Excel ou Pronote : prénoms et, si tu veux, la moyenne ou une colonne « difficulté ». Les questions s'adaptent au niveau de chaque élève.</p>
      <div class="cgroster"><div><textarea id="cgRaw" spellcheck="false" placeholder="Exemples (copier-coller depuis Excel) :&#10;DUPONT Emma	14,5&#10;MARTIN Lucas	8	difficulté&#10;Chloé	17&#10;Noah&#10;&#10;…ou juste des prénoms, un par ligne.">${esc(RAW)}</textarea>
        <p class="cgnote">🔒 <b>Rien n'est enregistré ni envoyé.</b> La liste et les niveaux restent dans cette page et disparaissent dès que tu la fermes ou la recharges. Les noms de famille en MAJUSCULES sont retirés automatiquement.</p></div>
        <div><div class="cgsum" id="cgSum"></div><div class="cgchips" id="cgChips"></div>
          <div class="cgth">Moyenne sous <input type="number" id="cgLo" min="0" max="20" step=".5" value="${TH.lo}"> → <span><span class="cglv l1"></span>en difficulté</span> · à partir de <input type="number" id="cgHi" min="0" max="20" step=".5" value="${TH.hi}"> → <span><span class="cglv l3"></span>à l'aise</span></div>
          <p class="cgnote">Clique sur un prénom pour changer son niveau. 💡 Fais ce réglage avant d'allumer le projecteur.</p></div></div></section>
    <section class="cgstep"><h2><i>2</i>Les questions</h2><p class="sub">Coche une ou plusieurs séries. Chaque question a un niveau (accessible, moyen, difficile) : le jeu choisit celle qui convient à l'élève interrogé.</p>
      <div class="cgsrc">${groups.map(g => `<h3>${esc(g)}</h3>${S.filter(s => s.g === g).map(s => `<label><input type="checkbox" value="${esc(s.id)}" ${OPT.src.includes(s.id) ? 'checked' : ''}><span>${esc(s.l)}</span>${s.cl ? `<small>${esc(s.cl)}</small>` : ''}</label>`).join('')}`).join('')}</div></section>
    <section class="cgstep"><h2><i>3</i>Choisis un jeu</h2>
      <div class="cggames">
        <div class="cggame"><div class="art">${ART66}</div><div class="bd"><h3>Route 66 · Class Road Trip</h3>
          <p>Jeu de plateau : chacun répond à son tour pour faire avancer le bus de la classe de Chicago à Santa Monica… avant la voiture du prof.</p>
          <div class="cgopts"><label>Durée <select id="o66len"><option value="24">≈ 15 min</option><option value="36">≈ 30 min</option><option value="50">≈ 45 min</option></select></label>
            <label>Chrono <select id="o66tm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60">1 min</option></select></label>
            <label><input type="checkbox" id="o66vs" ${OPT.vs ? 'checked' : ''}> Contre le prof</label></div>
          <div class="cgbtns"><button type="button" class="cgplay" id="go66">🚌 Nouvelle partie</button>${R6 && !R6.over ? '<button type="button" class="cgplay alt" id="back66">▶ Reprendre</button>' : ''}</div></div></div>
        <div class="cggame"><div class="art">${ARTSH}</div><div class="bd"><h3>Showtime! Team Quiz</h3>
          <p>Jeu à points par équipes : chaque équipe choisit une case (100, 200, 300…). Plus c'est cher, plus c'est dur. Mauvaise réponse ? Une autre équipe peut voler les points !</p>
          <div class="cgopts"><label>Équipes <select id="oshT">${[2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select></label>
            <label>Lignes <select id="oshR"><option value="3">3 (100 → 300)</option><option value="4">4 (100 → 400)</option><option value="5">5 (100 → 500)</option></select></label>
            <label>Chrono <select id="oshtm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option></select></label></div>
          <p class="cgnote">Équipes faites au hasard et équilibrées selon les niveaux. Une colonne par série cochée (6 au maximum).</p>
          <div class="cgbtns"><button type="button" class="cgplay" id="gosh">🎤 Nouvelle partie</button>${SH && !SH.over ? '<button type="button" class="cgplay alt" id="backsh">▶ Reprendre</button>' : ''}</div></div></div>
      </div></section></div>`;
  $('#o66len').value = String(OPT.len); $('#o66tm').value = String(OPT.timer); $('#oshT').value = String(OPT.teams); $('#oshR').value = String(OPT.rows); $('#oshtm').value = String(OPT.stimer);
  const ta = $('#cgRaw');
  const draw = () => {
    ROSTER = parseRoster(RAW);
    const c = [0, 0, 0, 0]; ROSTER.forEach(s => c[s.lv]++);
    $('#cgSum').innerHTML = ROSTER.length ? `<span>${ROSTER.length} élève${ROSTER.length > 1 ? 's' : ''}</span>${[1, 2, 3, 0].filter(l => c[l]).map(l => `<span><span class="cglv l${l}"></span>${c[l]} ${['sans niveau', 'en difficulté', 'moyen' + (c[2] > 1 ? 's' : ''), 'à l\'aise'][l]}</span>`).join('')}` : '<span>Aucun élève pour l\'instant (on peut jouer sans liste : un volontaire répond)</span>';
    $('#cgChips').innerHTML = ROSTER.map((s, i) => `<button type="button" data-i="${i}" title="${esc(LVN[s.lv])} · clique pour changer"><span class="cglv l${s.lv}"></span>${esc(s.n)}</button>`).join('');
  };
  ta.addEventListener('input', () => { RAW = ta.value; draw(); });
  $('#cgChips').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const s = ROSTER[+b.dataset.i]; OVR[s.n] = (s.lv + 1) % 4; draw(); });
  ['cgLo', 'cgHi'].forEach(id => $('#' + id).addEventListener('input', () => { TH.lo = +$('#cgLo').value || 0; TH.hi = +$('#cgHi').value || 20; OVR = {}; draw(); }));
  draw();
  const readSrc = () => { OPT.src = [...document.querySelectorAll('.cgsrc input:checked')].map(i => i.value); };
  document.querySelectorAll('.cgsrc input').forEach(i => i.addEventListener('change', () => { readSrc(); saveOpt(); }));
  const chosen = () => { readSrc(); const L = S.filter(s => OPT.src.includes(s.id)); if (!L.length) { alert('Coche au moins une série de questions.'); return null; } return L; };
  $('#go66').addEventListener('click', () => {
    const L = chosen(); if (!L) return;
    OPT.len = +$('#o66len').value; OPT.timer = +$('#o66tm').value; OPT.vs = $('#o66vs').checked; saveOpt();
    newRoad(L); location.hash = '#jeux-route66';
  });
  $('#gosh').addEventListener('click', () => {
    const L = chosen(); if (!L) return;
    OPT.teams = +$('#oshT').value; OPT.rows = +$('#oshR').value; OPT.stimer = +$('#oshtm').value; saveOpt();
    newShow(L); location.hash = '#jeux-show';
  });
  if ($('#back66')) $('#back66').addEventListener('click', () => { location.hash = '#jeux-route66'; });
  if ($('#backsh')) $('#backsh').addEventListener('click', () => { location.hash = '#jeux-show'; });
}

/* ================= Carte question (commune aux deux jeux) ================= */
const KIND = {mcq: ['Question', '#2a9d8f'], tf: ['True or false?', '#e09f3e'], open: ['Your answer', '#1d4e89'], order: ['Word order', '#7b2cbf'], speak: ['Speaking challenge', '#e63946']};
let clockT = 0;
const stopClock = () => { clearInterval(clockT); clockT = 0; };
// ask({q, who, pts, double, timer, onJudge(ok)}) : affiche la question ; onJudge reçoit la réponse validée
function askCard(ov, o){
  const q = o.q, [kn, kc] = KIND[q.k];
  const qtxt = esc(q.q).replace(/_{2,}/g, '<span class="bl"></span>');
  ov.hidden = false;
  ov.innerHTML = `<div class="gxcard" style="--k:${kc}"><div class="gxhd"><span class="kd">${esc(kn)}</span>${o.double ? '<span class="shdouble">⭐ DOUBLE POINTS</span>' : ''}<span class="who">${o.who || ''}${o.pts ? `<span class="pts">${o.pts}</span>` : ''}</span>
    ${o.timer ? `<svg class="gxclock" viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" stroke="rgba(255,255,255,.25)"/><circle id="gxArc" cx="31" cy="31" r="26" stroke="#fff" stroke-dasharray="163.4" stroke-dashoffset="0" transform="rotate(-90 31 31)" stroke-linecap="round"/><text id="gxSec" x="31" y="38" text-anchor="middle">${o.timer}</text></svg>` : ''}</div>
    <div class="gxbd"><div class="gxq">${qtxt}</div>
    ${q.k === 'mcq' ? `<div class="gxch">${q.c.map((c, i) => `<button type="button" data-i="${i}"><kbd>${'ABCD'[i]}</kbd>${esc(c)}</button>`).join('')}</div>` : ''}
    ${q.k === 'tf' ? `<div class="gxch"><button type="button" data-b="1"><kbd>A</kbd>True</button><button type="button" data-b="0"><kbd>B</kbd>False</button></div>` : ''}
    ${q.k === 'order' ? `<div class="gxwords">${q.words.map(w => `<span>${esc(w)}</span>`).join('')}</div>` : ''}
    ${q.ans ? `<div class="gxans" id="gxAns" hidden>✅ ${esc(q.ans)}</div>` : ''}
    <p class="gxw" id="gxW" hidden></p><div id="gxRes"></div>
    <div class="gxbtns" id="gxBtns">
      ${q.ans ? '<button type="button" id="gxShow">👀 Show the answer</button>' : ''}
      ${['open', 'order', 'speak'].includes(q.k) ? '<button type="button" class="yes" id="gxYes">✓ Correct</button><button type="button" class="nope" id="gxNo">✗ Wrong</button>' : ''}
      <span class="sp"></span><button type="button" class="sm" id="gxSkip" title="Une autre question, sans pénalité">⏭ Other question</button>
      ${o.absent ? '<button type="button" class="sm" id="gxAbs" title="Retire cet élève (absent) et tire quelqu\'un d\'autre">🙈 Absent</button>' : ''}
    </div></div></div>`;
  let done = false;
  const judge = (ok, btn) => {
    if (done) return; done = true; stopClock();
    if (q.k === 'mcq' || q.k === 'tf') ov.querySelectorAll('.gxch button').forEach(b => { b.disabled = true; const good = q.k === 'mcq' ? +b.dataset.i === q.a : (b.dataset.b === '1') === q.a; b.classList.add(good ? 'ok' : b === btn ? 'no' : 'dim'); });
    if ($('#gxAns')) $('#gxAns').hidden = false;
    if (q.w) { $('#gxW').hidden = false; $('#gxW').textContent = q.w; }
    $('#gxRes').innerHTML = `<div class="gxres ${ok ? 'ok' : 'no'}">${ok ? pick(['Well done! 🎉', 'Great job! ⭐', 'Awesome! 🙌', 'Correct! 👏', 'Excellent! 🌟']) : pick(['Oops! Not this time.', 'Nice try!', 'Oh no! 😬', 'Not quite!'])}</div>`;
    o.onJudge(ok);
  };
  ov.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => judge(+b.dataset.i === q.a, b)));
  ov.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => judge((b.dataset.b === '1') === q.a, b)));
  if ($('#gxShow')) $('#gxShow').addEventListener('click', () => { $('#gxAns').hidden = false; $('#gxShow').remove(); if (q.w) { $('#gxW').hidden = false; $('#gxW').textContent = q.w; } });
  if ($('#gxYes')) { $('#gxYes').addEventListener('click', () => judge(true)); $('#gxNo').addEventListener('click', () => judge(false)); }
  $('#gxSkip').addEventListener('click', () => { stopClock(); o.onSkip(); });
  if ($('#gxAbs')) $('#gxAbs').addEventListener('click', () => { stopClock(); o.onAbsent(); });
  stopClock();
  if (o.timer) { const t0 = Date.now(), Tm = o.timer * 1000;
    clockT = setInterval(() => { const left = Math.max(0, Tm - (Date.now() - t0)), arc = $('#gxArc'); if (!arc) { stopClock(); return; }
      arc.setAttribute('stroke-dashoffset', (163.4 * (1 - left / Tm)).toFixed(1)); arc.setAttribute('stroke', left < 5000 ? '#ffd166' : '#fff');
      $('#gxSec').textContent = Math.ceil(left / 1000); if (!left) { stopClock(); if (SFX) SFX('bip'); } }, 200); }
}
function bigCard(ov, html){ ov.hidden = false; ov.innerHTML = `<div class="gxcard gxbig">${html}</div>`; }
const dieHTML = (n, big) => { if (!n) return `<div class="gxdie${big ? ' big' : ''}" style="visibility:hidden"></div>`;
  const P = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]}[n];
  return `<div class="gxdie${big ? ' big' : ''}">${Array.from({length: 9}, (_, i) => `<i style="${P.includes(i) ? 'visibility:visible' : ''}"></i>`).join('')}</div>`; };
const lvOf = n => { const s = ROSTER.find(x => x.n === n); return s ? s.lv : 0; };

/* ================= Route 66 ================= */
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
// étiquettes [dx, dy, ancrage] en rayons de case ; null = pas d'étiquette (la carte postale s'affiche quand même)
const LAB = [[-2.3, .45, 'end'], null, [-1.7, .45, 'end'], [0, 2.5, 'middle'], [0, -1.7, 'middle'], [1.4, 2.3, 'start'], [0, -1.7, 'middle'], [0, 2.5, 'middle'], [0, -1.7, 'middle'],
  [0, 2.5, 'middle'], [0, -1.7, 'middle'], [0, 2.5, 'middle'], [0, -1.7, 'middle'], [0, 2.5, 'middle'], [0, -1.7, 'middle'], [0, -1.7, 'middle'], null, [-1.3, 3.1, 'start']];
const R66ST = ['Illinois', 'Missouri', 'Kansas', 'Oklahoma', 'Texas', 'New Mexico', 'Arizona', 'California'];
const SQC = {bonus: '#ffb703', block: '#e76f51', chance: '#2a9d8f', team: '#7b2cbf'};
const SQTXT = {bonus: ['🎁', 'Bonus!', 'The bus moves forward 2 more squares.'], block: ['🚧', 'Road works!', 'The bus goes back 2 squares.'], team: ['👥', 'Team time!', 'The next question is for the whole class.']};
const CHANCE = [
  ['🛞', 'Flat tire!', 'The teacher\'s car goes back 2 squares.', () => mv('car', -2)],
  ['💨', 'Tailwind!', 'The bus moves forward 2 squares.', () => mv('bus', 2)],
  ['🚓', 'Speed trap!', 'The bus goes back 1 square.', () => mv('bus', -1)],
  ['⛽', 'Free gas!', 'The bus moves forward 1 square.', () => mv('bus', 1)],
  ['🚦', 'Traffic jam!', 'The teacher\'s car is stuck: it misses its next move.', () => { R6.carSkip = true; }],
  ['🤠', 'Yee-haw!', 'Everybody says "Yee-haw!" together → the bus moves forward 1 square.', () => mv('bus', 1)],
  ['🌪️', 'Tornado warning!', 'Both vehicles go back 1 square.', () => Promise.all([mv('bus', -1), mv('car', -1)])],
  ['👍', 'Hitchhiker!', 'The next player can ask a friend for help.', () => { R6.help = true; }],
  ['↩️', 'Wrong turn!', 'The bus goes back 2 squares.', () => mv('bus', -2)],
  ['🍔', 'Diner break!', 'Name 3 foods in English, all together → the bus moves forward 1 square.', () => mv('bus', 1)],
];
const BUS = `<ellipse cx="0" cy="8" rx="12" ry="2.2" fill="#000" opacity=".22"/><rect x="-12" y="-7" width="24" height="12.5" rx="3" fill="#ffb703" stroke="#8a5a00" stroke-width=".8"/>
  <rect x="-12" y=".6" width="24" height="1.6" fill="#14213d" opacity=".85"/>${[0, 1, 2, 3].map(i => `<rect x="${-6.6 + i * 4.6}" y="-5.2" width="3.5" height="3.6" rx=".7" fill="#d7f1fb"/>`).join('')}
  <rect x="-11.2" y="-5.2" width="3" height="3.6" rx=".7" fill="#d7f1fb"/><rect x="-12.6" y="2.6" width="2" height="1.8" rx=".5" fill="#fff3b0"/>
  <circle cx="-6.5" cy="5.6" r="2.6" fill="#1b1f2a"/><circle cx="-6.5" cy="5.6" r="1" fill="#bbb"/><circle cx="6.5" cy="5.6" r="2.6" fill="#1b1f2a"/><circle cx="6.5" cy="5.6" r="1" fill="#bbb"/>`;
const CAR = `<ellipse cx="0" cy="6.5" rx="11" ry="2" fill="#000" opacity=".22"/><path d="M-11 3.6V-.4Q-10.6-2.6-7-3.2L-3.6-7Q-2.6-7.8-.6-7.8H3.6Q5.8-7.6 6.8-5L9.6-4Q11.4-3.4 11.4-1.2V3.6Z" fill="#e63946" stroke="#8d1520" stroke-width=".8"/>
  <path d="M-6.4-3.2L-3.4-6.4Q-2.8-6.9-1.6-6.9H.6V-3.2ZM1.8-3.2V-6.9H3.6Q5-6.8 5.6-5L6.2-3.2Z" fill="#d7f1fb"/><rect x="-11.6" y="0" width="2" height="1.6" rx=".5" fill="#fff3b0"/>
  <circle cx="-5.6" cy="4" r="2.6" fill="#1b1f2a"/><circle cx="-5.6" cy="4" r="1" fill="#bbb"/><circle cx="6" cy="4" r="2.6" fill="#1b1f2a"/><circle cx="6" cy="4" r="1" fill="#bbb"/>`;
const SHIELD = (s = 1) => `<g transform="scale(${s})"><path d="M-21 -27h42l-1 7c3 4 4 9 3 14-1.5 11-11 20-23 28-12-8-21.5-17-23-28-1-5 0-10 3-14z" fill="#fff" stroke="#14213d" stroke-width="2.6"/>
  <text y="-12" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="8.5" fill="#14213d">ROUTE</text><path d="M-17-8.5h34" stroke="#14213d" stroke-width="1.5"/><text y="14" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="22" fill="#14213d">66</text></g>`;
const mesa = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0L-9-9H8L13 0Z" fill="url(#r6mesa)"/><path d="M-11.5-4.5H10.5" stroke="#a44a2a" stroke-width=".7" opacity=".6"/></g>`;
const cactus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#3a7d44"><rect x="-1.4" y="-11" width="2.8" height="11" rx="1.4"/><path d="M-1.4-5h-2.2a1.2 1.2 0 0 1-1.2-1.2V-9a1.1 1.1 0 0 1 2.2 0v1.8h1.2zM1.4-7h2v-2.6a1.1 1.1 0 0 1 2.2 0v3.4a1.2 1.2 0 0 1-1.2 1.2h-3z"/></g>`;
const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-.6" y="-2" width="1.2" height="3" fill="#7f5539"/><circle cy="-5" r="4" fill="#52b788"/><circle cx="1.4" cy="-6" r="2.2" fill="#74c69d"/></g>`;
const DECOR = () => [mesa(240, 400, 1), mesa(330, 403, .8), mesa(185, 338, .7), mesa(300, 342, .6), cactus(150, 396, 1), cactus(268, 402, .9), cactus(205, 400, .8), cactus(132, 338, .8), cactus(350, 345, .7),
  tree(585, 250, 1), tree(598, 236, .8), tree(570, 300, .9), tree(560, 318, .8), tree(625, 330, .9), tree(530, 365, .8)].join('');
let R6 = null, PTS = [], CSQ = [], busy = false;
function newRoad(L){
  const names = ROSTER.map(s => s.n);
  const all = L.flatMap(s => s.get());
  R6 = {names, bag: [], stars: Object.fromEntries(names.map(n => [n, 0])), N: OPT.len, vs: OPT.vs, timer: OPT.timer, pool: pool(all),
    bus: 0, car: 0, cur: null, team: false, help: false, carSkip: false, hist: [], asked: 0, right: 0, seen: [0], over: false, die: 0};
}
function smooth(p){
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) { const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`; }
  return d;
}
function sqTypes(N){ const t = Array(N + 1).fill('q'), seq = ['chance', 'bonus', 'team', 'block', 'chance', 'bonus', 'block', 'team']; t[0] = 'start'; t[N] = 'end'; for (let i = 4, k = 0; i < N - 1; i += 4, k++) t[i] = seq[k % seq.length]; return t; }
function road(){
  if (!R6) { location.hash = '#jeux'; return; }
  renderNav('jeux');
  $('#app').innerHTML = `<section class="gx" id="gx" style="background:#8fd0e8">
    <div class="gxtop"><svg viewBox="-24 -30 48 56" width="30" height="34">${SHIELD()}</svg><span class="ttl">Route 66 · Class Road Trip</span><div class="r6race" id="r6race"></div><span class="sp"></span>
      <button type="button" id="r6undo" title="Annuler le dernier tour">↩ Annuler</button><button type="button" id="r6full" title="Plein écran">⛶ Plein écran</button><button type="button" id="r6quit" title="Retour aux jeux">✕</button></div>
    <div class="r6map" id="r6map"></div>
    <div class="r6bar"><div class="r6who" id="r6who"></div><div class="r6act" id="r6act"></div><div class="r6mvp" id="r6mvp"></div></div></section>`;
  drawBoard();
  $('#r6full').addEventListener('click', () => toggleFull($('#gx')));
  $('#r6quit').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
  $('#r6undo').addEventListener('click', undo);
  if (R6.over) end(); else bar();
}
function drawBoard(){
  const N = R6.N; R6.types = sqTypes(N);
  const US = window.USMAP || [];
  const lab = US.filter(s => R66ST.includes(s.n)).map(s => `<text x="${s.c[0]}" y="${s.c[1] - (s.n === 'California' ? 40 : s.n === 'Illinois' ? -20 : s.n === 'Texas' ? -10 : 32)}" text-anchor="middle" font-size="8" font-weight="800" letter-spacing="2.4" fill="#7a5c3a" opacity=".45">${s.n.toUpperCase()}</text>`).join('');
  const ctl = CITIES.filter((c, k) => k !== 1 && k !== 16).map(c => [c[2], c[3]]), rd = smooth(ctl);
  $('#r6map').innerHTML = `<svg viewBox="40 172 650 256" preserveAspectRatio="xMidYMid meet" aria-label="Plateau Route 66">
    <defs><linearGradient id="r6sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8dcef"/><stop offset="1" stop-color="#6fb8d8"/></linearGradient>
      <linearGradient id="r6land" x1="60" y1="0" x2="680" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f2b880"/><stop offset=".35" stop-color="#f6d29b"/><stop offset=".62" stop-color="#f3e1b0"/><stop offset=".85" stop-color="#cfe3a4"/><stop offset="1" stop-color="#b5d99c"/></linearGradient>
      <linearGradient id="r6mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e07a4f"/><stop offset="1" stop-color="#b8532f"/></linearGradient>
      <pattern id="r6chk" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect width="2" height="2" fill="#14213d"/><rect x="2" y="2" width="2" height="2" fill="#14213d"/></pattern>
      <filter id="r6sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#2b3a55" flood-opacity=".35"/></filter></defs>
    <rect x="0" y="0" width="975" height="610" fill="url(#r6sea)"/>
    <g filter="url(#r6sh)">${US.map(s => `<path d="${s.d}" fill="url(#r6land)" stroke="#fffaf0" stroke-width="1.1" ${R66ST.includes(s.n) ? '' : 'opacity=".55"'}/>`).join('')}</g>
    ${lab}${DECOR()}
    <path d="${rd}" fill="none" stroke="#2b2d42" stroke-width="15" stroke-linecap="round" opacity=".18" transform="translate(0 2)"/>
    <path id="r6road" d="${rd}" fill="none" stroke="#4a4e69" stroke-width="13.5" stroke-linecap="round"/>
    <path d="${rd}" fill="none" stroke="#fffaf0" stroke-width="12" stroke-linecap="round" opacity=".18"/>
    <path d="${rd}" fill="none" stroke="#5c607d" stroke-width="11" stroke-linecap="round"/>
    <path d="${rd}" fill="none" stroke="#ffd166" stroke-width="1" stroke-dasharray="3.5 3.5"/>
    <g id="r6sqs"></g><g id="r6cities"></g><g id="r6signs"></g><g id="r6toks"></g></svg>
    <div class="r6leg"><span><i style="background:${SQC.bonus};color:#14213d">+2</i>Bonus</span><span><i style="background:${SQC.block}">−2</i>Road works</span><span><i style="background:${SQC.chance}">?</i>Chance card</span><span><i style="background:${SQC.team}"><svg viewBox="-6 -5 12 10" width="14" height="12" fill="#fff"><circle cx="-2.2" cy="-1.6" r="1.6"/><circle cx="2.2" cy="-1.6" r="1.6"/><path d="M-5 3.2a2.8 2.6 0 0 1 5.6 0zM-.6 3.2a2.8 2.6 0 0 1 5.6 0z"/></svg></i>Team question</span></div>
    <div class="gxov" id="r6ov" hidden></div>`;
  const path = $('#r6road'), Lg = path.getTotalLength(), r = Math.min(6.6, Lg / N * .4);
  PTS = Array.from({length: N + 1}, (_, i) => { const p = path.getPointAtLength(Lg * i / N); return [+p.x.toFixed(1), +p.y.toFixed(1)]; });
  CSQ = CITIES.map(c => { let b = 0, bd = 1e9; PTS.forEach((p, i) => { const d = (p[0] - c[2]) ** 2 + (p[1] - c[3]) ** 2; if (d < bd) { bd = d; b = i; } }); return b; });
  CSQ[0] = 0; CSQ[CITIES.length - 1] = N;
  for (let k = 1; k < CITIES.length - 1; k++) CSQ[k] = Math.min(N - (CITIES.length - 1 - k), Math.max(CSQ[k], CSQ[k - 1] + 1));
  $('#r6sqs').innerHTML = PTS.map((p, i) => { const t = R6.types[i];
    if (t === 'start') return `<g transform="translate(${p[0]} ${p[1]})"><circle r="${r * 1.55}" fill="#14213d" stroke="#fff" stroke-width="1.4"/><text y="${r * .32}" text-anchor="middle" font-size="${r * .78}" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">GO</text></g>`;
    if (t === 'end') return `<g transform="translate(${p[0]} ${p[1]})"><circle r="${r * 1.65}" fill="url(#r6chk)" stroke="#ffb703" stroke-width="2"/></g>`;
    const col = SQC[t], txt = {bonus: '+2', block: '−2', chance: '?', team: ' '}[t];
    if (t === 'team') return `<g transform="translate(${p[0]} ${p[1]})"><circle r="${r}" fill="${col}" stroke="#fff" stroke-width="1.3"/><g fill="#fff" transform="scale(${(r / 6.6).toFixed(3)})"><circle cx="-2.2" cy="-1.6" r="1.6"/><circle cx="2.2" cy="-1.6" r="1.6"/><path d="M-5 3.2a2.8 2.6 0 0 1 5.6 0zM-.6 3.2a2.8 2.6 0 0 1 5.6 0z"/></g></g>`;
    return `<g transform="translate(${p[0]} ${p[1]})"><circle r="${r}" fill="${col || '#fffaf0'}" stroke="${col ? '#fff' : '#2b2d42'}" stroke-width="${col ? 1.3 : .7}"/>
      <text y="${(r * .36).toFixed(2)}" text-anchor="middle" font-size="${(txt ? (t === 'team' ? r * .95 : r * 1.05) : r * .95).toFixed(2)}" font-weight="900" font-family="system-ui,sans-serif" fill="${t === 'bonus' ? '#14213d' : col ? '#fff' : '#5c607d'}">${txt || i}</text></g>`; }).join('');
  $('#r6cities').innerHTML = CITIES.map((c, k) => { const L = LAB[k]; if (!L) return ''; const p = PTS[CSQ[k]], end = k === 0 || k === CITIES.length - 1, [dx, dy, an] = L;
    return `<text x="${(p[0] + dx * r).toFixed(1)}" y="${(p[1] + dy * r).toFixed(1)}" text-anchor="${an}" font-size="${end ? 9.5 : 6.8}" font-weight="800" font-family="system-ui,sans-serif" letter-spacing="${end ? .8 : .3}" fill="#14213d" stroke="#fffaf0" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round">${esc(end ? c[0].toUpperCase() : c[0])}</text>`; }).join('');
  $('#r6signs').innerHTML = `<g transform="translate(662 248)">${SHIELD(.42)}</g><g transform="translate(70 335)">${SHIELD(.36)}</g>`;
  $('#r6toks').innerHTML = `<g class="r6tok" id="r6car">${CAR}</g><g class="r6tok" id="r6bus">${BUS}</g>`;
  $('#r6car').style.display = R6.vs ? '' : 'none';
  place();
}
function place(){
  if (!$('#r6bus')) return;
  const at = (id, i, dy) => { const p = PTS[Math.max(0, Math.min(R6.N, i))]; $(id).setAttribute('transform', `translate(${p[0]} ${(p[1] + dy).toFixed(1)})`); };
  const same = R6.bus === R6.car && R6.vs;
  at('#r6bus', R6.bus, same ? -11 : -9); at('#r6car', R6.car, same ? 9 : 9.5);
  const pc = k => Math.round(100 * Math.min(1, R6[k] / R6.N));
  $('#r6race').innerHTML = `<span class="tr">🚌 Class<span class="bar"><b style="width:${pc('bus')}%;background:#ffb703"></b></span>${R6.bus}/${R6.N}</span>${R6.vs ? `<span class="tr">🚗 Teacher<span class="bar"><b style="width:${pc('car')}%;background:#e63946"></b></span>${R6.car}/${R6.N}</span>` : ''}`;
}
async function mv(tok, d){
  const k = tok === 'bus' ? 'bus' : 'car', s = Math.sign(d);
  for (let i = 0; i < Math.abs(d); i++) { const nx = R6[k] + s; if (nx < 0 || nx > R6.N) break; if (!$('#r6bus')) return; R6[k] = nx; place(); await wait(340); if (k === 'bus' && s > 0) postcard(); }
}
function postcard(){
  const k = CSQ.findIndex(i => i === R6.bus); if (k < 0 || R6.seen.includes(k)) return; R6.seen.push(k);
  const c = CITIES[k]; document.querySelectorAll('.r6post').forEach(x => x.remove());
  const el = document.createElement('div'); el.className = 'r6post';
  el.innerHTML = `<div class="stamp"><svg viewBox="-24 -30 48 56" width="30" height="36">${SHIELD()}</svg></div><small>Greetings from</small><b>${esc(c[0])}, ${esc(c[1])}</b><p>${esc(c[4])}</p>`;
  el.addEventListener('click', () => el.remove()); $('#r6map').appendChild(el); setTimeout(() => el.remove(), 12000);
}
function mvp(){
  const top = Object.entries(R6.stars).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
  $('#r6mvp').innerHTML = (top.length ? `⭐ ${top.map(([n, s]) => `<b>${esc(n)}</b> ${s}`).join(' · ')}<br>` : '') + `${R6.asked ? `${R6.right}/${R6.asked} good answers` : 'Ready for the road trip?'}${R6.names.length ? ` · ${R6.names.length - R6.bag.length}/${R6.names.length} played this round` : ''}`;
}
function bar(){
  mvp();
  const tm = R6.team || !R6.names.length;
  $('#r6who').innerHTML = `${dieHTML(R6.die)}<div><div class="lb">${R6.team ? '👥 Team time' : 'Next player'}</div><div class="nm">${R6.team ? 'Whole class!' : R6.names.length ? '?' : 'A volunteer!'}</div></div>`;
  $('#r6act').innerHTML = `<button type="button" class="${tm ? 'cl' : ''}" id="r6next" data-p>${tm ? '❓ Question!' : '🎯 Next player'}</button>`;
  $('#r6next').addEventListener('click', draw);
}
async function draw(){
  if (busy) return; busy = true; $('#r6act').innerHTML = '';
  if (R6.team || !R6.names.length) { R6.cur = null; busy = false; ask(); return; }
  if (!R6.bag.length) R6.bag = shuffle(R6.names.slice());
  const nm = $('#r6who .nm'); nm.classList.add('spin');
  for (let i = 0; i < 14; i++) { nm.textContent = pick(R6.names); await wait(50 + i * 9); }
  R6.cur = R6.bag.pop(); busy = false; if (!document.body.contains(nm)) return;
  nm.textContent = R6.cur; nm.classList.remove('spin'); $('#r6who .lb').textContent = 'Your turn!';
  await wait(450); if ($('#r6ov')) ask();
}
function ask(){
  const ov = $('#r6ov'), L = R6.team ? 2 : R6.cur ? lvOf(R6.cur) : 0;
  const q = take(R6.pool, L); if (!q) return;
  const who = R6.team ? '👥 The whole class' : R6.cur ? '🎤 ' + esc(R6.cur) : '🎤 A volunteer';
  askCard(ov, {q, who: who + (R6.help ? ' · 👍 can ask a friend' : ''), timer: R6.timer ? Math.round(R6.timer * (L === 1 ? 1.5 : 1)) : 0, absent: !!R6.cur,
    onSkip: ask,
    onAbsent: () => { const n = R6.cur; R6.names = R6.names.filter(x => x !== n); R6.bag = R6.bag.filter(x => x !== n); delete R6.stars[n]; R6.cur = null; ov.hidden = true; bar(); draw(); },
    onJudge: ok => judge(ok)});
}
function judge(ok){
  R6.hist.push(JSON.stringify(Object.assign({}, R6, {pool: null, hist: null})));
  if (R6.hist.length > 30) R6.hist.shift();
  R6.asked++; if (ok) { R6.right++; if (R6.cur && R6.cur in R6.stars) R6.stars[R6.cur]++; }
  const stuck = !ok && R6.vs && R6.carSkip;
  $('#gxBtns').innerHTML = ok ? '<button type="button" class="go" id="r6roll" data-p>🎲 Roll the die for the class 🚌</button>'
    : !R6.vs ? '<button type="button" class="go" id="r6roll" data-p>➡ Continue</button>'
    : stuck ? '<button type="button" class="go t" id="r6roll" data-p>🚦 The teacher\'s car is stuck in traffic! ➡</button>'
    : '<button type="button" class="go t" id="r6roll" data-p>🎲 Roll the die for the teacher 🚗</button>';
  R6.team = false; R6.help = false;
  $('#r6roll').addEventListener('click', () => roll(ok, stuck), {once: true});
}
async function roll(ok, stuck){
  const ov = $('#r6ov'); busy = true;
  if (!ok && (!R6.vs || stuck)) { if (stuck) R6.carSkip = false; ov.hidden = true; return next(); }
  $('#gxBtns').innerHTML = `<div class="gxdiebox" id="r6db">${dieHTML(1, true)}</div>`;
  const db = $('#r6db'); let n = 1;
  for (let i = 0; i < 12; i++) { n = 1 + Math.random() * 6 | 0; db.innerHTML = dieHTML(n, true); db.firstChild.classList.add('roll'); await wait(60 + i * 12); }
  if (!document.body.contains(db)) { busy = false; return; }
  db.innerHTML = dieHTML(n, true); R6.die = n;
  $('#gxRes').insertAdjacentHTML('beforeend', `<div class="gxres" style="color:#14213d">${ok ? '🚌 The bus moves' : '🚗 The teacher\'s car moves'} ${n} square${n > 1 ? 's' : ''}!</div>`);
  await wait(1100); if (!document.body.contains(ov)) { busy = false; return; } ov.hidden = true;
  $('#r6who').innerHTML = `${dieHTML(n)}<div><div class="lb">${ok ? 'The class' : 'The teacher'}</div><div class="nm">${ok ? '🚌' : '🚗'} +${n}</div></div>`;
  await mv(ok ? 'bus' : 'car', n);
  if (ok && R6.bus < R6.N) await square();
  next();
}
async function square(){
  const t = R6.types[R6.bus];
  if (t === 'chance') { const c = pick(CHANCE); await notice(c[0], c[1], c[2]); await c[3](); }
  else if (SQTXT[t]) { await notice(...SQTXT[t]); if (t === 'bonus') await mv('bus', 2); else if (t === 'block') await mv('bus', -2); else R6.team = true; }
}
function notice(em, title, txt){
  return new Promise(res => { const ov = $('#r6ov');
    bigCard(ov, `<div class="em">${em}</div><h2>${esc(title)}</h2><p>${esc(txt)}</p><div class="gxbtns"><button type="button" class="go" id="r6ok" data-p>OK ➡</button></div>`);
    $('#r6ok').addEventListener('click', () => { ov.hidden = true; res(); }, {once: true}); });
}
async function next(){
  await wait(150); busy = false; if (!$('#r6ov')) return;
  if (R6.bus >= R6.N || (R6.vs && R6.car >= R6.N)) { R6.over = true; end(); return; }
  bar();
}
function end(){
  document.querySelectorAll('.r6post').forEach(x => x.remove());
  const win = R6.bus >= R6.N, ov = $('#r6ov');
  const top = Object.entries(R6.stars).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (SFX) SFX(win ? 'bigben-court' : 'gong');
  bigCard(ov, `<div class="em">${win ? '🎉🌴🌊' : '🚗💨'}</div><h2>${win ? 'The class wins! Welcome to Santa Monica!' : 'The teacher wins this time!'}</h2>
    <p>${win ? 'You drove the whole Route 66: 2,448 miles from Chicago to the Pacific Ocean!' : 'The teacher\'s car got to Santa Monica first… Revenge next time? 😉'}</p><p>${R6.right} good answers out of ${R6.asked} questions.</p>
    ${top.length ? `<div class="gxpod">${top.map(([n, s], i) => `<div>${['🥇', '🥈', '🥉', '⭐', '⭐'][i]} ${esc(n)} · ${s}</div>`).join('')}</div>` : ''}
    <div class="gxbtns"><button type="button" class="go" id="r6again">🔁 Play again</button><button type="button" id="r6menu">🎲 Back to the games</button></div>`);
  $('#r6again').addEventListener('click', () => { const p = R6.pool; Object.assign(R6, {bag: [], stars: Object.fromEntries(R6.names.map(x => [x, 0])), bus: 0, car: 0, cur: null, team: false, help: false, carSkip: false, hist: [], asked: 0, right: 0, seen: [0], over: false, die: 0, pool: p}); road(); });
  $('#r6menu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
}
function undo(){
  if (busy || !R6.hist.length) return;
  const p = R6.pool, h = R6.hist; Object.assign(R6, JSON.parse(h.pop()), {pool: p, hist: h, over: false}); stopClock();
  $('#r6ov').hidden = true; document.querySelectorAll('.r6post').forEach(x => x.remove()); place(); bar();
}

/* ================= Showtime! Team Quiz ================= */
const TEAMS = [['New York', '#e63946', '🗽'], ['London', '#4895ef', '🎡'], ['Sydney', '#2a9d8f', '🦘'], ['Dublin', '#52b788', '☘️'], ['Toronto', '#f4a261', '🍁'], ['Edinburgh', '#9d4edd', '🏰']];
const ROWD = {3: [1, 2, 3], 4: [1, 2, 2, 3], 5: [1, 1, 2, 3, 3]};
let SH = null;
function newShow(L){
  const nT = OPT.teams, rows = OPT.rows, cols = L.slice(0, 6);
  // équipes équilibrées : on classe par niveau puis on distribue en serpentin
  const st = shuffle(ROSTER.slice()).sort((a, b) => (b.lv || 2) - (a.lv || 2));
  const teams = TEAMS.slice(0, nT).map(([n, c, e]) => ({n, c, e, m: [], pts: 0}));
  st.forEach((s, i) => { const r = Math.floor(i / nT), k = r % 2 ? nT - 1 - i % nT : i % nT; teams[k].m.push(s.n); });
  const tiles = [];
  cols.forEach((s, ci) => { const pl = pool(s.get()); ROWD[rows].forEach((d, ri) => tiles.push({ci, ri, d, pts: (ri + 1) * 100, q: take(pl, d), used: false})); });
  const cand = tiles.filter(t => t.ri > 0); if (cand.length) pick(cand).dbl = true;
  SH = {teams, cols: cols.map(s => s.c), rows, tiles, turn: 0, played: {}, timer: OPT.stimer, hist: [], over: false, pools: cols.map(s => pool(s.get()))};
}
function show(){
  if (!SH) { location.hash = '#jeux'; return; }
  renderNav('jeux');
  $('#app').innerHTML = `<section class="gx sh" id="gx">
    <div class="gxtop"><span style="font-size:24px">🎤</span><span class="ttl">Showtime! Team Quiz</span><span class="sp"></span>
      <button type="button" id="shundo" title="Annuler le dernier score">↩ Annuler</button><button type="button" id="shend" title="Terminer la partie">🏁 Terminer</button><button type="button" id="shfull">⛶ Plein écran</button><button type="button" id="shquit" title="Retour aux jeux">✕</button></div>
    <div class="shstage"><div class="shcats" style="--n:${SH.cols.length}">${SH.cols.map(c => `<div>${esc(c)}</div>`).join('')}</div>
      <div class="shgrid" id="shgrid" style="--n:${SH.cols.length};--r:${SH.rows}"></div><div class="gxov" id="shov" hidden></div></div>
    <div class="shteams" id="shteams" style="--t:${SH.teams.length}"></div></section>`;
  $('#shfull').addEventListener('click', () => toggleFull($('#gx')));
  $('#shquit').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
  $('#shend').addEventListener('click', () => { if (confirm('Terminer la partie et afficher le podium ?')) { SH.over = true; shEnd(); } });
  $('#shundo').addEventListener('click', shUndo);
  shPaint(); if (SH.over) shEnd();
}
function shPaint(){
  const g = $('#shgrid'), byPos = [];
  SH.tiles.forEach((t, i) => byPos[t.ri * SH.cols.length + t.ci] = i);
  g.innerHTML = byPos.map(i => { const t = SH.tiles[i]; return `<button type="button" data-t="${i}" ${t.used ? 'disabled' : ''}>${t.used ? '' : t.pts}</button>`; }).join('');
  g.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => shOpen(+b.dataset.t)));
  $('#shteams').innerHTML = SH.teams.map((t, i) => `<div class="shteam ${i === SH.turn ? 'on' : ''}" style="--c:${t.c}"><span class="em">${t.e}</span><span class="nm">${esc(t.n)}<small>${i === SH.turn ? '▶ Your turn to choose!' : t.m.length ? t.m.length + ' players' : ''}</small></span><span class="sc">${t.pts}</span></div>`).join('');
}
function shWho(team, d){
  if (!team.m.length) return null;
  const sc = n => (SH.played[n] || 0) * 10 + Math.abs((lvOf(n) || 2) - d) * 3 + Math.random() * 2;
  return team.m.slice().sort((a, b) => sc(a) - sc(b))[0];
}
function shOpen(i){
  const t = SH.tiles[i], team = SH.teams[SH.turn], ov = $('#shov');
  if (!t.q) t.q = take(SH.pools[t.ci], t.d);
  const go = () => {
    const who = shWho(team, t.d), pts = t.pts * (t.dbl ? 2 : 1);
    askCard(ov, {q: t.q, double: t.dbl, pts, who: `${team.e} ${esc(team.n)}${who ? ' · 🎤 ' + esc(who) : ''}`, timer: SH.timer ? Math.round(SH.timer * (who && lvOf(who) === 1 ? 1.5 : 1)) : 0,
      onSkip: () => { t.q = take(SH.pools[t.ci], t.d); go(); },
      onJudge: ok => {
        SH.hist.push(JSON.stringify({tiles: SH.tiles.map(x => x.used), pts: SH.teams.map(x => x.pts), turn: SH.turn, played: SH.played}));
        t.used = true; if (who) SH.played[who] = (SH.played[who] || 0) + 1;
        const fin = () => { SH.turn = (SH.turn + 1) % SH.teams.length; ov.hidden = true; shPaint(); if (SH.tiles.every(x => x.used)) { SH.over = true; shEnd(); } };
        if (ok) { team.pts += pts; $('#gxBtns').innerHTML = `<button type="button" class="go" id="shnext" data-p>+${pts} for ${esc(team.n)}! ➡</button>`; $('#shnext').addEventListener('click', fin, {once: true}); return; }
        const others = SH.teams.filter(x => x !== team);
        $('#gxBtns').innerHTML = `<div class="shsteal">🕵️ Steal! Another team can answer:${others.map(x => `<button type="button" style="--c:${x.c}" data-s="${SH.teams.indexOf(x)}">${x.e} ${esc(x.n)} +${pts}</button>`).join('')}<button type="button" class="sm" id="shnone" data-p>Nobody ➡</button></div>`;
        $('#gxBtns').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { SH.teams[+b.dataset.s].pts += pts; fin(); }, {once: true}));
        $('#shnone').addEventListener('click', fin, {once: true});
      }});
  };
  if (t.dbl) { bigCard(ov, `<div class="em">⭐</div><h2>Double points!</h2><p>This question is worth <b>${t.pts * 2}</b> points for ${team.e} ${esc(team.n)}!</p><div class="gxbtns"><button type="button" class="go" id="shgo" data-p>Let's go! ➡</button></div>`); $('#shgo').addEventListener('click', go, {once: true}); }
  else go();
}
function shUndo(){
  if (!SH.hist.length) return;
  const s = JSON.parse(SH.hist.pop()); s.tiles.forEach((u, i) => SH.tiles[i].used = u); s.pts.forEach((p, i) => SH.teams[i].pts = p); SH.turn = s.turn; SH.played = s.played; SH.over = false;
  stopClock(); $('#shov').hidden = true; shPaint();
}
function shEnd(){
  const ov = $('#shov'), rk = SH.teams.slice().sort((a, b) => b.pts - a.pts), top = rk[0], tie = rk[1] && rk[1].pts === top.pts;
  if (SFX) SFX('bigben-court');
  bigCard(ov, `<div class="em">🏆</div><h2>${tie ? 'It\'s a tie!' : `${top.e} ${esc(top.n)} wins!`}</h2><p>${tie ? 'What a show! Everybody played really well.' : `Congratulations, Team ${esc(top.n)}: ${top.pts} points!`}</p>
    <div class="gxpod">${rk.map((t, i) => `<div style="box-shadow:0 3px 0 ${t.c}">${['🥇', '🥈', '🥉', '4.', '5.', '6.'][i]} ${t.e} ${esc(t.n)} · ${t.pts}</div>`).join('')}</div>
    <div class="gxbtns"><button type="button" id="shback">↩ Back to the board</button><button type="button" class="go" id="shmenu">🎲 Back to the games</button></div>`);
  $('#shback').addEventListener('click', () => { ov.hidden = true; });
  $('#shmenu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
}

/* ================= Clavier & entrée ================= */
addEventListener('keydown', e => {
  const gx = $('#gx'); if (!gx || e.target.closest('input,textarea,select')) return;
  const ov = gx.querySelector('.gxov');
  if (e.key === ' ' || e.key === 'Enter') {
    const b = (ov && !ov.hidden && ov.querySelector('[data-p]')) || (ov && ov.hidden && gx.querySelector('#r6act [data-p]'));
    if (b) { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); b.click(); }
  }
  const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && ov && !ov.hidden) { const b = ov.querySelectorAll('.gxch button:not(:disabled)')[i]; if (b) b.click(); }
});
window.CG = {show(ctx, h){
  ({B, $, esc, store, renderNav, toggleFull, SFX, GQ} = ctx);
  const go = () => h === 'jeux-route66' ? road() : h === 'jeux-show' ? show() : hub();
  if (!isProf()) gate(go); else go();
}};
})();
