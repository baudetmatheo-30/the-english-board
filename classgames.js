/* Jeux de classe (espace prof) : Route 66 · Class Road Trip, Team Towers et The Time Machine.
   La liste des élèves et leurs niveaux restent seulement en mémoire, dans la page :
   rien n'est enregistré ni envoyé, tout disparaît quand on ferme ou recharge la page. */
(() => {
let B, $, esc, store, renderNav, toggleFull, SFX, GQ;

/* ================= Styles ================= */
const css = `
.cg{max-width:1180px;margin:22px auto 70px}
.cghero{position:relative;overflow:hidden;border-radius:32px;padding:32px 36px 26px;margin-bottom:18px;color:#fff;background:radial-gradient(640px 320px at 88% -30%,#6a4cf0 0,transparent 62%),radial-gradient(560px 300px at -5% 130%,#e0607f 0,transparent 58%),linear-gradient(135deg,#141936,#26215e);box-shadow:0 28px 50px -32px rgba(20,20,70,.85)}
.cghero::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.55;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff 50%,transparent),radial-gradient(1px 1px at 40% 70%,#fff 50%,transparent),radial-gradient(1.4px 1.4px at 62% 18%,#fff 50%,transparent),radial-gradient(1px 1px at 52% 46%,#cfd6ff 50%,transparent),radial-gradient(1.2px 1.2px at 30% 40%,#fff 50%,transparent);background-size:380px 220px}
.cghero>*{position:relative;z-index:1}
.cghero h1{color:#fff;font-size:clamp(36px,5.2vw,60px);margin:0;line-height:1}
.cghero p{margin:10px 0 0;color:#dfe2ff;font-size:17px;max-width:600px;line-height:1.45}
.cghero .deco{position:absolute;right:34px;top:50%;transform:translateY(-50%);display:flex;gap:14px;font-size:44px}
.cghero .deco span{display:grid;place-items:center;width:84px;height:84px;border-radius:24px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);box-shadow:0 18px 30px -16px rgba(0,0,0,.6);animation:cgfl 5s ease-in-out infinite}
.cghero .deco span:nth-child(1){transform:rotate(-8deg)}.cghero .deco span:nth-child(2){animation-delay:-1.6s;margin-top:-26px}.cghero .deco span:nth-child(3){animation-delay:-3.2s;transform:rotate(7deg)}
@keyframes cgfl{50%{translate:0 -8px}}
@media (max-width:900px){.cghero .deco{display:none}}
.cgsteps{display:flex;gap:8px;margin-top:20px;flex-wrap:wrap}
.cgsteps button{min-height:0;padding:6px 16px 6px 6px;border-radius:99px;background:rgba(255,255,255,.1);color:#fff;font-size:15px;border:1px solid rgba(255,255,255,.2)}
.cgsteps button:hover{background:rgba(255,255,255,.2)}
.cgsteps i{font-style:normal;width:28px;height:28px;border-radius:50%;background:#fff;color:#1b1f45;display:grid;place-items:center;font:800 14px/1 system-ui,sans-serif}
.cgsteps button.ok i{background:#52d68a;color:#0b3a20}
.cgstep{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:22px 24px;margin-bottom:18px;box-shadow:0 18px 36px -30px rgba(40,20,60,.5);scroll-margin-top:90px}
.cgstep>h2{font-size:26px;display:flex;align-items:center;gap:12px;margin:0 0 6px;flex-wrap:wrap}
.cgnum{width:38px;height:38px;border-radius:13px;background:linear-gradient(135deg,#6a4cf0,#e0607f);color:#fff;display:grid;place-items:center;font:800 18px/1 system-ui,sans-serif;flex:none;box-shadow:0 8px 16px -8px #6a4cf0}
.cgstep p.sub{margin:0 0 16px;color:var(--soft);font-size:15px}
.cgclass{margin:-4px 0 18px;border-radius:18px;border:1px dashed var(--line);background:var(--card);font-size:15px}
.cgclass>summary{cursor:pointer;list-style:none;margin:0;padding:10px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:var(--soft)}.cgclass>summary b{color:var(--ink)}
.cgclin{padding:4px 16px 16px}.cgclin>.cgnote{margin:0 0 10px}
.cgroster textarea:not(:focus){filter:blur(5px)}
.cgbtnrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.cgbtnrow button{min-height:34px;padding:4px 12px;font-size:14px;border-width:1px}
#cgLv{margin-top:12px;padding:12px;border-radius:14px;background:var(--paper);border:1px solid var(--line)}.cgclass>summary::-webkit-details-marker{display:none}
.cgclass>summary .more{margin-left:auto;font:700 13px/1 system-ui,sans-serif;padding:7px 12px;border-radius:99px;border:1px solid var(--line)}
.cgclass[open]>summary .more{display:none}.cgclass[open]>summary .more{display:none}
.cgroster{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px}@media (max-width:820px){.cgroster{grid-template-columns:1fr}}
.cgroster textarea{width:100%;height:220px;font:15px/1.45 ui-monospace,Consolas,monospace;border:2px solid var(--line);border-radius:16px;padding:10px 12px;resize:vertical;background:var(--paper);color:var(--ink)}
.cgnote{font-size:14px;color:var(--soft);margin:8px 0 0}.cgnote b{color:var(--ink)}
.cgsum{display:flex;flex-wrap:wrap;gap:6px;font-family:system-ui,sans-serif}.cgsum>span{padding:5px 12px;border-radius:99px;font-weight:700;font-size:14px;background:var(--paper);border:1px solid var(--line)}
#cgSumIn{margin-bottom:10px}
.cglv{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:1px}.cglv.l1{background:#52b788}.cglv.l2{background:#f4a261}.cglv.l3{background:#7b2cbf}.cglv.l4{background:#e0a100;box-shadow:0 0 0 2px #ffe08a}.cglv.l0{background:#c9c2b6}
.cgchips{display:flex;flex-wrap:wrap;gap:6px;max-height:200px;overflow:auto;padding:2px}
.cgchips button{min-height:34px;padding:4px 12px;font-size:14px;border-width:1px;border-color:var(--line);background:var(--paper);border-radius:99px;font-weight:600}
.cgchips button:hover{border-color:var(--accent2)}
.cgth{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;font-size:14px;color:var(--soft);margin-top:10px}.cgth input{width:56px;font:inherit;padding:4px 6px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.cgadapt{display:flex;gap:14px;align-items:center;margin-top:14px;padding:12px 16px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,#6a4cf0 12%,var(--paper)),color-mix(in srgb,#7cf0ff 14%,var(--paper)));font-size:14.5px;line-height:1.45}
.cgadapt .em{font-size:30px}.cgadapt b{color:var(--ink)}
.cgcats{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:10px;margin-bottom:14px}
.cgcat{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px 14px 13px;border-radius:20px;border:2px solid transparent;background:color-mix(in srgb,var(--c) 11%,var(--paper));color:var(--ink);text-align:left;min-height:0;transition:transform .15s,box-shadow .15s,background .15s}
.cgcat:hover{transform:translateY(-2px);background:color-mix(in srgb,var(--c) 17%,var(--paper))}
.cgcat .e{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:26px;background:color-mix(in srgb,var(--c) 22%,var(--paper));margin-bottom:6px}
.cgcat b{font-size:17px}.cgcat small{font-weight:500;color:var(--soft);font-size:13px;line-height:1.25}
.cgcat.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 20%,var(--paper));box-shadow:0 12px 22px -16px var(--c)}
.cgcat.on .e{background:var(--c)}
.cgcat .nb{position:absolute;top:10px;right:10px;min-width:26px;height:26px;padding:0 8px;border-radius:99px;background:var(--c);color:#fff;font:800 13px/26px system-ui,sans-serif;text-align:center}
.cgpanel{border-radius:24px;padding:16px;background:color-mix(in srgb,var(--c) 6%,var(--paper));border:1px solid color-mix(in srgb,var(--c) 28%,var(--line));animation:cgin .25s}
@keyframes cgin{from{opacity:0;transform:translateY(6px)}}
.cgitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:10px}
.cgit{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:18px;border:2px solid var(--line);background:var(--card);color:var(--ink);text-align:left;min-height:66px;justify-content:flex-start;transition:border-color .15s,background .15s,transform .15s}
.cgit:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--c) 60%,var(--line));background:var(--card)}
.cgit .e{font-size:26px;flex:none;width:30px;text-align:center}
.cgit .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:15.5px;line-height:1.25}
.cgit .tx small{font-weight:500;color:var(--soft);font-size:12.5px}
.cgit .ck{width:28px;height:28px;border-radius:50%;border:2px solid var(--line);flex:none;display:grid;place-items:center;font-size:15px;color:transparent;transition:all .15s}
.cgit.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 10%,var(--card))}
.cgit.on .ck{background:var(--c);border-color:var(--c);color:#fff;transform:scale(1.08)}
.cgpk{position:relative;border-radius:20px;overflow:hidden;padding:20px 22px;color:#fff;background:#222 center 30%/cover;margin-bottom:12px;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;min-height:150px;flex-wrap:wrap}
.cgpk::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(18,8,30,.88) 0,rgba(18,8,30,.45) 70%,rgba(18,8,30,.2))}
.cgpk>*{position:relative}.cgpk small{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:12px;opacity:.85}
.cgpk b{display:block;font-family:Fraunces,Georgia,serif;font-size:34px;line-height:1.05}.cgpk span{opacity:.9}
.cgpk button{border:0;background:#fff;color:#14213d;border-radius:99px;font-size:15px}
.cgpk button:hover{background:#ffe3ea}
.cgsel{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px;padding:12px 14px;border-radius:18px;background:var(--paper);border:2px dashed var(--line);font-size:15px}
.cgsel>b{margin-right:4px}
.cgsel .ch{display:inline-flex;align-items:center;gap:6px;padding:4px 5px 4px 12px;border-radius:99px;background:color-mix(in srgb,var(--c) 15%,var(--card));border:1px solid color-mix(in srgb,var(--c) 45%,transparent);font-size:14px;font-weight:700}
.cgsel .ch button{min-height:0;width:24px;height:24px;padding:0;border-radius:50%;border:0;background:rgba(0,0,0,.08);font-size:12px;justify-content:center}
.cgsel .tot{margin-left:auto;color:var(--soft);font-size:14px}
.cgsel .clr{min-height:30px;padding:2px 12px;font-size:13px;border-width:1px}
.cggames{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:18px}
.cggame{border-radius:26px;overflow:hidden;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;box-shadow:0 20px 36px -30px rgba(20,20,60,.7);transition:transform .2s,box-shadow .2s}
.cggame:hover{transform:translateY(-3px);box-shadow:0 26px 40px -28px rgba(20,20,60,.8)}
.cggame .art{height:160px;position:relative;overflow:hidden}.cggame .art svg{width:100%;height:100%;display:block}
.cggame .dur{position:absolute;right:12px;bottom:12px;padding:7px 13px;border-radius:99px;background:rgba(255,255,255,.95);color:#14213d;font:800 14px/1 system-ui,sans-serif;box-shadow:0 6px 14px -6px rgba(0,0,0,.5)}
.cggame .bd{padding:16px 18px 18px;display:flex;flex-direction:column;gap:10px;flex:1}
.cggame h3{font-size:25px;margin:0}.cggame p{margin:0;color:var(--soft);font-size:15px}
.cgtags{display:flex;gap:6px;flex-wrap:wrap}.cgtags span{font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:99px;background:var(--card);border:1px solid var(--line)}
.cglbl{font:800 12px/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:var(--soft);margin-top:4px}
.cgseg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.cgseg button{flex-direction:column;gap:2px;min-height:52px;padding:6px 8px;white-space:nowrap;border-radius:14px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:15px;justify-content:center;line-height:1.1}
.cgseg button small{font-weight:600;font-size:11.5px;color:var(--soft)}
.cgseg button.on{border-color:#14213d;background:#14213d;color:#fff}.cgseg button.on small{color:#c9d0ff}
.cgopts{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font-size:15px;font-weight:600}
.cgopts select{font:inherit;font-weight:600;padding:5px 8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.cgopts label{display:flex;gap:6px;align-items:center}
.cgbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:6px}
.cgplay{background:#14213d;border-color:#14213d;color:#fff;font-size:18px;padding:10px 22px;border-radius:16px;box-shadow:0 5px 0 #000}.cgplay:hover{background:#22335c}
.cgplay.alt{background:#e63946;border-color:#e63946;box-shadow:0 5px 0 #9d1c28}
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
.gxcard{width:min(1080px,100%);max-height:100%;overflow:auto;background:var(--cream);border-radius:28px;box-shadow:0 40px 90px -20px rgba(0,0,0,.6);animation:gxpop .28s cubic-bezier(.2,1.4,.4,1)}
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
.gxpod div{background:#fff;border-radius:16px;padding:10px 18px;font-size:clamp(17px,1.9vw,25px);font-weight:800;color:#1d2440;box-shadow:0 3px 0 #eadfca}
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

/* ---- Team Towers ---- */
.tt{background:radial-gradient(900px 500px at 50% -10%,#4b33a8 0,#1a1440 55%,#0b0920 100%);color:#fff}
.tt::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.6;background-image:radial-gradient(1.4px 1.4px at 12% 22%,#fff 50%,transparent),radial-gradient(1px 1px at 32% 60%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 58% 12%,#fff 50%,transparent),radial-gradient(1px 1px at 82% 38%,#fff 50%,transparent),radial-gradient(1.2px 1.2px at 92% 18%,#cfd6ff 50%,transparent);background-size:460px 260px}
.tt .gxtop{background:rgba(11,9,32,.6);backdrop-filter:blur(6px)}
.ttrd{margin-left:14px;font-weight:600;font-size:15px;padding:5px 12px;border-radius:99px;background:rgba(255,255,255,.1)}.ttrd:empty{display:none}
.ttstage{position:relative;min-height:0;padding:12px 18px 10px}
.ttcols{height:100%;display:grid;grid-template-columns:repeat(var(--t),minmax(0,1fr));gap:clamp(8px,1.2vw,18px)}
.ttcol{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:8px;min-height:0;transition:transform .35s}
.ttcol.on{transform:translateY(-6px)}
.ttcol .tower{position:relative;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;border-radius:22px;background:linear-gradient(180deg,transparent 30%,color-mix(in srgb,var(--c) 16%,transparent));padding-top:8px}
.ttcol.on .tower{background:linear-gradient(180deg,transparent 10%,color-mix(in srgb,var(--c) 30%,transparent))}
.ttcol .stack{flex:1;min-height:0;width:100%;display:flex;flex-direction:column-reverse;align-items:center;gap:4px}
.ttcol .stack i{flex:none;display:block;width:min(64%,150px);height:calc((100% - var(--cap) * 4px) / var(--cap));max-height:48px;border-radius:9px;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 70%,#fff),var(--c));box-shadow:inset 0 -6px 0 rgba(0,0,0,.2),inset 0 2px 0 rgba(255,255,255,.45),0 6px 12px -6px rgba(0,0,0,.6)}
.ttcol .stack i.g{background:linear-gradient(180deg,#fff3c4,#ffb703);box-shadow:inset 0 -6px 0 rgba(140,80,0,.3),0 0 18px rgba(255,200,60,.7)}
.ttcol .stack i.s{background:repeating-linear-gradient(-45deg,var(--c) 0 8px,color-mix(in srgb,var(--c) 65%,#fff) 8px 16px)}
.ttcol .stack i.new{animation:ttdrop .7s cubic-bezier(.3,1.35,.5,1)}
@keyframes ttdrop{from{transform:translateY(-55vh) rotate(-8deg);opacity:.4}}
.ttcol .base{width:86%;height:10px;border-radius:6px;background:var(--c);margin-top:4px;box-shadow:0 0 22px var(--c)}
.ttcol .crown{flex:none;font-size:clamp(26px,2.6vw,40px);line-height:1;margin-bottom:2px;animation:ttbob 1.8s ease-in-out infinite;filter:drop-shadow(0 4px 10px rgba(255,200,60,.6))}
@keyframes ttbob{50%{transform:translateY(-6px) rotate(4deg)}}
.ttban{border-radius:20px;padding:10px 12px 12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-top:5px solid var(--c);transition:background .3s,box-shadow .3s}
.ttcol.on .ttban{background:color-mix(in srgb,var(--c) 26%,rgba(20,16,50,.8));box-shadow:0 0 0 3px var(--c),0 16px 30px -12px var(--c)}
.ttcol.flash .ttban{animation:ttfl .45s}@keyframes ttfl{40%{box-shadow:0 0 0 4px var(--c),0 0 30px var(--c)}}
.ttban .hd{display:flex;align-items:center;gap:8px}.ttban .em{font-size:clamp(22px,2.2vw,32px)}
.ttban b{font:800 clamp(14px,1.45vw,22px)/1.1 Fraunces,Georgia,serif;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ttban .sc{margin-left:auto;font:800 clamp(22px,2.4vw,36px)/1 Fraunces,Georgia,serif;color:var(--c)}
.ttban .mem{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px;min-height:24px}
.ttban .mem span{font-size:clamp(11px,.92vw,15px);font-weight:700;padding:3px 9px;border-radius:99px;background:rgba(255,255,255,.1);white-space:nowrap}
.ttban .mem span.cur{background:#7cf0ff;color:#0b1a2a;box-shadow:0 0 14px rgba(124,240,255,.7)}
.ttban .mem span.pop{animation:ttpop .5s cubic-bezier(.3,1.6,.5,1)}@keyframes ttpop{from{transform:scale(.2);opacity:0}}
.ttban .mem em{font-style:normal;color:#ffd166;margin-left:4px}.ttban .mem .vol{opacity:.7}
.ttpool{position:absolute;left:50%;top:16px;transform:translateX(-50%);width:min(1000px,92%);max-height:62%;overflow:auto;padding:20px 24px;border-radius:28px;background:rgba(12,10,36,.8);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.16);text-align:center;z-index:3;box-shadow:0 30px 60px -30px #000;animation:gxpop .3s}
.ttpool[hidden]{display:none}
.ttpool h2{color:#fff;font-size:clamp(28px,3.2vw,46px);margin:0 0 4px}.ttpool p{margin:0 0 14px;color:#cfd0ff;font-size:18px}
.ttpool .cloud{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:8px}
.ttpool .cloud span{font-weight:800;font-size:clamp(15px,1.35vw,21px);padding:7px 15px;border-radius:99px;background:rgba(255,255,255,.12);transition:transform .15s,opacity .3s,background .08s}
.ttpool .cloud span.hl{background:#fff;color:#1a1440;transform:scale(1.18)}
.ttpool .cloud span.out{opacity:0;transform:scale(.2)}
.ttpool .gxbtns{justify-content:center}
.ttbar{background:rgba(255,250,240,.97)}
.gxov.ttfin{display:block;padding:0;overflow:hidden;background:radial-gradient(ellipse 90% 70% at 50% -5%,rgba(96,72,200,.55),rgba(10,8,28,.97) 72%);backdrop-filter:blur(7px)}
.tfx{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:2vh 3vw 2.5vh;text-align:center;color:#fff}
.tfx .beams{position:absolute;inset:-30% -20% 0;pointer-events:none;background:conic-gradient(from 168deg at 26% -8%,transparent 0 6deg,rgba(255,232,170,.11) 11deg,transparent 18deg),conic-gradient(from 176deg at 74% -8%,transparent 0 4deg,rgba(255,232,170,.11) 10deg,transparent 17deg);animation:tfsw 7s ease-in-out infinite alternate;transform-origin:50% 0}
@keyframes tfsw{to{transform:rotate(2.5deg) scaleX(1.04)}}
.tfx .kick{position:relative;font:italic 500 clamp(18px,2vw,28px)/1 Fraunces,Georgia,serif;color:#e2cf98;letter-spacing:.06em;margin:0;opacity:0;animation:tffade 1s .2s forwards}
.tfx h2{position:relative;font:800 clamp(36px,5vw,72px)/1.05 Fraunces,Georgia,serif;margin:8px 0 3vh;background:linear-gradient(180deg,#fff8e1 10%,#f2c14e 55%,#b07d22);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 22px rgba(242,193,78,.35));min-height:1.1em}
.tfx h2.on{animation:tfpop .8s cubic-bezier(.2,1.4,.4,1)}
.tfx .pod{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,1.6vw,24px);width:min(920px,100%)}
.tfx .pl{flex:1;max-width:270px;display:flex;flex-direction:column;align-items:center;opacity:0;transform:translateY(60px);transition:opacity .7s,transform .9s cubic-bezier(.2,1.25,.4,1)}
.tfx .pl.show{opacity:1;transform:none}
.tfx .who{display:flex;flex-direction:column;align-items:center;margin-bottom:12px}
.tfx .em{font-size:clamp(40px,4.4vw,64px);line-height:1.1;filter:drop-shadow(0 10px 16px rgba(0,0,0,.55))}.tfx .p1 .em{font-size:clamp(56px,6.4vw,92px)}
.tfx .p1.show .em{animation:ttbob 2s ease-in-out infinite}
.tfx .who b{font:800 clamp(17px,1.9vw,28px)/1.1 Fraunces,Georgia,serif;margin-top:6px}.tfx .who small{color:#d8cfae;font-weight:600;font-size:clamp(13px,1.2vw,17px);letter-spacing:.03em}
.tfx .step{width:100%;display:flex;justify-content:center;padding-top:16px;border-radius:16px 16px 4px 4px;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 50%,#1d1848) 0,#16122f 70%);border-top:4px solid var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -30px 40px -20px rgba(0,0,0,.5),0 24px 40px -22px #000}
.tfx .p1 .step{height:clamp(130px,22vh,220px)}.tfx .p2 .step{height:clamp(90px,15vh,150px)}.tfx .p3 .step{height:clamp(62px,10vh,104px)}
.tfx .medal{width:clamp(42px,4.2vw,60px);height:clamp(42px,4.2vw,60px);border-radius:50%;display:grid;place-items:center;font:800 clamp(18px,2vw,28px)/1 Fraunces,Georgia,serif;box-shadow:0 0 0 3px rgba(255,255,255,.22),0 8px 16px rgba(0,0,0,.5)}
.tfx .m1{color:#3a2a00;background:radial-gradient(circle at 35% 30%,#fff8d0,#f2c14e 55%,#a8761c)}.tfx .m2{color:#1e2630;background:radial-gradient(circle at 35% 30%,#fff,#c9d1dc 55%,#7d8796)}.tfx .m3{color:#2e1606;background:radial-gradient(circle at 35% 30%,#ffe1c4,#d08b4f 55%,#8a4f22)}
.tfx .rest{position:relative;display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}.tfx .rest span{padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);font-weight:700}
.tfx .after{position:relative;opacity:0;transform:translateY(10px);transition:opacity .9s,transform .9s;margin-top:2vh}.tfx .after.show{opacity:1;transform:none}
.tfx .gxsum span{background:rgba(255,255,255,.07);color:#f3ecd6;box-shadow:none;border:1px solid rgba(242,193,78,.3)}
.tfx .gxbtns{justify-content:center;margin-top:14px}.tfx .gxbtns .go{background:linear-gradient(180deg,#f6d77a,#d9a93a);color:#2a1d00;box-shadow:0 4px 0 #8a6414}
.tfx .conf{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.tfx .conf i{position:absolute;top:-5vh;height:14px;border-radius:2px;opacity:.95;animation:tfall linear forwards}
@keyframes tfall{to{transform:translateY(115vh) rotate(760deg)}}@keyframes tffade{to{opacity:1}}@keyframes tfpop{from{transform:scale(.55);opacity:0}}

.shsteal{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px;font-weight:700;color:#5b4b3a;font-size:18px}
.shsteal button{font-size:17px;border:0;border-radius:99px;padding:8px 16px;color:#fff;background:var(--c);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.shdouble{display:inline-block;margin-left:10px;background:#ffb703;color:#14213d;padding:3px 10px;border-radius:8px;font-weight:800;font-size:15px;animation:gxpop .4s}
/* ---- The Time Machine ---- */
.tm{background:radial-gradient(ellipse at 28% 18%,#2d2a78 0,#151542 45%,#070819 100%);color:#fff}
.tm::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.7;background-image:radial-gradient(1.4px 1.4px at 12% 22%,#fff 50%,transparent),radial-gradient(1px 1px at 32% 70%,#fff 50%,transparent),radial-gradient(1.6px 1.6px at 58% 14%,#fff 50%,transparent),radial-gradient(1px 1px at 78% 48%,#fff 50%,transparent),radial-gradient(1.3px 1.3px at 90% 80%,#fff 50%,transparent),radial-gradient(1px 1px at 44% 42%,#cfd6ff 50%,transparent),radial-gradient(1.2px 1.2px at 6% 62%,#cfd6ff 50%,transparent),radial-gradient(1px 1px at 68% 88%,#fff 50%,transparent);background-size:420px 300px}
.tm .gxtop{background:rgba(7,8,25,.65);backdrop-filter:blur(6px)}
.tmpar{display:flex;align-items:center;gap:4px;margin-left:14px;font-weight:800;font-size:14px;color:#ffb3b3}.tmpar span{margin-right:6px}
.tmpar i{width:16px;height:12px;border-radius:3px;background:rgba(255,255,255,.12)}.tmpar i.on{background:#ff4d6d;box-shadow:0 0 10px #ff4d6d}
.tmstage{position:relative;min-height:0;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:2vw;align-items:center;padding:1.5vh 3vw}
.tmmach{height:100%;min-height:0;display:grid;place-items:center;--spd:6s}.tmmach svg{width:100%;height:100%;max-height:52vh;filter:drop-shadow(0 0 30px rgba(120,130,255,.35))}
.tmh2{animation:tmspin var(--spd) linear infinite}.tmh1{animation:tmspin calc(var(--spd) * 12) linear infinite}
.tmg1 path{animation:tmspin 14s linear infinite;transform-box:fill-box;transform-origin:center}.tmg2 path{animation:tmspin 11s linear infinite reverse;transform-box:fill-box;transform-origin:center}
@keyframes tmspin{to{transform:rotate(360deg)}}
.tmmach.warp{--spd:.25s}.tmmach.warp svg{filter:drop-shadow(0 0 60px #fff)}
.gx.shake{animation:tmshake .12s linear infinite}@keyframes tmshake{25%{transform:translate(3px,-2px)}75%{transform:translate(-3px,2px)}}
.tmflash{position:absolute;inset:0;background:#fff;z-index:9;animation:tmflash .9s ease-out forwards;pointer-events:none}@keyframes tmflash{to{opacity:0}}
.tmcells{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.4vw;height:100%;max-height:56vh}
.tmcell{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 10px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);min-height:0}
.tmcell b{font:800 clamp(14px,1.35vw,20px)/1.1 system-ui,sans-serif;color:var(--c);text-align:center;text-shadow:0 0 14px color-mix(in srgb,var(--c) 60%,transparent)}
.tmcell .bat{flex:1;width:min(90px,70%);display:flex;flex-direction:column-reverse;gap:6px;padding:8px;border-radius:16px;border:3px solid color-mix(in srgb,var(--c) 55%,#fff 0%);background:rgba(0,0,0,.3);position:relative;min-height:0}
.tmcell .bat::before{content:"";position:absolute;top:-10px;left:50%;transform:translateX(-50%);width:34%;height:7px;border-radius:4px 4px 0 0;background:color-mix(in srgb,var(--c) 55%,#fff 0%)}
.tmcell .bat i{flex:1;border-radius:8px;background:rgba(255,255,255,.06);transition:background .5s,box-shadow .5s}
.tmcell .bat i.on{background:var(--c);box-shadow:0 0 16px var(--c),inset 0 2px 0 rgba(255,255,255,.4)}
.tmcell span{font-weight:800;font-size:clamp(14px,1.3vw,18px);color:#cfd6ff}
.tmcell.full{background:color-mix(in srgb,var(--c) 18%,transparent);border-color:var(--c);box-shadow:0 0 30px -6px var(--c)}
.tmline{padding:0 3vw 4px}.tmline svg{width:100%;height:clamp(64px,10vh,100px);display:block;font-family:system-ui,sans-serif}
.tmbar{background:rgba(255,250,240,.97)}
.tmtag{font:800 13px/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;padding:6px 10px;border-radius:99px;color:#14213d;margin-right:6px}
.tmgain{font-weight:800;font-size:20px;padding:8px 16px;border-radius:99px;background:color-mix(in srgb,var(--c) 22%,#fff);color:#14213d;border:2px solid var(--c)}.tmgain.bad{--c:#ff4d6d}
.tmk{font-weight:800;font-size:22px!important;margin:0!important}.tmsent{font-family:Fraunces,Georgia,serif;font-size:clamp(22px,2.6vw,34px)!important;color:#14213d!important}.tmsent u{text-decoration:none;background:color-mix(in srgb,var(--c) 35%,transparent);padding:0 .15em;border-radius:6px}
.gx{--sbw:clamp(230px,19vw,320px)}.gx>.gxtop{grid-column:1/-1}.gx.tm{grid-template-rows:auto minmax(0,1fr) auto auto}
.gx.sbon{grid-template-columns:minmax(0,1fr) var(--sbw)}.gx.sbon>*:not(.gxtop):not(.gxsb){grid-column:1}
.gxsb{grid-column:2;grid-row:2/-1;display:flex;flex-direction:column;gap:8px;padding:12px 12px 12px;background:linear-gradient(180deg,#171c42,#0c0f28);color:#fff;min-height:0;z-index:3;box-shadow:-12px 0 30px -18px rgba(0,0,0,.7)}
.gxsb[hidden]{display:none}
.gxsb .hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 2px 4px}
.gxsb .hd b{font:800 clamp(16px,1.3vw,22px)/1 Fraunces,Georgia,serif}
.gxsb .tot{font:800 clamp(16px,1.35vw,22px)/1 system-ui,sans-serif;color:#ffd166;background:rgba(255,209,102,.13);padding:7px 11px;border-radius:99px;white-space:nowrap}
.gxsb .ls{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(30px,46px);gap:6px;align-content:start;padding:3px}
.gxsb .t{display:flex;align-items:center;gap:4px;padding:0 9px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);min-width:0;font-weight:700;font-size:clamp(12px,.98vw,17px);transition:background .5s,transform .3s,color .5s}
.gxsb .t .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gxsb .t i{font-style:normal;font-size:.9em}
.gxsb .t .s{font-weight:800;color:#ffd166;font-size:.92em;white-space:nowrap}
.gxsb .t.g1{background:rgba(255,209,102,.15);border-color:rgba(255,209,102,.32)}
.gxsb .t.g2{background:rgba(255,209,102,.3);border-color:rgba(255,209,102,.6)}
.gxsb .t.g3{background:linear-gradient(135deg,#ffd166,#f4a261);color:#2a1a00;border-color:#ffe29a}.gxsb .t.g3 .s{color:#6b3d00}
.gxsb .t.cur{outline:3px solid #7cf0ff;outline-offset:1px;box-shadow:0 0 18px rgba(124,240,255,.55);transform:scale(1.04);z-index:1}
.gxsb .t.pop{animation:sbpop .9s}@keyframes sbpop{35%{transform:scale(1.2);box-shadow:0 0 26px #ffd166}}
.gxsb .ft{font-size:12px;color:#9aa3d6;text-align:center;line-height:1.3}
.gxchal{display:inline-block;margin-left:10px;background:linear-gradient(135deg,#7cf0ff,#b28cff);color:#14213d;padding:4px 12px;border-radius:9px;font-weight:800;font-size:15px;animation:gxpop .4s;box-shadow:0 0 16px rgba(124,240,255,.6)}
.gxsum{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:16px 0 4px}.gxsum span{background:#fff;border-radius:16px;padding:10px 18px;font-size:clamp(17px,1.8vw,24px);font-weight:600;color:#1d2440;box-shadow:0 3px 0 #eadfca}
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
/* ---------- Les temps : présent simple, présent be + -ing, prétérit, present perfect ---------- */
const TN = {pret: ['Preterit', '#ff6b6b'], pp: ['Present perfect', '#f7b801'], ps: ['Present simple', '#2ec4b6'], pc: ['Present -ing', '#a66cff']};
const TNK = ['pret', 'pp', 'ps', 'pc'];
const TNW = {pret: 'Prétérit : une action terminée du passé (in the 1950s, back then, at that time…). Verbes réguliers en -ed, sinon la liste des verbes irréguliers.',
  pp: 'Present perfect (have / has + participe passé) : un changement passé qui a un lien avec le présent : on en voit le résultat aujourd\'hui.',
  ps: 'Présent simple : la situation actuelle, une habitude ou une vérité générale (today, nowadays…). N\'oublie pas le -s avec he / she / it !',
  pc: 'Présent be + -ing : une action en train de se passer en ce moment (now, look!). Vu au collège.'};
const R = (s, tn, d = 1) => ({k: 'mcq', q: `Which tense is it? « ${s} »`, c: TNK.map(k => TN[k][0]), a: TNK.indexOf(tn), tc: TNK.map(k => TN[k][1]), w: TNW[tn], tn, d});
const MT = (tn, q, c, w, d = 1) => Object.assign(M(q, c, w || TNW[tn], d), {tn});
const OT = (tn, q, ans, w, d = 3) => Object.assign(O(q, ans, w || TNW[tn], d), {tn});
// Les temps tels qu'ils ont été vus dans #everyBODY : prétérit (révision), present perfect (lien avec le présent), présent ; -ing = rappel du collège.
const TENSES = [
  // reconnaître le temps
  R('In the 1950s, Marilyn Monroe was an icon.', 'pret'), R('Back then, women wanted to look like Marilyn Monroe.', 'pret'), R('Agents rejected Timothée Chalamet.', 'pret'),
  R('Beauty standards have changed.', 'pp'), R('Good American has changed the way we see beauty.', 'pp'),
  R('Today, brands show different body shapes.', 'ps'), R('Nowadays, many teenagers use filters.', 'ps'),
  R('Look! She is taking a selfie.', 'pc'), R('Right now, the models are smiling.', 'pc'),
  R('Michelle Williams copied Marilyn Monroe\'s style.', 'pret', 2), R('Billie Eilish didn\'t feel good about her body when she was a child.', 'pret', 2),
  R('Today, Timothée Chalamet has managed to star in blockbusters.', 'pp', 2), R('« This is the first time we have done a major collaboration. » (Emma Grede)', 'pp', 2),
  R('Marilyn Monroe remains an icon of beauty.', 'ps', 2), R('Ashley Graham embraces her body.', 'ps', 2), R('Look! The teacher is writing on the board.', 'pc', 2),
  // repères et formes
  MT('pret', 'Which words go with the preterit?', ['in the 1950s, back then', 'today, nowadays', 'now, look!', 'every day']),
  MT('ps', 'Which words go with the present simple?', ['today, nowadays', 'in the 1950s', 'back then', 'at that time']),
  MT('pc', 'Which word goes with the present -ing?', ['Look!', 'back then', 'in the 1950s', 'at that time']),
  MT('pp', 'The present perfect is…', ['have / has + participe passé', 'did + verbe', 'be + verbe en -ing', 'verbe + -ed']),
  MT('pret', 'The preterit of a regular verb is…', ['verbe + -ed', 'have + participe passé', 'be + verbe en -ing', 'verbe + -s']),
  MT('pret', 'In the 1950s, Marilyn Monroe ___ an icon.', ['was', 'is', 'has been', 'is being']),
  MT('pret', 'Back then, women ___ to look like Marilyn Monroe.', ['wanted', 'want', 'wants', 'are wanting']),
  MT('pret', 'Agents ___ Timothée Chalamet because he was too skinny.', ['rejected', 'reject', 'rejects', 'are rejecting']),
  MT('pret', 'Marilyn Monroe ___ in 1962.', ['died', 'dies', 'is dying', 'die']),
  MT('ps', 'Nowadays, many teenagers ___ filters.', ['use', 'used', 'uses', 'is using']),
  MT('ps', 'Today, Ashley Graham ___ her body.', ['embraces', 'embrace', 'embraced', 'embracing']),
  MT('pc', 'Look! She ___ a selfie.', ['is taking', 'takes', 'took', 'has taken']),
  MT('pp', 'Beauty standards ___ : today, brands are more inclusive.', ['have changed', 'has change', 'changes', 'is changing']),
  MT('pp', 'Good American ___ the way we see beauty.', ['has changed', 'have changed', 'has change', 'is change'], null, 2),
  MT('pp', 'Today, Timothée Chalamet ___ to star in blockbusters.', ['has managed', 'have managed', 'has manage', 'is manage'], null, 2),
  MT('pret', 'When she was a child, Billie Eilish ___ feel good about her body.', ['didn\'t', 'doesn\'t', 'don\'t', 'isn\'t'], null, 2),
  MT('ps', 'She ___ filters on her photos.', ['doesn\'t use', 'don\'t use', 'doesn\'t uses', 'isn\'t use'], null, 2),
  MT('pret', 'Irregular verbs: become → ___', ['became', 'becomed', 'become', 'becoming'], null, 2),
  MT('pret', 'Irregular verbs: feel → ___', ['felt', 'feeled', 'fell', 'feels'], null, 2),
  MT('pret', 'Irregular verbs: have → ___', ['had', 'haved', 'has', 'having']),
  MT('pp', 'Irregular verbs: be → have / has ___', ['been', 'was', 'be', 'being'], null, 2),
  MT('pp', 'Irregular verbs: become → have / has ___', ['become', 'became', 'becomed', 'becoming'], null, 2),
  // pourquoi ce temps ? (comme la règle vue en classe)
  MT('pp', 'Why the present perfect in « Beauty standards have changed »?', ['Un changement passé, avec un résultat aujourd\'hui', 'Une action finie, à une époque passée', 'Une habitude', 'Une action en ce moment'], null, 3),
  MT('pret', 'Why the preterit in « In the 1950s, Marilyn Monroe was an icon »?', ['Une action finie, dans le passé', 'Un lien avec aujourd\'hui', 'Une habitude', 'Une action en ce moment'], null, 3),
  MT('ps', 'Why the present simple in « Nowadays, teenagers use filters »?', ['La situation actuelle, une habitude', 'Une action finie', 'Une action en ce moment précis', 'Un lien passé → présent'], null, 3),
  MT('pc', 'Why the present -ing in « Look! She is taking a selfie »?', ['Une action en train de se passer', 'Une habitude', 'Une action finie', 'Un lien passé → présent'], null, 3),
  // produire
  OT('pret', 'Put the verb in the preterit: « In the 1950s, women (want) to look like Marilyn Monroe. »', 'In the 1950s, women wanted to look like Marilyn Monroe.', null, 2),
  OT('pp', 'Put the verb in the present perfect: « Beauty standards (change). »', 'Beauty standards have changed.', null, 2),
  OT('pp', 'Put the verb in the present perfect: « Brands (become) more inclusive. »', 'Brands have become more inclusive.'),
  OT('ps', 'Put the verb in the present simple: « Today, Ashley Graham (embrace) her body. »', 'Today, Ashley Graham embraces her body.', null, 2),
  OT('pc', 'Put the verb in the present -ing: « Look! He (wear) a suit. »', 'Look! He is wearing a suit.', null, 2),
  // spot and fix (les erreurs fréquentes de la tâche intermédiaire)
  OT('pret', 'Spot and fix the mistake: « In the 1950s, Marilyn Monroe is an icon. »', 'In the 1950s, Marilyn Monroe was an icon.', null, 2),
  OT('pret', 'Spot and fix the mistake: « Back then, agents have rejected him. »', 'Back then, agents rejected him.'),
  OT('ps', 'Spot and fix the mistake: « Nowadays, Billie Eilish embrace her body. »', 'Nowadays, Billie Eilish embraces her body.', null, 2),
  OT('ps', 'Spot and fix the mistake: « She don\'t use filters. »', 'She doesn\'t use filters.', null, 2),
  OT('pp', 'Spot and fix the mistake: « Beauty standards has changed. »', 'Beauty standards have changed.', null, 2),
  OT('pp', 'Spot and fix the mistake: « Good American have changed the way we see beauty. »', 'Good American has changed the way we see beauty.'),
  // traduire
  OT('pret', 'Translate: « Dans les années 1950, Marilyn Monroe était une icône. »', 'In the 1950s, Marilyn Monroe was an icon.'),
  OT('pp', 'Translate: « Les standards de beauté ont changé. »', 'Beauty standards have changed.'),
  OT('ps', 'Translate: « De nos jours, les adolescents utilisent des filtres. »', 'Nowadays, teenagers use filters.'),
  OT('pc', 'Translate: « Regarde ! Elle prend un selfie. »', 'Look! She is taking a selfie.'),
];
/* ---------- Packs de séquence : seulement ce qui a été vu en classe ---------- */
const SE = (ids, q) => Object.assign(q, {se: ids});
const LESSON_EB = [
  // séance 1
  SE(['2nde-bs-1'], M('Inner beauty is…', ['kindness, personality', 'your body, your face', 'your clothes', 'your hair'])),
  SE(['2nde-bs-1'], M('Outer beauty is…', ['your body, your face', 'kindness', 'personality', 'friendship'])),
  SE(['2nde-bs-1'], T('In the video « What\'s Beautiful About You? », most people talk about inner beauty.', true, 'Yes: they talk about kindness and personality, not about their body.')),
  // séance 2
  SE(['2nde-bs-2'], M('Good American is…', ['an inclusive fashion brand', 'a TV show', 'a magazine', 'a film'])),
  SE(['2nde-bs-2'], M('Who founded Good American with Emma Grede?', ['Khloé Kardashian', 'Marilyn Monroe', 'Ashley Graham', 'Billie Eilish'])),
  SE(['2nde-bs-2'], M('Good American worked with ___ on a big collaboration.', ['Zara', 'Nike', 'Gucci', 'Adidas'], null, 2)),
  SE(['2nde-bs-2'], M('The collaboration included…', ['larger sizes', 'only small sizes', 'only shoes', 'only men'], null, 2)),
  SE(['2nde-bs-2'], M('In the campaign, the girls have different…', ['body shapes, heights and skin colors', 'names', 'phones', 'cars'])),
  SE(['2nde-bs-2'], M('A plus-size model is also called…', ['a curve model', 'a skinny model', 'a role model', 'a top model'], null, 2)),
  SE(['2nde-bs-2'], T('Good American wants people to feel self-conscious.', false, 'No: it wants people to feel confident instead of self-conscious.', 2)),
  SE(['2nde-bs-2'], M('« By doing this » means…', ['en faisant cela', 'malgré cela', 'avant cela', 'à cause de cela'], null, 2)),
  SE(['2nde-bs-2'], O('Complete: « By doing this, Good American ___ traditional beauty standards. »', 'defies (to defy = défier)', null, 3)),
  // séance 3
  SE(['2nde-bs-3'], M('Marilyn Monroe was an icon in the…', ['1950s', '1990s', '1920s', '2010s'])),
  SE(['2nde-bs-3'], M('Many stars copied Marilyn Monroe because of her…', ['timeless beauty', 'cooking', 'music', 'sport'])),
  SE(['2nde-bs-3'], M('« Nowadays » means…', ['de nos jours', 'autrefois', 'demain', 'hier'])),
  SE(['2nde-bs-3'], M('Being iconic means…', ['lasting through generations', 'being famous for one day', 'being rich', 'being young'], null, 2)),
  SE(['2nde-bs-3'], O('Why is Marilyn Monroe still an icon today?', 'Because of her timeless beauty and her iconic style: she still defines beauty standards.', null, 3)),
  // séance 4
  SE(['2nde-bs-4'], M('At the beginning of his career, agents thought Timothée Chalamet was too…', ['skinny', 'tall', 'old', 'loud'])),
  SE(['2nde-bs-4'], T('Agents rejected Timothée Chalamet for big action roles.', true, 'Yes: he was considered too skinny.')),
  SE(['2nde-bs-4'], M('Instead, Timothée Chalamet tried…', ['indie projects', 'sport', 'music', 'politics'], null, 2)),
  SE(['2nde-bs-4'], M('Today, he stars in blockbusters like…', ['Dune', 'Titanic', 'Frozen', 'Jaws'], null, 2)),
  SE(['2nde-bs-4'], M('« Despite » means…', ['malgré', 'grâce à', 'parce que', 'depuis'], null, 2)),
  SE(['2nde-bs-4'], M('« Although » means…', ['bien que', 'parce que', 'donc', 'ensuite'], null, 2)),
  SE(['2nde-bs-4'], M('« To prove oneself » means…', ['faire ses preuves', 'se cacher', 'se maquiller', 'prendre du poids'], null, 3)),
  SE(['2nde-bs-4'], O('Tell Timothée Chalamet\'s story in one sentence: before → today.', 'e.g. Agents rejected him because he was too skinny, but today he has starred in blockbusters like Dune.', null, 3)),
  // séances 5 et 6
  SE(['2nde-bs-5', '2nde-bs-6'], M('Ashley Graham is a famous…', ['plus-size model', 'singer', 'actress in Dune', 'politician'])),
  SE(['2nde-bs-5', '2nde-bs-6'], M('Billie Eilish is a…', ['singer', 'model', 'politician', 'tennis player'])),
  SE(['2nde-bs-5', '2nde-bs-6'], M('Which brand only had one size and hurt Billie Eilish\'s body image?', ['Brandy Melville', 'Good American', 'Zara', 'Nike'], null, 2)),
  SE(['2nde-bs-5', '2nde-bs-6'], M('A « filtered » photo is…', ['a photo with a filter', 'a funny photo', 'an old photo', 'a black and white photo'])),
  SE(['2nde-bs-5', '2nde-bs-6'], M('Filtered photos can hurt teenagers\'…', ['self-esteem', 'eyes', 'phones', 'grades'], null, 2)),
  SE(['2nde-bs-5', '2nde-bs-6'], M('« To embrace your body » means…', ['to accept it', 'to hide it', 'to change it', 'to forget it'], null, 2)),
  // tâche finale
  SE(['2nde-bs-7', '2nde-bs-8'], M('The final task is an article for…', ['Teen Vogue', 'The Guardian', 'Time', 'National Geographic'])),
  SE(['2nde-bs-7', '2nde-bs-8'], M('How many words for the final task?', ['100 words minimum', '10 words', '1,000 words', '50 words'])),
  SE(['2nde-bs-7', '2nde-bs-8'], M('In the final task, you need at least…', ['2 verbs in the preterit', '10 verbs in the preterit', 'no verb in the preterit', '5 verbs in the present perfect'], null, 2)),
  SE(['2nde-bs-7', '2nde-bs-8'], M('In the final task, you need…', ['2 precise examples', 'no example', '10 examples', 'one word'], null, 2)),
  SE(['2nde-bs-7', '2nde-bs-8'], O('Name 2 examples you can use in your Teen Vogue article.', 'Marilyn Monroe · Good American · Ashley Graham · Timothée Chalamet · Billie Eilish')),
  // prononciation (-ed)
  M('How do you pronounce the -ed in « rejected »?', ['/ɪd/ (comme « id »)', '/t/', '/d/', 'on ne le prononce pas'], 'rejected, posted : après t ou d, on prononce /ɪd/.', 3),
  M('How do you pronounce the -ed in « changed »?', ['/d/', '/ɪd/ (comme « id »)', '/t/', 'on ne le prononce pas'], 'changed, embraced… : pas de syllabe en plus.', 3),
  // produire
  O('Give 3 words to describe the traditional beauty standard in the USA.', 'e.g. skinny · fair skin · blond · slender', null, 2),
  O('Give the opposite of « confident ».', 'self-conscious', null, 2),
  O('Translate: « Elle défie les standards de beauté traditionnels. »', 'She defies traditional beauty standards.', null, 3),
  O('Translate: « De nos jours, les marques sont plus inclusives. »', 'Nowadays, brands are more inclusive.', null, 3),
];
const SPEAK_EB = [
  [1, 'Name 3 words to describe someone\'s appearance.'], [1, 'Say one thing you like about yourself.'], [1, 'Name 2 people we studied in this sequence.'],
  [2, 'Describe Marilyn Monroe in 2 sentences.'], [2, 'Describe the Good American campaign in 2 sentences.'], [2, 'What is inner beauty? Give an example.'],
  [2, 'Filters on social media: good or bad? Say why.'], [2, 'What did agents think of Timothée Chalamet? And today?'],
  [3, 'Tell Timothée Chalamet\'s story: before → today (preterit + present perfect).'], [3, 'Beauty standards in the 1950s and today: what has changed?'],
  [3, 'Make a sentence with « despite » or « although » about a celebrity.'], [3, 'Present your Teen Vogue article: your title and your main idea.'],
].map(([d, q]) => ({k: 'speak', q, d}));
// Vocabulaire réellement installé en classe (traces écrites, fiches, tableau synoptique)
const VOCAB_EB = [['inner beauty', 'beauté intérieure'], ['outer beauty', 'beauté extérieure'], ['kindness', 'gentillesse'], ['inclusive', 'inclusif / inclusive'], ['brand', 'marque'],
  ['plus-size / curve model', 'mannequin grande taille'], ['curvy', 'aux formes généreuses'], ['slender', 'mince, élancé(e)'], ['body shape', 'silhouette, morphologie'], ['height', 'taille (hauteur)'],
  ['skin color', 'couleur de peau'], ['confident', 'confiant(e), sûr(e) de soi'], ['self-conscious', 'complexé(e)'], ['to defy', 'défier, aller contre'], ['beauty standards', 'standards de beauté'],
  ['timeless beauty', 'beauté intemporelle'], ['iconic', 'iconique, emblématique'], ['nowadays', 'de nos jours'], ['skinny', 'très mince, maigre'], ['to reject', 'rejeter, refuser'],
  ['stardom', 'célébrité, statut de star'], ['to prove oneself', 'faire ses preuves'], ['blockbuster', 'superproduction, gros succès'], ['to put on weight', 'prendre du poids'],
  ['filtered', 'filtré(e)'], ['retouched', 'retouché(e)'], ['self-esteem', 'estime de soi'], ['to embrace', 'accepter pleinement, assumer'], ['fair skin', 'peau claire'],
  ['blond', 'blond(e)'], ['self-confident', 'sûr(e) de soi'], ['to challenge', 'remettre en question'], ['body positivity', 'le fait d\'aimer son corps tel qu\'il est'], ['diversity', 'diversité'],
  ['despite', 'malgré'], ['although', 'bien que'], ['instead of', 'au lieu de'], ['well-known', 'célèbre, connu(e)'], ['back then', 'à l\'époque']];
const PACKS = [{id: 'everybody', titre: '#everyBODY', sous: 'Beauty standards in the USA', classe: '2nde', couleur: '#e0607f', photo: 'documents/beauty/good-american.jpg',
  src: ['seq:everybody:lesson', 'seq:everybody:vocab', 'tenses', 'seq:everybody:speak'], lesson: LESSON_EB, speak: SPEAK_EB, vocab: VOCAB_EB}];
const CATS = [
  {id: 'seq', e: '📚', t: 'Séquences', s: 'Tout le contenu d\'une séquence', c: '#e0607f'},
  {id: 'gram', e: '⏳', t: 'Grammaire', s: 'Les temps, les verbes…', c: '#7b5cff'},
  {id: 'vocab', e: '🔤', t: 'Vocabulaire', s: 'Les mots des séquences', c: '#2a9d8f'},
  {id: 'oral', e: '🎤', t: 'Oral', s: 'Prises de parole', c: '#f08a4b'},
  {id: 'cult', e: '🗽', t: 'Culture', s: 'USA, Route 66…', c: '#4895ef'},
  {id: 'quiz', e: '🧠', t: 'Quiz & Quest', s: 'Les quiz du site', c: '#9d4edd'}];
function sources(){
  const S = [], add = o => S.push(o);
  add({id: 'tenses', cats: ['gram'], e: '⏳', l: 'Les 4 temps', sub: 'Présent, -ing, prétérit, present perfect', c: 'Tenses', get: () => TENSES});
  if ((window.QUEST_VERBS || []).length) add({id: 'verbs', cats: ['gram'], e: '🔁', l: 'Verbes irréguliers', sub: 'Base, prétérit, participe passé', c: 'Irregular verbs', get: verbQs});
  add({id: 'gram', cats: ['gram'], e: '🧩', l: 'Grammaire générale', sub: '4e – lycée', c: 'Grammar', get: () => GRAM});
  add({id: 'basics', cats: ['gram', 'vocab'], e: '🔢', l: 'Les bases', sub: '6e – 5e', c: 'Basics', get: () => BASICS});
  add({id: 'speak', cats: ['oral'], e: '🎙️', l: 'Défis à l\'oral', sub: 'Tous niveaux · tu valides ✓ ou ✗', c: 'Speaking', get: () => SPEAK});
  add({id: 'usa', cats: ['cult'], e: '🗽', l: 'USA & Route 66', sub: 'Culture générale', c: 'USA', get: () => USA});
  PACKS.forEach(P => {
    add({id: 'seq:' + P.id + ':lesson', cats: ['seq'], pack: P, e: '📚', l: 'Le cours', sub: 'Traces écrites et documents', cl: P.classe, c: 'Lesson', get: () => P.lesson});
    add({id: 'seq:' + P.id + ':vocab', cats: ['seq', 'vocab'], pack: P, e: '🔤', l: 'Vocabulaire vu en cours', sub: 'Traces écrites et fiches de la séquence', cl: P.classe, c: 'Vocabulary', get: () => vocabQs(P.vocab)});
    add({id: 'seq:' + P.id + ':speak', cats: ['seq', 'oral'], pack: P, e: '🎤', l: 'Parler de ' + P.titre, sub: 'Prise de parole sur la séquence', cl: P.classe, c: 'Speak up!', get: () => P.speak});
  });
  (B.vocab || []).forEach(v => add({id: 'vocab:' + v.id, cats: ['vocab'], e: '🔤', l: v.titre, sub: 'Vocabulaire', cl: v.classe, c: 'Vocabulary', get: () => vocabQs(v.themes.flatMap(t => t.mots))}));
  (B.quiz || []).forEach(q => add({id: 'quiz:' + q.id, cats: ['quiz'], e: '✅', l: q.titre, sub: 'Quiz du site', cl: q.classe, c: q.titre, get: () => q.questions.map(x => ({k: 'mcq', q: x.q, c: x.choix, a: x.bonne, w: x.pourquoi, d: mcqD(x.q, x.choix)}))}));
  ((window.QUEST || {}).worlds || []).forEach(w => add({id: 'quest:' + w.id, cats: ['quiz'], e: '🗺️', l: w.titre, sub: 'English Quest' + (w.sousTitre ? ' · ' + w.sousTitre : ''), cl: w.classe, c: w.titre, get: () => questQs(w)}));
  S.forEach(s => { try { s.n = s.get().length; } catch(e) { s.n = 0; } });
  return S;
}
// Réserve de questions rangées par difficulté ; on pioche au plus près du niveau demandé.
function pool(items){ const P = {1: [], 2: [], 3: []}; items.forEach(x => P[x.d || 2].push(x)); [1, 2, 3].forEach(d => shuffle(P[d])); return {P, i: {1: 0, 2: 0, 3: 0}, n: items.length}; }
function take(pl, L){
  if (L >= 4) { const q = take(pl, 3); if (q && q.k === 'mcq' && (q.tn || /_{2,}/.test(q.q)) && q.d === 3) return Object.assign(q, {k: 'open', ans: q.c[q.a], expert: true}); return q; }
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
let RAW = '', ROSTER = [], OVR = {}, TH = {lo: 10, hi: 15, top: 17}, OPT = null;
const loadOpt = () => { if (OPT) return; OPT = {src: [], len: 24, board: true, vs: true, timer: 0, teams: 4, rows: 4, tmin: 15, stimer: 0, tlen: 36, ttimer: 0}; try { Object.assign(OPT, JSON.parse(store.get('teb-cg') || '{}')); } catch(e) {} };
const saveOpt = () => store.set('teb-cg', JSON.stringify(OPT)); // seulement les réglages, jamais les élèves
const FLAG = /diffic|ppre|\bpap\b|\bpps\b|dys|fragile|soutien|aide|^x$|^oui$|^⚠/i, HEAD = /^(nom|noms|pr[ée]noms?|[ée]l[èe]ves?|moyennes?|classe|niveau|remarques?|difficult[ée]s?)$/i;
const TOPF = /tr[eè]s\s*bon|excellent|^tb$|^\+\+$|^⭐/i;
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
    let note = null, flag = false, top = false; const txt = [];
    cells.forEach(c => {
      const m = c.replace(',', '.').match(/^(\d{1,2}(?:\.\d+)?)(?:\s*\/\s*20)?$/);
      if (m && +m[1] <= 20) { if (note === null) note = +m[1]; }
      else if (TOPF.test(c)) top = true;
      else if (FLAG.test(c)) flag = true;
      else if (/^(abs|absent|disp|n\.?n\.?|-|—)$/i.test(c)) {}
      else txt.push(c);
    });
    let words = txt.join(' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean); if (!words.length) return;
    let ini = '';
    if (words.some(caps) && words.some(w => !caps(w))) { ini = words.find(caps)[0]; words = words.filter(w => !caps(w)); }
    out.push({n: words.join(' '), ini, lv: flag ? 1 : top ? 4 : note === null ? 0 : note < TH.lo ? 1 : note >= TH.top ? 4 : note >= TH.hi ? 3 : 2});
  });
  const cnt = {}; out.forEach(s => cnt[s.n] = (cnt[s.n] || 0) + 1);
  const seen = {}; out.forEach(s => { if (cnt[s.n] > 1) { seen[s.n] = (seen[s.n] || 0) + 1; s.n += ' ' + (s.ini ? s.ini + '.' : seen[s.n]); } });
  const uniq = []; const has = new Set(); out.forEach(s => { if (!has.has(s.n)) { has.add(s.n); uniq.push(s); } });
  uniq.forEach(s => { if (s.n in OVR) s.lv = OVR[s.n]; });
  return uniq.slice(0, 60);
}
const LVN = ['non précisé', 'en difficulté → questions accessibles', 'moyen', 'à l\'aise → questions plus dures', 'très bon → questions expert (sans choix de réponses)'];
const LVS = ['sans niveau', 'en difficulté', 'moyen', 'à l\'aise', 'très bon'];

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
  <g transform="translate(66 22) scale(.86)"><path d="M8 6h84l-2 14c6 8 8 18 6 28-3 22-22 40-46 56C26 88 7 70 4 48 2 38 4 28 10 20z" fill="#fff" stroke="#14213d" stroke-width="5"/><text x="50" y="36" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="17" fill="#14213d">ROUTE</text><text x="50" y="86" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="44" fill="#14213d">66</text></g></svg>`;
const ARTTM = `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="atm" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#2d2a78"/><stop offset="1" stop-color="#070819"/></radialGradient></defs><rect width="400" height="150" fill="url(#atm)"/>
  ${[[40, 30], [90, 110], [330, 24], [370, 100], [250, 130], [150, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}
  <g transform="translate(110 75)"><circle r="52" fill="#0e1235" stroke="#2a2f66" stroke-width="3"/>${TNK.map((k, i) => `<circle r="44" fill="none" stroke="${TN[k][1]}" stroke-width="8" stroke-dasharray="${(2 * Math.PI * 44 / 4 - 6).toFixed(1)} 400" transform="rotate(${-90 + i * 90})"/>`).join('')}<circle r="34" fill="#232a6a"/><line y2="-24" stroke="#ffd166" stroke-width="3" stroke-linecap="round" transform="rotate(40)"/><line y2="-16" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="rotate(-60)"/></g>
  ${TNK.map((k, i) => `<g transform="translate(${205 + i * 46} 34)"><rect width="30" height="84" rx="7" fill="none" stroke="${TN[k][1]}" stroke-width="2.5"/>${[0, 1, 2, 3].map(j => `<rect x="5" y="${62 - j * 19}" width="20" height="15" rx="3" fill="${TN[k][1]}" opacity="${j < 4 - i % 3 ? 1 : .15}"/>`).join('')}</g>`).join('')}</svg>`;
let CAT = 'seq';
const DUR = {r6: [[18, '⚡ 10 min', 'fin de cours'], [24, '15 min', 'court'], [36, '25 min', 'moyen'], [50, '40 min', 'long']],
  tt: [[10, '⚡ 10 min', 'fin de cours'], [15, '15 min', 'court'], [25, '25 min', 'moyen'], [40, '40 min', 'long']],
  tm: [[12, '⚡ 10 min', 'fin de cours'], [24, '15 min', 'court'], [36, '25 min', 'moyen'], [50, '35 min', 'long']]};
function hub(){
  loadOpt(); renderNav('jeux');
  const S = sources(), byId = Object.fromEntries(S.map(s => [s.id, s])), sel = new Set(OPT.src.filter(id => byId[id]));
  const catOf = s => CATS.find(c => c.id === s.cats[0]);
  const seg = (k, list, v) => `<div class="cgseg" data-o="${k}">${list.map(([x, a, b]) => `<button type="button" data-v="${x}" class="${x === v ? 'on' : ''}"><span>${a}</span><small>${b}</small></button>`).join('')}</div>`;
  $('#app').innerHTML = `<div class="cg">
    <div class="cghero"><div class="deco" aria-hidden="true"><span>🎲</span><span>⏳</span><span>🏆</span></div>
      <h1>Jeux en classe</h1><p>Des jeux à projeter et à animer en direct, pour toute la classe.</p>
      <div class="cgsteps"><button type="button" data-go="cg2" id="cgSt2"><i>1</i>Ce qu'on révise</button><button type="button" data-go="cg3"><i>2</i>Le jeu</button></div></div>
    <details class="cgclass" id="cg1"><summary><span class="lk">🔒</span><b>Liste de classe</b><span class="cgsum" id="cgSumTop"></span><span class="more">Ouvrir</span></summary>
      <div class="cgclin"><p class="cgnote">💡 À préparer <b>avant d'allumer le projecteur</b>. Colle ta liste depuis Excel ou Pronote : prénoms et, si tu veux, la moyenne ou une colonne « difficulté » / « très bon ». Le texte reste flouté tant que tu ne cliques pas dedans.</p>
      <div class="cgroster"><div><textarea id="cgRaw" spellcheck="false" placeholder="Exemples (copier-coller depuis Excel) :&#10;DUPONT Emma	14,5&#10;MARTIN Lucas	8	difficulté&#10;Chloé	18&#10;Noah&#10;&#10;…ou juste des prénoms, un par ligne.">${esc(RAW)}</textarea>
        <p class="cgnote">🔒 <b>Rien n'est enregistré ni envoyé.</b> Tout disparaît quand tu fermes ou recharges la page. Les noms de famille en MAJUSCULES sont retirés.</p></div>
        <div><div class="cgchips" id="cgChips"></div>
          <div class="cgbtnrow"><button type="button" id="cgEye">👁 Afficher les niveaux</button><button type="button" id="cgHide">Fermer ▴</button></div>
          <div id="cgLv" hidden><div class="cgsum" id="cgSumIn"></div>
          <div class="cgth">Moyenne sous <input type="number" id="cgLo" min="0" max="20" step=".5" value="${TH.lo}"> → <span><span class="cglv l1"></span>en difficulté</span> · dès <input type="number" id="cgHi" min="0" max="20" step=".5" value="${TH.hi}"> → <span><span class="cglv l3"></span>à l'aise</span> · dès <input type="number" id="cgTop" min="0" max="20" step=".5" value="${TH.top}"> → <span><span class="cglv l4"></span>très bon</span></div>
          <p class="cgnote">Clique sur un prénom pour changer son niveau. Les « très bons » reçoivent les questions les plus dures, parfois sans les choix de réponses.</p>
          <p class="cgnote">🚀 Pendant le jeu : 2 bonnes réponses d'affilée → question « Challenge » un cran au-dessus (★★ si réussie, rien de perdu sinon) ; 2 erreurs d'affilée → un cran plus facile.</p></div></div></div></div></details>
    <section class="cgstep" id="cg2"><h2><span class="cgnum">1</span>Qu'est-ce qu'on révise ?</h2><p class="sub">Choisis une catégorie, puis une ou plusieurs séries. Tu peux piocher dans plusieurs catégories.</p>
      <div class="cgcats" id="cgCats"></div><div class="cgpanel" id="cgPanel"></div><div class="cgsel" id="cgSel"></div></section>
    <section class="cgstep" id="cg3"><h2><span class="cgnum">2</span>Choisis ton jeu</h2><p class="sub">Le temps indiqué est une estimation pour une classe entière, explications comprises.</p>
      <div class="cggames">
        <article class="cggame"><div class="art">${ART66}<span class="dur">⏱ 10 à 40 min</span></div><div class="bd">
          <div class="cgtags"><span>👥 Toute la classe</span><span>🎲 Plateau</span><span>📋 Ta sélection</span></div>
          <h3>Route 66 · Class Road Trip</h3><p>Chacun répond à son tour pour faire avancer le bus de la classe de Chicago à Santa Monica… avant la voiture du prof.</p>
          <div class="cglbl">Durée</div>${seg('len', DUR.r6, OPT.len)}
          <div class="cgopts"><label>⏱ Chrono <select id="o66tm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60">1 min</option></select></label>
            <label><input type="checkbox" id="o66vs" ${OPT.vs ? 'checked' : ''}> Course contre le prof 🚗</label></div>
          <div class="cgbtns"><button type="button" class="cgplay" id="go66">🚌 Jouer</button>${R6 && !R6.over ? '<button type="button" class="cgplay alt" id="back66">▶ Reprendre</button>' : ''}</div></div></article>
        <article class="cggame"><div class="art">${ARTTT}<span class="dur">⏱ 10 à 40 min</span></div><div class="bd">
          <div class="cgtags"><span>🏆 Par équipes</span><span>🎲 Tirage au sort</span><span>📋 Ta sélection</span></div>
          <h3>Team Towers</h3><p>Les équipes sont tirées au sort sous les yeux des élèves. Chaque bonne réponse ajoute un bloc à la tour de l'équipe. Raté ? Une autre équipe peut voler le bloc !</p>
          <div class="cglbl">Durée</div>${seg('tmin', DUR.tt, OPT.tmin)}
          <div class="cgopts"><label>Équipes <select id="oshT">${[2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select></label>
            <label>⏱ Chrono <select id="oshtm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option></select></label></div>
          <p class="cgnote">Équipes équilibrées en secret selon les niveaux. Chaque élève reçoit une question adaptée.</p>
          <div class="cgbtns"><button type="button" class="cgplay" id="gosh">🏰 Jouer</button>${TT && !TT.over ? '<button type="button" class="cgplay alt" id="backsh">▶ Reprendre</button>' : ''}</div></div></article>
        <article class="cggame"><div class="art">${ARTTM}<span class="dur">⏱ 10 à 35 min</span></div><div class="bd">
          <div class="cgtags"><span>👥 Toute la classe</span><span>⏳ Les 4 temps</span></div>
          <h3>The Time Machine</h3><p>Chaque bonne réponse recharge une batterie : présent simple, -ing, prétérit, present perfect. Trop d'erreurs ? Paradoxe temporel !</p>
          <div class="cglbl">Durée</div>${seg('tlen', DUR.tm, OPT.tlen)}
          <div class="cgopts"><label>⏱ Chrono <select id="otmtm"><option value="0">Sans</option><option value="20">20 s</option><option value="30">30 s</option><option value="45">45 s</option></select></label></div>
          <p class="cgnote">Ses propres questions sur les temps (exemples de #everyBODY) : pas besoin de sélection.</p>
          <div class="cgbtns"><button type="button" class="cgplay" id="gotm">⏳ Jouer</button>${TMG && !TMG.over ? '<button type="button" class="cgplay alt" id="backtm">▶ Reprendre</button>' : ''}</div></div></article>
      </div></section></div>`;
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const t = $('#' + b.dataset.go); if (t.tagName === 'DETAILS') t.open = true; t.scrollIntoView({behavior: 'smooth', block: 'start'}); }));
  // ---- 2. sélection ----
  const save = () => { OPT.src = [...sel]; saveOpt(); };
  const item = (s, c) => `<button type="button" class="cgit ${sel.has(s.id) ? 'on' : ''}" data-id="${esc(s.id)}" style="--c:${c}"><span class="e">${s.e}</span><span class="tx"><b>${esc(s.l)}</b><small>${esc(s.sub)}${s.cl ? ' · ' + esc(s.cl) : ''} · ${s.n} questions</small></span><span class="ck">✓</span></button>`;
  const paint = () => {
    $('#cgCats').innerHTML = CATS.map(c => { const n = S.filter(s => s.cats.includes(c.id) && sel.has(s.id)).length;
      return `<button type="button" class="cgcat ${c.id === CAT ? 'on' : ''}" data-cat="${c.id}" style="--c:${c.c}"><span class="e">${c.e}</span><b>${c.t}</b><small>${c.s}</small>${n ? `<span class="nb">${n}</span>` : ''}</button>`; }).join('');
    const C = CATS.find(c => c.id === CAT), P = $('#cgPanel'); P.style.setProperty('--c', C.c);
    if (CAT === 'seq') P.innerHTML = PACKS.map(pk => { const its = pk.src.map(id => byId[id]).filter(Boolean), all = its.every(s => sel.has(s.id));
      return `<div class="cgpk" style="background-image:url('${esc(pk.photo)}')"><div><small>Séquence · ${esc(pk.classe)}</small><b>${esc(pk.titre)}</b><span>${esc(pk.sous)}</span></div>
        <button type="button" data-pack="${esc(pk.id)}">${all ? '✓ Toute la séquence est choisie' : '✨ Toute la séquence (cours, vocabulaire, temps, oral)'}</button></div>
        <div class="cgitems">${its.map(s => item(s, C.c)).join('')}</div>`; }).join('<div style="height:16px"></div>');
    else P.innerHTML = `<div class="cgitems">${S.filter(s => s.cats.includes(CAT)).map(s => item(s, C.c)).join('')}</div>`;
    const L = [...sel].map(id => byId[id]);
    $('#cgSel').innerHTML = L.length ? `<b>📋 Ta sélection :</b>${L.map(s => `<span class="ch" style="--c:${catOf(s).c}">${s.e} ${esc(s.pack && s.l === 'Le cours' ? 'Cours ' + s.pack.titre : s.l)}<button type="button" data-rm="${esc(s.id)}" aria-label="Retirer">✕</button></span>`).join('')}<span class="tot">${L.reduce((t, s) => t + s.n, 0)} questions</span><button type="button" class="clr" id="cgClr">Tout retirer</button>`
      : '<b>📋 Ta sélection est vide :</b> choisis au moins une série pour Route 66 et Team Towers.';
    $('#cgSt2').classList.toggle('ok', L.length > 0);
  };

  $('#cgCats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { CAT = b.dataset.cat; paint(); } });
  $('#cgPanel').addEventListener('click', e => {
    const b = e.target.closest('[data-id]'), pk = e.target.closest('[data-pack]');
    if (b) { const id = b.dataset.id; sel.has(id) ? sel.delete(id) : sel.add(id); save(); paint(); }
    if (pk) { const P = PACKS.find(x => x.id === pk.dataset.pack), all = P.src.every(id => sel.has(id)); P.src.forEach(id => all ? sel.delete(id) : sel.add(id)); save(); paint(); }
  });
  $('#cgSel').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { sel.delete(b.dataset.rm); save(); paint(); } if (e.target.id === 'cgClr') { sel.clear(); save(); paint(); } });
  // ---- 3. jeux ----
  $('#cg3').addEventListener('click', e => { const b = e.target.closest('.cgseg button'); if (!b) return; const k = b.parentNode.dataset.o; OPT[k] = +b.dataset.v; saveOpt();
    b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); });
  paint();
  $('#o66tm').value = String(OPT.timer); $('#oshT').value = String(OPT.teams); $('#oshtm').value = String(OPT.stimer); $('#otmtm').value = String(OPT.ttimer);
  // ---- 1. la classe ----
  const ta = $('#cgRaw');
  let eye = false;
  const draw = () => {
    ROSTER = parseRoster(RAW);
    const c = [0, 0, 0, 0, 0]; ROSTER.forEach(s => c[s.lv]++);
    $('#cgSumTop').innerHTML = `<span>${ROSTER.length ? `👥 ${ROSTER.length} élève${ROSTER.length > 1 ? 's' : ''} prêts` : 'pas encore de liste'}</span>`;
    $('#cgSumIn').innerHTML = [1, 2, 3, 4, 0].filter(l => c[l]).map(l => `<span><span class="cglv l${l}"></span>${c[l]} ${LVS[l]}</span>`).join('');
    $('#cgChips').innerHTML = ROSTER.length ? ROSTER.map((s, i) => `<button type="button" data-i="${i}"${eye ? ` title="${esc(LVN[s.lv])} · clique pour changer"` : ''}>${eye ? `<span class="cglv l${s.lv}"></span>` : ''}${esc(s.n)}</button>`).join('') : '<span class="cgnote">Aucun élève : on peut aussi jouer sans liste (un volontaire répond).</span>';
  };
  ta.addEventListener('input', () => { RAW = ta.value; draw(); });
  $('#cgChips').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || !eye) return; const s = ROSTER[+b.dataset.i]; OVR[s.n] = (s.lv + 1) % 5; draw(); });
  $('#cgEye').addEventListener('click', () => { eye = !eye; $('#cgLv').hidden = !eye; $('#cgEye').textContent = eye ? '🙈 Masquer les niveaux' : '👁 Afficher les niveaux'; draw(); });
  $('#cgHide').addEventListener('click', () => { $('#cg1').open = false; eye = false; $('#cgLv').hidden = true; $('#cgEye').textContent = '👁 Afficher les niveaux'; draw(); });
  $('#cg1').addEventListener('toggle', () => { if (!$('#cg1').open && eye) $('#cgHide').click(); });
  ['cgLo', 'cgHi', 'cgTop'].forEach(id => $('#' + id).addEventListener('input', () => { TH.lo = +$('#cgLo').value || 0; TH.hi = +$('#cgHi').value || 20; TH.top = +$('#cgTop').value || 20; OVR = {}; draw(); }));
  draw();
  const chosen = () => { const L = S.filter(s => sel.has(s.id)); if (!L.length) { alert('Choisis d\'abord au moins une série de questions (étape 1).'); $('#cg2').scrollIntoView({behavior: 'smooth'}); return null; } return L; };
  $('#go66').addEventListener('click', () => { const L = chosen(); if (!L) return;
    OPT.timer = +$('#o66tm').value; OPT.vs = $('#o66vs').checked; saveOpt(); newRoad(L); location.hash = '#jeux-route66'; });
  $('#gosh').addEventListener('click', () => { const L = chosen(); if (!L) return;
    OPT.teams = +$('#oshT').value; OPT.stimer = +$('#oshtm').value; saveOpt(); newTeams(L); location.hash = '#jeux-show'; });
  $('#gotm').addEventListener('click', () => { OPT.ttimer = +$('#otmtm').value; saveOpt(); newTime(); location.hash = '#jeux-time'; });
  if ($('#back66')) $('#back66').addEventListener('click', () => { location.hash = '#jeux-route66'; });
  if ($('#backsh')) $('#backsh').addEventListener('click', () => { location.hash = '#jeux-show'; });
  if ($('#backtm')) $('#backtm').addEventListener('click', () => { location.hash = '#jeux-time'; });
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
  ov.innerHTML = `<div class="gxcard" style="--k:${kc}"><div class="gxhd"><span class="kd">${esc(kn)}</span>${o.double ? '<span class="shdouble">⭐ DOUBLE POINTS</span>' : ''}${o.ch ? '<span class="gxchal">🚀 Challenge</span>' : ''}${q.expert ? '<span class="gxchal">🧠 No choices!</span>' : ''}<span class="who">${o.who || ''}${o.pts ? `<span class="pts">${o.pts}</span>` : ''}</span>
    ${o.timer ? `<svg class="gxclock" viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" stroke="rgba(255,255,255,.25)"/><circle id="gxArc" cx="31" cy="31" r="26" stroke="#fff" stroke-dasharray="163.4" stroke-dashoffset="0" transform="rotate(-90 31 31)" stroke-linecap="round"/><text id="gxSec" x="31" y="38" text-anchor="middle">${o.timer}</text></svg>` : ''}</div>
    <div class="gxbd"><div class="gxq">${qtxt}</div>
    ${q.k === 'mcq' ? `<div class="gxch">${q.c.map((c, i) => `<button type="button" data-i="${i}"${q.tc ? ` style="--k:${q.tc[i]}"` : ''}><kbd>${'ABCD'[i]}</kbd>${esc(c)}</button>`).join('')}</div>` : ''}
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
    $('#gxRes').innerHTML = `<div class="gxres ${ok ? 'ok' : 'no'}">${ok ? (o.ch ? 'Challenge complete! 🚀 ★★' : pick(['Well done! 🎉', 'Great job! ⭐', 'Awesome! 🙌', 'Correct! 👏', 'Excellent! 🌟'])) : o.ch ? 'Good try! It was a challenge question. 💪' : pick(['Oops! Not this time.', 'Nice try!', 'Oh no! 😬', 'Not quite!'])}</div>`;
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

