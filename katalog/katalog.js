(()=>{
'use strict'
const script=document.currentScript,base=new URL('.',script.src).href
const host=document.createElement('div')
script.before(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;text-align:left;margin:0;background:#f6f9f4;color:#123e2c;font:16px/1.5 Arial,sans-serif}main{max-width:1180px;margin:auto;padding:28px 4%}header{background:#124932;color:white;border-radius:24px;padding:34px 4% 58px;position:relative;overflow:hidden}small{font-size:12px;letter-spacing:2px;font-weight:bold;color:#d4efa8}h1{font-size:clamp(30px,5vw,52px);letter-spacing:-.045em;margin:8px 0;line-height:1.15}header p{margin:0;color:#e0efde}header>*{position:relative;z-index:1}aside{position:relative;background:white;margin:-30px 3% 26px;padding:14px;box-shadow:0 6px 24px #153d2512;border-radius:18px;display:flex;gap:10px;flex-wrap:wrap}input,select,button,a{font:inherit;color:inherit;border:1px solid #d5e0d4;background:white;border-radius:11px;padding:11px 15px;cursor:pointer;text-decoration:none}input{min-width:0;width:100%;padding-left:44px;cursor:text}label{flex:2 1 270px;position:relative}label svg{position:absolute;top:13px;left:13px}select{flex:1 1 160px;min-width:0}button,a{font-weight:bold;font-size:14px}button:hover,a:hover{background:#dfefcf}nav,section,footer{display:flex;align-items:center;gap:6px;flex-wrap:wrap}nav button{background:transparent;border:0;border-radius:28px}button[aria-pressed=true],a.primary{background:#164f37;color:white}output{margin-left:auto;font-size:14px;color:#516855}section{margin:30px 0 14px;gap:12px}section:after{content:'';height:1px;background:#d7e3d3;flex:1}h2,h3{margin:0;letter-spacing:-.03em}section b{background:#dfefd6;padding:2px 10px;border-radius:15px;font-size:13px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:18px}article{border:1px solid #dce6d9;border-radius:18px;background:white;overflow:hidden;display:flex;flex-direction:column;max-width:540px}figure{margin:0;background:linear-gradient(145deg,#edf5e6,#dfecd7);display:grid;place-items:center;height:146px}figure svg{height:138px;max-width:100%}article>div{padding:18px 21px;display:flex;flex-direction:column;flex:1}h3{font-size:22px}p{color:#516556;margin:6px 0 18px}article button{margin-top:auto;text-align:left;background:none;border:0;border-top:1px solid #e4ebe0;padding:14px 0 0;border-radius:0}article button:hover{background:white;text-decoration:underline}span{float:right;font-size:20px;line-height:1}footer{margin-top:36px;background:#e1f0d7;padding:24px;border-radius:18px;gap:12px}footer strong{margin-right:auto}dialog{border:none;border-radius:20px;padding:26px;width:min(460px,94%);color:inherit}dialog::backdrop{background:#09291ed1}dialog button{float:right}dialog a{display:inline-block;margin:4px 0}a.primary:hover{background:#246646}\n@media(max-width:650px){main{padding:12px}header{padding:26px 18px 54px}aside{margin-bottom:16px;padding:10px}select{flex-basis:100%}nav button{padding:10px 12px}output{width:100%;padding:8px 4px 0}section{margin-top:18px}footer a{width:100%;text-align:center}}\n.price{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#e1f0d7;border-radius:16px;padding:18px 22px;margin-bottom:20px;font-size:15px}.price div{flex:1 1 320px}.price strong{display:block;font-size:19px;margin-bottom:3px}dialog .price{margin:0;padding:16px;gap:6px}.price a{text-align:center}@media(max-width:650px){.price a{width:100%}}figure{height:auto;display:flex;flex-direction:column;align-items:center;background:white;padding:14px 0 0}figure i{display:block;width:min(100%,216px);aspect-ratio:1;background-repeat:no-repeat}figure svg{width:100%;height:216px;display:none}figure.drawing svg{display:block}figure.drawing i{display:none}figure em{font:12px Arial;color:#5a705e;margin-top:6px;visibility:hidden}figure.drawing em{visibility:visible}figcaption{display:flex;padding:3px;border-radius:22px;background:#edf3e9;margin-top:9px}figure button,figure button:hover{float:none;border:0;border-radius:24px;padding:7px 14px;background:transparent;font-size:13px;text-decoration:none}figure button[aria-pressed=true]{background:#164f37;color:white}article>div{padding-top:0}.stock{display:block;margin:0 0 16px;box-shadow:none;padding:0;color:#526455;font-size:13px}.stock b{display:block;color:#226439;font-size:14px;margin-bottom:3px}dialog{width:min(520px,96%)}dialog figure i{width:min(100%,320px)}dialog figure svg{height:auto}dialog[open]{overscroll-behavior:contain}\n.images{width:100%;display:block;padding:0}\nfigure .images svg{display:none;width:100%;height:auto}\nfigure:not(.drawing) .images .view0,figure.drawing .images .view1{display:block}\nfigure small{color:#536b5f;font-size:12px;letter-spacing:0;font-weight:normal;margin:8px 0 15px}\nfieldset{border:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;width:100%;margin:12px 0 0;padding:0 12px}\nfieldset label{font-size:12px;font-weight:bold}\nfieldset select{display:block;width:100%;padding:8px 2px;font-size:14px;color:#153f30;opacity:1}\nfigure img{display:none;width:100%;height:216px;object-fit:contain}\nfigure.drawing img{display:block}\ndialog figure img{height:min(58vh,600px)}\nfigure i{clip-path:inset(1%);background-size:200% 100%;background-image:url(@BASE@real-odrezky.webp)}\narticle{min-width:0}article p{font-size:15px}dialog>button{position:sticky;top:0;z-index:2}\n.svc{padding:18px 20px;display:flex;align-items:center;gap:14px;background:#e8f2de;color:#174731;border-radius:0;margin:0 0 18px}.svc:after{display:none}.svc svg{width:64px;height:64px;background:#fff;border-radius:16px;padding:10px;flex-shrink:0}.svc b{font-size:13px;letter-spacing:.04em}dialog .svc{border-radius:16px;margin-top:14px}dialog h2{padding-right:36px}dialog p{line-height:1.55}.images{display:block;flex:none}article figure .images{padding:0}figure button[aria-pressed=true]:hover{color:white;background:#164f37}figure button:hover{color:#164f37}dialog>button{z-index:5}article>div>button{margin-top:auto}.images{display:none!important}figure.drawing .images,figure.geometry .images{display:block!important}figure.geometry i{display:none}figure .images svg.view0,figure .images svg.view1{display:none}figure.geometry .images svg.view0,figure.drawing .images svg.view1{display:block}figure figcaption button,figure figcaption button:hover{padding:8px 10px;font-size:13px}figure figcaption{max-width:100%;flex-wrap:wrap;justify-content:center}figure i.tile{clip-path:none;max-width:95%}figure small{text-align:center;padding:0 8px}figure:not(.drawing):not(.geometry) fieldset+small{font-size:0}figure:not(.drawing):not(.geometry) fieldset+small:after{content:\"Rozměry si prohlédnete v modelu a výkresu.\";font-size:12px}:host(:not(.ready)) main>aside,:host(:not(.ready)) nav,dialog:not([open]){display:none}summary{cursor:pointer;font-weight:bold}figure i{height:216px}dialog figure i{height:auto;aspect-ratio:1}figure.geometry i,figure.drawing i{display:none!important}figure.geometry .view1,figure.drawing .view0{display:none!important}figure .images:empty{display:none!important}fieldset{min-width:0}fieldset label{min-width:0}dialog{max-height:90vh;overflow:auto}.sizes{display:flex;gap:7px;flex-wrap:wrap}.sizes a{padding:7px 12px}.rowtitle{margin:26px 0 10px;font-size:19px;scroll-margin-top:15px}.board{padding:4px 0 15px}figure.board i.piece{width:100%;height:auto;aspect-ratio:16/9;background-size:contain;background-position:center;filter:drop-shadow(0 6px 4px #542c0d29);clip-path:none}figure.board .images{width:100%}:host(:not(.ready)) .board{padding-bottom:0}@media(min-width:1000px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}aside.measures{display:block}.measures{display:flex;gap:8px;flex:1 1 66%;flex-wrap:wrap}.measures select{flex:1 1 100px}.measures:has([hidden]){display:none}.group,.pager{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.group{background:#e2efd9;padding:14px 18px;font-size:19px;border-radius:12px;margin:26px 0 15px;justify-content:space-between}.group b{color:#275434;font-size:14px;background:white;padding:3px 12px;border-radius:16px}.sizes{margin-top:20px}.pager{justify-content:center;margin:15px 0}.pager button:first-child{background:#174d35;color:white}.pager b{font-size:14px}figure.board .timber{display:block;width:100%;height:auto;filter:drop-shadow(0 5px 3px #502d142a)}figure.drawing .timber{display:none}.grid{align-items:stretch}.rowtitle{font-size:16px}article h3{font-size:20px}.board .images{min-height:0}section h2{font-size:28px}.group,section{scroll-margin:12px}:host(:not(.ready)) .pager{display:none}:host(.ready) .notice{display:none}.notice{padding:14px;background:#fff2cd;border-radius:12px}footer{margin-bottom:20px}a[href=\"#top\"]{display:block;margin:10px auto;text-align:center;width:fit-content}@media(max-width:600px){.measures select{flex:1 1 85px;padding:8px 4px;font-size:13px}.group{font-size:16px}.measures{flex-basis:100%}}[hidden]{display:none!important}:host{background:#f0f7ec}main>header{background:#124932}figure.gallery{padding:16px 0 12px;gap:8px;background:white}.gallery .tile{width:205px;max-width:95%;height:205px;clip-path:inset(1%);background-repeat:no-repeat}.gallery .a0{background-image:url(@BASE@atlas-0.webp);background-size:300% 300%}.gallery .a1{background-image:url(@BASE@atlas-1.webp);background-size:200% 100%}.gallery .a2{background-image:url(@BASE@atlas-2.webp);background-size:300% 200%}.gallery .scalePiece,.gallery.geometry .images{display:none!important}.gallery.geometry .scalePiece,.gallery.drawing .images{display:flex!important;align-items:center;justify-content:center;height:205px;width:100%;padding:0;flex:none}.gallery.geometry .scalePiece i.piece{display:block!important;max-height:100%}.gallery .scalePiece svg,.gallery .images svg{max-height:100%}.gallery figcaption{margin:0}.gallery figcaption button{font-size:13px;padding:8px 10px}article{box-shadow:0 4px 12px #164c3108}article>div>p{margin-bottom:16px}article>div>.stock{margin-top:auto}article>div>.stock+button{margin-top:0}dialog .gallery .tile{width:min(300px,95%);height:auto;aspect-ratio:1}@media(max-width:450px){.gallery figcaption button{padding:7px 8px;font-size:12px}}.gallery svg.profile{display:block;width:calc(100% - 32px);max-width:340px;height:auto;background:#f6f9f4;border-radius:12px;margin:5px auto 0}.gallery.drawing .tile,.gallery.geometry .tile{display:none!important}.gallery .tile{aspect-ratio:1;width:min(214px,94%);height:auto}.gallery.geometry .scalePiece,.gallery.drawing .images{height:214px}dialog .gallery .profile{max-width:355px}dialog.delivery{padding:0;width:min(1500px,98vw);max-width:100vw;height:95vh;height:95dvh;max-height:100dvh;overflow:hidden}dialog.delivery>button{position:absolute;right:8px;top:7px;margin:0;width:40px;height:40px;padding:0}.delivery #info{display:flex;flex-direction:column;height:100%}.delivery iframe{flex:1;min-height:0;border:0;width:100%}.delivery details{padding:0 12px;max-height:43%;overflow:auto;background:#eff7ee}.delivery summary{cursor:pointer;line-height:54px;font-weight:bold}.delivery .outside{position:absolute;right:58px;top:13px;font-size:13px}.delivery a{color:#174a34;text-decoration:underline;background:none;padding:0}@media(max-width:600px){dialog.delivery{width:100vw;height:100dvh;border-radius:0}} #logs{margin:-32px 3% 48px;position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}#logs[hidden]{display:none}#logs button{border:1px solid #d6e5d8;border-radius:17px;background:white;color:#124932;font:inherit;font-weight:750;padding:12px 8px;box-shadow:0 5px 16px #1636250d;cursor:pointer;line-height:1.35}#logs button:hover,#logs button:focus-visible{border-color:#23704a;box-shadow:0 4px 16px #134a3226}#logs i{display:block;width:85%;max-width:170px;aspect-ratio:1;margin:0 auto 6px;background-repeat:no-repeat}#logs span{color:#48835b;margin-left:6px}@media(max-width:760px){#logs{gap:7px;grid-template-columns:repeat(6,1fr)}#logs button{grid-column:span 2;font-size:14px;padding:8px 2px}#logs button:nth-child(4){grid-column:2/span 2}#logs span{display:none}}#logs button[data-log='0'] i{background-image:url(@BASE@hran-smrk.svg)}#logs button[data-log='1'] i{background-image:url(@BASE@hran-modrin.svg)}#logs button[data-log='2'] i{background-image:url(@BASE@hran-dub.svg)}#logs button[data-log='3'] i{background-image:url(@BASE@hran-borovice.svg)}#logs button[data-log='4'] i{background-image:url(@BASE@hran-cerveny-dub.svg)}#logs i{background-size:contain;background-position:center!important;transform:scale(1.16)}figure.gallery img.stack{display:block;width:100%;height:214px;object-fit:contain}dialog figure.gallery img.stack{height:auto;aspect-ratio:2}figure.gallery.geometry img.stack,figure.gallery.drawing img.stack{display:none}figure.gallery .scalePiece img{display:block;width:100%;height:100%;object-fit:contain}figure.gallery img[data-zoom]{cursor:zoom-in}figure.gallery img[data-zoom]:focus-visible{outline:2px solid #236342;outline-offset:-3px}dialog.viewer{width:96vw;height:94dvh;max-width:98vw;max-height:98dvh;overflow:hidden;padding:0;background:#fff}dialog.viewer[open]{display:flex;flex-direction:column}.stage{flex:1;min-height:0;overflow:hidden;touch-action:none;cursor:grab;user-select:none}.stage:active{cursor:grabbing}.stage img{display:block;object-fit:contain;width:100%;height:100%;pointer-events:none}.controls{display:flex;gap:6px;justify-content:center;padding:12px 4px;background:#edf5ed}.controls button{font:600 16px Arial;color:white;background:#164632;border:0;border-radius:22px;padding:0 12px;min-width:42px;height:44px;cursor:pointer}figure.beamCard svg.beam,.stage svg.beam{display:block;width:100%;height:214px;cursor:zoom-in}svg.beam *{pointer-events:none}figure.beamCard.drawing>svg.beam,figure.beamCard.geometry>svg.beam{display:none}.stage svg.beam{height:100%;pointer-events:none}figure.beamCard figcaption button{padding:7px;font-size:12px}.stock.uncommon b{color:#bd4a00}.stock.uncommon b::before{content:'● ';color:#f57913}.roofPhoto{display:block;width:100%;height:auto;cursor:zoom-in}article>.roofPhoto{margin-bottom:18px}dialog .roofPhoto{border-radius:14px;clear:both}dialog:not(.delivery):has(.order){width:min(640px,96vw)}.order{hyphens:none;line-height:1.55}.order h3{font-size:18px;line-height:1.32;margin:21px 0 7px;color:#124932}.order p{margin:0 0 14px}.order table{width:100%;border-spacing:0;font-size:15px;text-align:left;background:#f5f9f2}.order caption{text-align:left;padding:10px 12px;color:white;background:#124932;border-radius:12px 12px 0 0;font-weight:700}.order th,.order td{padding:8px 10px;border-bottom:1px solid #dce7d7}.order th{background:#e8f2de}.order :is(th,td):last-child{text-align:right}.order p.finish{padding:10px;background:#f5f9f2;border-radius:0 0 12px 12px;font-size:14px}.order p a{display:inline;color:#165136;text-decoration:underline}.order .price div{flex-basis:100%}.order .price strong{margin-bottom:8px}@media(max-width:520px){dialog:not(.delivery):has(.order){padding:16px}.order table{font-size:13px}.order th,.order td{padding:7px 4px}} article>.planing,.order>.planing{aspect-ratio:80/37;object-fit:cover;object-position:50% 59%}.order>.planing{aspect-ratio:2/1;margin-bottom:16px}.servicePair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:16px}.servicePair>img.roofPhoto{aspect-ratio:1/1;object-fit:cover;object-position:50% 52%}.servicePair.logs>img:first-child{object-position:50% 60%}.delivery .servicePair{max-width:760px;margin:6px auto}.delivery .servicePair>img{aspect-ratio:2/1}.servicePair.trucks>img:first-child{object-position:65% center}.order td:first-child{overflow-wrap:anywhere}.order :is(td,th):not(:first-child){white-space:nowrap}.order .notice,.order p.notice{background:#e5f2db;color:#154e39;padding:14px;border-radius:14px;margin:12px 0}.order .moreServices{padding:14px 0 0;margin-top:18px;border-top:1px solid #dce7d7}.order .moreServices h3{margin-top:0}.moreServices button,.serviceBack{float:none;color:#154e39;padding:9px 11px;margin:0 5px 6px 0}.delivery .mapHead{height:56px;flex:none;padding:7px 10px}.order .price button.openMap{float:none;background:#164f37;color:white;border:1px solid #164f37}.order .price button.openMap:hover{background:#103e2b}@media(max-width:550px){.order .price{padding:12px}.openMap{width:100%}}.specBadges{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.specBadges span{font-size:13px;font-weight:650;line-height:1.35;color:#154e39;background:#e8f2de;padding:5px 9px;border-radius:14px}.workSample{background:#f5f9f2;border:1px solid #dce7d7;padding:15px;border-radius:14px;margin:16px 0;text-align:center}.order .workSample h3{margin:0 0 12px}.workSample [role=group]{display:flex;gap:4px;justify-content:center}.workSample button{float:none;flex:1;padding:10px 3px;max-width:145px}.workSample button[aria-pressed=true]{background:#164f37;color:white}.workSample svg{max-width:390px;margin:auto}.order .workSample p{font-size:14px;margin:0;color:#244b39}.quickMatches{position:relative;margin:-8px 3% 20px;background:#fff;padding:6px 14px 14px;border:1px solid #d5e0d4;border-radius:16px}.quickMatches strong{display:block;color:#154e39;margin:8px 0}.quickMatches>div,.jobPhotos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:7px}.quickMatches button{display:flex;align-items:center;text-align:left;gap:8px;padding:6px 8px;line-height:1.3}.quickMatches button:hover,.quickMatches button:focus-visible{background:#e8f2de}.quickMatches button .tile,.quickMatches button img{width:46px;height:46px;flex:none;object-fit:cover;border-radius:7px}.jobPhotos img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover;cursor:zoom-in;border-radius:12px}.jobPhotos small{display:block;margin:6px 0}.group:focus{outline:2px solid #357251;outline-offset:3px}@media(max-width:540px){.quickMatches>div{grid-template-columns:1fr 1fr}.quickMatches button{font-size:12px;flex-wrap:wrap}.quickMatches button .tile,.quickMatches button img{width:35px;height:35px}}.projectTip{background:#e5f2db;color:#154e39;padding:14px 18px;border-radius:15px;margin:12px 0;line-height:1.55}.projectTip strong{display:block}</style>\n<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs><image id=\"grain\" width=\"240\" height=\"80\" href=\"@BASE@kresba-0.webp\"/><image id=\"other\" width=\"324\" height=\"324\" href=\"@BASE@drevo.webp\"/><pattern patternUnits=\"userSpaceOnUse\" id=\"tex0\" width=\"240\" height=\"80\"><use href=\"#grain\" x=\"0\" y=\"0\"/></pattern><pattern patternUnits=\"userSpaceOnUse\" id=\"tex1\" width=\"240\" height=\"80\"><image width=\"240\" height=\"80\" href=\"@BASE@kresba-1.webp\"/></pattern><pattern patternUnits=\"userSpaceOnUse\" id=\"tex2\" width=\"160\" height=\"160\"><use href=\"#other\" x=\"-163\" y=\"-1\"/></pattern><pattern patternUnits=\"userSpaceOnUse\" id=\"tex3\" width=\"160\" height=\"160\"><use href=\"#other\" x=\"-1\" y=\"-163\"/></pattern><pattern patternUnits=\"userSpaceOnUse\" id=\"tex4\" width=\"160\" height=\"160\"><use href=\"#other\" x=\"-163\" y=\"-163\"/></pattern></defs></svg><main id=\"top\"><header><small>PILA ŽELEZNICE</small><h1>Sortiment a služby</h1><p>Vyberte si řezivo podle dřeviny nebo najděte službu pro svou zakázku.</p></header><div id=\"logs\" role=\"group\" aria-label=\"Vyberte dřevinu\"></div>\n<aside><label><svg width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"9\" cy=\"9\" r=\"7\"/><path d=\"M14 14L21 21\"/></svg><input id=\"q\" type=\"search\" placeholder=\"Např. pergola, plot, dubové fošny…\" aria-label=\"Hledat\"></label><select id=\"wood\" aria-label=\"Dřevina\"></select><select id=\"kind\" aria-label=\"Druh řeziva\"></select><div class=\"measures\"><select id=\"thick\" aria-label=\"Tloušťka v centimetrech\"></select><select id=\"breadth\" aria-label=\"Šířka v centimetrech\"></select><select id=\"lengths\" aria-label=\"Délka v metrech\"></select></div><button id=\"clear\">Zrušit filtry</button></aside><div class=\"price\"><div><strong>Chcete znát přibližnou cenu?</strong>Podívejte se do našeho konfigurátoru nebo nám zašlete poptávku.</div><a class=\"primary\" href=\"https://www.pilazeleznice.cz/konfigurator-ceny/\">Spočítat cenu ↗</a><a href=\"https://www.pilazeleznice.cz/poptat/\">Zaslat poptávku ↗</a></div>\n<nav><button>Vše</button><button>Řezivo</button><button>Služby</button><output aria-live=\"polite\"></output></nav><p class=\"notice\">Zkrácená ukázka. Pro procházení všech rozměrů a výkresů otevřete stažený soubor v prohlížeči.</p><div id=\"list\"></div><footer><strong>Potřebujete poradit s výběrem?</strong><a href=\"tel:+420773214618\">+420 773 214 618</a><a class=\"primary\" href=\"https://www.pilazeleznice.cz/poptat/\">Nezávazná poptávka ↗</a></footer><a href=\"#top\">↑ Zpět k filtrům</a></main>\n<dialog><button data-close aria-label=\"Zavřít\">×</button><div id=\"info\"></div></dialog>\n".replaceAll('@BASE@',base)
root.addEventListener('click',e=>{
 if(e.target.matches('[data-zoom]'))return enlarge(e.target)
 const el=e.target.closest('button,a')
 if(!el)return
 const d=el.dataset
 if(d.step!==undefined)return changeSample(el)
 if(d.view!==undefined)switchView(el,+d.view)
 if(d.detail!==undefined)detail(+d.detail)
 if(d.group!==undefined)flip(+d.group,+d.page)
 if(el.hasAttribute('data-close'))root.querySelector('dialog').close()
 if(el.matches('a[href^="#"]')){e.preventDefault();root.getElementById(el.hash.slice(1))?.scrollIntoView()}
})
root.addEventListener('change',e=>{if(e.target.dataset.jump!==undefined)flip(+e.target.dataset.jump,+e.target.value)})
const byId=id=>root.getElementById(id),wood=byId('wood'),kind=byId('kind'),q=byId('q'),info=byId('info'),list=byId('list');

const W=['Smrk','Modřín','Dub','Borovice','Červený dub','Služby'],oldK=['Trámy','Fošny','Coulová prkna','Střešní latě','Odřezky','Stavební řezivo'],adj=['smrkové smrková smrkový','modřínové modřínová modřínový','dubové dubová dubový','borové borovicové','červeného dubu červený dub dubové',''],tips=['Uveďte průřez, délku a počet kusů. Přiložit můžete i rozpis prvků celé konstrukce.','Napište tloušťku, délku a požadovanou šířku. U různých šířek můžete uvést celkovou plochu v m².','Uveďte délku a šířku prken nebo plochu, kterou chcete pokrýt.','Pošlete průřez latí, jejich délku a počet kusů.','Napište požadované množství a způsob odběru.','Uveďte požadovaný druh řeziva, rozměry a množství. Možnosti výroby ověříme.']
const data=[],K=['Trámy','Fošny','Prkna','Střešní latě','Odřezky'],long=[3,4,5],seq=(a,b,s=1)=>Array.from({length:1+(b-a)/s},(_,i)=>a+i*s),cz=x=>String(x).replace('.',','),fmt=a=>a.length>6?a[0]+'–'+a.at(-1):a.map(cz).join(' / ')
function add(w,k,n,H,B,L,extra='',live=false){
let v=!B.length,d=extra+' '+fmt(H)+' cm na tloušťku · '+(v?'různé šířky':fmt(B)+' cm na šířku')+' · délka '+fmt(L)+' m'
data.push({w,k,n,H,B,L,v,live,d,t:v?'Zadejte celkovou šířku v metrech nebo plochu v m². Přidejte tloušťku a délku pro dodání.':'Uveďte tloušťku, šířku, délku a počet kusů.',h:H.includes(5.2)?5.2:H.includes(12)?12:H[0],b:v?20:B.includes(16)?16:B[0],l:L.includes(4)?4:L.at(-1)})}
for(let w of [0,1,2,3,4]){
if(w===0)for(let h=8;h<=34;h+=2)for(let b=h;b<=(h===8?10:34);b+=2)add(w,0,'Trámy',[h],[b],b<=12?[3,4,5]:[3,4,5,6,8,10,12])
if(w===1)add(w,0,'Trámy',seq(8,32,2),seq(8,32,2),seq(1,12),'Na krovy a pergoly.')
if(w===0){
add(w,1,'Ohraněné fošny · stejná šířka',[8],seq(24,34,2),[3,4,5,6,8,10,12])
for(let b of [10,12,14,16,18,20,'20+'])for(let l of long){
const plus=b==='20+'
data.push({w,k:2,board:true,n:plus?'Prkna 20+ cm × '+l+' m':'Prkno '+b+' cm × '+l+' m',d:plus?'Tloušťka 2,5 cm · délka '+l+' m. Různé šířky od 20 cm včetně. Jeden kus a výkres ukazují příklad šířky 22 cm.':'Tloušťka 2,5 cm · šířka '+b+' cm · délka '+l+' m.',tag:(plus?'Různě široká prkna tříděná 20+ ':'Coulová ohraněná prkna stejně široká ')+b+'x'+l+' '+b+'cm '+l+'m',t:plus?'Uveďte celkovou šířku nebo plochu a délku pro dodání. Přesnou šířku potvrdíme.':'Do poptávky napište smrkové prkno 2,5 × '+b+' cm, délka '+l+' m a počet kusů.',h:2.5,b,l,H:[2.5],B:[b],L:[l]})}
add(w,2,'Prkna různě široká · krátká',[2.5],[],[.8,1.2,1.6,2,2.5],'Coulová prkna.')
for(let L of [long,[2]])add(w,3,'Střešní latě · '+(L.length>1?'3–5':'2')+' m',[4],[6],L,'Profil 6 × 4 cm.')
for(let type of ['Zejt','Katr'])data.push({w,k:4,n:'Odřezky · '+type,d:type==='Katr'?'Palivové dřevo v balíku. Širší odřezky s kůrou a nepravidelnými okraji.':'Palivové dřevo v balíku. Převážně úzké, dlouhé pásky dřeva.',t:'Uveďte počet balíků a způsob odběru.'})
}
if(w===2||w===4){add(w,1,'Neohraněné fošny',[3.2,5.2],[],long,'Truhlářské řezivo.',true);continue}
add(w,2,'Prkna různě široká · 3–5 m',[2.5],[],long,'Coulová prkna.')
for(let m=0;m<3;m++)add(w,1,['Ohraněné fošny · stejná šířka','Ohraněné fošny · různá šířka','Neohraněné fošny'][m],w===3?[3.2,4,5.2,6]:[3.2,4,5.2,6,8],m?[]:seq(10,22,2),seq(2,12),'',m===2)
}
data.push({w:0,k:1,n:'Fošny · 5 cm',H:[5],B:[],L:[3,4,5,6],h:5,b:20,l:4,v:true,d:'V ceníku je uvedeno 5 cm, v konfigurátoru 5,2 cm. Přesnou tloušťku a šířku ověřte při poptávce.',t:'Uveďte požadovaný rozměr a množství. Další délky po dohodě.',verify:true})
for(let [n,d,t] of [
['Výroba na zakázku','Vazby na střechy, pergoly, další konstrukce i sériová výroba.','Přiložte výkres nebo rozpis prvků s rozměry a počty kusů.'],
['Hoblování','Vyhlazení jedné nebo více stran řeziva.','Uveďte počet stran a požadovaný rozměr po opracování.'],
['Sražení hran','',''],
['Zaříznutí na míru','',''],
['Impregnace dřeva','Řezivo do délky 12 m impregnujeme ponorem po dobu 30 minut.','Uveďte rozměry a počet kusů k impregnaci.'],
['Pořez vlastní kulatiny','',''],
['Doprava','','']

])data.push({w:5,k:5,n,d,t})
data.forEach((o,i)=>o.i=i)

const photos=[base+'katr.webp',base+'zejt.webp']
wood.add(new Option('Všechny dřeviny',''));kind.add(new Option('Všechny druhy řeziva',''));W.slice(0,5).forEach((v,i)=>wood.add(new Option(v,i)));K.forEach((v,i)=>{
 kind.add(new Option(i===2?'Prkna – všechna':v,i))
 if(i===2){
  kind.add(new Option('Stejně široká prkna','boards'))
  kind.add(new Option('Různě široká prkna','mixed'))
  kind.add(new Option('Různě široká prkna – pouze 20+ cm','mixed20'))
 }
})
const services=[
['Zakázková výroba','','Podle Vašeho rozpisu nařežeme konstrukční řezivo na střešní vazbu, celou pergolu nebo jinou dřevěnou konstrukci.','Každý rozměr uveďte na samostatném řádku. U jednotlivých prvků označte, které máme hoblovat, impregnovat nebo zkrátit na přesnou délku. Podle rozsahu zakázky Vám potvrdíme termín výroby.','Uveďte dřevinu, průřez nebo tloušťku, délku a množství. U trámů napište počet kusů, u různě širokých prken můžete zadat plochu v m².'], 
['Povrchová úprava','','Podle Vašich požadavků rádi ohoblujeme vybrané strany řeziva o průřezu do 22 × 22 cm a délce do 10 m. Povrch se vyrovná, snáze se brousí a natírá a je připravený na další povrchové úpravy.','V objednávce označte položky, které chcete ohoblovat. U pohledových prvků můžete vybrat jen viditelné strany. Jakmile řezivo připravíme ze skladu nebo nařežeme, ohoblujeme ho v nejbližším možném termínu.','U každé položky uveďte rozměry, počet kusů a strany, které máme ohoblovat. Pokud potřebujete přesný rozměr po ohoblování, uveďte ho zvlášť.'],
['Opracování hran','','Podélné hrany prken, ohraněných fošen a latí ofrézujeme pod úhlem 45°. Maximální délka řeziva je 5 m.','Prkna, fošny či latě připravíme podle Vašich požadavků, nejčastěji ze skladových zásob. Následně v nejbližším možném termínu ofrézujeme požadované hrany.','Uveďte druh řeziva, jeho rozměry, počet kusů a požadovaný rozsah sražení hran.'],
['Přesná délka a šířka','','Řezivo Vám zakrátíme na požadovanou délku nebo podélně nařežeme na zvolenou šířku. Menší počet kusů ze skladu můžeme zaříznout i na počkání.','Řezivo vybereme podle požadovaných rozměrů a pomocí pokosové pily ho zakrátíme na přesnou délku. Tato úprava se hodí například na ploty, obklady a další dřevěné konstrukce.','Uveďte druh řeziva, jeho rozměry, počet kusů a přesnou požadovanou délku či šířku. Připište, že máte zájem o zaříznutí na míru.'],
['Ochrana dřeva','M32 5Q15 25 15 33A17 17 0 0 0 49 33Q49 25 32 5ZM23 33Q23 40 30 42M6 41V57H58V41','Impregnujeme všechny druhy řeziva z našeho sortimentu do délky 12 m. PoužíVáme přípravek od společnosti STACHEMA CZ s.r.o., který ředíme vodou. Impregnace pomáhá chránit dřevo před škůdci a plísněmi a dodává mu červenohnědý odstín.','Označené řezivo připravíme ze skladu nebo ho nařežeme podle Vaší objednávky. Poté ho na 30 minut ponoříme do impregnační vany, vyzvedneme a necháme okapat.','U každé položky uveďte průřez, délku a počet kusů. K řezivu, které chcete ošetřit, připište „impregnovat“.'],
['Vlastní kulatina','','Vaši kulatinu nařežeme ze dvou nebo čtyř stran na trámy, fošny a další konstrukční řezivo pro stavbu domu či pergoly. Připravíme také truhlářské fošny na výrobu stolů, lavic a dalšího nábytku.','Po předchozí domluvě přivezete kulatinu k nám na pilu. Zpracujeme ji podle Vašeho rozpisu, jakmile nám to vytížení pily dovolí. Počítejte proto s delší dobou zpracování.','U každé klády změřte průměr a délku. Spolu s kulatinou nám předejte naměřené údaje a rozpis požadovaného řeziva včetně rozměrů a počtu kusů.'],

['Rozvoz řeziva','M4 23H36V43H22M10 43H4V23M36 28H48L59 38V43H54M42 43H36M42 29V37H57M16 37A6 6 0 1 1 15.9 37M48 37A6 6 0 1 1 47.9 37M5 17H46M5 11H46','Na stavbu i k domu Vám řezivo dovezeme autem s přívěsem nebo traktorem s vlekem. Orientační cenu zjistíte po zadání adresy do mapy.','Autem s přívěsem (B+E) vozíme řezivo do délky 9 m. Počítejte s ruční vykládkou. Traktorem s vlekem dopravíme dlouhé trámy a větší zakázky. Podle přístupu lze domluvit vykládku čelním nakladačem.','Uveďte přesnou adresu, objem řeziva, délku nejdelšího kusu a možnosti vykládky.']

]
data.filter(o=>o.w===5).forEach((o,j)=>{let [tag,path,d,more,t]=services[j];Object.assign(o,{tag,path,d,more,t})})
const roofPhoto=base+'vyroba-krov.webp'
const spruceList=[
 ['Trám 12 × 12 cm','4 m','10 ks'],
 ['Trám 12 × 12 cm','5 m','5 ks'],
 ['Prkna tl. 25 mm','4 m','64 m²']
]
const serviceExamples={
 'Výroba na zakázku':[spruceList,'Úprava trámů','hoblování ze čtyř stran.'],
 'Hoblování':[
  [spruceList[0],spruceList[1],['Prkno 25 × 120 mm','4 m','20 ks']],
  'Hoblování','všechny trámy 4× (ze všech čtyř stran), prkna pouze z horní pohledové strany. Rozměry v tabulce platí před hoblováním.'],
 'Sražení hran':[
  [['Ohraněná fošna 52 × 120 mm','4 m','15 ks'],['Prkno 25 × 120 mm','3 m','20 ks'],['Lať 40 × 60 mm','5 m','8 ks']],
  'Sražení pod úhlem 45°','fošny a prkna 1× (dvě podélné hrany na horní ploše), latě 2× (všechny čtyři podélné hrany). Požadovaná velikost sražení je 3 mm.'],
 'Zaříznutí na míru':[
  [['Prkno 25 × 120 mm','2 m','15 ks'],['Prkno 25 × 160 mm','3 m','10 ks'],['Prkno 25 × 140 mm','4 m','8 ks']],
  'Požadovaná úprava','dvoumetrová prkna zakrátit na 185 cm, třímetrová na 250 cm a čtyřmetrová podélně zúžit na 11 cm. V tabulce jsou původní rozměry.'],
 'Impregnace dřeva':[
  [['Trám 12 × 12 cm','5 m','10 ks'],['Trám 10 × 16 cm','6 m','8 ks'],['Střešní lať 40 × 60 mm','4 m','60 ks']],
  'Impregnace','ošetřit všechny trámy i střešní latě. Trámy 12 × 12 cm před impregnací ohoblovat ze čtyř stran.'],
 'Pořez vlastní kulatiny':[
  [['Trám 12 × 12 cm','4 m','6 ks'],['Ohraněná fošna 52 × 160 mm','4 m','8 ks'],['Prkno 25 × 120 mm','3 m','20 ks']],
  'Vlastní kulatina','přivezu 5 smrkových klád o délce 4,2 m a průměru 40 cm. Prosím o čtyřstranný pořez podle rozpisu. Skutečnou výtěžnost ověříme podle stavu a tvaru klád.'],
 'Doprava':[spruceList,'Doprava','přibližně 2,54 m³ řeziva, nejdelší trámy 5 m. Vykládka v Jičíně, [ulice a číslo domu]. Příjezd po zpevněné cestě, ruční vykládku zajistím.']
}
function serviceTable(o){
 const [rows,label,note]=serviceExamples[o.n]
 return `<table><caption>Příklad rozpisu pro smrk</caption>
 <thead><tr><th scope="col">Řezivo</th><th scope="col">Délka</th><th scope="col">Množství</th></tr></thead>
 <tbody>${rows.map(([item,length,qty])=>`<tr><td>${item}</td><td>${length}</td><td>${qty}</td></tr>`).join('')}</tbody></table>
 <p class="finish"><b>${label}</b> – ${note}</p>`
}
const serviceSpecs={
 'Výroba na zakázku':['Dle rozpisu','Kusy nebo m²'],
 'Hoblování':['Max. 22 × 22 cm','Do 10 m','Úběr 2–3 mm na stranu'],
 'Sražení hran':['Úhel 45°','Do 5 m','2 nebo 4 hrany'],
 'Zaříznutí na míru':['Na délku','Na šířku'],
 'Impregnace dřeva':['Do 12 m','Ponor 30 min','Červenohnědý odstín'],
 'Pořez vlastní kulatiny':['Ø klády do 75 cm','Ze 2 nebo 4 stran'],
 'Doprava':['Auto s přívěsem do 9 m','Traktor s vlekem']
}
function serviceBadges(o){
 if(o.w!==5)return ''
 return '<div class="specBadges">'+serviceSpecs[o.n].map(x=>'<span>'+x+'</span>').join('')+'</div>'
}
function sampleGraphic(kind,state){
 const bevel=kind==='edge',plan=kind==='plane',cut=bevel&&state?15:0
 const inset=plan&&state?4.5:0
 const left=plan?90+inset:30,right=360-left,top=plan?16+inset:46,bottom=212-top
 const w=right-left,h=bottom-top,b=state===2?cut:0
 const points=[[left+cut,top],[right-cut,top],[right,top+cut],[right,bottom-b],[right-b,bottom],[left+b,bottom],[left,bottom-b],[left,top+cut]].map(p=>p.join(',')).join(' ')
 const id='pzSample'+kind
 const note=plan?(state?'Trám 114 × 114 mm po ohoblování. V tomto příkladu ubíráme 3 mm z každé strany. Přerušovaná čára ukazuje původní průřez.':'Trám 120 × 120 mm před hoblováním. Běžný úběr je přibližně 2–3 mm z každé hoblované strany.'):bevel?['Fošna 50 × 200 mm před sražením hran.','Dvě horní hrany sražené pod úhlem 45°. Ukázkové sražení 10 × 10 mm.','Všechny čtyři hrany sražené pod úhlem 45°. Ukázkové sražení 10 × 10 mm.'][state]:(state?'Po impregnaci má řezivo červenohnědý odstín. Skutečná barva se může lišit.':'Přirozený odstín smrkového řeziva před impregnací.')
 const end=bevel||plan
 return `<svg viewBox="0 0 360 212" aria-hidden="true" style="display:block;width:100%;height:auto">
 <defs><clipPath id="${id}"><polygon points="${points}"/></clipPath></defs>
 <g clip-path="url(#${id})"><rect width="360" height="212" fill="#e6c594"/>
 <svg x="${plan?90:30}" y="${plan?16:46}" width="${plan?180:300}" height="${plan?180:120}" viewBox="${plan?'24 24 464 464':bevel?'24 198 464 116':'80 20 1180 472'}" preserveAspectRatio="none" overflow="hidden"><image href="${base}${end?'tram-cela-detail':'kresba-0'}.webp" width="1536" height="${end?1024:512}"/></svg>
 ${!end&&state?'<rect width="360" height="212" fill="#973619" opacity=".58"/>':''}</g>
 <polygon points="${points}" fill="none" stroke="#674223" stroke-width="1.3"/>
 ${plan&&state?'<rect x="90" y="16" width="180" height="180" stroke="#164f37" stroke-dasharray="4 3" fill="none"/>':''}
 ${cut?'<path d="M30 61L45 46M315 46L330 61'+(b?'M30 151L45 166M315 166L330 151':'')+'" stroke="#126046" stroke-width="3" fill="none"/>':''}</svg><p>${note}</p>`
}
function samplePanel(kind){
 const labels=kind==='edge'?['Před','Po · 1×','Po · 2×']:['Před','Po']
 return `<div class="workSample" data-sample="${kind}"><h3>${kind==='bath'?'Ukázka změny odstínu':'Ukázka změny průřezu'}</h3>
 <div role="group" aria-label="Porovnání před a po úpravě">${labels.map((label,i)=>`<button type="button" data-step="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
 <div class="sampleResult" aria-live="polite">${sampleGraphic(kind,0)}</div></div>`
}
function changeSample(btn){
 const panel=btn.closest('[data-sample]')
 panel.querySelectorAll('[data-step]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)))
 panel.querySelector('.sampleResult').innerHTML=sampleGraphic(panel.dataset.sample,+btn.dataset.step)
}
function customOrder(o){
 return `<div class="order"><h2>${o.n}</h2>${serviceArt(o)}

 <p>${o.d} Zakázku připravíme v nejbližším možném termínu.</p>
 <h3>Jak služba probíhá?</h3><p>${o.more}</p>
 <h3>Co uvést do poptávky?</h3>
 <p>${o.t}</p>
 ${serviceTable(o)}





 <p>Hotový rozpis se všemi požadavky můžete přiložit přímo k poptávkovému formuláři.</p>
 <div class="price"><div><strong>Chcete znát přibližnou cenu hned?</strong>
 Rozpis nemusíte sestavovat ručně. Zadejte rozměry, množství a požadované úpravy do konfigurátoru. Spočítá Vám orientační cenu a vytvoří přehledný dokument. Pošlete nám ho s poptávkou a my Vám potvrdíme cenu i termín dodání.</div>
 <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
const planingPhoto=base+'hoblovane-tramy.webp'
function planingDetail(o){
 return `<div class="order"><h2>Hoblování</h2>${serviceArt(o)}
 <p>${o.d}</p>
 <p>Hoblujeme prkna, fošny, hranoly i latě.</p>
 <h3>Jak služba probíhá?</h3>
 <p>${o.more}</p>
 <p class="notice">Při hoblování počítejte s úběrem přibližně <strong>2–3 mm z každé hoblované strany</strong>. Když ohoblujeme dvě protilehlé strany, zmenší se příslušný rozměr celkem o 4–6 mm.</p>
 ${samplePanel('plane')}
 <h3>Co uvést do poptávky?</h3>
 <p>${o.t}</p>
 ${serviceTable(o)}



 <div class="price"><div><strong>Jak hoblování objednat?</strong>V konfigurátoru vyberte hoblování v sekci <b>Doplňkové služby</b> nebo ho uveďte přímo v poptávce.</div>
 <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
const bathPhoto=base+'impregnacni-vana.webp'
function impregnationDetail(o){
 return `<div class="order"><h2>Impregnace dřeva</h2>${serviceArt(o)}
 <p>${o.d}</p>
 <p>Pokud bude dřevo vystavené dešti a slunci, ověřte si u nás, zda bude potřeba také ochranný nátěr.</p>
 <h3>Jak služba probíhá?</h3>
 <p>${o.more}</p>
 ${samplePanel('bath')}
 <h3>Co uvést do poptávky?</h3>
 <p>${o.t}</p>
 ${serviceTable(o)}


 <div class="price"><div><strong>Jak impregnaci objednat?</strong>V konfigurátoru vyberte impregnaci v sekci <b>Doplňkové služby</b> nebo ji uveďte přímo v poptávce.</div>
 <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
const logPhoto=base+'kulatina-porez.webp'
function logDetail(o){
 return `<div class="order"><h2>${o.n}</h2>${serviceArt(o)}
 <p>${o.d}</p>
 <h3>Jak kulatinu připravit?</h3>
 <p>Než kulatinu přivezete, stromy pokácejte, odvětvěte a kmeny zkraťte na požadované délky. <strong>Maximální průměr klády je 75 cm.</strong></p>

 <h3>Jak služba probíhá?</h3><p>${o.more}</p>
 <p>Odřezky i ostatní dřevní odpad z Vaší kulatiny shromažďujeme odděleně a předáme Vám je společně s hotovým řezivem.</p>
 <h3>Doplňkové služby a doprava</h3>
 <p>Po pořezu můžeme řezivo také ohoblovat, srazit hrany, zaříznout na míru nebo impregnovat. Po domluvě Vám hotové řezivo dovezeme. Klády si na pilu přivezete sami.</p>
 <p><strong>Vše závisí na individuální domluvě.</strong></p>
 <h3>Co uvést do poptávky?</h3><p>Uveďte dřevinu, počet klád a zda požadujete dvoustranný, nebo čtyřstranný pořez. ${o.t}</p>${serviceTable(o)}
 <div class="notice">
 Kontaktní osoba pro pořez vlastní kulatiny
 <a href="tel:+420773969112" style="display:flex;align-items:center;gap:14px;color:#154e39;text-decoration:none;margin-top:10px">
 <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.59a1 1 0 0 1-.25 1.01z"/></svg>
 <b>Pavel Fidrmuc<br><u>+420 773 969 112</u></b></a></div>
 <div class="price"><div><strong>Jak objednat pořez?</strong>Pošlete nám rozpis a před přivezením kulatiny si domluvte termín předání.</div> <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
const edgePhoto=base+'srazeni-hran.webp'
function edgeDetail(o){
 return `<div class="order"><h2>${o.n}</h2>${serviceArt(o)}
 <p>Podélné hrany prken, ohraněných fošen a latí ofrézujeme pod úhlem <strong>45°</strong>. Přibližnou velikost sražení si můžete zvolit podle svých požadavků.</p>
 <p><strong>Maximální délka řeziva pro sražení hran je 5 m.</strong></p>
 <h3>Jak služba probíhá?</h3><p>${o.more}</p>
 <p>Řezivo se sraženými hranami je vhodné například na ploty, terasové podlahy nebo jako dekorativní prvek dřevěných konstrukcí.</p>
 <p>Sražení hran nejčastěji provádíme v kombinaci s hoblováním.</p>
 ${samplePanel('edge')}
 <h3>Co uvést do poptávky?</h3><p>${o.t}</p>
 ${serviceTable(o)}



 <div class="price"><div><strong>Jak sražení hran objednat?</strong>V konfigurátoru vyberte sražení hran v sekci <b>Doplňkové služby</b> nebo ho uveďte přímo v poptávce.</div>
 <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
const sawPhoto=base+'pokosova-pila.webp'
function sawDetail(o){
 return `<div class="order"><h2>${o.n}</h2>${serviceArt(o)}
 <p>${o.d.replace('na počkání','<strong>na počkání</strong>')}</p>
 <h3>Jak služba probíhá?</h3><p>${o.more}</p>
 <p>Kotoučovou pilou řezivo také podélně rozřežeme na požadovanou šířku.</p>
 <div class="notice"><strong>Jak se počítá cena?</strong><br>Účtujeme původní rozměr řeziva před zaříznutím. Pokud například prkno dlouhé 200 cm zakrátíme na 185 cm, zaplatíte za celých <b>200 cm</b>.</div>
 <h3>Co uvést do poptávky?</h3><p>${o.t}</p>
 ${serviceTable(o)}




 <div class="price"><div><strong>Jak zaříznutí na míru objednat?</strong>V konfigurátoru vyberte <b>Zaříznutí na míru</b> v sekci <b>Doplňkové služby</b> nebo ho uveďte přímo v poptávce.</div>
 <a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>${related(o)}</div>`
}
function photoPair(logs){
 const shots=logs?[[logPhoto,'Smrková kulatina na pile'],[base+'porez-pila.webp','Pořez klády na pásové pile']]:[[base+'rozvoz-traktor.webp','Traktor u stavby dřevěné konstrukce'],[base+'rozvoz-vlek.webp','Vlek s řezivem při vykládce na stavbě']]
 return '<section class="servicePair '+(logs?'logs':'trucks')+'">'+shots.map(([src,alt])=>`<img class="roofPhoto" src="${src}" alt="${alt}" data-zoom role="button" tabindex="0" title="Zvětšit – ${alt}">`).join('')+'</section>'
}
function serviceArt(o){
 if(o.n==='Zaříznutí na míru')return `<img class="roofPhoto" style="aspect-ratio:2/1;object-fit:contain" src="${sawPhoto}" alt="Pokosová pila na zakrácení řeziva" width="1280" height="1280" data-zoom role="button" tabindex="0" title="Zvětšit obrázek pokosové pily">`
 if(o.n==='Sražení hran')return `<img class="roofPhoto" src="${edgePhoto}" alt="Smrková fošna se čtyřmi sraženými podélnými hranami" width="1774" height="887" data-zoom role="button" tabindex="0" title="Zvětšit fotografii sražených hran">`
 if(o.n==='Pořez vlastní kulatiny')return photoPair(true)
 if(o.n==='Doprava')return photoPair(false)
if(o.n==='Impregnace dřeva')return `<img class="roofPhoto" src="${bathPhoto}" width="959" height="443" alt="Řezivo nad impregnační vanou na pile v Železnici" data-zoom role="button" tabindex="0" title="Zvětšit fotografii impregnační vany">`

 if(o.n==='Hoblování')return `<img class="roofPhoto planing" src="${planingPhoto}" width="946" height="2048" alt="Hoblované dřevěné trámy na pile" data-zoom role="button" tabindex="0" title="Zvětšit fotografii hoblovaných trámů">`
 if(o.n==='Výroba na zakázku')return `<img class="roofPhoto" src="${roofPhoto}" alt="Dřevěný krov rozestavěného domu" width="1920" height="888" data-zoom role="button" tabindex="0" title="Zvětšit fotografii krovu">`
 return `<header class="svc"><svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${o.path}"/></svg><b>${o.tag}</b></header>`}

function model(o){
let {w,h,b,l,live}=o,B=b==='20+'?22:b,L=l*100
let [base,dark,light]=[['#e6b778','#ae723f','#ffebc5'],['#cf7941','#914b26','#ffce91'],['#af8054','#775033','#e4c195'],['#e3a873','#965e39','#ffe2ad'],['#c18162','#804334','#f5c5a6']][w]
let a=.39,e=.24,S=Math.sin,C=Math.cos
function project(x,y,z){return [x*C(a)+y*S(a),x*S(a)*S(e)-y*C(a)*S(e)-z*C(e)]}
let scale=Math.min(306/(B*C(a)+L*S(a)+5),165/((B*S(a)+L*C(a))*S(e)+h*C(e)+4))
function p(x,y,z){let [u,v]=project(x-B/2,y-L/2,z-h/2);return (164+u*scale).toFixed(2)+','+(94+v*scale).toFixed(2)}
let edge=(y,r)=>r*B
let path=(r,z)=>seq(0,40).map(j=>p(edge(j*L/40,r),j*L/40,z))
let poly=(arr,c)=>'<polygon points="'+arr.join(' ')+'" fill="'+c+'" stroke="'+dark+'" stroke-width=".45"/>'
let svg=poly([...path(0,h),...path(1,h).reverse()],light)+poly([...path(1,0),...path(1,h).reverse()],live?'#78482c':base)
for(let side=0;side<2;side++)for(let j=1;j<42;j++){
let f=j/43,points=seq(0,26).map(t=>{let y=t*L/26,g=f+.013*S(t*.5+j*.21)+.006*S(t*.82+j);return side?p(edge(y,1),y,g*h):p(edge(y,0)*(1-g)+edge(y,1)*g,y,h)})
svg+='<polyline points="'+points.join(' ')+'" stroke="'+(j%3?dark:light)+'" stroke-width="'+(.25+j%5*.12)+'" opacity=".39" fill="none"/>'
}
let A=edge(0,0),D=edge(0,1)
svg+=poly([p(A,0,0),p(D,0,0),p(D,0,h),p(A,0,h)],base)
for(let j=1;j<15;j++)svg+='<path d="M'+p(A,0,h*j/16)+' Q'+p(B/2,0,h*j/19)+' '+p(D,0,h*j/16)+'" fill="none" stroke="'+dark+'" opacity=".65" stroke-width=".55"/>'
let s=Math.min(102/B,73/h),X=165-B*s/2,Y=116-h*s/2
let rect=live?'M'+X+' '+Y+'h'+B*s+'l-3 '+h*s+'H'+(X+3)+'Z':'M'+X+' '+Y+'h'+B*s+'v'+h*s+'H'+X+'Z'
let drawing=`<g stroke="#235840" stroke-width="1.25" fill="#ecf4e7"><rect x="28" y="34" width="274" height="${274*h/L}"/><path d="M28 13v17m274 0V13M28 22H302M24 26l8 -8M298 26l8 -8"/><path d="${rect}"/><path fill="none" d="M${X} ${Y+h*s+3}V174M${X+B*s} ${Y+h*s+3}V174M${X} 168h${B*s}m-4 4l8 -8M${X-4} 172l8 -8M${330-X+3} ${Y}H238M${330-X+3} ${Y+h*s}H238M232 ${Y}v${h*s}m-4 4l8 -8M228 ${Y+4}l8 -8"/></g><g font-size="13" fill="#163e2c" text-anchor="middle"><text x="165" y="15">Délka ${cz(l)} m</text><text x="165" y="191">${b==='20+'?'Příklad šířky 22 cm':'Šířka '+cz(B)+' cm'}</text><text x="276" y="112">Tloušťka</text><text x="276" y="129">${cz(h)} cm</text><text x="59" y="119">Průřez</text></g>`
if(274*h/L>36)drawing=drawing.replace('<rect x="28"', '<rect transform="translate('+ (165*(1-36*L/(274*h)))+' 0) scale('+(36*L/(274*h))+' 1)" x="28"').replace('height="'+274*h/L+'"','height="36"').replace('M28 13v17m274 0V13M28 22H302M24 26l8 -8M298 26l8 -8','M'+(165-18*L/h)+' 13v17m'+36*L/h+' 0V13M'+(165-18*L/h)+' 22h'+36*L/h)
return [svg,drawing].map((s,i)=>'<svg class="view'+i+'" viewBox="0 0 330 200" role="img" aria-label="'+(i?'Výkres':'3D model')+' '+cz(h)+' × '+B+' cm, délka '+cz(l)+' m">'+s+'</svg>').join('')
}
const originals=data.splice(0)
for(const o of originals){
 if(!o.H||o.board){data.push({...o,group:o.b==='20+'?'Prkna různých šířek od 20 cm':o.board?'Prkna se stejnou šířkou':o.w===5?'Služby':'Odřezky'});continue}
 for(const h of o.H)for(const b of (o.v?[20]:o.B))for(const l of o.L){
 const group=o.k===3?'Střešní latě':o.k===2?'Prkna různě široká':o.n
 const n=['Trám','Fošna','Prkno','Střešní lať'][o.k]+' '+cz(h)+(o.v?' cm':' × '+b+' cm')+' · '+cz(l)+' m'
 const d=(o.verify?'Tloušťku 5 cm z ceníku ověřte před objednáním. ':'')+(o.v&&o.k===2?'Různé šířky · tloušťka 2,5 cm · délka '+cz(l)+' m. Jeden kus a výkres ukazují příklad šířky 20 cm.':o.v?'Různá šířka. Ukázka a výkres počítají s 20 cm.':o.k===0?'Stavební řezivo na krovy a pergoly.':o.k===3?'Profil 6 × 4 cm pro laťování střech.':'Ohraněné řezivo se stejnou šířkou.')
 data.push({...o,h,b,l,n,d,group})
 }
}
data.sort((a,b)=>a.w-b.w||Number(!!b.board)-Number(!!a.board)||a.k-b.k||a.group.localeCompare(b.group,'cs')||(a.k===0?a.h*a.b-b.h*b.b:0)||a.h-b.h||parseFloat(a.b)-parseFloat(b.b)||Number(a.b==='20+')-Number(b.b==='20+')||a.l-b.l)
function renderPiece(o){
 const {w,b,h,l,live}=o,L=l*100, B=Number(b)
 const angle=.20,elev=.098,sa=Math.sin(angle),ca=Math.cos(angle),se=Math.sin(elev),ce=Math.cos(elev)
 const scale=297/(ca*32+sa*(o.k===0||o.k===1&&o.w!==2&&o.w!==4?1200:500))
 const u=scale*sa,v=-scale*ca*se,x=scale*ca,y=scale*sa*se,z=scale*ce
 const X=(330-u*L-x*B)/2,Y=(186-v*L-y*B-z*h)/2
 const edge=(t,j)=>B*j
 const points=(j,height)=>seq(0,live?36:1).map(i=>{let t=i*L/(live?36:1);return t+','+(height===null?edge(t,j):height)})
 const side=seq(0,live?36:1).map(i=>{let t=i*L/(live?36:1);return [t*u+x*edge(t,1),t*v+y*edge(t,1)]})
 const front=(height)=>side.map(([a,c])=>a+','+(c+height))
 const top=[...points(0,null),...points(1,null).reverse()].join(' ')
 let grain=''
 for(let i=1;i<=12;i++)grain+='<path d="M0 '+h*i/13+'q'+B/2+' '+Math.sin(i*.27)*h*.18+' '+B+' 0" fill="none" stroke="#79431b" stroke-width=".08" opacity=".58"/>'
 return `<svg class="timber" viewBox="0 0 330 186" role="img" aria-label="${W[w]} · ${o.n}"><g transform="translate(${X} ${Y})"><g transform="matrix(${u} ${v} ${x} ${y} 0 0)"><polygon fill="${['#efd1a1','#d6844a','#b58151','#ebbd87','#d89978'][w]}" points="${top}"/><polygon fill="url(#tex${w})" points="${top}"/></g><polygon points="${front(0).concat(front(z*h).reverse()).join(' ')}" fill="${live?'#784822':['#c79455','#b45f32','#906037','#ce9160','#ad6b49'][w]}"/><g transform="matrix(${x} ${y} 0 ${z} 0 0)"><rect width="${B}" height="${h}" fill="${['#e3ac6a','#d28445','#b98756','#e5ad76','#cc8965'][w]}"/>${grain}</g></g></svg>`
}
function tile(o){
let {w,k,live,n}=o
let [a,j]=live?(w===4?[1,1]:[2,w]):k===0?[0,w===0?0:5]:k===3?[0,3]:k===2?(w===3?[2,4]:o.l<3?[2,5]:[0,w===1?7:2]):w===3?[1,0]:[0,w===1?6:1]
let x=a===1?100*j:j%3*50,y=a===1?0:Math.floor(j/3)*(a===0?50:100)
return `<i class="tile a${a}" style="background-position:${x}% ${y}%" role="img" aria-label="${W[w]} – ${o.group}, ilustrační obrázek"></i>`
}
let profileId=0
function profile(o){
 const width=o.b==='20+'?22:+o.b, height=o.h
 const long=o.k===0||o.k===1&&o.w!==2&&o.w!==4
 const length=o.l*198/(long?12:5)
 const beam=o.k===0,b=beam?Math.min(width,height):width,h=beam?Math.max(width,height):height
 const scale=beam?1.52:1.62,fw=b*scale,fh=h*scale,x=42-fw/2,y=(beam?28:26)-fh/2
 const cell=Math.round(h*31+b*71+o.l*53)%6,density=464/Math.max(h,b)
 const box=[cell%3*512+24+(464-b*density)/2,Math.floor(cell/3)*512+24+(464-h*density)/2,b*density,h*density]
 const clipId='endgrain-'+(++profileId)
 const face=o.w<2?`<defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${fw}" height="${fh}"/></clipPath></defs><g clip-path="url(#${clipId})"><image x="${x-box[0]*scale/density}" y="${y-box[1]*scale/density}" width="${1536*scale/density}" height="${1024*scale/density}" href="${base}tram-cela-detail.webp"/></g><rect x="${x}" y="${y}" width="${fw}" height="${fh}" fill="${o.w===1?'#ad411165':'#542d141d'}" stroke="#996036" stroke-width=".55"/>`:`<rect x="${x}" y="${y}" width="${fw}" height="${fh}" fill="url(#tex${o.w})"/>`
 const color=['#f5d399','#d8874b','#b98b60','#ebbb87','#d99c7e'][o.w]
 const caption=o.b==='20+'?'20+':o.v?'cca '+width:width
 return `<svg class="profile" viewBox="0 0 310 78" role="img" aria-label="Průřez ${cz(height)} × ${caption} cm, délka ${cz(o.l)} m">
 <g stroke="#d7e4d8" stroke-width="1"><path d="M86 10v58M98 26H296" stroke-dasharray="3 3"/><path d="M98 21v10M296 21v10"/></g>
 <g fill="${color}" stroke="#9b6b42" stroke-width=".6"><rect x="${x}" y="${y}" width="${fw}" height="${fh}"/><rect x="98" y="${26-(beam?h:width)*.61}" width="${length}" height="${(beam?h:width)*1.22}" rx=".6"/></g>
 <g fill="url(#tex${o.w})">${face}<rect x="98" y="${26-(beam?h:width)*.61}" width="${length}" height="${(beam?h:width)*1.22}"/></g>
 <g fill="#244d37" text-anchor="middle" font-size="12" font-weight="bold"><text x="42" y="68">${cz(height)} × ${caption} cm</text><text x="197" y="68">Délka ${cz(o.l)} m</text></g></svg>`
}
function enlarge(target){
 const dialog=document.createElement('dialog')
 dialog.className='viewer'
 dialog.setAttribute('aria-label',target.alt||target.getAttribute("aria-label")||'Detail řeziva')
 dialog.innerHTML='<div class="stage"></div><div class="controls"><button aria-label="Oddálit">−</button><button title="Obnovit velikost">100 %</button><button aria-label="Přiblížit">+</button><button>Zavřít ×</button></div>'
 root.append(dialog)
 const stage=dialog.firstChild,pic=target.cloneNode(true)
 pic.removeAttribute('tabindex');pic.removeAttribute('role');pic.removeAttribute('title')
 stage.append(pic)
 const buttons=dialog.querySelectorAll('button'),points=new Map()
 let x=0,y=0,z=1
 function draw(){
  const limit=(v,d)=>Math.min(d,Math.max(-d,v))
  x=limit(x,(z-1)*stage.clientWidth/2);y=limit(y,(z-1)*stage.clientHeight/2)
  pic.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
  buttons[1].textContent=Math.round(z*100)+' %'
 }
 function zoom(f,a=0,b=0){
  let next=Math.min(8,Math.max(1,z*f))
  x=a+(x-a)*next/z;y=b+(y-b)*next/z;z=next;draw()
 }
 buttons[0].onclick=()=>zoom(1/1.5);buttons[1].onclick=()=>zoom(1/z);buttons[2].onclick=()=>zoom(1.5);buttons[3].onclick=()=>dialog.close()
 function pos(e){const r=stage.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
 stage.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...pos(e))}
 stage.ondblclick=e=>zoom(z>1?1/z:2.5,...pos(e))
 stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);points.set(e.pointerId,pos(e))}
 stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=e=>points.delete(e.pointerId)
 stage.onpointermove=e=>{
  const p=points.get(e.pointerId);if(!p)return
  const q=pos(e);points.set(e.pointerId,q)
  if(points.size===1){x+=q[0]-p[0];y+=q[1]-p[1];draw()}
  if(points.size===2){const other=[...points.values()].find(t=>t!==q),dist=t=>Math.hypot(t[0]-other[0],t[1]-other[1]);zoom(dist(q)/Math.max(1,dist(p)),...other)}
 }
 dialog.onkeydown=e=>{if(e.key==='+'||e.key==='=')zoom(1.5);if(e.key==='-')zoom(1/1.5);if(e.key==='0')zoom(1/z)}
 dialog.onclose=()=>{dialog.remove();target.focus({preventScroll:true})}
 dialog.showModal()
}
root.addEventListener('keydown',e=>{if(e.target.matches('[data-zoom]')&&['Enter',' '].includes(e.key)){e.preventDefault();enlarge(e.target)}})

function beamArt(o){
 const {l,i}=o,L=l*100,beam=o.k===0,larch=o.w===1
 const b=beam?Math.min(o.h,o.b):o.b,h=beam?Math.max(o.h,o.b):o.h
 function view(close){
  const a=close?.68:.32,e=close?.32:.145,u=Math.sin(a),v=-Math.cos(a)*Math.sin(e),x=Math.cos(a),y=u*Math.sin(e),z=Math.cos(e)
  const length=close?Math.min(L,Math.max(58,b*3)):L
  const factor=close?1:Math.pow((o.k===3?500:1200)/L,.36)
  const pyramid=beam&&!close,count=pyramid?3:1,pitch=b+Math.max(.7,b*.07),total=pyramid?b+pitch:b
  const rise=pyramid?z*h:0
  const span=(x*total+u*length)*factor,high=(y*total-v*length+z*h+rise)*factor
  const w=Math.max(span,high*1.72)*1.055,H=w/1.72
  const tx=(w-x*total-u*length)/2,ty=(H-y*total-z*h-v*length+rise)/2
  function timber(j){
  const seed=h*31+b*71+l*53+j*137,cell=Math.round(seed)%6
  function face(matrix,A,B,end,shade,offset){
   const pixel=1536,rows=end?1024:512
   const density=end?464/Math.max(h,b):13.5
   const sy=end?Math.floor(cell/3)*512+24+(464-B*density)/2:10+((seed*19+offset)%(rows-B*density-20))
   const sx=end?cell%3*512+24+(464-b*density)/2:(seed*13+offset*2)%735
   const file=end?'tram-cela-detail':'kresba-'+o.w
   let surface='',at=0
   for(let j=0;at<A-.00001;j++){
    const start=j?0:sx,run=Math.min(A-at,(pixel-start)/density)
    const mirror=j%2===1
    const box=[mirror?pixel-run*density:start,sy,run*density,B*density].join(' ')
    surface+=`<g transform="translate(${at+(mirror?run:0)} 0) scale(${mirror?-1:1} 1)"><svg style="display:block;width:${run}px;height:${B}px;max-height:none;max-width:none" width="${run}" height="${B}" viewBox="${box}" preserveAspectRatio="none" overflow="hidden"><image href="${base}${file}.webp" width="${pixel}" height="${rows}"/></svg></g>`
    at+=run
   }
   return `<g transform="matrix(${matrix} 0 0)"><rect width="${A}" height="${B}" fill="#dbb684"/>${surface}<rect width="${A}" height="${B}" fill="${shade}" stroke="#593319" stroke-opacity=".28" stroke-width=".045"/><path d="M0 0H${A}" stroke="#fff1d2" stroke-opacity=".5" stroke-width=".075"/></g>`
  }
  const bark=o.live?`<g transform="matrix(${u} ${v} ${x} ${y} 0 0)"><path fill="#734a2d" d="M0 0 ${seq(0,60).map(k=>'L'+length*k/60+' '+(.6+.32*Math.sin(k*.7)+.21*Math.sin(k*3.1))).join(' ')} L${length} 0Z"/><path fill="#674226" d="M0 ${b} ${seq(0,60).map(k=>'L'+length*k/60+' '+(b-.9+.34*Math.cos(k*.8)+.31*Math.sin(k*3.4))).join(' ')} L${length} ${b}Z"/></g>`:''
  const cross=j===2?pitch/2:j*pitch
  return `<g data-level="${j===2?1:0}" transform="translate(${tx+x*cross} ${ty+y*cross-(j===2?rise:0)})">${face([u,v,x,y].join(' '),length,b,false,'#fff6df10',0)}${bark}<g transform="translate(${x*b} ${y*b})">${face([u,v,0,z].join(' '),length,h,false,o.live?'#502e15cf':'#59382142',230)}</g>${face([x,y,0,z].join(' '),b,h,true,larch?'#ad411165':'#542d143a',0)}</g>`
  }
  return `<svg class="beam" role="button" data-zoom tabindex="0" aria-label="Zvětšit – ${o.n}${close?', detail čela':beam?', tři kusy':''}" viewBox="0 0 ${w} ${H}">${Array.from({length:count},(_,j)=>timber(j)).join('')}</svg>`
 }
 return `<figure class="board gallery beamCard" data-id="${i}">${view(false)}<div class="scalePiece">${view(true)}</div><div class="images"></div><figcaption><button aria-pressed="true" data-view="0">${beam?"3 trámy":o.k===3?"Celá lať":"Celá fošna"}</button><button aria-pressed="false" data-view="2">Detail čela</button><button aria-pressed="false" data-view="1">Výkres</button></figcaption>${profile(o)}</figure>`
}

function art(o){
 if(o.w<2&&[0,1,3].includes(o.k))return beamArt(o)
 if(o.w===5)return serviceArt(o)
 if(o.k===4)return offcut(o)
 const mixed=o.k===2&&o.v
 const stack=mixed||o.w===0&&o.board
 const width=o.b==='20+'?22:o.b
 const prefix=o.w<2?'real-':''
 const variant=mixed?'mix-'+o.w:'v3-'+width
 const cover=stack?`<img data-zoom role="button" tabindex="0" title="Zvětšit obrázek" class="stack" alt="${W[o.w]} – hráň prken – ${o.d}" src="${base}${prefix}hran-${variant}-${o.l}.webp">`:tile(o)
 const image=stack?`<img data-zoom role="button" tabindex="0" title="Zvětšit obrázek" loading="lazy" alt="${W[o.w]} – prkno ${width} cm × ${o.l} m${o.b==='20+'?' – příklad šířky':''}" src="${base}${prefix}kus-${variant}-${o.l}.webp">`:renderPiece(o)
 return '<figure class="board gallery" data-id="'+o.i+'">'+cover+'<div class="scalePiece">'+image+'</div><div class="images"></div><figcaption><button aria-pressed="true" data-view="0">'+(stack?'Hráň':'Dřevina')+'</button><button aria-pressed="false" data-view="2">Jeden kus</button><button aria-pressed="false" data-view="1">Výkres</button></figcaption>'+profile(o)+'</figure>'
}
function offcut(o){
if(o.k===4)return `<figure><i style="background-position:${o.n.includes('Katr')?0:100}% 50%" role="img" aria-label="${o.n}"></i><img alt="${o.n} na pile" src="${photos[o.n.includes('Katr')?0:1]}"><figcaption><button aria-pressed="true" data-view="0">3D ilustrace</button><button aria-pressed="false" data-view="1">Foto z pily</button></figcaption><small>Rozměry kusů v balíku se liší.</small></figure>`
}
function switchView(btn,index){
const f=btn.closest('figure')
const area=f.querySelector('.images')
if(index===1 && area && !area.firstChild){
 const item=data[Number(f.dataset.id)]
 area.innerHTML=model(item.k===0&&item.b>item.h?{...item,h:item.b,b:item.h}:item)
}
f.classList.toggle('drawing',index===1);f.classList.toggle('geometry',index===2)
f.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.view)===index))
}
const stock='<aside class="stock"><b>● Běžně skladem</b>Dostupnost konkrétního rozměru a množství doporučujeme ověřit předem.</aside>'
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const dim=['thick','breadth','lengths'].map(byId)
const unique=a=>[...new Set(a)].sort((a,b)=>parseFloat(a)-parseFloat(b))
for(const [i,s] of dim.entries()){
 s.add(new Option(['Tloušťka','Šířka','Délka'][i],''))
 for(const val of unique(data.filter(o=>o.H&&(!o.v||i!==1)).map(o=>[o.h,o.b,o.l][i])))s.add(new Option(val==='20+'?'20+ cm (různé)':cz(val)+(i===2?' m':' cm'),val))
 if(i===1)s.add(new Option('Různá','var'))
}
const tidy=t=>norm(t).replace(/(\d)\.(?=\d)/g,'$1,').replace(/(\d)\s*(cm|m)\b/g,'$1$2').replace(/\s*[x×]\s*(?=\d)/g,'x')
let counter=0;const families=[]
for(const o of data){
 o.i=counter++
 const id=W[o.w]+' – '+o.group
 let g=families.find(f=>f.id===id)
 if(!g){g={id,w:o.w,label:o.group,num:families.length,rows:[]};families.push(g)}
 g.rows.push(o)
 const a=cz(o.h),b=o.v?'':o.b,l=cz(o.l)
 o.search=tidy([o.w===0&&o.k===0?[b+'x'+a,b+'x'+a+'cm',b+'x'+a+'x'+l,b+'x'+a+'x'+l+'m'].join(' '):'',o.n==='Doprava'?'rozvoz autem rozvoz traktorem auto traktor zone map mapa':'',W[o.w],adj[o.w],o.n,o.group,o.d,o.tag,o.more,K[o.k],o.k===3?'lať 6x4':o.k===2?'coulová prkna':o.k===4?'balík':'',o.H?[a+'cm',b+'cm',l+'m',a+'x'+b,o.w===0&&o.k===0?'':b+'x'+l,a+'x'+b+'x'+l,a+'x'+b+'cm',a+'x'+b+'x'+l+'m'].join(' '):''].join(' '))
}
let mode=0;const tabs=[...root.querySelectorAll('nav button')]
const uncommonStock=stock.replace('class="stock"','class="stock uncommon"').replace('● Běžně skladem','Méně běžné')
const regularBeams=new Set(['10x14','10x16','10x18','12x14','12x16','12x20','14x14','16x16','18x18','20x20'])
function availability(o){
 if(o.w===0&&o.k===0&&o.l>=3&&o.l<=6&&(Math.max(o.h,o.b)<=12||regularBeams.has(o.h+'x'+o.b)))return stock
 if(o.w===0&&o.k===0)return uncommonStock
 if(o.w===0&&o.board&&[14,18,20].includes(o.b))return uncommonStock
 return o.w===5||o.verify?'':o.k===4||o.board||o.k===3?stock:'<aside class="stock"><b>Ověřit dostupnost</b>Rozměr a množství potvrdíme na dotaz.</aside>'}
