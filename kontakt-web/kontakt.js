/* Pila Železnice – Kontakt, 27. 12. 2026 */
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  if (new URLSearchParams(location.search).get('webnode') === '1') return;
  const logoUrl = new URL('logo.png', base).href;
  const docs = [
    ['zasady-ochrany-osobnich-udaju.pdf','Zásady ochrany osobních údajů'],
    ['vyhodna-nabidka-prkna.pdf','Výhodná nabídka prken'],
    ['porizeni-fve-eu.pdf','Pořízení FVE – EU'],
    ['0677-2026.pdf','Protokol 0677/2026 – ochranný přípravek na dřevo'],
    ['0678-2026.pdf','Protokol 0678/2026 – chemicky ošetřené dřevo']
  ];
  const MARKUP = "<section class=\"pz-contact-section\">\n  <div class=\"pz-contact-card\">\n\n    <!-- HLAVIČKA -->\n    <header class=\"pz-contact-header\">\n      <div class=\"pz-contact-heading\">\n        <span class=\"pz-eyebrow\">Pila Železnice</span>\n        <h2>Kontaktní údaje</h2>\n        <span class=\"pz-heading-line\"></span>\n\n        <p>\n          Jsme připraveni vám poradit s výběrem řeziva,<br>\n          dopravou i individuální výrobou.\n        </p>\n      </div>\n\n      <img\n        class=\"pz-contact-logo\"\n        src=\"https://raw.githubusercontent.com/pilazeleznice-coder/pilazeleznice-assets/main/Logo%20fin%C3%A1le%20o%C5%99%C3%ADznut%C3%A9%20tmav%C3%A9%C3%A9%C3%A9-1.png\"\n        alt=\"Pila Železnice\"\n      >\n    </header>\n\n    <!-- KONTAKTNÍ OSOBY -->\n    <div class=\"pz-person-grid\">\n\n      <a class=\"pz-person-card\" href=\"tel:+420602112710\">\n        <span class=\"pz-person-icon\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 10c-5.33 0-8 2.67-8 5v2h16v-2c0-2.33-2.67-5-8-5Zm-5.98 5c.37-1.18 2.24-3 5.98-3s5.61 1.82 5.98 3H6.02Z\"/>\n          </svg>\n        </span>\n\n        <span class=\"pz-person-content\">\n          <strong>Majitel</strong>\n          <span class=\"pz-person-name\">Pavel Fidrmuc starší</span>\n\n          <span class=\"pz-phone\">\n            <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n              <path d=\"M6.62 10.79a15.43 15.43 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z\"/>\n            </svg>\n            +420 602 112 710\n          </span>\n        </span>\n      </a>\n\n      <a class=\"pz-person-card\" href=\"tel:+420773969112\">\n        <span class=\"pz-person-icon\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 10c-5.33 0-8 2.67-8 5v2h16v-2c0-2.33-2.67-5-8-5Zm-5.98 5c.37-1.18 2.24-3 5.98-3s5.61 1.82 5.98 3H6.02Z\"/>\n          </svg>\n        </span>\n\n        <span class=\"pz-person-content\">\n          <strong>Jednatel</strong>\n          <span class=\"pz-person-name\">Pavel Fidrmuc mladší</span>\n\n          <span class=\"pz-phone\">\n            <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n              <path d=\"M6.62 10.79a15.43 15.43 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z\"/>\n            </svg>\n            +420 773 969 112\n          </span>\n        </span>\n      </a>\n\n      <a class=\"pz-person-card\" href=\"tel:+420773214618\">\n        <span class=\"pz-person-icon\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 10c-5.33 0-8 2.67-8 5v2h16v-2c0-2.33-2.67-5-8-5Zm-5.98 5c.37-1.18 2.24-3 5.98-3s5.61 1.82 5.98 3H6.02Z\"/>\n          </svg>\n        </span>\n\n        <span class=\"pz-person-content\">\n          <strong>Šéf obchodu</strong>\n          <span class=\"pz-person-name\">Jakub Fidrmuc</span>\n\n          <span class=\"pz-phone\">\n            <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n              <path d=\"M6.62 10.79a15.43 15.43 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z\"/>\n            </svg>\n            +420 773 214 618\n          </span>\n        </span>\n      </a>\n\n    </div>\n\n    <!-- SPODNÍ ČÁST -->\n    <div class=\"pz-contact-bottom\">\n\n      <!-- FIREMNÍ ÚDAJE -->\n      <div class=\"pz-info-panel\">\n      <div class=\"pz-info-heading\">\n\n  <h3>\n    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n      <path d=\"M4 22V2h12v6h4v14H4Zm2-2h2v-2H6v2Zm0-4h2v-2H6v2Zm0-4h2v-2H6v2Zm0-4h2V6H6v2Zm4 12h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V6h-2v2Zm4 12h4V10h-4v10Zm1-7h2v2h-2v-2Zm0 4h2v2h-2v-2Z\"/>\n    </svg>\n    Firemní údaje\n  </h3>\n\n  <button\n    id=\"pz-print-company-btn\"\n    class=\"pz-print-company-btn\"\n    type=\"button\"\n    title=\"Vytisknout kartičku\"\n    aria-label=\"Vytisknout kartičku\">\n\n    <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n      <path d=\"M7 3h10a1 1 0 0 1 1 1v4H6V4a1 1 0 0 1 1-1Zm9 2H8v3h8V5ZM5 9h14a3 3 0 0 1 3 3v5a2 2 0 0 1-2 2h-2v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1H4a2 2 0 0 1-2-2v-5a3 3 0 0 1 3-3Zm3 7v3h8v-3H8Zm11-3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z\"/>\n    </svg>\n\n  </button>\n\n</div>\n\n        <div class=\"pz-info-list\">\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\">\n  <path d=\"M4 22V2h12v6h4v14H4Zm2-2h2v-2H6v2Zm0-4h2v-2H6v2Zm0-4h2v-2H6v2Zm0-4h2V6H6v2Zm4 12h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V6h-2v2Zm4 12h4V10h-4v10Z\"/>\n</svg>\n            </span>\n            <strong>Název firmy:</strong>\n            <span>Pila Železnice-Pavel Fidrmuc</span>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z\"/></svg>\n            </span>\n            <strong>Email pro zákazníky:</strong>\n            <a href=\"mailto:info@pilazeleznice.cz\">info@pilazeleznice.cz</a>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z\"/></svg>\n            </span>\n            <strong>Administrativní E-mail:</strong>\n            <a href=\"mailto:pavelfidrmuc@seznam.cz\">pavelfidrmuc@seznam.cz</a>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 12H4V7h16v10Zm-5-7h3v2h-3v-2Zm-9 0h6v2H6v-2Zm0 4h8v2H6v-2Z\"/></svg>\n            </span>\n            <strong>ID datové schránky:</strong>\n            <span>zhpq576</span>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z\"/></svg>\n            </span>\n            <strong>Adresa:</strong>\n            <a\n              href=\"https://www.google.com/maps/search/?api=1&query=N%C3%A1dra%C5%BEn%C3%AD+349%2C+507+13+%C5%BDeleznice\"\n              target=\"_blank\"\n              rel=\"noopener noreferrer\"\n            >\n              Nádražní 349, Železnice 507 13\n            </a>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M7 2h10a2 2 0 0 1 2 2v18H5V4a2 2 0 0 1 2-2Zm0 2v16h10V4H7Zm2 2h2v2H9V6Zm4 0h2v2h-2V6Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z\"/></svg>\n            </span>\n            <strong>IČO:</strong>\n            <span>65693540</span>\n          </div>\n\n          <div class=\"pz-info-row\">\n            <span class=\"pz-info-icon\">\n              <svg viewBox=\"0 0 24 24\"><path d=\"M7 2h10a2 2 0 0 1 2 2v18H5V4a2 2 0 0 1 2-2Zm0 2v16h10V4H7Zm2 2h2v2H9V6Zm4 0h2v2h-2V6Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z\"/></svg>\n            </span>\n            <strong>DIČ:</strong>\n            <span>CZ530427277</span>\n          </div>\n\n        </div>\n      </div>\n\n      <!-- DOKUMENTY -->\n      <div class=\"pz-documents-panel\">\n        <h3>\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n            <path d=\"M10 4H4v16h16V8h-8l-2-4Zm-6-2h7l2 4h9v16H2V2h2Z\"/>\n          </svg>\n          Dokumenty\n        </h3>\n\n        <div class=\"pz-document-list\">\n\n          <a\n            class=\"pz-document\"\n            href=\"https://pilazeleznice-coder.github.io/documents/zasady-ochrany-osobnich-udaju-pila-zeleznice_260727_000453.pdf\"\n            target=\"_blank\"\n            rel=\"noopener noreferrer\"\n          >\n            <span class=\"pz-document-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M6 2h8l5 5v15H6V2Zm2 2v16h9V8h-4V4H8Zm7 1.5V6h.5L15 5.5ZM9 11h6v2H9v-2Zm0 4h6v2H9v-2Z\"/>\n              </svg>\n            </span>\n\n            <span class=\"pz-document-name\">\n              Zásady ochrany<br>osobních údajů.pdf\n            </span>\n\n            <span class=\"pz-download-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M11 3h2v10.17l3.59-3.58L18 11l-6 6-6-6 1.41-1.41L11 13.17V3ZM5 19h14v2H5v-2Z\"/>\n              </svg>\n            </span>\n          </a>\n\n          <a\n            class=\"pz-document\"\n            href=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000659-a6be0a6be2/V%C3%BDhodn%C3%A1%20nab%C3%ADdka%20prkna.pdf?ph=d626f3e446\"\n            target=\"_blank\"\n            rel=\"noopener noreferrer\"\n          >\n            <span class=\"pz-document-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M6 2h8l5 5v15H6V2Zm2 2v16h9V8h-4V4H8Zm7 1.5V6h.5L15 5.5ZM9 11h6v2H9v-2Zm0 4h6v2H9v-2Z\"/>\n              </svg>\n            </span>\n\n            <span class=\"pz-document-name\">\n              Výhodná nabídka<br>prkna.pdf\n            </span>\n\n            <span class=\"pz-download-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M11 3h2v10.17l3.59-3.58L18 11l-6 6-6-6 1.41-1.41L11 13.17V3ZM5 19h14v2H5v-2Z\"/>\n              </svg>\n            </span>\n          </a>\n\n          <a\n            class=\"pz-document\"\n            href=\"https://d626f3e446.clvaw-cdnwnd.com/65d0836dd6c05632a75220caf8b1be08/200000809-cf201cf203/Povinn%C3%A1%20publicita_plak%C3%A1t%20A3_Pavel%20Fidrmuc.pdf?ph=d626f3e446\"\n            target=\"_blank\"\n            rel=\"noopener noreferrer\"\n          >\n            <span class=\"pz-document-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M6 2h8l5 5v15H6V2Zm2 2v16h9V8h-4V4H8Zm7 1.5V6h.5L15 5.5ZM9 11h6v2H9v-2Zm0 4h6v2H9v-2Z\"/>\n              </svg>\n            </span>\n\n            <span class=\"pz-document-name\">\n              Pořízení FVE-EU.pdf\n            </span>\n\n            <span class=\"pz-download-icon\">\n              <svg viewBox=\"0 0 24 24\">\n                <path d=\"M11 3h2v10.17l3.59-3.58L18 11l-6 6-6-6 1.41-1.41L11 13.17V3ZM5 19h14v2H5v-2Z\"/>\n              </svg>\n            </span>\n          </a>\n\n        </div>\n      </div>\n\n    </div>\n  </div>\n</section>\n\n";
  const CSS = "\n  .pz-contact-section,\n  .pz-contact-section * {\n    box-sizing: border-box;\n  }\n\n  .pz-contact-section {\n    width: 100%;\n    max-width: 100%;\n    padding: 38px 16px;\n    overflow: hidden;\n    background: #269b32;\n    font-family: \"Trebuchet MS\", \"Segoe UI\", Arial, sans-serif;\n    container-type: inline-size;\n  }\n\n  .pz-contact-card {\n    width: 100%;\n    max-width: 980px;\n    margin: 0 auto;\n    padding: 42px;\n    overflow: hidden;\n    border-radius: 26px;\n    background: #fff;\n    box-shadow: 0 22px 56px rgba(0, 0, 0, 0.18);\n  }\n\n  /* HLAVIČKA */\n\n  .pz-contact-header {\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-between;\n    gap: 30px;\n    margin-bottom: 36px;\n  }\n\n  .pz-contact-heading {\n    min-width: 0;\n  }\n\n  .pz-eyebrow {\n    display: block;\n    margin-bottom: 14px;\n    color: #26762d;\n    font-size: 15px;\n    font-weight: 700;\n    letter-spacing: 1.4px;\n    text-transform: uppercase;\n  }\n\n  .pz-contact-heading h2 {\n    margin: 0;\n    color: #092c23;\n    font-size: clamp(38px, 5vw, 58px);\n    font-weight: 700;\n    line-height: 1.05;\n  }\n\n  .pz-heading-line {\n    display: block;\n    width: 52px;\n    height: 4px;\n    margin: 22px 0;\n    border-radius: 99px;\n    background: #26762d;\n  }\n\n  .pz-contact-heading p {\n    margin: 0;\n    color: #263c38;\n    font-size: 17px;\n    line-height: 1.55;\n  }\n\n  .pz-contact-logo {\n    width: 146px;\n    max-width: 22%;\n    height: auto;\n    object-fit: contain;\n  }\n\n  /* KONTAKTNÍ KARTY */\n\n  .pz-person-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 16px;\n    margin-bottom: 34px;\n  }\n\n  .pz-person-card {\n    display: grid;\n    grid-template-columns: 56px minmax(0, 1fr);\n    gap: 16px;\n    min-width: 0;\n    padding: 24px;\n    border-radius: 17px;\n    background:\n      linear-gradient(135deg, rgba(255,255,255,.03), transparent 48%),\n      #176728;\n    color: #fff;\n    text-decoration: none;\n    box-shadow: 0 12px 24px rgba(11, 77, 28, .16);\n    transition:\n      transform .22s ease,\n      box-shadow .22s ease,\n      background .22s ease;\n  }\n\n  .pz-person-card:hover {\n    background:\n      linear-gradient(135deg, rgba(255,255,255,.05), transparent 48%),\n      #218034;\n    color: #fff;\n    transform: translateY(-3px);\n    box-shadow: 0 16px 30px rgba(11, 77, 28, .22);\n  }\n\n  .pz-person-icon {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 54px;\n    height: 54px;\n    border-radius: 50%;\n    background: #fff;\n    color: #176728;\n    box-shadow: 0 7px 16px rgba(0, 0, 0, .12);\n  }\n\n  .pz-person-icon svg {\n    width: 29px;\n    height: 29px;\n    fill: currentColor;\n  }\n\n  .pz-person-content {\n    display: flex;\n    min-width: 0;\n    flex-direction: column;\n  }\n\n  .pz-person-content strong {\n    margin: 3px 0 5px;\n    font-size: 20px;\n    line-height: 1.2;\n  }\n\n  .pz-person-name {\n    min-height: 40px;\n    color: rgba(255,255,255,.92);\n    font-size: 15px;\n    line-height: 1.35;\n  }\n\n  .pz-phone {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin-top: 17px;\n    color: #fff;\n    font-size: 18px;\n    font-weight: 700;\n    line-height: 1.25;\n    white-space: nowrap;\n    transform: translateX(-18px);\n  }\n\n  .pz-phone svg {\n    width: 24px;\n    height: 24px;\n    flex: 0 0 auto;\n    fill: currentColor;\n  }\n\n  /* SPODNÍ PANELY */\n\n  .pz-contact-bottom {\n    display: grid;\n    grid-template-columns: minmax(0, 1.25fr) minmax(300px, .9fr);\n    gap: 18px;\n    align-items: stretch;\n  }\n\n  .pz-info-panel,\n  .pz-documents-panel {\n    min-width: 0;\n    padding: 28px;\n    border: 1px solid #ebefeb;\n    border-radius: 20px;\n    background: #fff;\n    box-shadow: 0 10px 26px rgba(24, 61, 31, .08);\n  }\n\n  .pz-info-panel h3,\n  .pz-documents-panel h3 {\n    display: flex;\n    align-items: center;\n    gap: 13px;\n    margin: 0 0 22px;\n    color: #092c23;\n    font-size: 26px;\n    line-height: 1.2;\n  }\n\n  .pz-info-panel h3 svg,\n  .pz-documents-panel h3 svg {\n    width: 29px;\n    height: 29px;\n    flex: 0 0 auto;\n    fill: #176728;\n  }\n\n  /* FIREMNÍ ÚDAJE */\n\n  .pz-info-list {\n    width: 100%;\n  }\n\n  .pz-info-row {\n    display: grid;\n    grid-template-columns: 32px minmax(145px, .9fr) minmax(0, 1.35fr);\n    align-items: center;\n    gap: 12px;\n    min-height: 60px;\n    padding: 13px 0;\n    border-bottom: 1px solid #e8ece8;\n    color: #263330;\n    font-size: 14px;\n    line-height: 1.45;\n  }\n\n  .pz-info-row:last-child {\n    border-bottom: none;\n  }\n\n  .pz-info-icon {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    color: #176728;\n  }\n\n  .pz-info-icon svg {\n    width: 25px;\n    height: 25px;\n    fill: currentColor;\n  }\n\n  .pz-info-row strong {\n    color: #172522;\n    font-weight: 700;\n  }\n\n  .pz-info-row a,\n  .pz-info-row > span:last-child {\n    min-width: 0;\n    color: #263330;\n    overflow-wrap: anywhere;\n  }\n\n  .pz-info-row a {\n    text-decoration: none;\n    transition: color .2s ease;\n  }\n\n  .pz-info-row a:hover {\n    color: #269b32;\n  }\n\n  /* DOKUMENTY */\n\n  .pz-document-list {\n    display: grid;\n    gap: 18px;\n  }\n\n  .pz-document {\n    display: grid;\n    grid-template-columns: 43px minmax(0, 1fr) 31px;\n    align-items: center;\n    gap: 16px;\n    min-height: 108px;\n    padding: 20px;\n    border: 1px solid #e4e9e4;\n    border-radius: 16px;\n    background: #fff;\n    color: #172522;\n    text-decoration: none;\n    box-shadow: 0 5px 14px rgba(24, 61, 31, .035);\n    transition:\n      transform .2s ease,\n      border-color .2s ease,\n      box-shadow .2s ease,\n      background .2s ease;\n  }\n\n  .pz-document:hover {\n    border-color: rgba(38, 155, 50, .38);\n    background: rgba(38, 155, 50, .035);\n    color: #172522;\n    transform: translateY(-2px);\n    box-shadow: 0 10px 22px rgba(24, 61, 31, .10);\n  }\n\n  .pz-document-icon,\n  .pz-download-icon {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    color: #176728;\n  }\n\n  .pz-document-icon svg {\n    width: 37px;\n    height: 37px;\n    fill: currentColor;\n  }\n\n  .pz-download-icon svg {\n    width: 29px;\n    height: 29px;\n    fill: currentColor;\n  }\n\n  .pz-document-name {\n    min-width: 0;\n    font-size: 16px;\n    font-weight: 600;\n    line-height: 1.4;\n    overflow-wrap: anywhere;\n  }\n\n  /* TABLET */\n\n  @media (max-width: 900px) {\n    .pz-contact-card {\n      padding: 34px;\n    }\n\n    .pz-person-grid {\n      grid-template-columns: 1fr;\n    }\n\n    .pz-person-card {\n      grid-template-columns: 56px minmax(0, 1fr);\n    }\n\n    .pz-person-name {\n      min-height: 0;\n    }\n\n    .pz-contact-bottom {\n      grid-template-columns: 1fr;\n    }\n\n    .pz-document-list {\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n\n    .pz-document {\n      grid-template-columns: 38px minmax(0, 1fr) 25px;\n      min-height: 100px;\n      padding: 17px;\n    }\n  }\n\n  /* MOBIL */\n\n  @media (max-width: 620px) {\n    .pz-contact-section {\n      padding: 24px 10px;\n    }\n\n    .pz-contact-card {\n      padding: 27px 18px;\n      border-radius: 21px;\n    }\n\n    .pz-contact-header {\n      gap: 16px;\n      margin-bottom: 28px;\n    }\n\n    .pz-contact-heading h2 {\n      font-size: 38px;\n    }\n\n    .pz-eyebrow {\n      font-size: 13px;\n    }\n\n    .pz-contact-heading p {\n      font-size: 15px;\n    }\n\n    .pz-contact-heading p br {\n      display: none;\n    }\n\n    .pz-contact-logo {\n      width: 90px;\n      max-width: 29%;\n    }\n\n    .pz-person-card {\n      padding: 20px;\n    }\n\n    .pz-phone {\n      font-size: 17px;\n    }\n\n    .pz-info-panel,\n    .pz-documents-panel {\n      padding: 22px 18px;\n      border-radius: 18px;\n    }\n\n    .pz-info-panel h3,\n    .pz-documents-panel h3 {\n      font-size: 23px;\n    }\n\n    .pz-info-row {\n      grid-template-columns: 29px minmax(0, 1fr);\n      gap: 8px 12px;\n      padding: 15px 0;\n    }\n\n    .pz-info-row strong {\n      grid-column: 2;\n    }\n\n    .pz-info-row > a,\n    .pz-info-row > span:last-child {\n      grid-column: 2;\n    }\n\n    .pz-info-icon {\n      grid-row: 1 / span 2;\n    }\n\n    .pz-document-list {\n      grid-template-columns: 1fr;\n    }\n\n    .pz-document {\n      min-height: 94px;\n    }\n  }\n\n  /* WEBNODE CONTAINER RESPONSIVENESS */\n\n  @container (max-width: 900px) {\n    .pz-person-grid {\n      grid-template-columns: 1fr;\n    }\n\n    .pz-person-name {\n      min-height: 0;\n    }\n\n    .pz-contact-bottom {\n      grid-template-columns: 1fr;\n    }\n  }\n\n  @container (max-width: 620px) {\n    .pz-contact-card {\n      padding: 27px 18px;\n    }\n\n    .pz-contact-header {\n      gap: 16px;\n    }\n\n    .pz-contact-heading h2 {\n      font-size: 38px;\n    }\n\n    .pz-contact-logo {\n      width: 90px;\n      max-width: 29%;\n    }\n\n    .pz-info-row {\n      grid-template-columns: 29px minmax(0, 1fr);\n      gap: 8px 12px;\n    }\n\n    .pz-info-row strong,\n    .pz-info-row > a,\n    .pz-info-row > span:last-child {\n      grid-column: 2;\n    }\n\n    .pz-info-icon {\n      grid-row: 1 / span 2;\n    }\n  }\n  /* TISKOVÁ IKONA U FIREMNÍCH ÚDAJŮ */\n\n.pz-info-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  width: 100%;\n  margin-bottom: 22px;\n}\n\n.pz-info-heading h3 {\n  margin: 0;\n}\n\n.pz-print-company-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  margin-left: auto;\n  padding: 0;\n  flex: 0 0 38px;\n  border: 1px solid rgba(23, 103, 40, .28);\n  border-radius: 50%;\n  background: rgba(38, 155, 50, .10);\n  color: #173f20;\n  cursor: pointer;\n  box-shadow: 0 5px 12px rgba(23, 63, 32, .08);\n  transition:\n    background .2s ease,\n    color .2s ease,\n    transform .2s ease;\n}\n\n.pz-print-company-btn:hover {\n  background: #173f20;\n  color: #fff;\n  transform: translateY(-1px);\n}\n\n.pz-print-company-btn svg {\n  width: 18px;\n  height: 18px;\n  fill: currentColor;\n}\n\n:host {display:block;width:100%;min-width:0;color:#123e31;box-sizing:border-box}\n.pz-contact-section {background:#25982f;padding:20px clamp(10px,2vw,24px);width:100%;container-type:inline-size}\n.pz-contact-card {max-width:1200px;width:100%;padding:clamp(20px,3vw,42px)}\n.pz-person-card {padding:clamp(16px,2vw,24px);gap:12px}\n.pz-person-name {min-height:0}\n.pz-phone {transform:none;white-space:normal;flex-wrap:wrap;color:#d0ebc7;text-decoration:underline;text-underline-offset:4px;font-size:clamp(16px,1.8vw,20px)}\n.pz-info-row a,.pz-info-row button.pz-copy {font:inherit;text-align:left;overflow-wrap:anywhere;min-width:0;color:#216b30;background:#e8f4e3;border:0;border-radius:6px;padding:4px 7px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;cursor:pointer;justify-self:start;max-width:100%}\n.pz-info-row a:hover,.pz-info-row button.pz-copy:hover {background:#d0ebc7;color:#10471d}\n.pz-info-row button.pz-copy:focus-visible,.pz-contact-section a:focus-visible,.pz-print-company-btn:focus-visible {outline:2px solid #10471d;outline-offset:3px}\n.pz-contact-section .pz-copy-status {min-height:1.3em;margin:8px 0 0;font-size:13px;color:#216b30}\n.pz-contact-section .pz-copy-status:empty {display:none}\n.pz-print-company-btn {background:#176728;color:#fff}\n.pz-print-company-btn:hover {background:#10471d;color:white}\n.pz-document-list {grid-template-columns:1fr;gap:12px}\n.pz-document {min-height:72px;padding:14px;gap:12px;grid-template-columns:34px minmax(0,1fr) 25px}\n.pz-document-name {color:#216b30;text-decoration:underline;text-underline-offset:3px}\n.pz-document-icon svg {width:30px;height:30px}\n.pz-download-icon svg {width:24px;height:24px}\n@container(max-width:900px){.pz-contact-bottom{grid-template-columns:1fr}.pz-person-grid{grid-template-columns:1fr}.pz-person-card{align-items:center}.pz-document-list{grid-template-columns:1fr}}\n@container(max-width:620px){.pz-info-row button.pz-copy{grid-column:2}.pz-contact-card{padding:24px 16px}.pz-contact-heading h2{font-size:clamp(27px,7vw,38px)}.pz-info-panel,.pz-documents-panel{padding:18px 14px}.pz-contact-header{gap:12px}.pz-contact-logo{max-width:25%}}\n";
  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function createRow(icon, label, value) {
    return `
      <div class="print-row">
        <div class="print-icon">${icon}</div>
        <div class="print-label">${escapeHtml(label)}</div>
        <div class="print-value">${escapeHtml(value)}</div>
      </div>
    `;
  }

  function buildPrintHtml() {
    const companyRows = [
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18v-2H3v2Zm2-4h4V7H5v10Zm6 0h8V3h-8v14Zm2-12h4v2h-4V5Zm0 4h4v2h-4V9Zm0 4h4v2h-4v-2ZM7 9h2v2H7V9Zm0 4h2v2H7v-2Z"/></svg>',
    'Název firmy',
    'Pila Železnice-Pavel Fidrmuc'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>',
    'E-mail pro zákazníky',
    'info@pilazeleznice.cz'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>',
    'Administrativní e-mail',
    'pavelfidrmuc@seznam.cz'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3V5Zm2 2v10h14V7H5Zm2 2h7v2H7V9Zm0 4h5v2H7v-2Zm9-4h1.5a1.5 1.5 0 1 1 0 3H16V9Z"/></svg>',
    'ID datové schránky',
    'zhpq576'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg>',
    'Adresa',
    'Nádražní 349, Železnice 507 13'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16v18H4V3Zm2 2v14h12V5H6Zm2 2h3v3H8V7Zm5 0h3v2h-3V7Zm0 4h3v2h-3v-2Zm-5 1h3v3H8v-3Zm5 3h3v2h-3v-2Z"/></svg>',
    'IČO',
    '65693540'
  ],
  [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16v18H4V3Zm2 2v14h12V5H6Zm2 2h3v3H8V7Zm5 0h3v2h-3V7Zm0 4h3v2h-3v-2Zm-5 1h3v3H8v-3Zm5 3h3v2h-3v-2Z"/></svg>',
    'DIČ',
    'CZ530427277'
  ]
];

