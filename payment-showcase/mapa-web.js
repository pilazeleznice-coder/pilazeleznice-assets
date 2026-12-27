(() => {
const faq = document.querySelector('#pz-footer-bundle #pz-faq');
if (!faq || document.getElementById('mapa-pily')) return;
const host = document.createElement('section');
host.id = 'mapa-pily';
host.tabIndex = -1;
host.setAttribute('aria-label', 'Kde nás najdete?');
const root = host.attachShadow({mode:'open'});
root.innerHTML = "<style>\n*{box-sizing:border-box}\n:host{display:block;box-sizing:border-box;padding:20px clamp(10px,2vw,24px);background:#25982f;color:#163e20;font:16px/1.5 system-ui,sans-serif;scroll-margin-top:96px}\n.layout{width:min(1200px,100%);margin:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:16px;padding:clamp(12px,2vw,24px);background:#d0ebc7;border-radius:26px}\n.info{padding:clamp(20px,4vw,42px);border-radius:19px;background:#10471d;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}\n.pin{font-size:1.55rem;color:#d0ebc7}\nh1{font-size:clamp(26px,4vw,44px);line-height:1.09;letter-spacing:-.04em;margin:10px 0 16px}\naddress{font-style:normal;color:#e5f2df}\n.phone{color:#fff;text-underline-offset:4px;padding-block:4px}\n.actions{display:grid;justify-items:start;gap:12px;margin-top:24px}\nbutton{font:inherit;font-weight:650;cursor:pointer;border:0;border-radius:12px;padding:9px 14px}\n.copy{background:#d0ebc7;color:#10471d}\n.status{min-height:1.5em;margin:0;color:#e5f2df;font-size:.85rem}\n.map{min-width:0;display:grid;gap:10px}\n.switch{display:flex;gap:5px;flex-wrap:wrap}\n.switch button{background:#edf6e9;color:#163e20}\n.switch button[aria-pressed=true]{background:#10471d;color:#fff}\n .map-external{justify-self:end;color:#10471d;font-size:.9rem;text-underline-offset:3px}\niframe{display:block;width:100%;height:clamp(340px,43vw,510px);border:0;border-radius:18px;background:#e8f1e4}\nbutton:focus-visible,a:focus-visible{outline:2px solid #ba7a13;outline-offset:3px}\n@media(max-width:730px){.layout{grid-template-columns:1fr}.actions{margin-top:16px}iframe{height:clamp(310px,80vw,420px)}}\n\n.info{justify-content:space-between;gap:24px}\n.pin{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#ffffff14;font-weight:700}\naddress{margin-top:4px}\n.actions{width:100%;margin-top:0;gap:9px}\n.directions,.copy{width:100%;display:block;text-align:left;padding:11px 14px;border-radius:12px;font-weight:700}\n.directions{background:#d0ebc7;color:#10471d;text-decoration:none}\n.copy{background:transparent;color:#fff;border:1px solid #ffffff50}\n.phone{display:block;width:100%;margin-top:6px;padding-top:12px;border-top:1px solid #ffffff35;font-weight:650}\n.status:empty{display:none}\n@media(max-width:730px){.info{gap:18px}}\n\n.map{display:flex;flex-direction:column;justify-content:center;gap:12px;align-items:flex-start}\n.switch{position:relative;isolation:isolate;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;width:min(100%,302px);padding:4px;border:0;border-radius:24px;overflow:hidden;background:#e8f3e4}\n.switch::before{content:\"\";position:absolute;z-index:-1;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/2);border-radius:14px;background:#c4e3ba;transition:transform 240ms cubic-bezier(.22,.7,.25,1)}\n.switch[data-active=\"mapy\"]::before{transform:translateX(100%)}\n.switch button,.switch button[aria-pressed=true]{background:transparent;color:#10471d;font-size:.92rem;padding:10px 6px}\n.switch button[aria-pressed=true]{font-weight:780}\n.map-frame{width:100%;overflow:hidden;padding:0;border-radius:20px;background:#e8f3e4}\n.map-frame iframe{border-radius:20px}\n.map-external{align-self:flex-end;margin-top:8px}\n@media(prefers-reduced-motion:reduce){.switch::before{transition:none}}\n\n.info{padding:0;gap:0;overflow:hidden}\n.info-photo{display:block;width:100%;height:auto;aspect-ratio:2.16;object-fit:cover}\n.info-body{width:100%;padding:clamp(18px,2.4vw,32px);display:grid;gap:20px}\n.info-body h1{margin-top:0}\n\n.layout{gap:clamp(12px,2vw,22px);box-shadow:0 12px 36px #10471d22}\n.switch{border-radius:16px;background:#e8f3e4}\n.switch::before{background:#c9e6c1;border-radius:12px}\n.info-photo{aspect-ratio:1.9;object-position:center 57%}\n.info-body{gap:16px}\nh1{font-size:clamp(25px,3vw,38px)}\n.copy{border:0;background:#ffffff14}\n.phone{border-top:0}\n.map-external{margin:0}\n\n.map-external{align-self:flex-end;display:inline-flex;align-items:center;gap:8px;\n  min-height:44px;padding:8px 16px;border-radius:999px;background:#edf6e9;\n  color:#10471d;font-weight:700;text-decoration:none;transition:background-color .2s}\n.map-external:hover{background:#bddfb3}\n@media(prefers-reduced-motion:reduce){.map-external{transition:none}}\n\n.visit-contact{display:grid;gap:6px;border-top:1px solid #ffffff3d;padding-top:13px;min-width:0}\n.visit-contact h2{margin:0 0 2px;color:#d0ebc7;font-size:.95rem}\n.visit-contact a{color:white;overflow-wrap:anywhere;text-underline-offset:3px}\n</style><section class=\"layout\" aria-labelledby=\"heading\">\n<section class=\"info\" aria-labelledby=\"heading\">\n  <img class=\"info-photo\" src=\"https://platby-pila-zeleznice.vercel.app/pila-mapa.webp\" alt=\"Letní pohled na areál Pily Železnice a uskladněné řezivo\">\n  <div class=\"info-body\">\n  <div>\n  <h1 id=\"heading\">Kde nás najdete?</h1>\n  <address><strong>Pila Železnice</strong><br>Nádražní 349, 507 13 Železnice</address>\n  </div>\n  <div class=\"actions\">\n    <a class=\"directions\" href=\"https://www.google.com/maps/dir/?api=1&amp;destination=50.4628041667%2C15.3750336111&amp;travelmode=driving&amp;dir_action=navigate\" target=\"_blank\" rel=\"noopener\">Spustit navigaci ↗</a>\n    <button class=\"copy\" type=\"button\">Zkopírovat adresu</button>\n    <p class=\"status\" role=\"status\"></p>\n  </div>\n  <div class=\"visit-contact\">\n    <h2>Kontakt</h2>\n    <a href=\"tel:+420773214618\">+420 773 214 618</a>\n    <a href=\"mailto:info@pilazeleznice.cz\">info@pilazeleznice.cz</a>\n  </div>\n  </div>\n</section>\n<section class=\"map\" aria-label=\"Mapa příjezdu\">\n  <div class=\"switch\" data-active=\"google\" role=\"group\" aria-label=\"Poskytovatel mapy\">\n    <button type=\"button\" data-map=\"google\" aria-pressed=\"true\" aria-controls=\"map\">Google Maps</button>\n    <button type=\"button\" data-map=\"mapy\" aria-pressed=\"false\" aria-controls=\"map\">Mapy.com</button>\n  </div>\n  <div class=\"map-frame\"><iframe id=\"map\" title=\"Pila Železnice – satelitní mapa Google\" data-src=\"https://maps.google.com/maps?q=50.4628041667%2C15.3750336111&amp;t=k&amp;z=17&amp;hl=cs&amp;output=embed\" allowfullscreen></iframe></div>\n  <a class=\"map-external\" href=\"https://www.google.com/maps/search/?api=1&amp;query=50.4628041667%2C15.3750336111\" target=\"_blank\" rel=\"noopener\">Otevřít v novém okně <span aria-hidden=\"true\">↗</span></a>\n</section>\n</section>";
faq.before(host);

const layout = root.querySelector('.layout');
const info = root.querySelector('.info-body');
const actions = root.querySelector('.actions');
const mapSection = root.querySelector('.map');
const compact = window.matchMedia('(max-width: 730px)');
function placeMap() {
  const parent = compact.matches ? info : layout;
  if (mapSection.parentNode === parent) return;
  const before = compact.matches ? actions : null;
  if (typeof parent.moveBefore === 'function') parent.moveBefore(mapSection, before);
  else parent.insertBefore(mapSection, before);
}
placeMap();
compact.addEventListener('change', placeMap);

const frame = root.querySelector('#map');
const external = root.querySelector('.map-external');
const directions = root.querySelector('.directions');
const maps = {
  mapy: {
    url: 'https://mapy.com/cs/letecka?x=15.3750336111&y=50.4628041667&z=17&source=firm&id=1971252&widgetFirmy=1971252&frame=1',
    title: 'Pila Železnice – letecká mapa Mapy.com',
    directions: 'https://mapy.com/fnc/v1/route?end=15.3750336111%2C50.4628041667&routeType=car_fast&navigate=true',
    external: 'https://mapy.com/cs/letecka?x=15.3750336111&y=50.4628041667&z=17&source=firm&id=1971252&widgetFirmy=1971252'
  },
  google: {url: frame.dataset.src, title: frame.title, external: external.href, directions: directions.href}
};
const loadMap = () => {
  if (!frame.hasAttribute('src')) frame.src = frame.dataset.src;
};
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) {
    loadMap();
    observer.disconnect();
  }
}, {rootMargin:'240px'}) : null;
if (observer) observer.observe(frame);
else loadMap();

const buttons = [...root.querySelectorAll('[data-map]')];
for (const button of buttons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const map = maps[button.dataset.map];
    button.parentElement.dataset.active = button.dataset.map;
    frame.title = map.title;
    frame.src = map.url;
    external.href = map.external;
    directions.href = map.directions;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
  });
}
root.querySelector('.copy').addEventListener('click', async () => {
  const status = root.querySelector('.status');
  try {
    await navigator.clipboard.writeText('Nádražní 349, 507 13 Železnice');
    status.textContent = 'Adresa zkopírována.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(root.querySelector('address'));
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Adresa je označená. Zkopírujte ji klávesami Ctrl+C.';
  }
});
})();