function cards(rows){return '<div class="grid">'+rows.map(o=>'<article>'+art(o)+'<div><h3>'+o.n+'</h3>'+serviceBadges(o)+'<p>'+o.d+'</p>'+availability(o)+'<button data-detail="'+o.i+'">Zobrazit detail <span>→</span></button></div></article>').join('')+'</div>'}
function body(g){
 const rows=g.hits,size=g.rows[0].board?21:12,beam=rows[0].k===0
 const starts=[0]
 for(let j=size;j<rows.length;){
  if(beam)while(j<rows.length&&rows[j].h===rows[j-1].h&&rows[j].b===rows[j-1].b)j++
  if(j<rows.length)starts.push(j)
  j+=size
 }
 const offset=starts[g.page],end=starts[g.page+1]??rows.length
 const show=g.full?rows.slice(offset,end):beam?rows.filter(o=>o.h===rows[0].h&&o.b===rows[0].b):[rows[0],rows[Math.floor(rows.length/2)],rows.at(-1)]
 let html=''
 for(let o of show){
 let label=!g.full?'':o.board?'Šířka '+o.b+' cm':o.k===0||o.k===1?'Průřez '+cz(o.h)+(o.v?' cm · různá šířka':' × '+o.b+' cm'):''
 if(label!==g.last){if(html!==''&&g.batch.length)html+=cards(g.batch);g.batch=[];if(label)html+='<h3 class="rowtitle">'+label+'</h3>';g.last=label}
 g.batch.push(o)
 }
 html+=cards(g.batch);g.last=null;g.batch=[]
 const btn=(action,text)=>'<button data-group="'+g.num+'" data-page="'+action+'">'+text+'</button>'
 if(g.full&&starts.length>1)html='<div class="pager"><label>Stránka <select aria-label="Přejít na stránku" data-jump="'+g.num+'">'+starts.map((start,j)=>'<option value="'+j+'" '+(g.page===j?'selected':'')+'>'+(j+1)+' · '+rows[start].n+'</option>').join('')+'</select></label></div>'+html
 if(starts.length>1)html+='<div class="pager">'+(!g.full?btn(0,'Všechny varianty ('+rows.length+')'):((g.page?btn(g.page-1,'← Předchozí'):'')+'<b>'+(offset+1)+'–'+end+' z '+rows.length+'</b>'+(end<rows.length?btn(g.page+1,'Další →'):'')+btn(-1,'Sbalit')) )+'</div>'
 return html
}
function flip(i,page){
 let g=families[i];g.full=page>=0;g.page=Math.max(0,page)
 byId('body'+i).innerHTML=body(g)
 byId('group'+i).scrollIntoView({block:'start'})
}
const logs=byId('logs')
logs.innerHTML=W.slice(0,5).map((name,i)=>`<button type="button" data-log="${i}"><i aria-hidden="true" style="background-position:${i%3*50}% ${i>2?100:0}%"></i>${name}<span aria-hidden="true">→</span></button>`).join('')
logs.onclick=e=>{
 const b=e.target.closest('button[data-log]')
 if(!b)return
 wood.value=b.dataset.log;mode=1;render()
 root.querySelector('aside').scrollIntoView({block:'start'})
 wood.focus({preventScroll:true})
}
function beamFilters(){
 const active=wood.value==='0'&&kind.value==='0'
 for(const [i,s] of dim.entries()){
  if(!s.options)continue
  const a=+dim[0].value,b=+dim[1].value
  for(const opt of s.options){
   const n=Number(opt.value)
   opt.hidden=opt.disabled=!!(active&&opt.value&&(i<2?!(n>=8&&n<=34&&n%2===0&&!(i===1&&(a===8&&n>=12||a>=12&&n===8))):!((a===8||b===8||a&&b&&Math.max(a,b)<=12?[3,4,5]:[3,4,5,6,8,10,12]).includes(n))))
  }
  if(['boards','mixed','mixed20','2'].includes(kind.value)){
   const widths=kind.value==='boards'?['10','12','14','16','18','20']:kind.value==='2'?['10','12','14','16','18','20','var','20+']:['var','20+']
   for(const opt of s.options)if(opt.value){
    const valid=i===0?opt.value==='2.5':i===1?widths.includes(opt.value):([3,4,5].includes(+opt.value)||(['mixed','2'].includes(kind.value)&&(!wood.value||wood.value==='0')&&dim[1].value!=='20+'&&(!dim[1].value||dim[1].value==='var')&&[.8,1.2,1.6,2,2.5].includes(+opt.value)))
    opt.hidden=opt.disabled=!valid
   }
  }
  if(s.selectedOptions[0]?.disabled)s.value=''
 }
}
const useTypes={T:o=>o.k===0,F:o=>o.k===1&&!o.live,J:o=>o.k===1&&o.live,P:o=>o.k===2,L:o=>o.k===3,O:o=>o.k===4}
const useServices={V:'Výroba na zakázku',H:'Hoblování',I:'Impregnace dřeva',K:'Pořez vlastní kulatiny',D:'Doprava',S:'Sražení hran',Z:'Zaříznutí na míru'}
const useRows=[
["Pergola","pergoly,pergolu,pergole,pergolou","TF","VHI","Trámy na sloupky a nosníky, fošny na další prvky podle projektu."],
["Altán","altány,altánu,altánek,altánku,zahradní altán","TFP","VHI","Trámy na kostru altánu, prkna na výplně a fošny na lavice."],
["Přístřešek","přístřešky,přístřešku,zastřešení,stříška,stříšku","TFP","VID","Trámy na konstrukci a prkna na opláštění. Rozměry vybírejte podle projektu."],
["Přístřešek na auto","přístřešek pro auto,přístřešek na automobil,přístřešek na dvě auta,přístřešek na auta,carport,garážové stání,kryté stání,stání pro auto,stání na auto","TFL","VID","Na sloupky a nosníky vybírejte trámy podle projektu, na laťování střechy latě."],
["Přístřešek na dřevo","dřevník,dřevníku,dřevníky,přístřešek na palivo,sklad dřeva,stojan na dřevo","TPL","VZD","Trámy na rám, prkna nebo latě na vzdušné bočnice."],
["Zahradní domek","zahradní domeček,zahradní domky,zahradního domku,domek na nářadí,zahradní chatka,chatku,domek,domku","TPF","VZD","Trámy na rám a prkna na stěny. Rozměry podlahy a střechy uveďte zvlášť."],
["Kůlna","kůlnu,kůlny,kolna,kolnu,kůlnička,bouda na nářadí,stodola,stodolu,stodoly","TPL","VZD","Trámy na kostru, prkna na stěny a latě na laťování."],
["Garáž","garáže,garáži,dílna,dílnu,dílny","TPF","VHD","Trámy a fošny podle výkresu konstrukce, prkna na opláštění."],
["Terasa","terasy,terasu,terase,terasová podlaha,terasové,terasová,paluba,venkovní podlaha","FP","HSZ","Pro pochozí plochu vybírejte ohraněné fošny nebo prkna. V poptávce uveďte venkovní použití a požadovaný povrch."],
["Podbití","podbití střechy,podbití přesahu,podhled,podhledy,podhledů,podbití krovu","PL","HSZ","Prkna na pohledovou plochu a latě na rošt. Uveďte, kterou stranu máme ohoblovat."],
["Bednění","bednění střechy,záklop,záklopy,záklop střechy,šalování,šalunk,šalunky,bednit","PF","ZVD","Prkna a fošny na bednění. Připište, zda jde o záklop střechy, nebo o bednění pro betonáž."],
["Střecha","střechy,střechu,střeše,krov,krovy,krovu,vazba,vazby,vazbu,vazba střechy,střešní vazba","TPL","VID","Trámy na krov, prkna na bednění a střešní latě na laťování. Rozměry vybírejte podle projektu."],
["Krokve","krokev,krokví,vaznice,pozednice,pozednici,kleštiny,střešní nosníky","TF","VID","K poptávce přiložte rozpis jednotlivých prvků krovu podle projektu."],
["Laťování","latění,laťování střechy,kontralatě,střešní latě,střešní lať","L","ZID","Střešní latě vybírejte podle rozpisu střechy a požadovaných délek."],
["Strop","stropu,stropy,stropní trámy,stropnice,trámový strop","TP","VHD","Trámy podle projektu a prkna na záklop. U pohledových trámů označte strany k hoblování."],
["Podlaha","podlahu,podlahy,podlahová,podlahové,půdní podlaha","PF","HSZ","Prkna a fošny na podlahu. Uveďte požadovanou vlhkost a cílovou tloušťku po hoblování."],
["Obklad","obklady,obložení,obložení stěn,opláštění,fasáda,fasádu,fasády,dřevěná fasáda","PL","HSZ","Prkna na obklad a latě na rošt. Doplňte šířku prken a pohledovou stranu."],
["Plot","ploty,plotu,plotem,plotovky,plotovka,plotovek,oplocení,plaňky,plaňkový plot","PL","ZSH","Prkna na plotovky a latě na výplň. Délku můžete upřesnit při zaříznutí na míru."],
["Branka","branku,branky,brána,bránu,vrata,vrátek,vrátka,plotová branka","PL","ZHS","Prkna a latě na výplň. Napište šířku, délku a počet kusů."],
["Zástěna","zástěnu,zástěny,paraván,clona,clonu,mříž,mřížka,treláž","LP","ZHS","Latě na mřížku nebo prkna na plnou pohledovou výplň."],
["Vyvýšený záhon","záhon,záhony,záhonu,záhonky,záhonek,vyvýšené záhony,vyvýšeného záhonu,vyvýšený,vyvýšené","FP","ZH","Ohraněné fošny a prkna na bočnice záhonu. Uveďte délky obou stran a počet řad."],
["Truhlík","truhlíky,truhlíku,květináč,květináče,květinový truhlík,pařeniště","PF","ZHS","Prkna a fošny na bočnice. Doplňte vnější rozměry a počet kusů."],
["Kompostér","kompostéry,kompostéru,kompost,kompostu,kompostoviště","PL","ZHD","Prkna nebo latě na prodyšné stěny kompostéru."],
["Psí bouda","psí boudu,psí boudy,bouda pro psa,boudu pro psa,kotec,kotce,kotec pro psa","PL","ZHS","Prkna na stěny a latě na rám. Uveďte, které plochy mají být hladké."],
["Kurník","kurníku,králíkárna,králíkárnu,voliéra,voliéru,krmelec,krmítko","PL","ZHS","Prkna na stěny a latě na menší rámové prvky."],
["Zahradní nábytek","venkovní nábytek,zahradní sezení,posezení,zahradní lavice,zahradní stůl,lavička,lavičku,lavičky,lavice,lavičce","FPJ","HSZ","Fošny na sedáky a stolové desky, prkna na opěradla. Upřesněte finální rozměry a povrch."],
["Stůl","stoly,stolu,deska stolu,stolová deska,stolní deska,jídelní stůl,konferenční stolek,stolek,stolku","JF","KHZ","Fošny na stolovou desku. Uveďte, zda chcete zachovat přírodní okraj, a ověřte vlhkost řeziva."],
["Nábytek","nábytku,postel,postele,skříň,skříně,komoda,komodu,židle,židli,truhla,truhlu","JFP","KHZ","Truhlářské fošny a prkna na díly nábytku. Před objednáním ověřte vlhkost a dostupné šířky."],
["Police","police na zeď,polici,polička,poličky,poličku,regál,regály,regálu,knihovna,knihovnu","PF","HSZ","Prkna a fošny na police. Uveďte hloubku, délku a počet dílů."],
["Pracovní stůl","ponk,ponku,pracovní deska,pracovní desku,dílenský stůl,hoblice","FTJ","HZV","Fošny na pracovní plochu, hranoly na podnož. Uveďte cílový rozměr po opracování."],
["Schody","schodiště,schodnice,schod,stupně,nášlapy,schodišťové stupně","FJ","VHZ","Na stupně vybírejte fošny podle projektu. Uveďte požadovaný rozměr po hoblování."],
["Pískoviště","pískovišti,dětské pískoviště","FP","HSZ","Fošny na bočnice a prkna na sedací lem. Upřesněte úpravu povrchu a hran."],
["Bedna","bedny,bednu,bedýnka,bedýnky,paleta,palety,přepravka,přepravky","PL","ZVD","Prkna a latě na obaly. U opakované výroby pošlete rozpis na jeden kus a celkový počet."],
["Vlastní kulatina","vlastní les,mám vlastní les,vlastní dřevo,vlastní kulatinu,kulatina,kulatinu,kláda,klády,pořez,pořez kulatiny,kmeny,kmen,rozřezání klád","","K",""],
["Doprava","dovoz,rozvoz,dopravu,dovézt,odvoz řeziva,doručení,dodání řeziva","","D",""],
["Topení","palivo,zátop,otop,kamna,krb,do krbu,do kamen,palivové dřevo,dřevo na topení,podpal","O","D","Odřezky z výroby nabízíme v balících."]
]
const projectTips=Object.fromEntries(useRows.map(([name,,,,tip])=>[name,tip]))
const purposes=useRows.map(([name,aliases,types,services])=>{
 const matches=[...types].map(type=>useTypes[type])
 return [name,[...new Set([name,...aliases.split(',')].map(norm))],o=>matches.some(match=>match(o)),[...services].map(key=>useServices[key])]
})
const useTerms=purposes.flatMap(p=>p[1].map(key=>({p,parts:key.split(' ')}))).sort((a,b)=>b.parts.length-a.parts.length)
const ignoreUse=new Set('na pro do z ze a k ke u pod nad mam chci potrebuji hledam stavim stavet postavit vyrobit stavba stavbu vyroba vyrobu drevo rezivo material dreveny drevenou drevene drevena drevenych zahradni zahradniho venkovni nove novou novy vlastni deska'.split(' '))
function searchPlan(input){
 const words=tidy(input.trim().replace(/[?!;:]/g,' ')).trim().split(/\s+/)
 const end=words.length-1
 let pick
 for(const {p,parts} of useTerms){
  for(let i=0;i+parts.length<=words.length;i++){
   let exact=true
   if(!parts.every((word,j)=>{
    const t=words[i+j]
    if(t===word)return true
    exact=false
    return i+j===end&&t.length>=3&&word.startsWith(t)
   }))continue
   const score=parts.length*2+Number(exact)
   if(!pick||score>pick.score)pick={purpose:p,start:i,len:parts.length,score}
  }
 }
 if(!pick)return {words}
 const replacements={smrku:'smrk',modrinu:'modrin',dubu:'dub',borovice:'borovice',hranol:'tram',hranoly:'tram',tramy:'tram',fosny:'fosn',latky:'late'}
 const rest=words.filter((t,i)=>(i<pick.start||i>=pick.start+pick.len)&&!ignoreUse.has(t)&&!pick.purpose[1].includes(t)).map(t=>Object.hasOwn(replacements,t)?replacements[t]:t)
 return {purpose:pick.purpose,words:rest}
}
function searchMatches(o,plan){
 if(plan.purpose&&!(o.w===5?plan.purpose[3].includes(o.n):plan.purpose[2](o)))return false
 return plan.words.every(t=>t.includes('x')||/^\d/.test(t)?o.search.split(/\s+/).some(part=>part===t||part.startsWith(t+'x')||part===t+'cm'||part===t+'m'):o.search.includes(t))
}
const hints=document.createElement('div')
hints.className='quickMatches'
hints.id='quickMatches'
hints.hidden=true
q.closest('aside').after(hints)
q.setAttribute('aria-controls',hints.id)
q.setAttribute('autocomplete','off')
function hideHints(){hints.hidden=true}
function suggest(plan){
 hideHints()
 if(q.value.trim().length<2||root.activeElement!==q)return
 const products=[],services=[],seen=new Set()
 const originals=families.filter(g=>g.hits?.length)
 for(const g of originals){
  const o=g.hits[0]
  if(o.w===5){services.push(...g.hits);continue}
  const key=o.k+':'+o.w
  const score=seen.has(o.k)?(seen.has(key)?2:1):0
  seen.add(o.k);seen.add(key)
  products.push({g,o,score})
 }
 const picks=products.sort((a,b)=>a.score-b.score).slice(0,4)
 const pics={'Výroba na zakázku':roofPhoto,'Hoblování':planingPhoto,'Sražení hran':edgePhoto,'Zaříznutí na míru':sawPhoto,'Impregnace dřeva':bathPhoto,'Pořez vlastní kulatiny':logPhoto,'Doprava':base+'rozvoz-vlek.webp'}
 const thumb=src=>`<img alt="" src="${src}">`
 const items=picks.map(({g,o})=>`<button type="button" class="gallery" data-family="${g.num}">${o.k===4?thumb(photos[o.n.includes('Katr')?0:1]):tile(o)}<span>${W[o.w]} · ${g.hits.length===1?o.n:g.label}</span></button>`).join('')
 const extra=services.slice(0,3).map(o=>`<button type="button" data-detail="${o.i}">${thumb(pics[o.n])}<span>${o.n}</span></button>`).join('')
 if(!items&&!extra)return
 hints.innerHTML=(items?'<strong>'+(plan.purpose?'Řezivo pro Váš projekt · '+plan.purpose[0]:'Nalezené řezivo')+'</strong><div>'+items+'</div>':'')+(extra?'<strong>'+(items?'Související služby':'Služby')+'</strong><div>'+extra+'</div>':'')
 hints.hidden=false
}
hints.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.family!==undefined){
  const target=byId('group'+b.dataset.family)
  hideHints()
  target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'})
 }else{hideHints();q.focus({preventScroll:true});hideHints()}
}
q.onfocus=()=>suggest(searchPlan(q.value))
q.onclick=q.onfocus
q.onkeydown=e=>{
 if(e.key==='Escape'){hideHints();return}
 if(e.key==='ArrowDown'&&!hints.hidden){e.preventDefault();hints.querySelector('button')?.focus()}
 if(e.key==='Enter'){hideHints();list.scrollIntoView({block:'start'})}
}
hints.onkeydown=e=>{
 const buttons=[...hints.querySelectorAll('button')],i=buttons.indexOf(e.target)
 if(e.key==='Escape'||(i===0&&e.key==='ArrowUp')){e.preventDefault();q.focus();hideHints()}
 else if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();buttons[i+(e.key==='ArrowDown'?1:-1)]?.focus()}
}
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(hints)&&!e.composedPath().includes(q))hideHints()})

