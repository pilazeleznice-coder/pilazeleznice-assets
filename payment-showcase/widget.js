(() => {
  'use strict';
  const script = document.currentScript;
  const base = new URL('.', script.src);
  const logos = [
    ['Visa', 'visa.svg'], ['VPay', 'vpay.webp'],
    ['Mastercard', 'mastercard.webp'], ['Maestro', 'maestro.webp'],
    ['Google Pay', 'google-pay.svg'], ['Apple Pay', 'apple-pay.svg'],
    ['KB SmartPay', 'kb-smartpay.svg']
  ];
  const mount = () => {
    if (document.querySelector('[data-pz-payment-version="2026-12-17"]')) return;
    const old = document.querySelector('.pzfaqpay-widget, .plw-alt-widget, .payment-logo-widget');
    const anchor = document.getElementById('pz-payment-showcase');
    const host = document.createElement('div');
    host.dataset.pzPaymentVersion = '2026-12-17';
    host.style.cssText = 'display:block;width:100%;min-width:0;max-width:100%;overflow:hidden;box-sizing:border-box';
    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      :host{display:block;width:100%;min-width:0}
      *{box-sizing:border-box}
      .strip{--speed:28s;--height:52px;--gap:85px;--fade:clamp(35px,8vw,130px);--green:#269b32;width:100%;overflow:hidden;position:relative;background:var(--green);padding:20px 0}
      .strip::before,.strip::after{content:"";position:absolute;top:0;bottom:0;width:var(--fade);z-index:2;pointer-events:none}
      .strip::before{left:0;background:linear-gradient(to right,var(--green),transparent)}
      .strip::after{right:0;background:linear-gradient(to left,var(--green),transparent)}
      .track{display:flex;width:max-content;animation:pzScroll var(--speed) linear infinite;will-change:transform}
      .row{display:flex;align-items:center;gap:var(--gap);padding-right:var(--gap);flex-shrink:0}
      img{height:var(--height);width:auto;max-width:150px;object-fit:contain;display:block;flex-shrink:0}
      @keyframes pzScroll{from{transform:translateX(0)}to{transform:translateX(-25%)}}
      @media(max-width:768px){.strip{--height:38px;--gap:55px;--speed:22s;padding:16px 0}img{max-width:115px}}
    `;
    const strip = document.createElement('section');
    strip.className = 'strip';
    strip.setAttribute('aria-label', 'Přijímáme platební karty a mobilní platby');
    const track = document.createElement('div');
    track.className = 'track';
    for (let copy = 0; copy < 4; copy++) {
      const row = document.createElement('div');
      row.className = 'row';
      if (copy) row.setAttribute('aria-hidden', 'true');
      logos.forEach(([label, file]) => {
        const img = document.createElement('img');
        img.src = new URL('assets/' + file, base).href;
        img.alt = copy ? '' : label;
        img.decoding = 'async';
        img.loading = 'eager';
        row.appendChild(img);
      });
      track.appendChild(row);
    }
    strip.appendChild(track);
    root.append(style, strip);
    if (old) old.replaceWith(host);
    else if (anchor) anchor.appendChild(host);
    else script.insertAdjacentElement('beforebegin', host);
    // Opraví i stejná platební loga v odpovědi FAQ.
    const matchers = [/VBM_bluRGB|\/visa\./i, /vpay-logo/i, /ma_symbol/i, /ms_hrz|ms_vrt/i, /google-pay-mark/i, /Apple_Pay_Mark/i, /KB_SP_logo/i];
    document.querySelectorAll('#pz-faq img').forEach(img => {
      const index = matchers.findIndex(pattern => pattern.test(img.getAttribute('src') || ''));
      if (index >= 0) img.src = new URL('assets/' + logos[index][1], base).href;
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
