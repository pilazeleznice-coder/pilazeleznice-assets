(function(){
'use strict';
const base = new URL('.',document.currentScript.src);
function init(){
if(location.hostname.endsWith('pilazeleznice.cz') && !/^\/(nasi-partneri|spoluprace-partneri|zkouska)\/?$/.test(location.pathname))return;
if(new URLSearchParams(location.search).get('webnode')==='1'||document.getElementById('pz-spoluprace'))return;
const area=document.querySelector('main.l-m > .sw > .sw-c');
if(!area)return;
const host=document.createElement('div');
host.id='pz-spoluprace';
const root=host.attachShadow({mode:'open'});
const $=q=>root.querySelector(q);
root.innerHTML="\u003cstyle>\n:host{display:block;width:100%;container-type:inline-size;background:#25982F;color:#123e31;font:16px/1.55 Arial,sans-serif;text-align:left;letter-spacing:normal}\n*{box-sizing:border-box}h1,h2,p,dd{margin:0}p,.extra{color:#486458}\n.hero{background:#e2eee2;position:relative;overflow:hidden}\n#art{position:absolute;height:100%;right:0;bottom:0}\n.wrap{width:min(1160px,91%);margin:auto;position:relative}\n.intro{padding:clamp(40px,5cqw,76px) 0;background:linear-gradient(90deg,#e2eee2 10%,#e2eee2e8 33%,transparent 68%)}\nsmall{display:flex;align-items:center;gap:12px;font:bold 12px Arial;letter-spacing:2px;color:#32694c}\nsmall:before{content:\"\";width:32px;height:2px;background:#a17a3b}\nh1{font:bold clamp(40px,5.6cqw,70px)/1.1 Georgia,serif;letter-spacing:-.045em;margin:15px 0}\n.intro p{max-width:min(47%,490px);font-size:clamp(16px,1.55cqw,19px)}\n.filters,.links{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.filters{padding:30px 0 24px}\nbutton,a,summary{font:bold 14px/1.35 Arial,sans-serif;cursor:pointer;color:#17553c}\nbutton{border-radius:24px;padding:12px 19px;border:1px solid #d2e0d5;background:white}\nbutton:hover{background:#e2eee2}button[aria-pressed=true],aside a{background:#15523a;color:white;border-color:#15523a}\noutput{margin-left:auto;font-size:14px;color:#486458}\n.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;align-items:start;padding-bottom:48px}\narticle,aside{border-radius:20px;overflow:hidden;border:1px solid #dbe5dc;background:white;box-shadow:0 6px 21px #153d2a08}\narticle:not([hidden]){display:flex;flex-direction:column;min-height:410px}\n.pic{height:156px;display:grid;place-items:center;overflow:hidden;border-bottom:1px solid #edf1ed}\nimg{width:100%;height:156px;object-fit:contain}\n.p0 img{height:125px}.p1 img{height:116px}.p2 img{transform:scale(1.38)}.p4 img{object-fit:cover;object-position:50% 56%}\n.info,aside{padding:24px;display:flex;flex-direction:column;align-items:flex-start;flex:1}\nspan{font:bold 12px Arial;padding:6px 11px;background:#e6f3e7;color:#216243;border-radius:20px}\n[data-cat=Doprava] span{background:#e6eff9;color:#235284}\n[data-cat=Dřevostavby] span{background:#fcf0dc;color:#82551a}\n[data-cat^=Ochrana] span{background:#faeae6;color:#813929}\nh2{font-size:clamp(21px,2.1cqw,25px);line-height:1.2;letter-spacing:-.65px;margin:14px 0 9px}\n.info p,aside p{font-size:15px;padding-bottom:22px}\ndetails{margin-top:auto;width:100%;border-top:1px solid #e1ebe4}\nsummary{display:flex;align-items:center;justify-content:space-between;padding-top:16px;list-style:none}summary::-webkit-details-marker{display:none}\nsummary:after{content:\"+\";font:22px/28px Arial;text-align:center;width:28px;background:#eaf4ea;border-radius:50%}details[open] summary:after{content:\"−\"}\n.extra{font-size:15px;margin-top:12px}\ndl{display:grid;grid-template-columns:1fr auto;gap:6px}dd{font-weight:bold;text-align:right}\n.links{margin-top:16px;gap:16px}a{text-underline-offset:4px}a:hover,summary:hover{color:#347f4c}\naside[hidden]{display:none}aside{background:#e0ede0;min-height:410px;justify-content:center;padding:clamp(22px,3cqw,42px);position:relative}\naside:before{content:\"\";background:repeating-radial-gradient(ellipse at center,transparent 0 8px,#47835226 9px 10px);position:absolute;width:320px;height:250px;top:-145px;right:-110px;transform:rotate(32deg);border-radius:50%}\naside .pz-brand{width:88px;height:auto;position:relative;flex:none}aside h2{font: bold 32px/1.1 Georgia,serif;margin:16px 0 14px}\naside a{border-radius:30px;padding:14px 20px;text-decoration:none}aside a:hover{background:#0b3526;color:white}\n@container(max-width:980px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}output{display:none}.intro{background:linear-gradient(90deg,#e2eee2 15%,#e2eee2ed 42%,transparent 82%)}.intro p{max-width:56%}button{padding:11px 15px}}\n@container(max-width:660px){.intro{padding:32px 0 48cqw;background:none}.intro p{max-width:100%}#art{height:auto;width:145%;right:-6%}.grid{grid-template-columns:1fr}.filters{padding:20px 0;gap:6px}button{padding:11px 12px;font-size:13px}article:not([hidden]),aside{min-height:0}.info{padding:20px}.pic,.pic img{height:140px}.p0 img,.p1 img{height:110px}aside h2{font-size:28px}}\n\u003c/style>\u003cdiv class=\"layout\">\u003cdiv class=\"hero\">\u003cdiv class=\"wrap intro\">\u003csmall>SPOLUPRÁCE\u003c/small>\u003ch1>Naši partneři\u003c/h1>\u003cp>Hledáte tesaře, stavitele dřevostavby nebo dopravu s hydraulickou rukou? Vyberte si obor a prohlédněte si nabídku našich partnerů.\u003c/p>\u003c/div>\u003c/div>\u003cdiv class=\"wrap\">\u003cdiv class=\"filters\" role=\"group\" aria-label=\"Obor partnera\">\u003cbutton type=\"button\" aria-pressed=\"true\">Všichni\u003c/button>\u003cbutton type=\"button\" aria-pressed=\"false\">Tesařství\u003c/button>\u003cbutton type=\"button\" aria-pressed=\"false\">Truhlářství\u003c/button>\u003cbutton type=\"button\" aria-pressed=\"false\">Ochrana dřeva\u003c/button>\u003cbutton type=\"button\" aria-pressed=\"false\">Doprava\u003c/button>\u003coutput aria-live=\"polite\">\u003c/output>\u003c/div>\u003cp class=\"empty\" role=\"status\" hidden>V kategorii Truhlářství zatím nemáme žádné partnery.\u003c/p>\u003cdiv class=\"grid\">\u003carticle data-cat=\"Tesařství\">\u003cdiv class=\"pic p0\">\u003cimg src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000417-5f9565f958/20250902111723_001.jpeg?ph=d626f3e446\" alt=\"Tesařství Hyršal\" loading=\"lazy\">\u003c/div>\u003cdiv class=\"info\">\u003cspan>Tesařství\u003c/span>\u003ch2>Tesařství Hyršal\u003c/h2>\u003cp>Montáž a rekonstrukce střech, opravy stodol a stavba pergol.\u003c/p>\u003cdetails>\u003csummary>Podrobnosti\u003c/summary>\u003cdiv class=\"extra\">Firma staví také přístřešky a ploty. U starších střech zajišťuje opravy i kompletní rekonstrukce.\u003c/div>\u003cdiv class=\"links\">\u003ca href=\"https://www.firmy.cz/detail/13230717-tesarstvi-hyrsal-kopidlno.html\" target=\"_blank\" rel=\"noopener noreferrer\">Profil na Firmy.cz ↗\u003c/a>\u003c/div>\u003c/details>\u003c/div>\u003c/article>\u003carticle data-cat=\"Dřevostavby\">\u003cdiv class=\"pic p1\">\u003cimg src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000524-44e4d44e50/Logo%20KHD%20vektor_page-0001.jpeg?ph=d626f3e446\" alt=\"KHD Dřevostavby\" loading=\"lazy\">\u003c/div>\u003cdiv class=\"info\">\u003cspan>Dřevostavby\u003c/span>\u003ch2>KHD Dřevostavby\u003c/h2>\u003cp>Klasické vázané krovy, roubenky a další dřevostavby.\u003c/p>\u003cdetails>\u003csummary>Podrobnosti\u003c/summary>\u003cdiv class=\"extra\">Do nabídky patří také garáže, krytá stání, pergoly, altány, přístřešky a zahradní domky.\u003c/div>\u003cdiv class=\"links\">\u003ca href=\"https://khdcz.cz/\" target=\"_blank\" rel=\"noopener noreferrer\">Web KHD ↗\u003c/a>\u003c/div>\u003c/details>\u003c/div>\u003c/article>\u003carticle data-cat=\"Ochrana dřeva\">\u003cdiv class=\"pic p2\">\u003cimg src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000586-d3035d3037/Bochemit%20LOGO-1.jpeg?ph=d626f3e446\" alt=\"Bochemit Wood Care s.r.o.\" loading=\"lazy\">\u003c/div>\u003cdiv class=\"info\">\u003cspan>Ochrana dřeva\u003c/span>\u003ch2>Bochemit Wood Care s.r.o.\u003c/h2>\u003cp>Přípravky na ochranu dřeva proti dřevokazným škůdcům.\u003c/p>\u003cdetails>\u003csummary>Podrobnosti\u003c/summary>\u003cdiv class=\"extra\">Bochemit se ochraně dřeva věnuje přes 50 let. Vyvíjí vlastní receptury a své přípravky nabízí napříč Evropou.\u003c/div>\u003cdiv class=\"links\">\u003ca href=\"https://www.bochemit.eu\" target=\"_blank\" rel=\"noopener noreferrer\">Web Bochemit ↗\u003c/a>\u003c/div>\u003c/details>\u003c/div>\u003c/article>\u003carticle data-cat=\"Tesařství\">\u003cdiv class=\"pic p3\">\u003cimg src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000811-e71d1e71d3/IMG-20260609-WA0000.jpeg?ph=d626f3e446\" alt=\"Tesařství Hnízdo\" loading=\"lazy\">\u003c/div>\u003cdiv class=\"info\">\u003cspan>Tesařství\u003c/span>\u003ch2>Tesařství Hnízdo\u003c/h2>\u003cp>Tradiční tesařské spoje a ozdobné zakončení trámů.\u003c/p>\u003cdetails>\u003csummary>Podrobnosti\u003c/summary>\u003cdiv class=\"extra\">Od roku 2016 kombinuje tradiční řemeslo s moderními postupy. Při spojování dřeva používá čepy, dlaby a kolíky.\u003c/div>\u003cdiv class=\"links\">\u003ca href=\"https://www.firmy.cz/detail/13457192-tesarstvi-hnizdo-jicin-jicin-nove-mesto.html\" target=\"_blank\" rel=\"noopener noreferrer\">Profil na Firmy.cz ↗\u003c/a>\u003ca href=\"https://www.instagram.com/tesarstvi_hnizdo/\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram ↗\u003c/a>\u003c/div>\u003c/details>\u003c/div>\u003c/article>\u003carticle data-cat=\"Doprava\">\u003cdiv class=\"pic p4\">\u003cimg src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000834-7290272903/20260923_105418.jpeg?ph=d626f3e446\" alt=\"Autodoprava Babák\" loading=\"lazy\">\u003c/div>\u003cdiv class=\"info\">\u003cspan>Doprava\u003c/span>\u003ch2>Autodoprava Babák\u003c/h2>\u003cp>Jakub Babák přepravuje náklady autem s hydraulickou rukou do 50 km od Jičína.\u003c/p>\u003cdetails>\u003csummary>Podrobnosti\u003c/summary>\u003cdiv class=\"extra\">\u003cdl>\u003cdt>Ložná plocha\u003c/dt>\u003cdd>6 × 2,4 m\u003c/dd>\u003cdt>Nosnost vozu\u003c/dt>\u003cdd>9 t\u003c/dd>\u003cdt>Nosnost ruky\u003c/dt>\u003cdd>1,3–2,4 t\u003c/dd>\u003c/dl>\u003c/div>\u003cdiv class=\"links\">\u003ca href=\"https://rejstrik.penize.cz/ares/24447706-jakub-babak\" target=\"_blank\" rel=\"noopener noreferrer\">Výpis z rejstříku ↗\u003c/a>\u003c/div>\u003c/details>\u003c/div>\u003c/article>\u003caside>\u003cimg class=\"pz-brand\" src=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000773-e8038e8039/Logo%20fin%C3%A1le%20o%C5%99%C3%ADznut%C3%A9-1.png?ph=d626f3e446\" alt=\"Pila Železnice\" width=\"531\" height=\"546\">\u003ch2>Chcete s námi spolupracovat?\u003c/h2>\u003cp>Napište nám, čemu se věnujete a jak bychom mohli spolupracovat.\u003c/p>\u003ca href=\"https://www.pilazeleznice.cz/kontakt/\">Kontaktujte nás →\u003c/a>\u003c/aside>\u003c/div>\u003c/div>\u003c/div>";
const cards=[...root.querySelectorAll('article')],buttons=[...root.querySelectorAll('button')];
function filter(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 cards.forEach(c=>{c.hidden=i!==0&&c.dataset.cat!==buttons[i].textContent;if(c.hidden)c.querySelector('details').open=false});
 $('output').textContent='Počet firem: '+cards.filter(c=>!c.hidden).length;
 $('aside').hidden=i!==0;
 $('.empty').hidden=cards.some(c=>!c.hidden);
 $('.grid').hidden=!$('.empty').hidden;
}
buttons.forEach((b,i)=>b.onclick=()=>filter(i));
filter(0);

host.style.setProperty('--photo',"url('"+new URL('pila-20260324.webp',base).href+"')");
const deck=document.createElement('div');
deck.className='deck';
deck.setAttribute('role','region');
deck.setAttribute('aria-label','Prezentace partnerů');
deck.innerHTML=`<style>
.intro{display:grid;grid-template-columns:1fr 44%;gap:5%;align-items:center;padding:40px 0}
.intro p{max-width:490px}
#art{right:-4%;height:100%}
.deck{background:white;border-radius:22px;box-shadow:0 12px 32px #123e3126;overflow:hidden;width:100%;max-width:495px;justify-self:center}
.stage{display:grid;height:clamp(195px,19cqw,254px);overflow:hidden}
.stage img{grid-area:1/1;width:100%;height:100%;min-height:0;min-width:0;object-fit:contain;opacity:0;transition:opacity .55s}
.stage{grid-template-rows:100%;grid-template-columns:100%}
.stage img:nth-child(1){padding:14px}
.stage img:nth-child(2){padding:18px}
.stage img:nth-child(3){transform:scale(1.34)}
.stage img:nth-child(5){object-fit:cover}
.stage img.active{opacity:1}
.bar{display:flex;align-items:center;justify-content:center;gap:4px;padding:8px 4px;border-top:1px solid #e6eee6}
.bar button{display:grid;place-items:center;padding:0;border:0;height:36px;width:36px;border-radius:50%;font:24px/1 Arial;background:#edf5ee}
.bar button:hover{background:#dcebdd}
.bar .dot{width:24px;background:transparent}
.dot:before{content:"";width:8px;height:8px;border-radius:10px;background:#bed1c4}
.dot[aria-current=true]:before{width:21px;background:#185638}
.bar .pause{font:bold 13px Arial;margin-left:6px}
@container(max-width:740px){.intro{display:block;padding:28px 0}.intro p{max-width:none}.deck{margin:22px auto 0}.stage{height:clamp(164px,50cqw,230px)}#art{height:auto;bottom:0;width:210%}.bar{gap:1px}.bar .dot{width:22px}}
@media(prefers-reduced-motion:reduce){.stage img{transition:none}}
 
:host{box-sizing:border-box;padding:20px clamp(10px,2vw,24px);background:#25982F}
.layout{width:min(1200px,100%);margin:auto;padding:clamp(12px,2vw,24px);background:#D0EBC7;border-radius:26px;container-type:inline-size}
.wrap{width:100%;margin:0}
.hero{background:#10471d;border-radius:19px;isolation:isolate}
.hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,43,22,.92),rgba(6,43,22,.73) 30%,rgba(6,43,22,.1) 59%),var(--photo) 30% 53%/cover}
.intro{background:none;padding:clamp(24px,3cqw,42px);grid-template-columns:45% 36%;gap:19%;color:white}
.intro p{color:white;max-width:415px;text-shadow:0 1px 5px #102f23}
small{color:#e1f6d9}small:before{background:#e5ba6b}
.deck{border-radius:16px}
.stage{height:clamp(165px,17cqw,210px)}
.bar{gap:1px}
.grid{padding:0;gap:18px}
.grid[hidden]{display:none}
.filters{padding:22px 0}
.empty{padding:32px 16px;text-align:center;background:#fff;border-radius:18px}
@container(max-width:900px){.intro{grid-template-columns:46% 45%;gap:9%}.bar .dot{width:20px}}
@container(max-width:740px){
.intro{padding:24px 16px 16px;display:block}
.intro p{max-width:480px}
.hero:before{background:linear-gradient(#082a17ed 0%,#082a17aa 32%,transparent 55%,#0d371d38 95%),var(--photo) 54% 50%/cover}
.deck{margin:clamp(100px,28cqw,160px) auto 0;max-width:365px}
.stage{height:clamp(134px,48cqw,190px)}
.bar button{width:32px;height:34px}.bar .dot{width:18px}.bar .pause{margin:0}
.dot[aria-current=true]:before{width:16px}
}
@container(max-width:350px){.info{padding:16px}.filters button{padding:10px;font-size:12px}h1{font-size:34px}.bar .dot{width:16px}}
</style><div class="stage"></div><div class="bar"><button type="button" aria-label="Předchozí partner">‹</button><button type="button" aria-label="Další partner">›</button><button type="button" class="pause"></button></div>`;
const intro=$('.intro'),copy=document.createElement('div');
copy.append(...intro.childNodes);
intro.append(copy,deck);
const [prev,next,pause]=deck.querySelectorAll('button'),stage=$('.stage');
const slides=cards.map(c=>{
 const pic=c.querySelector('img').cloneNode();
 pic.loading='eager';
 stage.append(pic);
 const dot=document.createElement('button');
 dot.type='button';dot.className='dot';dot.setAttribute('aria-label',pic.alt);
 next.before(dot);
 return {pic,dot};
});
let index=0,timer,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function schedule(){
 clearTimeout(timer);
 if(playing&&!document.hidden&&host.isConnected)timer=setTimeout(()=>show(index+1),4500);
 pause.innerHTML=playing?'<svg width="14" height="14" fill="currentColor"><path d="M2 1h3v12H2zM9 1h3v12H9z"/></svg>':'<svg width="14" height="14" fill="currentColor"><path d="M3 1L13 7 3 13Z"/></svg>';
 pause.setAttribute('aria-label',playing?'Pozastavit prezentaci':'Spustit prezentaci');
}
function show(i){
 index=(i+slides.length)%slides.length;
 slides.forEach(({pic,dot},j)=>{
 pic.classList.toggle('active',j===index);
 pic.setAttribute('aria-hidden',String(j!==index));
 dot.setAttribute('aria-current',String(j===index));
 });
 schedule();
}
slides.forEach(({dot},j)=>dot.onclick=()=>show(j));
prev.onclick=()=>show(index-1);
next.onclick=()=>show(index+1);
pause.onclick=()=>{playing=!playing;schedule()};
let startX,startY;
stage.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY};
stage.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-startX;if(Math.abs(dx)>Math.max(45,Math.abs(t.clientY-startY)))show(index+(dx<0?1:-1))};
document.addEventListener('visibilitychange',schedule);
area.prepend(host);
if(!host.isConnected)return;
show(0);

for(const el of area.children){
 if(!el.matches('section.s-hc,section.s-basic')||el.querySelector('#mapa-pily,#pz-footer-bundle'))continue;
 const heading=el.querySelector('h1,h2')?.textContent.trim()||'';
 if(el.matches('.s-hc') && (/^(naši partneři|spolupráce|zkouška)$/i.test(heading)||(!el.textContent.trim()&&!el.querySelector('img,video,iframe,button,a')))||el.matches('.s-basic') && (/^(tesařství hyršal|zkouška)$/i.test(heading)||el.querySelector('a[href*="tesarstvi-hyrsal"]')||!el.textContent.trim()&&!el.querySelector('img,video,iframe,button,a,form'))){
 el.style.setProperty('display','none','important');
 }
}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