function render(){
 beamFilters()
 logs.hidden=mode===2||!!q.value.trim()||[wood,kind,...dim].some(s=>s.value)

 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
 for(const s of [wood,kind,...dim])s.hidden=mode===2
 const plan=searchPlan(q.value);let count=0,sections='',links='',last=-1
 for(const g of families){
 let rows=g.hits=g.rows.filter(o=>(!mode||(mode===2)===(o.w===5))&&(!wood.value||wood.value==o.w)&&(!kind.value||kind.value==o.k||kind.value==='boards'&&o.board&&o.b!=='20+'||kind.value==='mixed'&&o.k===2&&(o.v||o.b==='20+')||kind.value==='mixed20'&&o.b==='20+')&&((o.w===0&&o.k===0&&dim.every((sel,i)=>!sel.value||sel.value==[o.b,o.h,o.l][i]))||dim.every((sel,i)=>!sel.value||i===1&&sel.value==='var'&&o.b==='20+'||sel.value==[o.h,o.v?'var':o.b,o.l][i]))&&searchMatches(o,plan))
 if(!rows.length)continue
 count+=rows.length;g.full=g.w===5||g.rows[0].board||rows.length<=12;g.page=0;g.last=null;g.batch=[]
 if(g.w!==last){last=g.w;links+='<a href="#wood'+last+'">'+W[last]+'</a>';sections+='<section id="wood'+last+'"><h2>'+W[last]+'</h2></section>'}
 sections+='<div class="group" id="group'+g.num+'"><strong>'+g.label+'</strong><b>'+rows.length+'</b></div><div id="body'+g.num+'">'+body(g)+'</div>'
 }
 root.querySelector('output').textContent='Počet variant · '+count.toLocaleString('cs')
 list.innerHTML=sections?'<div class="sizes">'+links+'</div>'+sections:'<h2>Žádná shoda</h2><p>Zkuste změnit rozměry nebo zrušte filtry.</p>'
 if(count&&plan.purpose&&projectTips[plan.purpose[0]]&&mode!==2&&families.some(g=>g.w!==5&&g.hits.length)){
  list.insertAdjacentHTML('afterbegin','<div class="projectTip"><strong>'+plan.purpose[0]+'</strong> '+projectTips[plan.purpose[0]]+'</div>')
 }
 suggest(plan)
}
function reset(){for(const s of [wood,kind,...dim])s.value=''}
tabs.forEach((b,i)=>b.onclick=()=>{mode=i;if(i!==1)reset();render()})
byId('clear').onclick=()=>{q.value='';tabs[0].click()}
q.oninput=render;for(const s of [wood,kind,...dim])s.onchange=render
render();host.classList.add('ready')
// One entry per photo: {file, caption, services: [service names]}.
const projectPhotos=[]
function projectGallery(o){
 const shots=projectPhotos.filter(p=>p.services.includes(o.n))
 if(!shots.length)return ''
 const escape=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 return '<h3>Ukázky naší práce</h3><div class="jobPhotos">'+shots.map(p=>`<div><img src="${base}${encodeURIComponent(p.file)}" alt="${escape(p.caption)}" loading="lazy" data-zoom role="button" tabindex="0"><small>${escape(p.caption)}</small></div>`).join('')+'</div>'
}
const serviceLinks={
 'Výroba na zakázku':['K rozpisu můžete přidat úpravu povrchu, ochranu řeziva nebo dovoz.','Hoblování','Impregnace dřeva','Doprava'],
 'Hoblování':['Pokud chcete upravit také hrany nebo řezivo impregnovat, uveďte obě úpravy u stejné položky.','Sražení hran','Impregnace dřeva'],
 'Sražení hran':['U plotových prken můžete společně objednat hoblování, sražení hran i zakrácení na stejnou délku.','Hoblování','Zaříznutí na míru'],
 'Zaříznutí na míru':['U pohledových prken můžete zadat také strany k ohoblování a hrany ke sražení.','Hoblování','Sražení hran'],
 'Impregnace dřeva':['Potřebujete přesnou délku nebo hladký povrch? Uveďte požadované úpravy už při objednání impregnace.','Zaříznutí na míru','Hoblování','Doprava'],
 'Pořez vlastní kulatiny':['Podívejte se, jak jednotlivé úpravy uvést v rozpisu.','Hoblování','Sražení hran','Zaříznutí na míru','Impregnace dřeva','Doprava'],
 'Doprava':['Rozvoz hotového řeziva můžete domluvit už při zadání výroby nebo pořezu.','Výroba na zakázku','Pořez vlastní kulatiny']
}
function related(o){
 const [hint,...names]=serviceLinks[o.n]
 return `${projectGallery(o)}<div class="moreServices"><h3>Související služby</h3><p>${hint}</p>${names.map(name=>`<button type="button" data-related="${data.find(row=>row.w===5&&row.n===name).i}">${name} →</button>`).join('')}</div>`
}
const trail=[]
function deliveryDetail(o){
 return `<div class="order"><h2>Doprava</h2>${photoPair(false)}
 <p>${o.d}</p>
 <h3>Jak služba probíhá?</h3>
 <p>Podle množství řeziva, délky nejdelšího kusu a přístupu k místu vykládky s Vámi domluvíme vhodné vozidlo a termín dodání.</p>
 <p>${o.more}</p>
 <h3>Co uvést do poptávky?</h3>
 <p>${o.t} Pokud je příjezd úzký nebo je potřeba projet nízkým průjezdem, napište nám i jeho rozměry.</p>
 ${serviceTable(o)}
 <div class="price"><div><strong>Jak objednat dopravu?</strong>V mapě si ověřte orientační cenu rozvozu. K rozpisu řeziva připojte přesnou adresu a popis příjezdu.</div>
 <button type="button" class="openMap" data-map>Otevřít mapu dopravy →</button><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>
 ${related(o)}</div>`
}
function showService(i,restore,map=false){
 const dlg=root.querySelector('dialog'),o=data[i]
 const renderers={'Doprava':deliveryDetail,'Výroba na zakázku':customOrder,'Hoblování':planingDetail,'Sražení hran':edgeDetail,'Zaříznutí na míru':sawDetail,'Impregnace dřeva':impregnationDetail,'Pořez vlastní kulatiny':logDetail}
 const back=trail.length?'<button class="serviceBack" type="button" data-service-back>← Zpět</button>':''
 dlg.classList.toggle('delivery',map)
 info.dataset.service=i
 if(map){
  const url='https://pilazeleznice-coder.github.io/Zone-map_app/'
  info.innerHTML=`<div class="mapHead">${back}</div><a class="outside" target="_blank" rel="noopener" href="${url}">Nová karta ↗</a><iframe title="Mapa rozvozu a ceník dopravy" allowfullscreen src="${url}"></iframe>`
 }else info.innerHTML=back+renderers[o.n](o)
 if(!dlg.open){
  dlg.addEventListener('close',()=>{trail.length=0;dlg.classList.remove('delivery');info.innerHTML='';delete info.dataset.service},{once:true})
  dlg.showModal()
 }
 const focus=restore?info.querySelector(restore.map?'[data-map]':'[data-related="'+restore.from+'"]'):info.querySelector('.serviceBack')
 focus?.focus({preventScroll:true})
 dlg.scrollTop=restore?.top||0
}
info.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const i=+info.dataset.service
 if(btn.hasAttribute('data-map')){
  trail.push({i,map:true,top:root.querySelector('dialog').scrollTop})
  showService(i,null,true)
 }else if(btn.hasAttribute('data-related')){
  const from=+btn.dataset.related
  trail.push({i,from,top:root.querySelector('dialog').scrollTop})
  showService(from)
 }else if(btn.hasAttribute('data-service-back')&&trail.length){
  const prev=trail.pop()
  showService(prev.i,prev)
 }
})