const contactRows = [
[
'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.28.56 3.49.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.19 2.39.56 3.49a1 1 0 0 1-.24 1z"/></svg>',
'Majitel – Pavel Fidrmuc starší',
'+420 602 112 710'
],
[
'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.28.56 3.49.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.19 2.39.56 3.49a1 1 0 0 1-.24 1z"/></svg>',
'Jednatel – Pavel Fidrmuc mladší',
'+420 773 969 112'
],
[
'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.28.56 3.49.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.21.19 2.39.56 3.49a1 1 0 0 1-.24 1z"/></svg>',
'Šéf obchodu – Jakub Fidrmuc',
'+420 773 214 618'
]
];

    return `
<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <title>Firemní údaje – Pila Železnice</title>

  <style>
    @page {
      size: A5 landscape;
      margin: 8mm;
    }

    * {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      padding: 0;
      background: #fff;
      color: #173f20;
      font-family: "Trebuchet MS", "Segoe UI", Arial, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .print-card {
      width: 100%;
      padding: 13px 15px;
      border: 1px solid rgba(23, 63, 32, .20);
      border-radius: 15px;
      background: #fff;
    }

    .print-header {
      position: relative;
      min-height: 55px;
      padding: 1px 75px 9px 0;
      border-bottom: 2px solid #173f20;
    }

    .print-eyebrow {
      margin-bottom: 3px;
      color: #26762d;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 1.3px;
      text-transform: uppercase;
    }

    .print-header h1 {
      margin: 0;
      color: #173f20;
      font-size: 19px;
      line-height: 1.1;
    }

    .print-logo {
      position: absolute;
      top: 0;
      right: 0;
      width: 52px;
      height: auto;
    }

    .print-layout {
      display: grid;
      grid-template-columns: 1.25fr .9fr;
      gap: 13px;
      margin-top: 11px;
    }

    .print-section {
      min-width: 0;
    }

    .print-section-title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0 0 6px;
      color: #173f20;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
    }

    .print-section-title::before {
      content: "";
      width: 4px;
      height: 13px;
      border-radius: 99px;
      background: #269b32;
    }

    .print-list {
      overflow: hidden;
      border: 1px solid rgba(23, 63, 32, .15);
      border-radius: 9px;
    }

    .print-row {
      display: grid;
      grid-template-columns: 20px minmax(105px, .9fr) minmax(0, 1.3fr);
      align-items: center;
      gap: 7px;
      min-height: 31px;
      padding: 5px 8px;
      border-bottom: 1px solid rgba(23, 63, 32, .10);
      break-inside: avoid;
    }

    .print-row:last-child {
      border-bottom: none;
    }

    .print-icon {
      color: #176728;
      font-size: 12px;
      line-height: 1;
      text-align: center;
    }

    .print-icon svg {
  display: block;
  width: 13px;
  height: 13px;
  margin: 0 auto;
  fill: currentColor;
}

    .print-label {
      color: #173f20;
      font-size: 7.5px;
      font-weight: 700;
      line-height: 1.25;
    }

    .print-value {
      color: #333;
      font-size: 7.5px;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }

    .contact-list .print-row {
      grid-template-columns: 20px minmax(0, 1fr);
      align-items: start;
      min-height: 49px;
      padding: 8px;
    }

    .contact-list .print-icon {
      grid-row: 1 / span 2;
      padding-top: 2px;
    }

    .contact-list .print-label,
    .contact-list .print-value {
      grid-column: 2;
    }

    .contact-list .print-value {
      margin-top: -4px;
      color: #176728;
      font-size: 9px;
      font-weight: 700;
    }

    .print-footer {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px solid rgba(23, 63, 32, .20);
      color: #66716e;
      font-size: 7px;
      text-align: center;
    }
  </style>
</head>

<body>
  <main class="print-card">
    <header class="print-header">
      <div class="print-eyebrow">Pila Železnice</div>
      <h1>Firemní a kontaktní údaje</h1>

      <img
        class="print-logo"
        src="${logoUrl}"
        alt="Pila Železnice"
      >
    </header>

    <div class="print-layout">
      <section class="print-section">
        <div class="print-section-title">Firemní údaje</div>

        <div class="print-list">
          ${companyRows.map(function (row) {
            return createRow(row[0], row[1], row[2]);
          }).join('')}
        </div>
      </section>

      <section class="print-section">
        <div class="print-section-title">Kontaktní osoby</div>

        <div class="print-list contact-list">
          ${contactRows.map(function (row) {
            return createRow(row[0], row[1], row[2]);
          }).join('')}
        </div>
      </section>
    </div>

    <footer class="print-footer">
      www.pilazeleznice.cz · info@pilazeleznice.cz
    </footer>
  </main>
</body>
</html>`;
  }

  function printCompanyCard(status) {
    // Open synchronously from the click; the original supplied file used a hidden iframe.
    const win = window.open('', '_blank', 'popup,width=900,height=680');
    if (!win) {status.textContent='Pro tisk povolte vyskakovací okna pro tuto stránku.';return;}
    win.opener=null;
    win.document.open();win.document.write(buildPrintHtml());win.document.close();
    const logo=win.document.querySelector('.print-logo');
    let started=false;
    const start=()=>{if(started||win.closed)return;started=true;win.focus();win.print();};
    if (logo && !logo.complete) {
      logo.addEventListener('load',start,{once:true});
      logo.addEventListener('error',start,{once:true});
      setTimeout(start,3000);
    } else {setTimeout(start,100);}
  }
  async function copy(value,button,status) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const input=document.createElement('textarea');input.value=value;
        input.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.append(input);input.select();
        const ok=document.execCommand('copy');input.remove();
        if(!ok)throw new Error('copy failed');
      }
      status.textContent='Zkopírováno: '+value;
    } catch {
      const selection=window.getSelection(), range=document.createRange();
      range.selectNodeContents(button);selection.removeAllRanges();selection.addRange(range);
      status.textContent='Údaj je označený. Zkopírujte ho ručně.';
    }
  }
  function init() {
    if(document.getElementById('pz-kontakt-modul')) return;
    const preview=document.getElementById('pz-kontakt-preview');
    const area=document.querySelector('main.l-m > .sw > .sw-c');
    if(!preview&&!area)return;
    const old=area?.querySelector('.pz-contact-section');
    const host=document.createElement('div');host.id='pz-kontakt-modul';
    const root=host.attachShadow({mode:'open'});
    root.innerHTML='<style>'+CSS+'</style>'+MARKUP;
    root.querySelector('.pz-contact-logo').src=logoUrl;
    // Keep calling the original phone and email links. Other values become real buttons.
    const status=document.createElement('p');status.className='pz-copy-status';status.setAttribute('role','status');
    root.querySelector('.pz-info-panel').append(status);
    for(const row of root.querySelectorAll('.pz-info-row')){
      const value=row.lastElementChild;
      if(value.tagName==='A' && value.getAttribute('href').startsWith('mailto:'))continue;
      const button=document.createElement('button');button.type='button';button.className='pz-copy';
      const text=value.textContent.trim().replace(/\s+/g,' ');button.textContent=text;
      button.title='Zkopírovat '+row.querySelector('strong').textContent.replace(':','');
      button.addEventListener('click',()=>copy(text,button,status));value.replaceWith(button);
    }
    const list=root.querySelector('.pz-document-list');
    const template=list.querySelector('.pz-document').cloneNode(true);list.replaceChildren();
    for(const [file,title] of docs){
      const item=template.cloneNode(true);item.href=new URL('dokumenty/'+file,base).href;
      item.removeAttribute('target');item.download=file;
      item.querySelector('.pz-document-name').textContent=title+' (PDF)';
      item.setAttribute('aria-label','Stáhnout '+title+' jako PDF');list.append(item);
    }
    root.querySelector('#pz-print-company-btn').addEventListener('click',()=>printCompanyCard(status));
    if(preview) preview.append(host);
    else if(old){
      // Place into the full available main area, not the narrow HTML block.
      let section=old;while(section.parentElement&&section.parentElement!==area)section=section.parentElement;
      if(section.parentElement!==area)return;
      section.before(host);
      // Do not hide unrelated map, text, menu, footer or other section contents.
      const block=old.closest('.b-html');
      const hide=block && block.querySelector('.b-c')?.children.length===1 ? block : old;
      hide.style.setProperty('display','none','important');
      // Remove only truly empty Webnode wrapper when it contains no other content block.
      if(section!==hide && section.querySelectorAll('.b').length===1 && section.contains(hide)) section.style.setProperty('display','none','important');
    } else {
      const hero=[...area.children].find(el=>el.matches('section.s-hc,section.s-hh'));
      if(hero)hero.after(host);else area.prepend(host);
    }
    // Hide only the original contact-page title banner after successful mounting.
    if(!preview && host.isConnected){
      const hero=[...area.children].find(el=>el.matches('section.s-hc.s-hc-claim-box') &&
        el.querySelector('h1')?.textContent.trim().replace(/\s+/g,' ').toLowerCase()==='kontaktujte nás');
      if(hero)hero.style.setProperty('display','none','important');
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