/* ================= Progression & tableau de la classe (en mémoire seulement) ================= */
// 2 bonnes réponses d'affilée → question « Challenge » un cran au-dessus ; 2 erreurs d'affilée → un cran plus facile.
const AD = {};
const adOf = n => AD[n] || (AD[n] = {run: 0, miss: 0, up: 0});
function nextLv(n){
  if (!n) return {L: 0, ch: false};
  const b = lvOf(n) || 2, a = adOf(n), cur = Math.max(1, Math.min(4, b + a.up));
  return a.run >= 2 && cur < 4 ? {L: cur + 1, ch: true} : {L: cur, ch: false};
}
function adJudge(n, ok, ch){
  if (!n) return; const b = lvOf(n) || 2, a = adOf(n);
  if (ok) { a.miss = 0; if (ch) { a.up = Math.min(4 - b, a.up + 1); a.run = 0; } else a.run++; }
  else { a.run = 0; if (!ch && ++a.miss >= 2) { a.up = Math.max(1 - b, a.up - 1); a.miss = 0; } }
}
const adSnap = () => JSON.stringify(AD), adLoad = s => { if (!s) return; Object.keys(AD).forEach(k => delete AD[k]); Object.assign(AD, JSON.parse(s)); };
const sbNew = names => Object.fromEntries(names.map(n => [n, {s: 0, ch: 0, p: 0}]));
function sbAdd(sb, n, ok, ch){ const x = sb && sb[n]; if (!x) return 0; x.p++; if (!ok) return 0; const g = ch ? 2 : 1; x.s += g; if (ch) x.ch++; return g; }
const sbTot = sb => Object.values(sb || {}).reduce((t, x) => t + x.s, 0);
// Tableau de toute la classe : ordre alphabétique (jamais un classement), rien d'affiché pour qui n'a pas encore d'étoile.
function sbPaint(sb, cur, pop){
  const el = $('#gxsb'), gx = $('#gx'); if (!el || !gx) return;
  const names = Object.keys(sb || {}), on = OPT.board !== false && names.length > 0;
  gx.classList.toggle('sbon', on); el.hidden = !on; if ($('#gxsbt')) $('#gxsbt').hidden = !names.length;
  if (!on) return;
  names.sort((a, b) => a.localeCompare(b, 'fr'));
  el.innerHTML = `<div class="hd"><b>👥 Our class</b><span class="tot">⭐ ${sbTot(sb)}</span></div>
    <div class="ls">${names.map(n => { const x = sb[n], t = x.s >= 5 ? 3 : x.s >= 3 ? 2 : x.s ? 1 : 0;
      return `<div class="t g${t}${n === cur ? ' cur' : ''}${n === pop ? ' pop' : ''}"><span class="n">${esc(n)}</span>${x.ch ? '<i title="Challenge">🚀</i>' : ''}${x.s ? `<span class="s">★${x.s}</span>` : ''}</div>`; }).join('')}</div>
    <div class="ft">★ good answer · 🚀 challenge = ★★</div>`;
}
const sbBtn = '<button type="button" id="gxsbt" title="Afficher / masquer le tableau de la classe">👥 Classe</button>';
function sbWire(get){ const b = $('#gxsbt'); if (b) b.addEventListener('click', () => { OPT.board = OPT.board === false; saveOpt(); const g = get(); sbPaint(g.sb, g.cur); }); }
function sbEnd(sb){
  if (!Object.keys(sb || {}).length) return '';
  const ch = Object.keys(sb).filter(n => sb[n].ch).sort((a, b) => a.localeCompare(b, 'fr')), played = Object.values(sb).filter(x => x.p).length;
  return `<div class="gxsum"><span>⭐ <b>${sbTot(sb)}</b> stars for the class</span><span>🎤 <b>${played}</b> students took part</span>${ch.length ? `<span>🚀 Challenge accepted: <b>${ch.map(esc).join(', ')}</b></span>` : ''}</div>`;
}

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
  R6 = {names, bag: [], sb: sbNew(names), N: OPT.len, vs: OPT.vs, timer: OPT.timer, pool: pool(all),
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
      ${sbBtn}<button type="button" id="r6undo" title="Annuler le dernier tour">↩ Annuler</button><button type="button" id="r6full" title="Plein écran">⛶ Plein écran</button><button type="button" id="r6quit" title="Retour aux jeux">✕</button></div>
    <div class="r6map" id="r6map"></div>
    <div class="r6bar"><div class="r6who" id="r6who"></div><div class="r6act" id="r6act"></div><div class="r6mvp" id="r6mvp"></div></div><aside class="gxsb" id="gxsb" hidden></aside></section>`;
  drawBoard(); sbWire(() => R6);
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
  $('#r6mvp').innerHTML = `${R6.asked ? `✅ <b>${R6.right}/${R6.asked}</b> good answers` : 'Ready for the road trip?'}${R6.names.length ? `<br>🎤 ${R6.names.length - R6.bag.length}/${R6.names.length} played this round` : ''}`;
  sbPaint(R6.sb, R6.cur);
}
function bar(){
  R6.cur = null; mvp();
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
  nm.textContent = R6.cur; nm.classList.remove('spin'); $('#r6who .lb').textContent = 'Your turn!'; sbPaint(R6.sb, R6.cur);
  await wait(450); if ($('#r6ov')) ask();
}
function ask(){
  const ov = $('#r6ov'), nx = R6.team ? {L: 2, ch: false} : nextLv(R6.cur), L = nx.L; R6.ch = nx.ch;
  const q = take(R6.pool, L); if (!q) return;
  const who = R6.team ? '👥 The whole class' : R6.cur ? '🎤 ' + esc(R6.cur) : '🎤 A volunteer';
  askCard(ov, {q, who: who + (R6.help ? ' · 👍 can ask a friend' : ''), timer: R6.timer ? Math.round(R6.timer * (R6.cur && lvOf(R6.cur) === 1 ? 1.5 : 1)) : 0, absent: !!R6.cur, ch: nx.ch,
    onSkip: ask,
    onAbsent: () => { const n = R6.cur; R6.names = R6.names.filter(x => x !== n); R6.bag = R6.bag.filter(x => x !== n); delete R6.sb[n]; R6.cur = null; ov.hidden = true; bar(); draw(); },
    onJudge: ok => judge(ok)});
}
function judge(ok){
  R6.hist.push(JSON.stringify(Object.assign({}, R6, {pool: null, hist: null, ad: adSnap()})));
  if (R6.hist.length > 30) R6.hist.shift();
  R6.asked++; if (ok) R6.right++;
  if (R6.cur) { adJudge(R6.cur, ok, R6.ch); sbAdd(R6.sb, R6.cur, ok, R6.ch); sbPaint(R6.sb, R6.cur, ok ? R6.cur : null); }
  const soft = !ok && R6.ch, stuck = !ok && R6.vs && R6.carSkip && !soft;
  $('#gxBtns').innerHTML = ok ? '<button type="button" class="go" id="r6roll" data-p>🎲 Roll the die for the class 🚌</button>'
    : !R6.vs ? '<button type="button" class="go" id="r6roll" data-p>➡ Continue</button>'
    : soft ? '<button type="button" class="go" id="r6roll" data-p>💪 Challenge question: the teacher\'s car stays! ➡</button>'
    : stuck ? '<button type="button" class="go t" id="r6roll" data-p>🚦 The teacher\'s car is stuck in traffic! ➡</button>'
    : '<button type="button" class="go t" id="r6roll" data-p>🎲 Roll the die for the teacher 🚗</button>';
  R6.team = false; R6.help = false;
  $('#r6roll').addEventListener('click', () => roll(ok, stuck, soft), {once: true});
}
async function roll(ok, stuck, soft){
  const ov = $('#r6ov'); busy = true;
  if (!ok && (!R6.vs || stuck || soft)) { if (stuck) R6.carSkip = false; ov.hidden = true; return next(); }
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
  const win = R6.bus >= R6.N, ov = $('#r6ov'); R6.cur = null; sbPaint(R6.sb, null);
  if (SFX && location.hash.startsWith('#jeux')) SFX(win ? 'bigben-court' : 'gong');
  bigCard(ov, `<div class="em">${win ? '🎉🌴🌊' : '🚗💨'}</div><h2>${win ? 'The class wins! Welcome to Santa Monica!' : 'The teacher wins this time!'}</h2>
    <p>${win ? 'You drove the whole Route 66: 2,448 miles from Chicago to the Pacific Ocean!' : 'The teacher\'s car got to Santa Monica first… Revenge next time? 😉'}</p><p>${R6.right} good answers out of ${R6.asked} questions.</p>${sbEnd(R6.sb)}
    <div class="gxbtns"><button type="button" class="go" id="r6again">🔁 Play again</button><button type="button" id="r6menu">🎲 Back to the games</button></div>`);
  $('#r6again').addEventListener('click', () => { const p = R6.pool; Object.assign(R6, {bag: [], sb: sbNew(R6.names), bus: 0, car: 0, cur: null, team: false, help: false, carSkip: false, hist: [], asked: 0, right: 0, seen: [0], over: false, die: 0, pool: p}); road(); });
  $('#r6menu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
}
function undo(){
  if (busy || !R6.hist.length) return;
  const p = R6.pool, h = R6.hist; Object.assign(R6, JSON.parse(h.pop()), {pool: p, hist: h, over: false}); adLoad(R6.ad); stopClock();
  $('#r6ov').hidden = true; document.querySelectorAll('.r6post').forEach(x => x.remove()); place(); bar();
}

let AC = null;
const blip = f => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.6, t + .09); g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .17); } catch(e) {} };
/* ================= Team Towers (par équipes) ================= */
const TEAMS = [['New York', '#ff4d6d', '🗽'], ['London', '#4cc9f0', '🎡'], ['Sydney', '#2ec4b6', '🦘'], ['Dublin', '#80ed99', '☘️'], ['Toronto', '#ffb703', '🍁'], ['Edinburgh', '#b388ff', '🏰']];
let TT = null;
// équipes équilibrées en secret (serpentin sur les niveaux), puis mélangées pour que rien ne se devine
function makeTeams(nT){
  const st = shuffle(ROSTER.slice()).sort((a, b) => (b.lv || 2) - (a.lv || 2));
  const tm = shuffle(TEAMS.slice(0, nT).map(([n, c, e]) => ({n, c, e, m: [], h: []})));
  st.forEach((s, i) => { const r = Math.floor(i / nT), k = r % 2 ? nT - 1 - i % nT : i % nT; tm[k].m.push(s.n); });
  tm.forEach(t => shuffle(t.m));
  return TEAMS.slice(0, nT).map(([n]) => tm.find(t => t.n === n));
}
function newTeams(L){
  const nT = OPT.teams, pk = (L.find(s => s.pack) || {}).pack || null;
  TT = {teams: makeTeams(nT), R: Math.max(1, Math.round(OPT.tmin / nT)), turn: 0, round: 1, played: {}, sb: sbNew(ROSTER.map(s => s.n)), pool: pool(L.flatMap(s => s.get())),
    phase: ROSTER.length ? 'draw' : 'play', timer: OPT.stimer, hist: [], over: false, cur: null, asked: 0, right: 0, last: -1,
    theme: pk ? {titre: pk.titre, photo: pk.photo} : null};
}
const ARTTT = `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="att" cx=".5" cy="0" r="1.1"><stop offset="0" stop-color="#4b33a8"/><stop offset="1" stop-color="#120d33"/></radialGradient></defs><rect width="400" height="150" fill="url(#att)"/>
  ${[[60, 4, '#ff4d6d'], [140, 3, '#4cc9f0'], [220, 5, '#ffb703'], [300, 2, '#80ed99']].map(([x, n, c]) => `<rect x="${x - 4}" y="134" width="56" height="6" rx="3" fill="${c}" opacity=".7"/>` + Array.from({length: n}, (_, i) => `<rect x="${x + 2}" y="${116 - i * 18}" width="44" height="15" rx="4" fill="${i === n - 1 && x === 220 ? '#ffd166' : c}"/><rect x="${x + 2}" y="${127 - i * 18}" width="44" height="4" rx="2" fill="#000" opacity=".18"/>`).join('')).join('')}
  <text x="244" y="${116 - 5 * 18 - 4}" text-anchor="middle" font-size="22">👑</text>
  ${[[30, 20], [110, 40], [360, 24], [380, 90], [180, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="#fff"/>`).join('')}</svg>`;
function ttView(){
  if (!TT) { location.hash = '#jeux'; return; }
  renderNav('jeux');
  const th = TT.theme;
  $('#app').innerHTML = `<section class="gx tt" id="gx" ${th ? `style="background:radial-gradient(900px 500px at 50% -10%,rgba(75,51,168,.75) 0,rgba(26,20,64,.92) 55%,rgba(11,9,32,.97) 100%),url('${esc(th.photo)}') center/cover"` : ''}>
    <div class="gxtop"><span style="font-size:24px">🏰</span><span class="ttl">Team Towers${th ? ' · ' + esc(th.titre) : ''}</span><span class="ttrd" id="ttrd"></span><span class="sp"></span>
      <button type="button" id="ttundo" title="Annuler le dernier tour">↩ Annuler</button><button type="button" id="ttend" title="Terminer la partie">🏁 Terminer</button><button type="button" id="ttfull">⛶ Plein écran</button><button type="button" id="ttquit" title="Retour aux jeux">✕</button></div>
    <div class="ttstage"><div class="ttcols" id="ttcols" style="--t:${TT.teams.length}"></div><div class="ttpool" id="ttpool" hidden></div><div class="gxov" id="ttov" hidden></div></div>
    <div class="r6bar ttbar"><div class="r6who" id="ttwho"></div><div class="r6act" id="ttact"></div><div class="r6mvp" id="ttinfo"></div></div></section>`;
  $('#ttfull').addEventListener('click', () => toggleFull($('#gx')));
  $('#ttquit').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
  $('#ttend').addEventListener('click', () => { if (TT.phase === 'play' && confirm('Terminer la partie et afficher les résultats ?')) { TT.over = true; ttEnd(); } });
  $('#ttundo').addEventListener('click', ttUndo);
  if (TT.phase === 'draw') ttDrawTeams(); else { ttPaint(); if (TT.over) ttEnd(); else ttBar(); }
}
function ttPaint(newT){
  if (!$('#ttcols')) return;
  const cap = Math.max(TT.R + 2, ...TT.teams.map(t => t.h.length + 1)), top = Math.max(...TT.teams.map(t => t.h.length));
  $('#ttcols').innerHTML = TT.teams.map((t, i) => `<div class="ttcol${i === TT.turn && TT.phase === 'play' && !TT.over ? ' on' : ''}" style="--c:${t.c};--cap:${cap}">
    <div class="tower"><div class="stack">${t.h.map((g, k) => `<i class="${g === 2 ? 'g' : g === 3 ? 's' : ''}${newT === i && k === t.h.length - 1 ? ' new' : ''}"></i>`).join('')}${top && t.h.length === top ? '<span class="crown">👑</span>' : ''}</div><div class="base"></div></div>
    <div class="ttban"><div class="hd"><span class="em">${t.e}</span><b>${esc(t.n)}</b><span class="sc">${t.h.length}</span></div>
      <div class="mem">${t.m.map(n => { const x = TT.sb[n]; return `<span class="${n === TT.cur ? 'cur' : ''}">${esc(n)}${x && x.s ? `<em>★${x.s}</em>` : ''}${x && x.ch ? '🚀' : ''}</span>`; }).join('') || '<span class="vol">🙋 volunteers</span>'}</div></div></div>`).join('');
  $('#ttrd').innerHTML = TT.phase === 'play' ? `Round <b>${Math.min(TT.round, TT.R)}</b> / ${TT.R}` : '';
  $('#ttinfo').innerHTML = TT.phase !== 'play' ? '' : (TT.asked ? `✅ <b>${TT.right}/${TT.asked}</b> good answers<br>` : '') + `⭐ ${sbTot(TT.sb)} stars for the class`;
}
// Tirage au sort des équipes, sous les yeux des élèves
function ttDrawTeams(){
  ttPaint(); TT.teams.forEach(t => t.view = []);
  const all = TT.teams.flatMap((t, i) => t.m.map(n => ({n, i})));
  $('#ttcols').querySelectorAll('.mem').forEach(m => m.innerHTML = '');
  const pl = $('#ttpool'); pl.hidden = false;
  pl.innerHTML = `<h2>🎲 Team draw!</h2><p>Who will be in your team? Let's find out…</p><div class="cloud">${shuffle(all.map(x => x.n)).map(n => `<span data-n="${esc(n)}">${esc(n)}</span>`).join('')}</div>
    <div class="gxbtns"><button type="button" class="go" id="ttmix" data-p>🎲 Make the teams!</button></div>`;
  $('#ttwho').innerHTML = `<div><div class="lb">Team draw</div><div class="nm">${all.length} players</div></div>`; $('#ttact').innerHTML = '';
  $('#ttmix').addEventListener('click', async () => {
    $('#ttmix').closest('.gxbtns').innerHTML = ''; busy = true;
    const order = shuffle(all.slice()), chips = () => [...pl.querySelectorAll('.cloud span:not(.out)')];
    for (const a of order) {
      for (let k = 0; k < 4; k++) { const c = pick(chips()); if (!c) break; c.classList.add('hl'); await wait(45); c.classList.remove('hl'); }
      if (!document.body.contains(pl)) { busy = false; return; }
      const c = pl.querySelector(`.cloud span[data-n="${CSS.escape(a.n)}"]`); c.classList.add('hl'); await wait(160); c.classList.add('out'); setTimeout(() => { c.style.display = 'none'; }, 300);
      const col = $('#ttcols').children[a.i], m = col.querySelector('.mem');
      m.insertAdjacentHTML('beforeend', `<span class="pop">${esc(a.n)}</span>`); col.classList.remove('flash'); void col.offsetWidth; col.classList.add('flash');
      blip(520 + a.i * 90); await wait(140);
    }
    busy = false; if (!document.body.contains(pl)) return;
    pl.innerHTML = `<h2>The teams are ready! 🎉</h2><div class="gxbtns"><button type="button" id="ttagain">🔀 Shuffle again</button><button type="button" class="go" id="ttgo" data-p>▶ Let's play!</button></div>`;
    $('#ttagain').addEventListener('click', () => { TT.teams = makeTeams(TT.teams.length); ttDrawTeams(); });
    $('#ttgo').addEventListener('click', () => { pl.hidden = true; TT.phase = 'play'; ttPaint(); ttBar(); });
  });
}
function ttBar(){
  TT.cur = null; ttPaint();
  const t = TT.teams[TT.turn];
  $('#ttwho').innerHTML = `<div><div class="lb">${t.e} Team ${esc(t.n)}</div><div class="nm">${t.m.length ? '?' : 'A volunteer!'}</div></div>`;
  $('#ttact').innerHTML = `<button type="button" id="ttnext" data-p style="background:${t.c};box-shadow:0 5px 0 rgba(0,0,0,.35);color:#14213d">🎯 Draw a player</button>`;
  $('#ttnext').addEventListener('click', ttPick);
}
async function ttPick(){
  if (busy) return; busy = true; $('#ttact').innerHTML = '';
  const t = TT.teams[TT.turn];
  if (t.m.length) {
    const lo = Math.min(...t.m.map(n => TT.played[n] || 0)), cand = t.m.filter(n => (TT.played[n] || 0) === lo && n !== TT.last);
    const who = pick(cand.length ? cand : t.m.filter(n => (TT.played[n] || 0) === lo)), nm = $('#ttwho .nm'); nm.classList.add('spin');
    for (let i = 0; i < 14; i++) { nm.textContent = pick(t.m); await wait(50 + i * 9); }
    busy = false; if (!document.body.contains(nm)) return;
    TT.cur = who; TT.last = who; nm.textContent = who; nm.classList.remove('spin'); $('#ttwho .lb').textContent = `${t.e} Your turn!`; ttPaint(); await wait(450);
  } else { TT.cur = null; busy = false; }
  if ($('#ttov')) ttAsk();
}
function ttAsk(){
  const t = TT.teams[TT.turn], ov = $('#ttov'), nx = nextLv(TT.cur), q = take(TT.pool, nx.L); if (!q) return;
  askCard(ov, {q, ch: nx.ch, who: `${t.e} ${esc(t.n)}${TT.cur ? ' · 🎤 ' + esc(TT.cur) : ''}`, timer: TT.timer ? Math.round(TT.timer * (TT.cur && lvOf(TT.cur) === 1 ? 1.5 : 1)) : 0, absent: !!TT.cur,
    onSkip: ttAsk,
    onAbsent: () => { const n = TT.cur; t.m = t.m.filter(x => x !== n); delete TT.sb[n]; TT.cur = null; ov.hidden = true; ttBar(); ttPick(); },
    onJudge: ok => {
      TT.hist.push(JSON.stringify({teams: TT.teams, turn: TT.turn, round: TT.round, played: TT.played, sb: TT.sb, asked: TT.asked, right: TT.right, ad: adSnap()})); if (TT.hist.length > 30) TT.hist.shift();
      TT.asked++; if (ok) TT.right++;
      if (TT.cur) { TT.played[TT.cur] = (TT.played[TT.cur] || 0) + 1; adJudge(TT.cur, ok, nx.ch); sbAdd(TT.sb, TT.cur, ok, nx.ch); }
      const ti = TT.turn, fin = (bt, g) => { if (bt >= 0) { for (let k = 0; k < g; k++) TT.teams[bt].h.push(g === 2 ? 2 : bt === ti ? 1 : 3); }
        ov.hidden = true; TT.cur = null; ttPaint(bt); if (bt >= 0) blip(780);
        TT.turn = (TT.turn + 1) % TT.teams.length; if (!TT.turn) TT.round++;
        setTimeout(() => { if (!$('#ttov')) return; if (TT.round > TT.R) { TT.over = true; ttEnd(); } else ttBar(); }, bt >= 0 ? 700 : 100); };
      if (ok) { const g = nx.ch ? 2 : 1; $('#gxBtns').innerHTML = `<button type="button" class="go" id="ttok" data-p style="background:${t.c};color:#14213d">🧱 +${g} block${g > 1 ? 's' : ''} for ${esc(t.n)}! ➡</button>`; $('#ttok').addEventListener('click', () => fin(ti, g), {once: true}); return; }
      const others = TT.teams.filter(x => x !== t);
      $('#gxBtns').innerHTML = `<div class="shsteal">🕵️ Steal! Another team can answer:${others.map(x => `<button type="button" style="--c:${x.c}" data-s="${TT.teams.indexOf(x)}">${x.e} ${esc(x.n)} +1</button>`).join('')}<button type="button" class="sm" id="ttnone" data-p>Nobody ➡</button></div>`;
      $('#gxBtns').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => fin(+b.dataset.s, 1), {once: true}));
      $('#ttnone').addEventListener('click', () => fin(-1, 0), {once: true});
    }});
}
function ttUndo(){
  if (busy || !TT.hist.length || TT.phase !== 'play') return;
  const s = JSON.parse(TT.hist.pop()); Object.assign(TT, {teams: s.teams, turn: s.turn, round: s.round, played: s.played, sb: s.sb, asked: s.asked, right: s.right, over: false, cur: null}); adLoad(s.ad);
  stopClock(); $('#ttov').hidden = true; $('#ttov').className = 'gxov'; ttBar();
}
async function ttEnd(){
  const ov = $('#ttov'); if (!ov) return; TT.cur = null; ttPaint(); stopClock();
  $('#ttact').innerHTML = ''; $('#ttwho').innerHTML = '<div><div class="lb">Game over</div><div class="nm">🏆</div></div>';
  const rk = TT.teams.slice().sort((a, b) => b.h.length - a.h.length), place = t => 1 + rk.filter(x => x.h.length > t.h.length).length;
  const tie = rk[1] && rk[1].h.length === rk[0].h.length, n = rk.length;
  ov.className = 'gxov ttfin'; ov.hidden = false;
  ov.innerHTML = `<div class="tfx"><div class="beams"></div><div class="conf" id="ttconf"></div>
    <p class="kick">${tie ? 'What a battle…' : 'And the winner is…'}</p><h2 id="ttwin">&nbsp;</h2>
    <div class="pod">${[1, 0, 2].filter(i => rk[i]).map(i => { const t = rk[i], pl = place(t);
      return `<div class="pl p${i + 1}" style="--c:${t.c}" id="ttp${i}"><div class="who"><span class="em">${t.e}</span><b>${esc(t.n)}</b><small>${t.h.length} block${t.h.length > 1 ? 's' : ''}</small></div>
        <div class="step"><span class="medal m${Math.min(pl, 3)}">${pl}</span></div></div>`; }).join('')}</div>
    ${n > 3 ? `<div class="rest">${rk.slice(3).map(t => `<span>${place(t)}. ${t.e} ${esc(t.n)} · ${t.h.length}</span>`).join('')}</div>` : ''}
    <div class="after" id="ttafter">${sbEnd(TT.sb)}<div class="gxbtns"><button type="button" id="ttback">👀 See the towers</button><button type="button" class="go" id="ttmenu" data-p>🎲 Back to the games</button></div></div></div>`;
  $('#ttback').addEventListener('click', () => { ov.hidden = true; ov.className = 'gxov'; });
  $('#ttmenu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
  const alive = () => document.body.contains(ov) && ov.classList.contains('ttfin');
  for (const i of [2, 1]) { await wait(i === 2 ? 700 : 900); if (!alive()) return; const e = $('#ttp' + i); if (e) { e.classList.add('show'); blip(i === 2 ? 440 : 560); } }
  for (let k = 0; k < 14; k++) { await wait(70); if (!alive()) return; blip(300 + k * 30); }
  await wait(250); if (!alive()) return;
  $('#ttp0').classList.add('show'); const w = $('#ttwin');
  w.textContent = tie ? 'It\'s a tie!' : `${rk[0].e} Team ${rk[0].n}!`; w.classList.add('on');
  if (SFX && location.hash.startsWith('#jeux')) SFX('bigben-court');
  const cols = ['#f2c14e', '#fff3c4', '#d9a93a', rk[0].c, '#ffffff'];
  $('#ttconf').innerHTML = Array.from({length: 90}, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:${pick(cols)};animation-duration:${(2.6 + Math.random() * 2.4).toFixed(2)}s;animation-delay:${(Math.random() * 1.2).toFixed(2)}s;transform:rotate(${Math.random() * 360 | 0}deg);width:${6 + Math.random() * 6 | 0}px"></i>`).join('');
  await wait(900); if (alive()) $('#ttafter').classList.add('show');
}

/* ================= The Time Machine (les temps) ================= */
const DEST = {pret: ['📽️', 'In the 1950s', 'Marilyn Monroe <u>was</u> the beauty standard in the USA.'], pp: ['📸', 'From then to now', 'Beauty standards <u>have changed</u>.'],
  ps: ['📱', 'Nowadays', 'Ashley Graham <u>embraces</u> her body.'], pc: ['🤳', 'Right now', 'Look! She <u>is taking</u> a selfie.']};
const TMLEN = {12: [2, 4], 24: [3, 5], 36: [5, 7], 50: [7, 9]};
const gear = (r, n) => { let d = ''; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, rr = (i % 4 < 2) ? r : r * .8; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } return d + 'Z'; };
let TMG = null;
function newTime(){
  const names = ROSTER.map(s => s.n), [need, pmax] = TMLEN[OPT.tlen] || TMLEN[36];
  TMG = {names, bag: [], sb: sbNew(names), need, pmax, par: 0, cells: {pret: 0, pp: 0, ps: 0, pc: 0}, timer: OPT.ttimer,
    pools: Object.fromEntries(TNK.map(k => [k, pool(TENSES.filter(q => q.tn === k))])), cur: null, streak: 0, hist: [], asked: 0, right: 0, over: false, shown: []};
}
function timeView(){
  if (!TMG) { location.hash = '#jeux'; return; }
  renderNav('jeux');
  const ticks = Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${(Math.sin(a) * 58).toFixed(1)}" y1="${(-Math.cos(a) * 58).toFixed(1)}" x2="${(Math.sin(a) * (i % 3 ? 52 : 47)).toFixed(1)}" y2="${(-Math.cos(a) * (i % 3 ? 52 : 47)).toFixed(1)}" stroke="#cfd6ff" stroke-width="${i % 3 ? 1.5 : 3}" stroke-linecap="round"/>`; }).join('');
  $('#app').innerHTML = `<section class="gx tm" id="gx">
    <div class="gxtop"><span style="font-size:24px">⏳</span><span class="ttl">The Time Machine</span><div class="tmpar" id="tmpar"></div><span class="sp"></span>
      ${sbBtn}<button type="button" id="tmundo">↩ Annuler</button><button type="button" id="tmfull">⛶ Plein écran</button><button type="button" id="tmquit" title="Retour aux jeux">✕</button></div>
    <div class="tmstage">
      <div class="tmmach" id="tmmach"><svg viewBox="-100 -100 200 200">
        <defs><radialGradient id="tmface"><stop offset="0" stop-color="#2c3477"/><stop offset="1" stop-color="#141a46"/></radialGradient>
          <filter id="tmglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <g class="tmg1" transform="translate(-62 -60)"><path d="${gear(30, 10)}" fill="#2a2f66"/><circle r="9" fill="#141a46"/></g>
        <g class="tmg2" transform="translate(66 58)"><path d="${gear(26, 9)}" fill="#2a2f66"/><circle r="8" fill="#141a46"/></g>
        <circle r="84" fill="#0e1235" stroke="#2a2f66" stroke-width="4"/>
        <g id="tmarcs" filter="url(#tmglow)"></g>
        <circle r="64" fill="url(#tmface)" stroke="#4a55b0" stroke-width="2"/>${ticks}
        <g class="tmh1"><line y1="6" y2="-34" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
        <g class="tmh2"><line y1="8" y2="-50" stroke="#ffd166" stroke-width="2.4" stroke-linecap="round"/></g>
        <circle r="5" fill="#ffd166"/><text y="30" text-anchor="middle" font-size="9" font-weight="800" letter-spacing="2" fill="#8f9ae0" font-family="system-ui,sans-serif" id="tmpct">0%</text></svg></div>
      <div class="tmcells" id="tmcells"></div>
      <div class="gxov" id="tmov" hidden></div></div>
    <div class="tmline"><svg viewBox="0 0 1000 96" preserveAspectRatio="xMidYMid meet">
      <defs><marker id="tmar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8f9ae0"/></marker></defs>
      <line x1="30" y1="52" x2="975" y2="52" stroke="#8f9ae0" stroke-width="2.5" marker-end="url(#tmar)"/>
      <text x="40" y="84" font-size="13" font-weight="800" fill="#8f9ae0" letter-spacing="2">PAST</text>
      <line x1="690" y1="22" x2="690" y2="78" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><text x="690" y="94" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" letter-spacing="2">NOW</text>
      <circle cx="230" cy="52" r="8" fill="${TN.pret[1]}"/><text x="230" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${TN.pret[1]}">Preterit</text><text x="230" y="80" text-anchor="middle" font-size="12" fill="#cfd6ff">in the 1950s · back then</text>
      <path d="M380 52 Q535 6 682 52" fill="none" stroke="${TN.pp[1]}" stroke-width="4" marker-end="url(#tmar)"/><circle cx="380" cy="52" r="5" fill="${TN.pp[1]}"/><text x="530" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="${TN.pp[1]}">Present perfect</text><text x="530" y="80" text-anchor="middle" font-size="12" fill="#cfd6ff">a change we can see today</text>
      <path d="M676 52 q3.5 -9 7 0 t7 0 t7 0 t7 0" fill="none" stroke="${TN.pc[1]}" stroke-width="4"/><text x="740" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${TN.pc[1]}">Present -ing</text>
      ${[810, 850, 890, 930].map(x => `<circle cx="${x}" cy="52" r="4.5" fill="${TN.ps[1]}"/>`).join('')}<text x="890" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${TN.ps[1]}">Present simple</text><text x="890" y="80" text-anchor="middle" font-size="12" fill="#cfd6ff">today · nowadays</text>
      <text x="740" y="80" text-anchor="middle" font-size="12" fill="#cfd6ff">now · look!</text></svg></div>
    <div class="r6bar tmbar"><div class="r6who" id="tmwho"></div><div class="r6act" id="tmact"></div><div class="r6mvp" id="tmmvp"></div></div><aside class="gxsb" id="gxsb" hidden></aside></section>`;
  sbWire(() => TMG);
  $('#tmfull').addEventListener('click', () => toggleFull($('#gx')));
  $('#tmquit').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
  $('#tmundo').addEventListener('click', tmUndo);
  tmPaint(); if (TMG.over) tmEnd(TMG.won); else tmBar();
}
function tmPaint(){
  if (!$('#tmcells')) return;
  const G = TMG, tot = TNK.reduce((s, k) => s + G.cells[k], 0) / (G.need * 4);
  $('#tmcells').innerHTML = TNK.map(k => { const n = G.cells[k], full = n >= G.need;
    return `<div class="tmcell ${full ? 'full' : ''}" style="--c:${TN[k][1]}"><b>${TN[k][0]}</b><div class="bat">${Array.from({length: G.need}, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><span>${full ? '⚡ Charged!' : n + ' / ' + G.need}</span></div>`; }).join('');
  const C = 2 * Math.PI * 74, q = C / 4;
  $('#tmarcs').innerHTML = TNK.map((k, i) => `<circle r="74" fill="none" stroke="${TN[k][1]}" stroke-opacity=".16" stroke-width="12" stroke-dasharray="${(q - 4).toFixed(1)} ${(C - q + 4).toFixed(1)}" transform="rotate(${-90 + i * 90})"/>
    <circle r="74" fill="none" stroke="${TN[k][1]}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.max(.01, (q - 4) * Math.min(1, G.cells[k] / G.need)).toFixed(1)} ${C.toFixed(1)}" transform="rotate(${-90 + i * 90})" style="transition:stroke-dasharray .8s"/>`).join('');
  $('#tmpct').textContent = Math.round(tot * 100) + '%';
  $('#tmmach').style.setProperty('--spd', (6 - tot * 4.5).toFixed(2) + 's');
  $('#tmpar').innerHTML = `<span>⚠ Paradox</span>${Array.from({length: G.pmax}, (_, i) => `<i class="${i < G.par ? 'on' : ''}"></i>`).join('')}`;
  $('#tmmvp').innerHTML = (G.streak >= 2 ? `🔥 <b>${G.streak} in a row!</b><br>` : '') + (G.asked ? `✅ <b>${G.right}/${G.asked}</b> good answers` : 'Repair the Time Machine:<br>charge the 4 tenses!');
  sbPaint(G.sb, G.cur);
}
function tmBar(){
  TMG.cur = null; tmPaint();
  $('#tmwho').innerHTML = `<div><div class="lb">Next time traveler</div><div class="nm">${TMG.names.length ? '?' : 'A volunteer!'}</div></div>`;
  $('#tmact').innerHTML = `<button type="button" id="tmnext" data-p>🎯 Next player</button>`;
  $('#tmnext').addEventListener('click', tmDraw);
}
async function tmDraw(){
  if (busy) return; busy = true; $('#tmact').innerHTML = '';
  const G = TMG;
  if (G.names.length) {
    if (!G.bag.length) G.bag = shuffle(G.names.slice());
    const nm = $('#tmwho .nm'); nm.classList.add('spin');
    for (let i = 0; i < 14; i++) { nm.textContent = pick(G.names); await wait(50 + i * 9); }
    G.cur = G.bag.pop(); busy = false; if (!document.body.contains(nm)) return;
    nm.textContent = G.cur; nm.classList.remove('spin'); $('#tmwho .lb').textContent = 'Your turn!'; sbPaint(G.sb, G.cur); await wait(450);
  } else { G.cur = null; busy = false; }
  if ($('#tmov')) tmAsk();
}
function tmAsk(){
  const G = TMG, open = TNK.filter(k => G.cells[k] < G.need), lo = Math.min(...open.map(k => G.cells[k]));
  const tn = pick(open.filter(k => G.cells[k] === lo)), nx = nextLv(G.cur), q = take(G.pools[tn], nx.L), ov = $('#tmov');
  askCard(ov, {q, who: `<span class="tmtag" style="background:${TN[tn][1]}">${TN[tn][0]}</span>` + (G.cur ? '🎤 ' + esc(G.cur) : '🎤 A volunteer'), timer: G.timer ? Math.round(G.timer * (G.cur && lvOf(G.cur) === 1 ? 1.5 : 1)) : 0, absent: !!G.cur, ch: nx.ch,
    onSkip: tmAsk,
    onAbsent: () => { const n = G.cur; G.names = G.names.filter(x => x !== n); G.bag = G.bag.filter(x => x !== n); delete G.sb[n]; G.cur = null; ov.hidden = true; tmBar(); tmDraw(); },
    onJudge: ok => {
      G.hist.push(JSON.stringify(Object.assign({}, G, {pools: null, hist: null, ad: adSnap()}))); if (G.hist.length > 30) G.hist.shift();
      G.asked++; let bonus = null;
      if (G.cur) { adJudge(G.cur, ok, nx.ch); sbAdd(G.sb, G.cur, ok, nx.ch); sbPaint(G.sb, G.cur, ok ? G.cur : null); }
      if (ok) { G.right++; G.streak++; G.cells[tn] = Math.min(G.need, G.cells[tn] + 1);
        if (G.streak % 3 === 0) { const op = TNK.filter(k => G.cells[k] < G.need); if (op.length) { const m = Math.min(...op.map(k => G.cells[k])); bonus = pick(op.filter(k => G.cells[k] === m)); G.cells[bonus]++; } } }
      else { G.streak = 0; if (!nx.ch) G.par++; }
      $('#gxBtns').innerHTML = (ok ? `<span class="tmgain" style="--c:${TN[tn][1]}">⚡ +1 ${TN[tn][0]}</span>` + (bonus ? `<span class="tmgain" style="--c:${TN[bonus][1]}">🔥 3 in a row! Turbo: +1 ${TN[bonus][0]}</span>` : '')
        : nx.ch ? `<span class="tmgain" style="--c:#7cf0ff">💪 Challenge question: no paradox!</span>` : `<span class="tmgain bad">⚠ +1 time paradox</span>`) + '<span class="sp"></span><button type="button" class="go" id="tmok" data-p>Continue ➡</button>';
      $('#tmok').addEventListener('click', tmAfter, {once: true});
    }});
}
async function tmAfter(){
  const G = TMG, ov = $('#tmov'); ov.hidden = true; busy = true; tmPaint(); await wait(900); busy = false; if (!$('#tmov')) return;
  const nf = TNK.find(k => G.cells[k] >= G.need && !G.shown.includes(k));
  if (nf) { G.shown.push(nf); const [em, when, s] = DEST[nf];
    await new Promise(res => { bigCard(ov, `<div class="em">${em}</div><p class="tmk" style="color:${TN[nf][1]}">⚡ ${TN[nf][0]} charged!</p><h2>Test trip: ${esc(when)}</h2><p class="tmsent" style="--c:${TN[nf][1]}">${s}</p>
      <div class="gxbtns"><button type="button" class="go" id="tmgo" data-p>Back to the present ➡</button></div>`); $('#tmgo').addEventListener('click', () => { ov.hidden = true; res(); }, {once: true}); }); }
  if (TNK.every(k => G.cells[k] >= G.need)) { G.over = true; G.won = true; return tmLaunch(); }
  if (G.par >= G.pmax) { G.over = true; G.won = false; return tmEnd(false); }
  tmBar();
}
async function tmLaunch(){
  const m = $('#tmmach'); m.classList.add('warp'); $('#gx').classList.add('shake'); await wait(1800);
  if (!$('#gx')) return; $('#gx').classList.remove('shake'); $('#gx').insertAdjacentHTML('beforeend', '<div class="tmflash"></div>'); await wait(600); tmEnd(true);
}
function tmEnd(win){
  const G = TMG, ov = $('#tmov'); if (!ov) return; G.cur = null; sbPaint(G.sb, null);
  if (SFX && location.hash.startsWith('#jeux')) SFX(win ? 'bigben-court' : 'gong');
  bigCard(ov, `<div class="em">${win ? '🚀✨' : '💥🕰️'}</div><h2>${win ? 'Time travel successful!' : 'Time paradox!'}</h2>
    <p>${win ? 'The class charged the 4 tenses and repaired the Time Machine. You are masters of time!' : 'Too many mistakes broke the Time Machine… Let\'s repair it next time!'}</p><p>${G.right} good answers out of ${G.asked} questions.</p>${sbEnd(G.sb)}
    <div class="gxbtns"><button type="button" class="go" id="tmagain">🔁 Play again</button><button type="button" id="tmmenu">🎲 Back to the games</button></div>`);
  $('#tmagain').addEventListener('click', () => { const keep = G.names; newTime(); TMG.names = keep; TMG.sb = sbNew(keep); timeView(); });
  $('#tmmenu').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#jeux'; });
}
function tmUndo(){
  if (busy || !TMG.hist.length) return;
  const p = TMG.pools, h = TMG.hist; Object.assign(TMG, JSON.parse(h.pop()), {pools: p, hist: h, over: false}); adLoad(TMG.ad); stopClock();
  $('#tmov').hidden = true; $('#tmmach').classList.remove('warp'); tmBar();
}

/* ================= Rituel de début de cours ================= */
const RT_CSS = `
.rthero{background:radial-gradient(600px 300px at 90% -20%,#ffb703 0,transparent 60%),radial-gradient(500px 300px at 0 120%,#e0607f 0,transparent 60%),linear-gradient(135deg,#1d3557,#14213d)}
.rtlist{display:flex;flex-wrap:wrap;gap:8px}.rtlist button{min-height:0;padding:8px 14px;border-radius:14px;border:2px solid var(--line);background:var(--paper);color:var(--ink);font-weight:700;font-size:15px;text-align:left;display:grid;gap:1px}
.rtlist button small{font-weight:600;color:var(--soft);font-size:12.5px}.rtlist button.on{border-color:#2a9d8f;background:color-mix(in srgb,#2a9d8f 12%,var(--paper));box-shadow:0 6px 16px -10px #2a9d8f}
.rtcat{margin:12px 0 6px;font:800 13px Outfit,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--soft)}
.rtqs{display:grid;gap:8px;margin:10px 0}.rtq{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px 12px;align-items:center;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
.rtq .k{font:800 11px/1 Outfit,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;background:var(--k);padding:5px 8px;border-radius:8px}
.rtq .t{font-weight:700}.rtq .a{grid-column:2;color:#15803d;font-size:14px}.rtq .bt{display:flex;gap:6px;grid-row:span 2}.rtq .bt button{min-height:34px;padding:2px 10px;font-size:14px}
.rtplus{background:var(--paper);border:1px dashed var(--line);border-radius:14px;padding:12px 14px;margin-top:10px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.cg [data-rt]{display:flex!important;flex-wrap:wrap;gap:6px;grid-template-columns:none}.cg [data-rt] button{flex:0 0 auto;min-width:64px}
.rtrow{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center}.rtgo{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:6px}
.gx.rt{background:radial-gradient(900px 500px at 85% -10%,#bfe6e0,transparent 60%),radial-gradient(800px 500px at 0 110%,#fbd5df,transparent 60%),linear-gradient(160deg,#f3f8fc,#fdf6ee)}
.gx.rt .rtbig,.gx.rt .gxcard{box-shadow:0 24px 50px -24px rgba(29,53,87,.35);border:1px solid #e6dfd0}
.rtclock{display:flex;align-items:center;gap:10px;font:800 16px/1 system-ui,sans-serif}.rtclock .bar{width:min(22vw,220px);height:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.rtclock .bar i{display:block;height:100%;width:0;background:#52d68a;transition:width .5s}
.rtclock.over .bar i{background:#ffb703}.rtdots{display:flex;gap:6px}.rtdots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.25)}.rtdots i.on{background:#ffb703}.rtdots i.ok{background:#52d68a}
.rtbody{position:relative;min-height:0;display:grid;place-items:center;padding:2vh 3vw;overflow:auto}
.rtbig{width:min(1080px,100%);background:var(--cream);border-radius:28px;padding:clamp(20px,3vw,40px);box-shadow:0 40px 90px -20px rgba(0,0,0,.6);text-align:center;animation:gxpop .28s cubic-bezier(.2,1.4,.4,1)}
.rtbig .em{font-size:clamp(44px,6vw,72px);line-height:1}.rtbig h2{font-size:clamp(30px,4vw,54px);margin:10px 0}.rtbig .kick{font:800 14px Outfit,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#2a9d8f}
.rtbig .rev{font:800 clamp(28px,3.6vw,48px)/1.15 Fraunces,Georgia,serif;color:#1d3557;margin:12px 0}.rtbig .help{color:#555;font-size:clamp(16px,1.6vw,21px)}
.rtw{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:14px 0}.rtw button{min-height:0;padding:10px 16px;border-radius:16px;font-size:clamp(16px,1.6vw,22px);border:2px solid #d7d2c3;background:#fff;color:#1b1f2a}
.rtw button.on{border-color:#2a9d8f;background:#e3f5f2}.rtw button span{font-size:1.4em}
.rtsay{font:800 clamp(24px,3vw,40px)/1.2 Fraunces,Georgia,serif;color:#e63946;min-height:1.2em;margin:8px 0}
.rtbig .gxbtns{justify-content:center;margin-top:18px}.rtqw{width:100%;display:grid;place-items:center}.rtqw .gxov{position:static;background:none;backdrop-filter:none;padding:0;inset:auto}
.rtcal{width:74px;margin:0 auto;border-radius:14px;overflow:hidden;box-shadow:0 8px 18px -8px rgba(0,0,0,.35);background:#fff;display:grid}.rtcal b{background:#e63946;color:#fff;font:800 14px/1.6 Outfit,sans-serif;text-transform:uppercase;letter-spacing:.08em}.rtcal span{font:800 34px/1.5 Fraunces,Georgia,serif;color:#1d3557}
.rtnext{margin-top:12px}.rtj{display:grid;gap:14px;text-align:left;max-width:640px;margin:10px auto 0}.rtj .rtw{justify-content:flex-start;margin:4px 0}.rtj textarea{width:100%;font:inherit;border-radius:12px;border:2px solid #d7d2c3;padding:8px 10px}
.rtsqs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.rtsq{min-height:0;padding:8px;border-radius:16px;border:2px solid var(--line);background:var(--paper);color:var(--ink);display:flex;gap:12px;align-items:center;text-align:left}
.rtsq img,.rtsq .ph{width:64px;height:64px;border-radius:12px;object-fit:cover;flex:none;background:var(--c)}.rtsq b{display:block;font-size:16px}.rtsq small{color:var(--soft);font-weight:600}.rtsq.on{border-color:var(--c);box-shadow:0 0 0 2px var(--c)}
.rtses{display:grid;gap:6px;margin-top:12px}.rtse{min-height:0;padding:9px 12px;border-radius:12px;border:2px solid var(--line);background:var(--paper);color:var(--ink);display:flex;gap:12px;align-items:center;text-align:left;font-weight:600}
.rtse i{font-style:normal;font-size:20px;color:#2a9d8f;width:22px}.rtse b{font-size:15px}.rtse small{display:block;color:var(--soft);font-size:12.5px}.rtse.on{border-color:#2a9d8f;background:color-mix(in srgb,#2a9d8f 10%,var(--paper))}.rtse:disabled{opacity:.5}
.rtgen{margin-top:12px;border:1px dashed var(--line);border-radius:14px;padding:10px 14px}.rtgen summary{cursor:pointer;font-weight:800}
.rtlist button[data-c]{border-left:6px solid var(--c)}
.rtgc{position:relative;width:min(1200px,96vw);height:calc(100vh - 110px);min-height:460px;border-radius:26px;overflow:hidden;border:1px solid #e6dfd0;box-shadow:0 24px 50px -24px rgba(29,53,87,.35);background:#cfe6f2}
.rtgm{position:absolute;inset:0;width:100%;height:100%}.rtgm path{fill:#efe9dc;stroke:#fff;stroke-width:.4;vector-effect:non-scaling-stroke}.rtgm .sph{fill:#cfe6f2;stroke:none}.rtgm .tg.on{fill:#e63946;stroke:#7a1020;stroke-width:1.5}
.rtgm .mk{fill:none;stroke:#e63946;stroke-width:4;vector-effect:non-scaling-stroke}.rtgm .zn{fill:rgba(255,209,102,.25);stroke:#e09f00;stroke-width:3;stroke-dasharray:10 7;vector-effect:non-scaling-stroke}
.rtgp{position:absolute;left:18px;top:18px;width:min(430px,calc(100% - 36px));max-height:calc(100% - 128px);overflow:auto;background:rgba(255,253,248,.93);border:1px solid #e6dfd0;border-radius:20px;padding:18px 20px;color:#1d3557;box-shadow:0 14px 30px -18px rgba(29,53,87,.5)}
.rtgp .kick{color:#1d6f8f;font:800 13px Outfit,sans-serif;letter-spacing:.14em;text-transform:uppercase}.rtgp h2{font:800 clamp(24px,2.6vw,36px)/1.15 Fraunces,serif;margin:6px 0 4px}.rtgp .help{margin:0 0 10px;font-size:17px}
.rtgq{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:7px;counter-reset:g}.rtgq li{display:flex;flex-wrap:wrap;gap:4px 5px;align-items:center;counter-increment:g}.rtgq b{width:100%;font:800 14px Outfit,sans-serif;color:#1d6f8f}.rtgq b::before{content:counter(g) '. ';color:#e09f00}.rtgq span{background:#eef6f9;border:1px solid #cfe1ea;border-radius:999px;padding:3px 9px;font:600 13.5px Outfit,sans-serif}
.rtgt{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.rtgt button{min-height:0;padding:6px 12px;border-radius:999px;font-weight:800;border:2px solid #2a9d8f;background:#fff;color:#2a9d8f}.rtgt button+button{border-color:#e63946;color:#e63946}.rtgt span{font:700 15px Outfit,sans-serif;color:#5b6b7f}.rtgt b{letter-spacing:.1em;color:#1d3557}
.rtgh{position:absolute;right:18px;top:18px;display:grid;gap:10px;justify-items:start;background:rgba(255,253,248,.95);border:1px solid #e6dfd0;border-radius:20px;padding:16px 20px;font-size:22px;color:#1d3557;box-shadow:0 14px 30px -18px rgba(29,53,87,.5);max-width:calc(100% - 490px)}.rtgh:empty{display:none}
.rtgb{position:absolute;left:18px;right:18px;bottom:18px;display:flex;gap:10px 18px;align-items:center;flex-wrap:wrap;background:rgba(255,253,248,.95);border:1px solid #e6dfd0;border-radius:20px;padding:10px 14px;box-shadow:0 14px 30px -18px rgba(29,53,87,.5)}.rtgb .rtgt{margin:0}.rtgb .gxbtns{margin:0;flex:1;justify-content:flex-end;align-items:center}.rtgb .lb{font:800 14px Outfit,sans-serif;color:#5b6b7f}.rtgfl{height:70px;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,.2);display:block}
.rtgrv{display:flex;gap:14px;align-items:center;font:800 clamp(24px,2.6vw,34px) Fraunces,serif}.rtgrv small{display:block;font:600 15px Outfit,sans-serif;color:#5b6b7f}
@media(max-width:700px){.rtgb .gxbtns{justify-content:flex-start;flex:1 1 100%}.rtgb .gxbtns button{flex:1 1 auto}.rtgp,.rtgh,.rtgb{position:relative;left:0;right:0;top:0;bottom:0;width:auto;max-width:none;max-height:none;margin:10px}.rtgc{height:auto;min-height:0;overflow:visible}.rtgm{position:relative;height:260px}}
.rtjt td,.rtjt th{white-space:nowrap}.rtjt td.nt{white-space:normal;min-width:180px}`;
document.head.insertAdjacentHTML('beforeend', '<style>' + RT_CSS + '</style>');
const RT_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const RT_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const RT_ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth', 'twenty-first', 'twenty-second', 'twenty-third', 'twenty-fourth', 'twenty-fifth', 'twenty-sixth', 'twenty-seventh', 'twenty-eighth', 'twenty-ninth', 'thirtieth', 'thirty-first'];
const rtSfx = n => n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th';
const RT_WEATHER = [['☀️', 'sunny'], ['⛅', 'cloudy'], ['🌧️', 'rainy'], ['💨', 'windy'], ['❄️', 'snowy'], ['🌫️', 'foggy'], ['⛈️', 'stormy'], ['🥶', 'cold'], ['🥵', 'hot']];
const RT_FACTS = [['🇬🇧', 'The UK is made of four nations: England, Scotland, Wales and Northern Ireland.'], ['🇺🇸', 'The USA has 50 states. Alaska is the biggest one.'], ['🇨🇦', 'Canada has two official languages: English and French.'], ['🇦🇺', 'There are more kangaroos than people in Australia!'], ['🇮🇪', 'Ireland is called "the Emerald Isle" because it is very green.'], ['🇳🇿', 'In New Zealand, there are about five sheep for every person.'], ['🏴', 'The national animal of Scotland is the unicorn.'], ['🏴', 'Wales has more castles per square mile than any other country in Europe.'], ['🇮🇳', 'India has more English speakers than the UK.'], ['🇯🇲', 'Usain Bolt, the fastest man in the world, comes from Jamaica.'], ['🇿🇦', 'South Africa has 12 official languages, and English is one of them.'], ['🇺🇸', 'The Statue of Liberty was a gift from France to the USA in 1886.'], ['🇬🇧', 'Big Ben is not the name of the tower: it is the name of the bell!'], ['🇨🇦', 'Canada has the longest coastline in the world.'], ['🇦🇺', 'The Great Barrier Reef in Australia can be seen from space.'], ['🇸🇬', 'Singapore is a country, an island and a city at the same time.'], ['🇺🇸', 'Hollywood is a district of Los Angeles, California.'], ['🇬🇧', 'London has the oldest underground railway in the world: the Tube (1863).'], ['🇮🇪', 'Halloween comes from an old Irish festival called Samhain.'], ['🇳🇬', 'Nigeria is the African country with the most English speakers.']];
const RT_TWIST = ['She sells seashells by the seashore.', 'Red lorry, yellow lorry.', 'Peter Piper picked a peck of pickled peppers.', 'How much wood would a woodchuck chuck if a woodchuck could chuck wood?', 'I scream, you scream, we all scream for ice cream!', 'Three free throws.', 'Fred fed Ted bread, and Ted fed Fred bread.', 'A big black bug bit a big black bear.', 'Six slippery snails slid slowly seaward.', 'Fresh French fried fish.', 'Which witch is which?', 'Thirty-three thirsty, thundering thoroughbreds.', 'Unique New York, unique New York.', 'Betty bought a bit of butter.'];
const RT_WYR = [['be invisible', 'be able to fly'], ['live in London', 'live in New York'], ['speak every language', 'play every instrument'], ['have a cat', 'have a dog'], ['eat pizza every day', 'never eat pizza again'], ['travel to the past', 'travel to the future'], ['be a famous singer', 'be a famous actor'], ['live by the sea', 'live in the mountains'], ['have no phone for a week', 'have no TV for a month'], ['meet your favourite singer', 'meet your favourite sportsperson'], ['be very rich', 'be very famous'], ['read minds', 'see the future'], ['visit Australia', 'visit Canada'], ['always be too hot', 'always be too cold'], ['have homework every day', 'have a test every week'], ['be a teacher', 'be a student forever']];
const RT_WORDS = [['brave', 'courageux', 'She was brave and helped the little boy.'], ['to share', 'partager', 'I share my sandwich with my friend.'], ['awesome', 'génial', 'This film is awesome!'], ['to wonder', 'se demander', 'I wonder what the weather will be like tomorrow.'], ['proud', 'fier', 'My parents are proud of me.'], ['a challenge', 'un défi', 'Learning English is a fun challenge.'], ['to look forward to', 'avoir hâte de', 'I look forward to the holidays.'], ['actually', 'en fait', 'Actually, I prefer tea.']];
const RT_PLUS = {wyr: ['🤔', 'Would you rather…?'], word: ['💬', 'Word of the day'], fact: ['🌍', 'Did you know?'], twist: ['👅', 'Tongue twister'], guess: ['🕵️', 'Guess the country']};
/* Guess the country : [code, nom, continent, capitale] */
const RT_GUESS = [['GB', 'the United Kingdom', 'Europe', 'London'], ['IE', 'Ireland', 'Europe', 'Dublin'], ['US', 'the USA', 'North America', 'Washington, D.C.'], ['CA', 'Canada', 'North America', 'Ottawa'], ['AU', 'Australia', 'Oceania', 'Canberra'], ['NZ', 'New Zealand', 'Oceania', 'Wellington'], ['IN', 'India', 'Asia', 'New Delhi'], ['ZA', 'South Africa', 'Africa', 'Pretoria'], ['JM', 'Jamaica', 'North America (the Caribbean)', 'Kingston'], ['NG', 'Nigeria', 'Africa', 'Abuja'], ['KE', 'Kenya', 'Africa', 'Nairobi'], ['GH', 'Ghana', 'Africa', 'Accra'], ['FR', 'France', 'Europe', 'Paris'], ['ES', 'Spain', 'Europe', 'Madrid'], ['IT', 'Italy', 'Europe', 'Rome'], ['DE', 'Germany', 'Europe', 'Berlin'], ['PT', 'Portugal', 'Europe', 'Lisbon'], ['GR', 'Greece', 'Europe', 'Athens'], ['SE', 'Sweden', 'Europe', 'Stockholm'], ['NO', 'Norway', 'Europe', 'Oslo'], ['BR', 'Brazil', 'South America', 'Brasília'], ['AR', 'Argentina', 'South America', 'Buenos Aires'], ['PE', 'Peru', 'South America', 'Lima'], ['MX', 'Mexico', 'North America', 'Mexico City'], ['JP', 'Japan', 'Asia', 'Tokyo'], ['CN', 'China', 'Asia', 'Beijing'], ['TH', 'Thailand', 'Asia', 'Bangkok'], ['RU', 'Russia', 'Europe and Asia', 'Moscow'], ['EG', 'Egypt', 'Africa', 'Cairo'], ['MA', 'Morocco', 'Africa', 'Rabat']];
const RT_CW = 'BW CM GA GM GH KE LS MW MU MZ NA NG RW SC SL ZA SZ TG UG TZ ZM BD BN IN MY MV PK SG LK AG BS BB BZ CA DM GD GY JM KN LC VC TT CY MT GB AU FJ KI NR NZ PG WS SB TO TV VU'.split(' ');
const RT_GP = {all: ['🌍 Tous les pays', 'le monde entier'], cw: ['👑 Commonwealth', 'les pays membres'], known: ['⭐ Les plus connus', '30 pays, plus facile']};
/* liste des pays selon le réglage : tous, Commonwealth ou les plus connus (la carte doit être chargée pour les deux premiers) */
function rtGuessPool(){
  if (RTO.gp === 'known' || !window.WMAP) return RTO.gp === 'cw' ? RT_GUESS.filter(x => RT_CW.includes(x[0])) : RT_GUESS;
  const M = window.WMAP, nm = {}; RT_GUESS.forEach(x => nm[x[0]] = x[1]);
  return M.C.filter(c => M.I['c-' + c.i] && (RTO.gp !== 'cw' || RT_CW.includes(c.i))).map(c => { const I = M.I['c-' + c.i];
    let ct = (I.ct || []).map(x => x.replace('Insular ', '')).filter(x => x !== 'Eurasia'); ct = [...new Set(ct)];
    let n = nm[c.i] || I.n.replace(/^The /, 'the '); if (/^(Seychelles|Philippines|Netherlands|Maldives|Comoros|Marshall Islands|Solomon Islands|United Arab Emirates|Central African Republic|Dominican Republic|Czech Republic|Republic of|Democratic Republic|Vatican|United States)/.test(n)) n = 'the ' + n;
    return [c.i, n, ct.join(' and ') || '—', (I.cap || [])[0] || '—']; });
}
const rtWM = cb => { if (window.WMAP) return cb(); const sc = document.createElement('script'); sc.src = 'world/world.js?v=6'; sc.onload = cb; document.head.appendChild(sc); };
const RT_GQS = [['🌍', 'Where is it?', ['Is it in Europe?', 'Is it in Africa?', 'Is it in Asia?', 'Is it in America?', 'Is it in Oceania?', 'Is it in the north / the south?', 'Is it near France?']],
  ['🏝️', 'What is it like?', ['Is it an island?', 'Is it near the sea?', 'Is it a big country?', 'Is it bigger than France?', 'Is it hot there?', 'Are there mountains / deserts?']],
  ['🗣️', 'People and culture', ['Do people speak English there?', 'Do they speak Spanish / French?', 'Is it in the Commonwealth?', 'Do they drive on the left?', 'Is it famous for its food / sport?']],
  ['🏳️', 'The flag', ['Is there red / blue / green on the flag?', 'Is there a star on the flag?', 'Is there a cross on the flag?']],
  ['🎯', 'Your guess', ['Does its name start with…?', 'Is it…?']]];
const KRT = 'teb-rt', KRJ = 'teb-rituels';
let RTO = null, RTS = null;
const rtOpt = () => { if (!RTO) { RTO = {cls: '', sq: '', mode: 'one', ses: [], src: [], n: 3, ch: 'hide', gp: 'all', plus: 'wyr', date: true, dur: 5}; try { Object.assign(RTO, JSON.parse(store.get(KRT) || '{}')); } catch(e) {} if (RTO.plus === 'auto') RTO.plus = 'wyr'; } return RTO; };
const rtSave = () => store.set(KRT, JSON.stringify({gp: RTO.gp, ch: RTO.ch, cls: RTO.cls, sq: RTO.sq, mode: RTO.mode, ses: RTO.ses, src: RTO.src, n: RTO.n, plus: RTO.plus, date: RTO.date, dur: RTO.dur}));
const rtJ = () => { try { return JSON.parse(store.get(KRJ) || '[]'); } catch(e) { return []; } };
const rtSrcOK = (s, cls) => !cls || !s.cl || s.cl === cls;
function rtWords(cls){
  const out = [];
  (B.vocab || []).filter(v => !cls || v.classe === cls).forEach(v => v.themes.forEach(t => t.mots.forEach(m => { if (m[0] && m[1]) out.push([m[0], m[1], m[2] || '']); })));
  PACKS.filter(P => !cls || P.classe === cls).forEach(P => (P.vocab || []).forEach(m => { if (m[0] && m[1]) out.push([m[0], m[1], m[2] || '']); }));
  return out.length ? out : RT_WORDS;
}
function rtPlusItem(type, cls){
  if (type === 'word') return pick(rtWords(cls));
  if (type === 'fact') return pick(RT_FACTS);
  if (type === 'twist') return pick(RT_TWIST);
  if (type === 'guess') return pick(rtGuessPool());
  if (type === 'wyr') return pick(RT_WYR);
  return null;
}
const rtPlusType = () => RTO.plus === 'auto' || !RTO.plus ? 'wyr' : RTO.plus;
const rtAnsTxt = q => q.k === 'mcq' ? q.c[q.a] : q.k === 'tf' ? (q.a ? 'True' : 'False') : q.ans || '';
function rtDraw(all, n, keep){ const pl = pool(all), out = (keep || []).slice(); let guard = 0; while (out.length < n && guard++ < 60) { const q = take(pl, Math.random() < .5 ? 1 : 2); if (!q) break; if (!out.some(x => x.q === q.q)) out.push(q); } return out; }
/* séquences et séances du site, pour le warm-up */
function rtSeqs(){
  const out = [];
  B.classes.forEach(c => c.axes.forEach((ax, ai) => (ax.sequences || []).forEach((sq, qi) => out.push({k: c.id + '|' + ai + '|' + qi, c, ai, qi, sq, ses: sq.seances || []}))));
  return out;
}
function rtSeQs(id){
  const out = LESSON_EB.filter(q => (q.se || []).includes(id)).filter(q => q.k !== 'speak');
  ((window.QUEST || {}).worlds || []).forEach(w => w.quests.filter(q => q.seance === id).forEach(q => out.push(...questQs({quests: [q]}))));
  const seen = new Set(); return out.filter(q => !seen.has(q.q) && seen.add(q.q));
}
const rtSeName = s => s.titre.split(':')[0].trim();
function rtPools(){
  const S = sources().filter(s => RTO.src.includes(s.id));
  return [...RTO.ses.flatMap(rtSeQs), ...S.flatMap(s => { try { return s.get(); } catch(e) { return []; } })].filter(q => q.k !== 'speak');
}
const rtSubject = () => { const SQ = rtSeqs(), names = []; SQ.forEach(x => x.ses.forEach(s => { if (RTO.ses.includes(s.id)) names.push(x.sq.titre + ' · ' + rtSeName(s)); }));
  return [...names, ...sources().filter(s => RTO.src.includes(s.id)).map(s => s.pack ? s.pack.titre + ' · ' + s.l : s.l)].join(' + '); };
function rtSetup(){
  rtOpt(); renderNav('jeux');
  RTO.ses = RTO.ses || []; RTO.mode = RTO.mode || 'one';
  const SQ = rtSeqs(), CL = B.classes.filter(c => SQ.some(x => x.c === c)), J = rtJ();
  if (!CL.some(c => c.id === RTO.cls)) { const w = CL.find(c => SQ.some(x => x.c === c && x.ses.some(se => rtSeQs(se.id).length))); RTO.cls = w ? w.id : CL.length ? CL[0].id : ''; }
  const SQc = SQ.filter(x => x.c.id === RTO.cls);
  if (!SQc.some(x => x.k === RTO.sq)) { const w = SQc.find(x => x.ses.some(se => rtSeQs(se.id).length)); RTO.sq = w ? w.k : SQc.length ? SQc[0].k : ''; }
  const X = SQc.find(x => x.k === RTO.sq);
  const G = sources().filter(s => (!s.cl || s.cl === RTO.cls) && s.n && !s.cats.includes('oral') && !s.cats.includes('seq'));
  if (RTO.mode === 'one') { RTO.src = []; RTO.ses = RTO.ses.filter(id => X && X.ses.some(s => s.id === id)).slice(0, 1); if (!RTO.ses.length && X) { const w = X.ses.find(s => rtSeQs(s.id).length); if (w) RTO.ses = [w.id]; } }
  else RTO.src = RTO.src.filter(id => G.some(s => s.id === id));
  const all = rtPools(), key = RTO.ses.join(',') + '|' + RTO.src.join(',') + '|' + RTO.n;
  if (!RTS || RTS.key !== key) RTS = {key, qs: rtDraw(all, RTO.n)};
  if (rtPlusType() === 'guess' && RTO.gp !== 'known' && !window.WMAP) rtWM(() => { if (RTS && RTS.plusT === 'guess') { RTS.plus = rtPlusItem('guess'); if (location.hash === '#jeux-rituel') { const y = scrollY; rtSetup(); scrollTo(0, y); } } });
  if (!RTS.plus || RTS.plusT !== rtPlusType()) { RTS.plusT = rtPlusType(); RTS.plus = rtPlusItem(RTS.plusT, RTO.cls); }
  const plusTxt = () => { const t = RTS.plusT, x = RTS.plus; if (!x) return '<span class="soft">Pas de petit plus.</span>';
    return `<span><b>${RT_PLUS[t][0]} ${RT_PLUS[t][1]}</b> · ${t === 'word' ? `${esc(x[0])} = ${esc(x[1])}` : t === 'fact' ? `${x[0]} ${esc(x[1])}` : t === 'twist' ? esc(x) : t === 'guess' ? `pays secret : <img src="world/flags/${x[0].toLowerCase()}.svg" alt="" style="height:1em;vertical-align:-2px;border-radius:2px"> <b>${esc(x[1])}</b> <small class="soft">(${esc(x[2])} · ${esc(x[3])})</small>` : `${esc(x[0])} or ${esc(x[1])}?`}</span>`; };
  const seg = (k, list) => `<div class="cgseg" data-rt="${k}">${list.map(([v, a, b]) => `<button type="button" data-v="${v}" class="${String(RTO[k]) === String(v) ? 'on' : ''}"><span>${a}</span>${b ? `<small>${b}</small>` : ''}</button>`).join('')}</div>`;
  const nSel = RTO.ses.length + RTO.src.length;
  $('#app').innerHTML = `<div class="cg">
    <div class="crumbs"><a href="#prof">Espace prof</a> › Warm-up</div>
    <div class="cghero rthero"><div class="deco" aria-hidden="true"><span>🔔</span><span>☀️</span><span>💬</span></div>
      <h1>Warm-up</h1><p>Le rituel de début de cours : 5 minutes à projeter, toujours le même cadre (date et météo, réactivation, petit plus), un contenu qui change.</p>
      <div class="cgsteps"><a href="#jeux-rituel-journal" style="text-decoration:none"><button type="button"><i>📓</i>Warm-up log : mon journal (${J.length})</button></a></div></div>
    <section class="cgstep"><h2><span class="cgnum">1</span>La classe</h2>
      <div class="rtlist" id="rtCls">${CL.map(c => `<button type="button" data-c="${esc(c.id)}" class="${RTO.cls === c.id ? 'on' : ''}" style="--c:${esc(c.couleur)}">${esc(c.nom)}<small>${esc(c.sousTitre || '')}</small></button>`).join('')}</div></section>
    <section class="cgstep"><h2><span class="cgnum">2</span>La séquence</h2>
      <div class="rtsqs">${SQc.map(x => `<button type="button" class="rtsq ${x.k === RTO.sq ? 'on' : ''}" data-sq="${esc(x.k)}" style="--c:${esc(x.sq.couleur || x.c.couleur)}">${x.sq.photo ? `<img src="${esc(x.sq.photo)}" alt="" loading="lazy">` : '<span class="ph"></span>'}<span><b>${esc(x.sq.titre)}</b><small>Axe ${x.ai + 1} · ${x.ses.length} séance${x.ses.length > 1 ? 's' : ''}</small></span></button>`).join('')}</div></section>
    <section class="cgstep"><h2><span class="cgnum">3</span>Ce qu'on réactive</h2>
      <div class="rtrow">${seg('mode', [['one', '🎯 Une séance', 'la dernière vue, par exemple'], ['mix', '🔀 Mix', 'plusieurs séances, + révisions']])}</div>
      <div class="rtses">${X ? X.ses.map(s => { const n = rtSeQs(s.id).length, on = RTO.ses.includes(s.id);
        return `<button type="button" class="rtse ${on ? 'on' : ''}" data-se="${esc(s.id)}" ${n ? '' : 'disabled'}><i>${RTO.mode === 'mix' ? (on ? '☑' : '☐') : (on ? '◉' : '○')}</i><span><b>${esc(s.titre)}</b><small>${n ? n + ' questions' : 'pas encore de questions pour cette séance'}</small></span></button>`; }).join('') : '<p class="soft">Pas de séquence pour cette classe.</p>'}</div>
      ${RTO.mode === 'mix' && X ? `<div class="gxbtns" style="margin:6px 0 0"><button type="button" id="rtAllSe">☑ Toutes les séances de la séquence</button></div>
        <details class="rtgen" ${RTO.src.length ? 'open' : ''}><summary>➕ Ajouter des révisions générales <small class="soft">(grammaire, verbes irréguliers, vocabulaire, culture…)</small></summary>
        ${CATS.filter(c => G.some(s => s.cats[0] === c.id)).map(c => `<div class="rtcat">${c.e} ${esc(c.t)}</div><div class="rtlist">${G.filter(s => s.cats[0] === c.id).map(s => `<button type="button" data-s="${esc(s.id)}" class="${RTO.src.includes(s.id) ? 'on' : ''}">${s.e} ${esc(s.l)}<small>${esc(s.sub || '')} · ${s.n} questions</small></button>`).join('')}</div>`).join('')}</details>` : ''}</section>
    <section class="cgstep"><h2><span class="cgnum">4</span>Les questions</h2><p class="sub">Elles ne s'affichent que pour toi ici. Change celles qui ne te plaisent pas avant de lancer.</p>
      <div class="rtrow"><span>Nombre de questions</span>${seg('n', [[2, '2'], [3, '3'], [5, '5']])}<button type="button" id="rtRe" ${nSel ? '' : 'disabled'}>🔀 Tirer d'autres questions</button></div>
      <div class="rtrow"><span>Choix de réponses (QCM)</span>${seg('ch', [['hide', '🙈 Cachés', 'les élèves répondent seuls'], ['show', '👀 Affichés', 'plus facile']])}</div>
      <p class="sub" style="margin:-4px 0 10px">${RTO.ch === 'show' ? 'Les choix s\'affichent directement à l\'écran.' : 'Les choix restent cachés : un bouton « 💡 Show the choices » permet de les montrer en cas de blocage.'}</p>
      <div class="rtqs" id="rtQs">${!nSel ? '<p class="soft">Choisis d\'abord une séance à l\'étape 3.</p>' : RTS.qs.map((q, i) => `<div class="rtq" style="--k:${KIND[q.k][1]}"><span class="k">${esc(KIND[q.k][0])}</span><span class="t">${esc(q.q)}${q.k === 'mcq' ? ` <small class="soft">(${q.c.map(esc).join(' / ')})</small>` : ''}${q.k === 'order' ? ` <small class="soft">(${q.words.map(esc).join(' / ')})</small>` : ''}</span><span class="bt"><button type="button" data-sw="${i}" title="Une autre question">🔄</button><button type="button" data-rm="${i}" title="Retirer">✕</button></span><span class="a">✅ ${esc(rtAnsTxt(q))}</span></div>`).join('') || '<p class="soft">Pas de question disponible.</p>'}</div></section>
    <section class="cgstep"><h2><span class="cgnum">5</span>Le petit plus</h2>
      ${seg('plus', [['wyr', '🤔 Would you rather'], ['word', '💬 Word of the day'], ['fact', '🌍 Did you know?'], ['twist', '👅 Tongue twister'], ['guess', '🕵️ Guess the country'], ['none', 'Aucun']])}
      ${RTS.plusT === 'guess' ? `<div class="rtrow" style="margin-top:10px"><span>Pays possibles</span>${seg('gp', Object.entries(RT_GP).map(([k, v]) => [k, v[0], v[1]]))}</div>` : ''}
      <div class="rtplus">${plusTxt()}${RTS.plus ? '<button type="button" id="rtPl">🔄 Un autre</button>' : ''}</div></section>
    <section class="cgstep"><h2><span class="cgnum">6</span>C'est parti</h2>
      <div class="rtrow"><label><input type="checkbox" id="rtDate" ${RTO.date ? 'checked' : ''}> 📅 Date et météo au début</label><span>Durée visée</span>${seg('dur', [[3, '3 min'], [5, '5 min'], [8, '8 min']])}</div>
      <div class="rtgo"><button type="button" class="cgplay" id="rtGo">▶ Lancer le warm-up</button><span class="soft">Astuce : passe en plein écran avec le bouton ⛶ en haut.</span></div></section></div>`;
  const redraw = () => { const y = scrollY; rtSetup(); scrollTo(0, y); };
  $('#app').querySelectorAll('#rtCls [data-c]').forEach(b => b.addEventListener('click', () => { RTO.cls = b.dataset.c; RTO.sq = ''; RTO.ses = []; RTO.src = []; RTS = null; rtSave(); redraw(); }));
  $('#app').querySelectorAll('[data-sq]').forEach(b => b.addEventListener('click', () => { RTO.sq = b.dataset.sq; RTO.ses = []; RTS = null; rtSave(); redraw(); }));
  $('#app').querySelectorAll('[data-se]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.se;
    RTO.ses = RTO.mode === 'one' ? [id] : RTO.ses.includes(id) ? RTO.ses.filter(x => x !== id) : [...RTO.ses, id]; rtSave(); redraw(); }));
  if ($('#rtAllSe')) $('#rtAllSe').addEventListener('click', () => { RTO.ses = X.ses.filter(s => rtSeQs(s.id).length).map(s => s.id); rtSave(); redraw(); });
  $('#app').querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.s; RTO.src = RTO.src.includes(id) ? RTO.src.filter(x => x !== id) : [...RTO.src, id]; rtSave(); redraw(); }));
  $('#app').querySelectorAll('[data-rt] button').forEach(b => b.addEventListener('click', () => { const k = b.closest('[data-rt]').dataset.rt; RTO[k] = ['plus', 'mode', 'ch', 'gp'].includes(k) ? b.dataset.v : +b.dataset.v; if (k === 'plus' || k === 'gp') RTS.plus = null; rtSave(); redraw(); }));
  $('#rtRe').addEventListener('click', () => { RTS.qs = rtDraw(all, RTO.n); redraw(); });
  $('#app').querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.sw, others = all.filter(q => !RTS.qs.some(x => x.q === q.q)); if (others.length) RTS.qs[i] = rtDraw(others, 1)[0] || RTS.qs[i]; redraw(); }));
  $('#app').querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { RTS.qs.splice(+b.dataset.rm, 1); redraw(); }));
  if ($('#rtPl')) $('#rtPl').addEventListener('click', () => { RTS.plus = rtPlusItem(RTS.plusT, RTO.cls); redraw(); });
  $('#rtDate').addEventListener('change', e => { RTO.date = e.target.checked; rtSave(); });
  $('#rtGo').addEventListener('click', () => rtRun());
}
/* Guess the country : carte en fond, les élèves posent des questions fermées, le prof donne des indices */
function rtGuess(box, x, wire){
  const [code, name, cont, cap] = x, fl = 'world/flags/' + code.toLowerCase() + '.svg';
  box.innerHTML = `<div class="rtgc"><svg class="rtgm" id="rtGm" viewBox="0 0 1000 444" preserveAspectRatio="xMidYMid slice"></svg>
    <div class="rtgp"><div class="kick">🕵️ Guess the country</div><h2>I'm thinking of a country…</h2>
      <p class="help">Ask <b>yes / no</b> questions. Start general, then be more precise!</p>
      <ol class="rtgq">${RT_GQS.map(([e, t, qs]) => `<li><b>${e} ${esc(t)}</b><span>${qs.map(esc).join('</span><span>')}</span></li>`).join('')}</ol>
</div>
    <div class="rtgh" id="rtGh"></div>
    <div class="rtgb"><div class="rtgt"><button type="button" id="rtGy">✓ Yes</button><button type="button" id="rtGn">✗ No</button><span id="rtGc">0 questions</span></div>
      <div class="gxbtns"><span class="lb">Hints:</span><button type="button" id="rtGz">🔎 The area</button><button type="button" id="rtGf">🏳️ The flag</button><button type="button" id="rtGk">🏛️ The capital</button><button type="button" id="rtGr">✅ Reveal</button><button type="button" class="go" data-p id="rtN">Next ➡</button></div></div></div>`;
  let nq = 0, tl = '';
  const hint = h => $('#rtGh').insertAdjacentHTML('beforeend', `<div>${h}</div>`);
  const cnt = ok => { nq++; tl += ok ? '✓' : '✗'; $('#rtGc').innerHTML = `${nq} question${nq > 1 ? 's' : ''} <b>${tl.slice(-12)}</b>`; };
  $('#rtGy').addEventListener('click', () => cnt(true)); $('#rtGn').addEventListener('click', () => cnt(false));
  const svg = $('#rtGm'), NS = 'http://www.w3.org/2000/svg';
  let vb = [0, 0, 1000, 444], tgt = null, raf = 0;
  const setVB = v => { vb = v; svg.setAttribute('viewBox', v.map(n => n.toFixed(1)).join(' ')); };
  const anim = to => { cancelAnimationFrame(raf); const fr = vb.slice(), t0 = performance.now();
    const st = t => { const k = Math.min(1, (t - t0) / 900), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; setVB(fr.map((a, i) => a + (to[i] - a) * e)); if (k < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
  const fit = (cx, cy, w) => { w = Math.min(1000, w); const h = w * 444 / 1000, sh = innerWidth > 700 ? w * .17 : 0; return [cx - w / 2 - sh, cy - h / 2, w, h]; };
  const draw = () => { const M = window.WMAP; if (!M || !svg.isConnected) return;
    let h = `<path d="${M.sphere}" class="sph"/>`; M.C.forEach(c => { h += `<path d="${c.d}" class="${c.i === code ? 'tg' : ''}"/>`; }); svg.innerHTML = h;
    tgt = svg.querySelector('.tg'); };
  if (window.WMAP) draw(); else { const sc = document.createElement('script'); sc.src = 'world/world.js?v=6'; sc.onload = draw; document.head.appendChild(sc); }
  $('#rtGz').addEventListener('click', () => { if (!tgt) return; const b = tgt.getBBox(), w = Math.max(b.width * 4, 240), cx = b.x + b.width / 2 + (Math.random() - .5) * w * .3, cy = b.y + b.height / 2 + (Math.random() - .5) * w * .15;
    const old = svg.querySelector('.zn'); if (old) old.remove();
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('class', 'zn'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', w * .3); svg.appendChild(c);
    anim(fit(cx, cy, w * 1.5)); hint(`🌍 It's in <b>${esc(cont)}</b>.`); $('#rtGz').remove(); });
  $('#rtGf').addEventListener('click', () => { hint(`<img src="${fl}" alt="flag" class="rtgfl">`); $('#rtGf').remove(); });
  $('#rtGk').addEventListener('click', () => { hint(`🏛️ The capital city is <b>${esc(cap)}</b>.`); $('#rtGk').remove(); });
  $('#rtGr').addEventListener('click', () => { if (tgt) { tgt.classList.add('on'); const z = svg.querySelector('.zn'); if (z) z.remove(); const b = tgt.getBBox();
      if (b.width < 8 && b.height < 8) { const m = document.createElementNS(NS, 'circle'); m.setAttribute('class', 'mk'); m.setAttribute('cx', b.x + b.width / 2); m.setAttribute('cy', b.y + b.height / 2); m.setAttribute('r', 5); svg.appendChild(m); } anim(fit(b.x + b.width / 2, b.y + b.height / 2, Math.max(300, Math.max(b.width, b.height * 2.25) * 2.2 + 30))); }
    $('#rtGh').innerHTML = `<div class="rtgrv"><img src="${fl}" alt="" class="rtgfl"><span>It's <b>${esc(name)}</b>!<small>${nq ? `Found in ${nq} question${nq > 1 ? 's' : ''}` : ''}</small></span></div>`;
    ['rtGz', 'rtGf', 'rtGk', 'rtGr'].forEach(i => { if ($('#' + i)) $('#' + i).remove(); }); $('.rtgb .lb').remove(); if (SFX) SFX('gong'); });
  return wire();
}
let rtTick = 0;
function rtRun(){
  const steps = [...(RTO.date ? ['date'] : []), ...RTS.qs.map((q, i) => 'q' + i), ...(RTS.plus ? ['plus'] : []), 'end'];
  const R = {t0: Date.now(), i: 0, right: 0, asked: 0, wx: []}, target = RTO.dur * 60;
  renderNav('jeux');
  $('#app').innerHTML = `<section class="gx rt" id="gx"><div class="gxtop"><span style="font-size:24px">🔔</span><span class="ttl">Warm-up</span><div class="rtdots" id="rtDots"></div><span class="sp"></span>
    <div class="rtclock" id="rtClk"><span id="rtT">0:00</span><span class="bar"><i id="rtBar"></i></span><span style="opacity:.7">${RTO.dur}:00</span></div>
    <button type="button" id="rtFull">⛶ Plein écran</button><button type="button" id="rtQuit" title="Retour">✕</button></div><div class="rtbody" id="rtB"></div></section>`;
  const fmtT = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  clearInterval(rtTick); rtTick = setInterval(() => { const el = $('#rtT'); if (!el) { clearInterval(rtTick); return; } const s = Math.round((Date.now() - R.t0) / 1000); el.textContent = fmtT(s); $('#rtBar').style.width = Math.min(100, s / target * 100) + '%'; $('#rtClk').classList.toggle('over', s > target); }, 500);
  $('#rtFull').addEventListener('click', () => toggleFull($('#gx')));
  $('#rtQuit').addEventListener('click', () => { clearInterval(rtTick); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); rtSetup(); });
  const next = () => { R.i++; show(); };
  const nextBtn = (label = 'Next ➡') => `<div class="gxbtns"><button type="button" class="go" data-p id="rtN">${label}</button></div>`;
  const wire = () => { const b = $('#rtN'); if (b) b.addEventListener('click', next); };
  function show(){
    const st = steps[R.i], box = $('#rtB'); if (!box) return;
    $('#rtDots').innerHTML = steps.map((s, k) => `<i class="${k < R.i ? 'ok' : k === R.i ? 'on' : ''}"></i>`).join('');
    if (st === 'date') {
      const d = new Date(), n = d.getDate(), small = /^(6|5)e/.test(RTO.cls);
      box.innerHTML = `<div class="rtbig"><div class="rtcal"><b>${RT_MONTHS[d.getMonth()].slice(0, 3)}</b><span>?</span></div><h2>What's the date today?</h2>
        <div class="rev" id="rtDt" hidden>It's ${RT_DAYS[d.getDay()]} ${n}<sup>${rtSfx(n)}</sup> ${RT_MONTHS[d.getMonth()]}.</div><p class="help" id="rtDh" hidden>🗣️ We say: <i>“${RT_DAYS[d.getDay()]} the ${RT_ORD[n]} of ${RT_MONTHS[d.getMonth()]}”</i></p>
        ${small ? `<p class="help">Today is … · <b>${RT_DAYS.slice(1).concat(RT_DAYS[0]).join(' · ')}</b></p>` : ''}
        <div class="gxbtns" style="justify-content:center"><button type="button" id="rtDs">👀 Show the date</button></div>
        <h2 style="margin-top:22px">What's the weather like?</h2><div class="rtw">${RT_WEATHER.map(([e, w], k) => `<button type="button" data-w="${k}"><span>${e}</span> ${w}</button>`).join('')}</div><div class="rtsay" id="rtSay"></div>${nextBtn()}</div>`;
      $('#rtDs').addEventListener('click', () => { box.querySelector('.rtcal span').textContent = n; $('#rtDt').hidden = false; $('#rtDh').hidden = false; $('#rtDs').remove(); });
      box.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { b.classList.toggle('on'); const W = [...box.querySelectorAll('[data-w].on')].map(x => RT_WEATHER[+x.dataset.w][1]);
        $('#rtSay').textContent = W.length ? 'It\'s ' + (W.length > 1 ? W.slice(0, -1).join(', ') + ' and ' + W[W.length - 1] : W[0]) + '.' : ''; R.wx = W; }));
      return wire();
    }
    if (st[0] === 'q' && st !== 'end') {
      const qi = +st.slice(1); box.innerHTML = `<div class="rtqw"><div class="kick" style="color:#1d6f8f;font:800 14px Outfit,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px">🔁 Remember last lesson? · ${qi + 1} / ${RTS.qs.length}</div><div class="gxov" id="rtOv"></div></div>`;
      const all = rtPools();
      const ask = (q, show) => { const hide = q.k === 'mcq' && RTO.ch !== 'show' && !show;
        askCard($('#rtOv'), {q: hide ? Object.assign({}, q, {k: 'open', ans: q.c[q.a]}) : q, onJudge: ok => { R.asked++; if (ok) R.right++; const bb = $('#gxBtns'); if (bb) { bb.insertAdjacentHTML('beforeend', '<button type="button" class="go" data-p id="rtN">Next ➡</button>'); wire(); } },
        onSkip: () => { const o = all.filter(x => !RTS.qs.some(y => y.q === x.q)); const nq = rtDraw(o, 1)[0]; if (nq) { RTS.qs[qi] = nq; ask(nq); } else next(); }});
        if (hide && $('#gxShow')) { $('#gxShow').insertAdjacentHTML('afterend', '<button type="button" id="rtCh">💡 Show the choices</button>'); $('#rtCh').addEventListener('click', () => ask(q, true)); } };
      return ask(RTS.qs[qi]);
    }
    if (st === 'plus' && RTS.plusT === 'guess') return rtGuess(box, RTS.plus, wire);
    if (st === 'plus') {
      const t = RTS.plusT, x = RTS.plus, [em, ttl] = RT_PLUS[t];
      box.innerHTML = `<div class="rtbig"><div class="kick">${ttl}</div><div class="em">${t === 'fact' ? x[0] : em}</div>
        ${t === 'word' ? `<h2>${esc(x[0])}</h2>${x[2] ? `<p class="help">“${esc(x[2])}”</p>` : ''}<div class="rev" id="rtRv" hidden>= ${esc(x[1])}</div><p class="help">Can you use it in a sentence?</p>` : ''}
        ${t === 'fact' ? `<h2 style="font-size:clamp(26px,3.2vw,44px);line-height:1.2">${esc(x[1])}</h2><p class="help">Did you know that? What else do you know about this country?</p>` : ''}
        ${t === 'twist' ? `<h2 style="font-size:clamp(28px,3.6vw,50px);line-height:1.2">${esc(x)}</h2><p class="help">Say it three times, faster and faster!</p>` : ''}
        ${t === 'wyr' ? `<h2 style="font-size:clamp(28px,3.4vw,48px);line-height:1.2">Would you rather <span style="color:#2a9d8f">${esc(x[0])}</span> or <span style="color:#e63946">${esc(x[1])}</span>?</h2><p class="help">🗣️ <i>I'd rather … because …</i></p>` : ''}
        <div class="gxbtns" style="justify-content:center">${t === 'word' ? '<button type="button" id="rtRvB">👀 Show the meaning</button>' : ''}<button type="button" class="go" data-p id="rtN">Next ➡</button></div></div>`;
      if ($('#rtRvB')) $('#rtRvB').addEventListener('click', () => { $('#rtRv').hidden = false; $('#rtRvB').remove(); });
      return wire();
    }
    /* fin : message aux élèves + journal (pour le prof) */
    const dur = Math.round((Date.now() - R.t0) / 1000); clearInterval(rtTick);
    box.innerHTML = `<div class="rtbig"><div class="em">🚀</div><h2>Well done! Let's start the lesson.</h2>${R.asked ? `<p class="help">${R.right} / ${R.asked} good answers · ${fmtT(dur)}</p>` : `<p class="help">${fmtT(dur)}</p>`}
      <details class="rtj"><summary style="cursor:pointer;font-weight:800">📓 Noter ce rituel dans mon journal</summary>
        <div><b>Participation</b><div class="rtw" id="rtP">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-v="${k}">${'⭐'.repeat(k)}</button>`).join('')}</div></div>
        <div><b>Climat au début</b><div class="rtw" id="rtC">${[['😴', 'endormie'], ['🙂', 'calme'], ['😬', 'agitée']].map(([e, c]) => `<button type="button" data-v="${c}">${e} ${c}</button>`).join('')}</div></div>
        <div><b>Remarque</b> <small class="soft">(sans nom d'élève)</small><textarea id="rtNt" rows="2"></textarea></div>
        <div class="gxbtns"><button type="button" class="go" id="rtJs">💾 Enregistrer</button><span id="rtJm"></span></div></details>
      <div class="gxbtns" style="justify-content:center"><button type="button" id="rtAgain">🔁 Retour aux réglages</button></div></div>`;
    const one = id => { box.querySelectorAll('#' + id + ' button').forEach(b => b.addEventListener('click', () => { box.querySelectorAll('#' + id + ' button').forEach(x => x.classList.toggle('on', x === b)); })); };
    one('rtP'); one('rtC');
    $('#rtJs').addEventListener('click', () => { const g = id => (box.querySelector('#' + id + ' button.on') || {}).dataset;
      const J = rtJ(); J.push({d: R.t0, cls: RTO.cls || 'toutes', suj: rtSubject(), nq: R.asked, ok: R.right, dur, plus: RTS.plus ? RT_PLUS[RTS.plusT][1] : '', date: RTO.date ? 1 : 0,
        part: g('rtP') ? +g('rtP').v : null, clim: g('rtC') ? g('rtC').v : '', note: $('#rtNt').value.trim().slice(0, 500)});
      store.set(KRJ, JSON.stringify(J)); $('#rtJm').textContent = '✅ Enregistré dans le journal.'; $('#rtJs').disabled = true; });
    $('#rtAgain').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); RTS = null; rtSetup(); });
  }
  show();
}
function rtJournal(){
  renderNav('jeux');
  const J = rtJ().sort((a, b) => b.d - a.d), avg = a => a.length ? (a.reduce((s, x) => s + x, 0) / a.length) : null, f1 = v => v == null ? '–' : v.toFixed(1).replace('.', ',');
  const cls = [...new Set(J.map(e => e.cls))];
  const mmss = s => Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0');
  $('#app').innerHTML = `<div class="cg"><div class="crumbs"><a href="#prof">Espace prof</a> › <a href="#jeux-rituel">Warm-up</a> › Journal</div>
    <h1 class="pagehead"><small>Warm-up · mon journal</small>Warm-up log</h1>
    <p class="lead">Chaque rituel noté à la fin apparaît ici. Pratique pour ton mémoire : durée réelle, participation, climat de classe, sujets travaillés.</p>
    ${J.length ? `<div class="tools">${cls.map(c => { const E = J.filter(e => e.cls === c), P = E.map(e => e.part).filter(x => x), Q = E.filter(e => e.nq);
        return `<div class="tool"><b>${esc(c)}</b><span>${E.length} rituel${E.length > 1 ? 's' : ''} · durée moyenne ${mmss(Math.round(avg(E.map(e => e.dur))))}<br>participation moyenne ${f1(avg(P))} / 5${Q.length ? ` · réussite ${Math.round(avg(Q.map(e => e.ok / e.nq * 100)))} %` : ''}</span></div>`; }).join('')}</div>
      <div class="sutab" style="margin-top:18px;overflow:auto"><table class="ouvt rtjt"><thead><tr><th>Date</th><th>Classe</th><th>Sujet</th><th>Réponses</th><th>Durée</th><th>Petit plus</th><th>Participation</th><th>Climat</th><th>Remarque</th><th></th></tr></thead><tbody>
      ${J.map(e => `<tr><td>${new Date(e.d).toLocaleDateString('fr-FR', {weekday: 'short', day: 'numeric', month: 'short'})} ${new Date(e.d).toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})}</td><td>${esc(e.cls)}</td><td class="nt">${esc(e.suj || '–')}</td><td>${e.nq ? e.ok + ' / ' + e.nq : '–'}</td><td>${mmss(e.dur)}</td><td>${esc(e.plus || '–')}</td><td>${e.part ? '⭐'.repeat(e.part) : '–'}</td><td>${esc(e.clim || '–')}</td><td class="nt">${esc(e.note || '')}</td><td><button type="button" class="sm" data-del="${e.d}" title="Supprimer">✕</button></td></tr>`).join('')}</tbody></table></div>
      <p class="sufoot"><button type="button" id="rjCsv">⬇ Exporter (tableur)</button><button type="button" class="danger" id="rjClr">Tout effacer</button></p>` : '<p class="soft">Aucun rituel noté pour l\'instant. À la fin d\'un rituel, ouvre « 📓 Noter ce rituel dans mon journal ».</p>'}
    <p class="soft">🔒 Ce journal est enregistré <b>uniquement sur cet ordinateur</b>, sans aucun nom d'élève. Exporte-le de temps en temps pour le garder.</p>
    <p><a href="#jeux-rituel">← Retour au warm-up</a></p></div>`;
  $('#app').querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { if (!confirm('Supprimer ce rituel du journal ?')) return; store.set(KRJ, JSON.stringify(rtJ().filter(e => String(e.d) !== b.dataset.del))); rtJournal(); }));
  const clr = $('#rjClr'); if (clr) clr.addEventListener('click', () => { if (confirm('Effacer tout le journal des rituels de cet ordinateur ?')) { store.set(KRJ, '[]'); rtJournal(); } });
  const csv = $('#rjCsv'); if (csv) csv.addEventListener('click', () => {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const L = [['Date', 'Heure', 'Classe', 'Sujet', 'Bonnes réponses', 'Questions', 'Durée (s)', 'Date et météo', 'Petit plus', 'Participation (1-5)', 'Climat', 'Remarque'].map(q).join(';'),
      ...J.slice().reverse().map(e => [new Date(e.d).toLocaleDateString('fr-FR'), new Date(e.d).toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'}), e.cls, e.suj, e.nq ? e.ok : '', e.nq || '', e.dur, e.date ? 'oui' : 'non', e.plus, e.part || '', e.clim, e.note].map(q).join(';'))];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + L.join('\r\n')], {type: 'text/csv'})); a.download = 'journal-rituels-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
  window.scrollTo(0, 0);
}

/* ================= Clavier & entrée ================= */
addEventListener('keydown', e => {
  if (typeof $ !== 'function') return; const gx = $('#gx'); if (!gx || e.target.closest('input,textarea,select')) return;
  const ov = gx.querySelector('.gxov');
  if (e.key === ' ' || e.key === 'Enter') {
    const b = (ov && !ov.hidden && ov.querySelector('[data-p]')) || (ov && ov.hidden && gx.querySelector('.r6act [data-p]'));
    if (b) { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); b.click(); }
  }
  const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && ov && !ov.hidden) { const b = ov.querySelectorAll('.gxch button:not(:disabled)')[i]; if (b) b.click(); }
});
window.CG = {show(ctx, h){
  ({B, $, esc, store, renderNav, toggleFull, SFX, GQ} = ctx);
  const go = () => h === 'jeux-rituel' ? rtSetup() : h === 'jeux-rituel-journal' ? rtJournal() : h === 'jeux-route66' ? road() : h === 'jeux-show' ? ttView() : h === 'jeux-time' ? timeView() : hub();
  if (!isProf()) gate(go); else go();
}};
})();