function detail(i){if(data[i].w===5)return showService(i);let {w,n,d,t}=data[i];info.innerHTML=W[w]+' · '+data[i].group+'<h2>'+n+'</h2>'+art(data[i])+availability(data[i])+'<p>'+d+'</p>'+(w===5?'<strong>Jak služba probíhá</strong><p>'+data[i].more+'</p>':'')+'<strong>Co uvést do poptávky</strong><p>'+t+'</p><div class="price"><div><strong>Chcete znát přibližnou cenu?</strong>Podívejte se do našeho konfigurátoru nebo nám zašlete poptávku.</div><a class="primary" href="https://www.pilazeleznice.cz/konfigurator-ceny/">Spočítat cenu ↗</a><a href="https://www.pilazeleznice.cz/poptat/">Zaslat poptávku ↗</a></div>';const dlg=root.querySelector('dialog');if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');root.querySelector('dialog').scrollTop=0}

const ld=document.createElement('script')
ld.type='application/ld+json'
ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:'Sortiment a služby Pily Železnice',inLanguage:'cs',mainEntity:{'@type':'ItemList',itemListElement:data.map((o,i)=>({'@type':'ListItem',position:i+1,item:o.w===5?{'@type':'Service',name:o.n,description:o.d+' '+o.more,...(o.n==='Zaříznutí na míru'?{image:sawPhoto}:o.n==='Sražení hran'?{image:edgePhoto}:o.n==='Pořez vlastní kulatiny'?{image:logPhoto}:o.n==='Výroba na zakázku'?{image:roofPhoto}:o.n==='Hoblování'?{image:planingPhoto}:o.n==='Impregnace dřeva'?{image:bathPhoto}:{}),provider:{'@type':'Organization',name:'Pila Železnice'}}:{'@type':'Product',name:W[o.w]+' – '+o.group+' – '+o.n,description:o.d,material:W[o.w],category:o.group}}))}})
document.head.append(ld)
if(typeof location!=='undefined'&&location.hostname==='katalog-pila-zeleznice.vercel.app'&&location.hash==='#doprava')delivery(data.find(o=>o.n==='Doprava'))

})()