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
  const EXTRA_CSS = "\n/* Kontakt v2 – nové akce a živá dostupnost */\n.pz-quick-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 16px}\n.pz-quick-actions a,.pz-vcard,.pz-copy-all,.pz-doc-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;background:#edf5e9;border:1px solid #d5e7d0;border-radius:12px;color:#175524;font-family:inherit;font-size:14px;font-weight:700;line-height:1.3;text-decoration:none;padding:10px 12px;cursor:pointer;text-align:center;transition:background .18s,transform .18s;}\n.pz-quick-actions a{font-size:15px;font-weight:700}.pz-quick-actions a:first-child{background:#176728;color:#fff;border-color:#176728}\n.pz-quick-actions svg,.pz-vcard svg,.pz-copy-all svg,.pz-doc-action svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;flex:none;stroke-linecap:round;stroke-linejoin:round}\n.pz-quick-actions a:hover,.pz-copy-all:hover,.pz-doc-action:hover{background:#d0ebc7;color:#10471d}.pz-quick-actions a:first-child:hover{background:#10471d;color:white}\n.pz-hours-summary{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border:1px solid #d5e7d0;border-radius:14px;padding:13px 15px;margin-bottom:24px;color:#10471d;background:#edf5e9;font-size:15px}\n.pz-hours-summary[data-state=closed]{background:#fff2ef;color:#892e24;border-color:#f1d8d1}.pz-hours-summary[data-state=break]{background:#fff6e2;color:#805300;border-color:#e8d9af}.pz-hours-summary .pz-hours-state{font-weight:800;display:flex;align-items:center;gap:8px}.pz-hours-state:before{content:'';width:9px;height:9px;border-radius:50%;background:currentColor;flex:none}.pz-hours-summary a{margin-left:auto;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px}\n.pz-person-card{align-content:start}.pz-person-card .pz-phone{color:#d0ebc7;text-decoration:underline;text-underline-offset:4px;line-height:1.35}.pz-vcard{grid-column:1/-1;background:#ffffff16;border:1px solid #ffffff55;color:white;font-family:inherit;font-size:14px;font-weight:600;line-height:1.4;width:100%;margin-top:5px}.pz-vcard:hover{background:#ffffff30;color:white}\n.pz-copy-all{width:100%;margin-top:14px;font-weight:700}.pz-qr-card{display:flex;align-items:center;gap:14px;margin-top:12px;padding:12px;background:white;border:1px solid #d5e7d0;border-radius:13px;color:#10471d}.pz-qr-card svg{width:92px;height:92px;flex:none}.pz-qr-card span{font-size:13px;line-height:1.4}.pz-qr-card strong{display:block;font-size:15px;margin-bottom:4px}\n.pz-document{transform:none;display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px 12px;min-height:0}.pz-document:hover{transform:none}.pz-document-name{align-self:center;text-decoration:none}.pz-doc-actions{grid-column:2;display:flex;flex-wrap:wrap;gap:6px}.pz-doc-action{font-size:12px;min-height:40px;padding:6px 9px;white-space:nowrap}.pz-doc-action svg{width:16px;height:16px}.pz-doc-action.pz-document-download{color:#fff;background:#176728;border-color:#176728}.pz-doc-action.pz-document-download:hover{background:#10471d}.pz-contact-section :is(button,a):focus-visible{outline:2px solid #176728;outline-offset:3px}.pz-person-card :is(button,a):focus-visible{outline-color:white}\n@container(max-width:620px){.pz-quick-actions{grid-template-columns:repeat(2,minmax(0,1fr))}.pz-hours-summary a{margin-left:0}.pz-document{padding:10px}.pz-doc-actions{grid-column:1/-1}.pz-qr-card svg{width:82px;height:82px}}\n@media(prefers-reduced-motion:reduce){.pz-contact-section *{transition:none!important;animation:none!important;transform:none!important}}\n";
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
  async function copy(value,button,status,all=false) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const input=document.createElement('textarea');input.value=value;
        input.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.append(input);input.select();
        const ok=document.execCommand('copy');input.remove();
        if(!ok)throw new Error('copy failed');
      }
      status.textContent=all?'Fakturační údaje zkopírovány.':'Zkopírováno: '+value;
    } catch {
      if(all){status.textContent='Automatické kopírování se nezdařilo. Zkopírujte údaje ručně.';return;}
      const selection=window.getSelection(), range=document.createRange();
      range.selectNodeContents(button);selection.removeAllRanges();selection.addRange(range);
      status.textContent='Údaj je označený. Zkopírujte ho ručně.';
    }
  }

  const icons={phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A20 20 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2l-1.3 1.3a16 16 0 0 0 4.3 4.3l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 1.7 2Z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',chat:'<path d="M21 11.5a9 9 0 0 1-9 9 9 9 0 0 1-4-.9L3 21l1.4-5a9 9 0 1 1 16.6-4.5Z"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6"/>',contact:'<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="10" cy="10" r="2"/><path d="M7 16h6m3-5v5m-2-2h4"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>'};
  const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[n]+'</svg>';
  const people=[['Pavel Fidrmuc starší','Majitel','+420602112710','pavel-fidrmuc-starsi'],['Pavel Fidrmuc mladší','Jednatel','+420773969112','pavel-fidrmuc-mladsi'],['Jakub Fidrmuc','Šéf obchodu','+420773214618','jakub-fidrmuc']];
  function downloadVcard(person){
    const [name,role,tel,slug]=person;
    const v=['BEGIN:VCARD','VERSION:3.0','FN:'+name,'N:Fidrmuc;'+name.split(' ')[0]+';'+(name.split(' ')[2]||'')+';;','ORG:Pila Železnice - Pavel Fidrmuc','TITLE:'+role,'TEL;TYPE=WORK,VOICE:'+tel,'URL:https://www.pilazeleznice.cz/','END:VCARD',''].join('\r\n');
    const url=URL.createObjectURL(new Blob([v],{type:'text/vcard;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=slug+'.vcf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function enhanceContact(root,status){
    const grid=root.querySelector('.pz-person-grid');
    const actions=document.createElement('nav');actions.className='pz-quick-actions';actions.setAttribute('aria-label','Rychlý kontakt');
    actions.innerHTML=[['tel:+420773214618','phone','Zavolat'],['mailto:info@pilazeleznice.cz','mail','Napsat e-mail'],['https://wa.me/420773214618','chat','WhatsApp'],['https://www.pilazeleznice.cz/poptat/','file','Nezávazně poptat']].map(([href,i,label])=>`<a href="${href}" ${i==='chat'?'target="_blank" rel="noopener noreferrer"':''}>${icon(i)}${label}</a>`).join('');
    grid.before(actions);
    const banner=document.createElement('div');banner.className='pz-hours-summary';banner.innerHTML='<span class="pz-hours-state">Otevírací doba</span><span class="pz-hours-detail">Načítáme aktuální stav…</span><a href="https://www.pilazeleznice.cz/oteviraci-doba/">Celá otevírací doba</a>'; actions.after(banner);
    // Use existing public hours script as its ordinary embedded widget, not the Webnode head mode.
    // A hidden isolated holder ensures no second visible schedule and no changes to the site layout.
    const holder=document.createElement('div');holder.hidden=true;holder.setAttribute('aria-hidden','true');holder.style.display='none';
    const hours=document.createElement('div');hours.setAttribute('data-pz-hours','');holder.append(hours);document.body.append(holder);
    const script=document.createElement('script');script.src='https://poptavkovy-formular.vercel.app/oteviraci-doba-webnode.js';
    const fallback=()=>{banner.querySelector('.pz-hours-detail').textContent='Aktuální stav ověřte v rozpisu.';};
    const timer=setTimeout(fallback,10000);
    const sync=()=>{const r=hours.shadowRoot;const state=r?.querySelector('#state');const detail=r?.querySelector('#detail');const mode=r?.querySelector('#status')?.dataset.state;if(!state||!detail||!mode)return; clearTimeout(timer);banner.dataset.state=mode;banner.querySelector('.pz-hours-state').textContent=state.textContent;banner.querySelector('.pz-hours-detail').textContent=detail.textContent;};
    script.onload=()=>{sync();if(hours.shadowRoot)new MutationObserver(sync).observe(hours.shadowRoot,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-state']});else fallback();};script.onerror=()=>{clearTimeout(timer);fallback();};holder.append(script);
    [...grid.querySelectorAll('.pz-person-card')].forEach((a,i)=>{const card=document.createElement('div');card.className=a.className;const href=a.getAttribute('href');card.append(...a.childNodes);const content=card.querySelector('.pz-person-content');const phone=content.querySelector('.pz-phone');const link=document.createElement('a');link.href=href;link.className=phone.className;link.append(...phone.childNodes);phone.replaceWith(link);const v=document.createElement('button');v.type='button';v.className='pz-vcard';v.innerHTML=icon('contact')+' Uložit kontakt';v.setAttribute('aria-label','Uložit kontakt – '+people[i][0]);v.addEventListener('click',()=>downloadVcard(people[i]));card.append(v);a.replaceWith(card);});
    const all=document.createElement('button');all.type='button';all.className='pz-copy-all';all.innerHTML=icon('copy')+' Kopírovat fakturační údaje';
    const billing=[...root.querySelectorAll('.pz-info-row')].map(row=>row.querySelector('strong').textContent.trim()+' '+row.lastElementChild.textContent.trim().replace(/\s+/g,' ')).join('\n');
    all.addEventListener('click',()=>copy(billing,all,status,true));status.before(all);
    const qr=document.createElement('div');qr.className='pz-qr-card';qr.innerHTML="<svg viewBox=\"0 0 65 65\" role=\"img\" aria-label=\"QR kód firemní vizitky\"><rect width=\"100%\" height=\"100%\" fill=\"white\"/><path fill=\"#10471d\" d=\"M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM32 4h1v1h-1zM34 4h1v1h-1zM36 4h1v1h-1zM38 4h1v1h-1zM40 4h1v1h-1zM41 4h1v1h-1zM42 4h1v1h-1zM44 4h1v1h-1zM46 4h1v1h-1zM47 4h1v1h-1zM48 4h1v1h-1zM50 4h1v1h-1zM51 4h1v1h-1zM54 4h1v1h-1zM55 4h1v1h-1zM56 4h1v1h-1zM57 4h1v1h-1zM58 4h1v1h-1zM59 4h1v1h-1zM60 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM14 5h1v1h-1zM17 5h1v1h-1zM19 5h1v1h-1zM25 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM31 5h1v1h-1zM34 5h1v1h-1zM36 5h1v1h-1zM39 5h1v1h-1zM41 5h1v1h-1zM46 5h1v1h-1zM47 5h1v1h-1zM48 5h1v1h-1zM49 5h1v1h-1zM51 5h1v1h-1zM54 5h1v1h-1zM60 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM25 6h1v1h-1zM27 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM31 6h1v1h-1zM33 6h1v1h-1zM35 6h1v1h-1zM36 6h1v1h-1zM38 6h1v1h-1zM46 6h1v1h-1zM47 6h1v1h-1zM48 6h1v1h-1zM49 6h1v1h-1zM50 6h1v1h-1zM51 6h1v1h-1zM54 6h1v1h-1zM56 6h1v1h-1zM57 6h1v1h-1zM58 6h1v1h-1zM60 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM18 7h1v1h-1zM22 7h1v1h-1zM25 7h1v1h-1zM31 7h1v1h-1zM33 7h1v1h-1zM35 7h1v1h-1zM36 7h1v1h-1zM37 7h1v1h-1zM38 7h1v1h-1zM39 7h1v1h-1zM42 7h1v1h-1zM45 7h1v1h-1zM46 7h1v1h-1zM47 7h1v1h-1zM49 7h1v1h-1zM51 7h1v1h-1zM54 7h1v1h-1zM56 7h1v1h-1zM57 7h1v1h-1zM58 7h1v1h-1zM60 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM25 8h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM35 8h1v1h-1zM37 8h1v1h-1zM38 8h1v1h-1zM40 8h1v1h-1zM41 8h1v1h-1zM42 8h1v1h-1zM45 8h1v1h-1zM46 8h1v1h-1zM47 8h1v1h-1zM49 8h1v1h-1zM51 8h1v1h-1zM54 8h1v1h-1zM56 8h1v1h-1zM57 8h1v1h-1zM58 8h1v1h-1zM60 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM24 9h1v1h-1zM25 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM34 9h1v1h-1zM35 9h1v1h-1zM36 9h1v1h-1zM38 9h1v1h-1zM41 9h1v1h-1zM42 9h1v1h-1zM45 9h1v1h-1zM46 9h1v1h-1zM47 9h1v1h-1zM50 9h1v1h-1zM54 9h1v1h-1zM60 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM38 10h1v1h-1zM40 10h1v1h-1zM42 10h1v1h-1zM44 10h1v1h-1zM46 10h1v1h-1zM48 10h1v1h-1zM50 10h1v1h-1zM52 10h1v1h-1zM54 10h1v1h-1zM55 10h1v1h-1zM56 10h1v1h-1zM57 10h1v1h-1zM58 10h1v1h-1zM59 10h1v1h-1zM60 10h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM24 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM29 11h1v1h-1zM30 11h1v1h-1zM34 11h1v1h-1zM35 11h1v1h-1zM36 11h1v1h-1zM41 11h1v1h-1zM43 11h1v1h-1zM44 11h1v1h-1zM46 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM27 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM33 12h1v1h-1zM34 12h1v1h-1zM36 12h1v1h-1zM38 12h1v1h-1zM39 12h1v1h-1zM40 12h1v1h-1zM42 12h1v1h-1zM43 12h1v1h-1zM44 12h1v1h-1zM45 12h1v1h-1zM47 12h1v1h-1zM48 12h1v1h-1zM50 12h1v1h-1zM51 12h1v1h-1zM52 12h1v1h-1zM55 12h1v1h-1zM58 12h1v1h-1zM60 12h1v1h-1zM8 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM24 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM32 13h1v1h-1zM33 13h1v1h-1zM35 13h1v1h-1zM39 13h1v1h-1zM45 13h1v1h-1zM48 13h1v1h-1zM49 13h1v1h-1zM53 13h1v1h-1zM55 13h1v1h-1zM56 13h1v1h-1zM57 13h1v1h-1zM5 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM29 14h1v1h-1zM31 14h1v1h-1zM33 14h1v1h-1zM35 14h1v1h-1zM36 14h1v1h-1zM38 14h1v1h-1zM41 14h1v1h-1zM44 14h1v1h-1zM45 14h1v1h-1zM47 14h1v1h-1zM50 14h1v1h-1zM51 14h1v1h-1zM53 14h1v1h-1zM55 14h1v1h-1zM56 14h1v1h-1zM57 14h1v1h-1zM58 14h1v1h-1zM59 14h1v1h-1zM60 14h1v1h-1zM4 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM34 15h1v1h-1zM36 15h1v1h-1zM38 15h1v1h-1zM41 15h1v1h-1zM44 15h1v1h-1zM45 15h1v1h-1zM46 15h1v1h-1zM47 15h1v1h-1zM48 15h1v1h-1zM49 15h1v1h-1zM50 15h1v1h-1zM52 15h1v1h-1zM53 15h1v1h-1zM54 15h1v1h-1zM55 15h1v1h-1zM57 15h1v1h-1zM59 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM25 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM34 16h1v1h-1zM36 16h1v1h-1zM37 16h1v1h-1zM41 16h1v1h-1zM44 16h1v1h-1zM45 16h1v1h-1zM47 16h1v1h-1zM48 16h1v1h-1zM49 16h1v1h-1zM50 16h1v1h-1zM53 16h1v1h-1zM56 16h1v1h-1zM58 16h1v1h-1zM60 16h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM25 17h1v1h-1zM32 17h1v1h-1zM33 17h1v1h-1zM36 17h1v1h-1zM37 17h1v1h-1zM40 17h1v1h-1zM43 17h1v1h-1zM44 17h1v1h-1zM45 17h1v1h-1zM46 17h1v1h-1zM49 17h1v1h-1zM53 17h1v1h-1zM55 17h1v1h-1zM57 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM30 18h1v1h-1zM33 18h1v1h-1zM35 18h1v1h-1zM37 18h1v1h-1zM38 18h1v1h-1zM43 18h1v1h-1zM44 18h1v1h-1zM45 18h1v1h-1zM46 18h1v1h-1zM49 18h1v1h-1zM53 18h1v1h-1zM54 18h1v1h-1zM58 18h1v1h-1zM60 18h1v1h-1zM5 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM24 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM31 19h1v1h-1zM32 19h1v1h-1zM34 19h1v1h-1zM36 19h1v1h-1zM37 19h1v1h-1zM39 19h1v1h-1zM40 19h1v1h-1zM42 19h1v1h-1zM45 19h1v1h-1zM47 19h1v1h-1zM48 19h1v1h-1zM50 19h1v1h-1zM52 19h1v1h-1zM53 19h1v1h-1zM54 19h1v1h-1zM57 19h1v1h-1zM59 19h1v1h-1zM4 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM23 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM30 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM36 20h1v1h-1zM37 20h1v1h-1zM40 20h1v1h-1zM41 20h1v1h-1zM44 20h1v1h-1zM46 20h1v1h-1zM47 20h1v1h-1zM48 20h1v1h-1zM49 20h1v1h-1zM51 20h1v1h-1zM53 20h1v1h-1zM56 20h1v1h-1zM59 20h1v1h-1zM4 21h1v1h-1zM5 21h1v1h-1zM6 21h1v1h-1zM7 21h1v1h-1zM8 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM21 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM29 21h1v1h-1zM31 21h1v1h-1zM33 21h1v1h-1zM36 21h1v1h-1zM37 21h1v1h-1zM39 21h1v1h-1zM40 21h1v1h-1zM43 21h1v1h-1zM44 21h1v1h-1zM45 21h1v1h-1zM51 21h1v1h-1zM56 21h1v1h-1zM57 21h1v1h-1zM58 21h1v1h-1zM60 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM17 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM23 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM28 22h1v1h-1zM30 22h1v1h-1zM32 22h1v1h-1zM33 22h1v1h-1zM36 22h1v1h-1zM37 22h1v1h-1zM40 22h1v1h-1zM41 22h1v1h-1zM46 22h1v1h-1zM47 22h1v1h-1zM48 22h1v1h-1zM49 22h1v1h-1zM52 22h1v1h-1zM55 22h1v1h-1zM56 22h1v1h-1zM59 22h1v1h-1zM60 22h1v1h-1zM4 23h1v1h-1zM6 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM21 23h1v1h-1zM26 23h1v1h-1zM27 23h1v1h-1zM29 23h1v1h-1zM36 23h1v1h-1zM37 23h1v1h-1zM38 23h1v1h-1zM41 23h1v1h-1zM42 23h1v1h-1zM45 23h1v1h-1zM48 23h1v1h-1zM49 23h1v1h-1zM50 23h1v1h-1zM52 23h1v1h-1zM53 23h1v1h-1zM60 23h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM29 24h1v1h-1zM32 24h1v1h-1zM34 24h1v1h-1zM36 24h1v1h-1zM38 24h1v1h-1zM40 24h1v1h-1zM41 24h1v1h-1zM46 24h1v1h-1zM48 24h1v1h-1zM50 24h1v1h-1zM51 24h1v1h-1zM52 24h1v1h-1zM56 24h1v1h-1zM57 24h1v1h-1zM58 24h1v1h-1zM59 24h1v1h-1zM5 25h1v1h-1zM6 25h1v1h-1zM9 25h1v1h-1zM13 25h1v1h-1zM14 25h1v1h-1zM15 25h1v1h-1zM16 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM20 25h1v1h-1zM22 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM27 25h1v1h-1zM31 25h1v1h-1zM32 25h1v1h-1zM37 25h1v1h-1zM40 25h1v1h-1zM41 25h1v1h-1zM42 25h1v1h-1zM44 25h1v1h-1zM45 25h1v1h-1zM47 25h1v1h-1zM51 25h1v1h-1zM55 25h1v1h-1zM60 25h1v1h-1zM5 26h1v1h-1zM7 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM11 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM21 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM28 26h1v1h-1zM34 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM37 26h1v1h-1zM38 26h1v1h-1zM39 26h1v1h-1zM41 26h1v1h-1zM42 26h1v1h-1zM48 26h1v1h-1zM49 26h1v1h-1zM50 26h1v1h-1zM55 26h1v1h-1zM57 26h1v1h-1zM60 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM9 27h1v1h-1zM17 27h1v1h-1zM18 27h1v1h-1zM19 27h1v1h-1zM22 27h1v1h-1zM23 27h1v1h-1zM25 27h1v1h-1zM26 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM33 27h1v1h-1zM34 27h1v1h-1zM35 27h1v1h-1zM37 27h1v1h-1zM38 27h1v1h-1zM40 27h1v1h-1zM42 27h1v1h-1zM43 27h1v1h-1zM44 27h1v1h-1zM45 27h1v1h-1zM47 27h1v1h-1zM53 27h1v1h-1zM57 27h1v1h-1zM4 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM16 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM32 28h1v1h-1zM33 28h1v1h-1zM34 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM37 28h1v1h-1zM40 28h1v1h-1zM41 28h1v1h-1zM44 28h1v1h-1zM48 28h1v1h-1zM50 28h1v1h-1zM51 28h1v1h-1zM52 28h1v1h-1zM56 28h1v1h-1zM57 28h1v1h-1zM58 28h1v1h-1zM5 29h1v1h-1zM6 29h1v1h-1zM11 29h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM14 29h1v1h-1zM16 29h1v1h-1zM17 29h1v1h-1zM18 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM21 29h1v1h-1zM26 29h1v1h-1zM27 29h1v1h-1zM31 29h1v1h-1zM33 29h1v1h-1zM35 29h1v1h-1zM37 29h1v1h-1zM48 29h1v1h-1zM49 29h1v1h-1zM51 29h1v1h-1zM53 29h1v1h-1zM55 29h1v1h-1zM57 29h1v1h-1zM58 29h1v1h-1zM59 29h1v1h-1zM4 30h1v1h-1zM5 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM11 30h1v1h-1zM12 30h1v1h-1zM14 30h1v1h-1zM18 30h1v1h-1zM20 30h1v1h-1zM22 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM29 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM33 30h1v1h-1zM34 30h1v1h-1zM35 30h1v1h-1zM36 30h1v1h-1zM39 30h1v1h-1zM40 30h1v1h-1zM43 30h1v1h-1zM44 30h1v1h-1zM47 30h1v1h-1zM50 30h1v1h-1zM51 30h1v1h-1zM52 30h1v1h-1zM53 30h1v1h-1zM54 30h1v1h-1zM55 30h1v1h-1zM56 30h1v1h-1zM58 30h1v1h-1zM60 30h1v1h-1zM7 31h1v1h-1zM8 31h1v1h-1zM12 31h1v1h-1zM14 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM19 31h1v1h-1zM20 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM25 31h1v1h-1zM26 31h1v1h-1zM27 31h1v1h-1zM30 31h1v1h-1zM34 31h1v1h-1zM36 31h1v1h-1zM37 31h1v1h-1zM38 31h1v1h-1zM43 31h1v1h-1zM44 31h1v1h-1zM46 31h1v1h-1zM51 31h1v1h-1zM52 31h1v1h-1zM56 31h1v1h-1zM59 31h1v1h-1zM60 31h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM14 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM21 32h1v1h-1zM25 32h1v1h-1zM27 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM36 32h1v1h-1zM37 32h1v1h-1zM39 32h1v1h-1zM40 32h1v1h-1zM41 32h1v1h-1zM42 32h1v1h-1zM43 32h1v1h-1zM44 32h1v1h-1zM45 32h1v1h-1zM46 32h1v1h-1zM47 32h1v1h-1zM48 32h1v1h-1zM49 32h1v1h-1zM52 32h1v1h-1zM54 32h1v1h-1zM56 32h1v1h-1zM57 32h1v1h-1zM58 32h1v1h-1zM59 32h1v1h-1zM5 33h1v1h-1zM7 33h1v1h-1zM8 33h1v1h-1zM12 33h1v1h-1zM15 33h1v1h-1zM16 33h1v1h-1zM18 33h1v1h-1zM22 33h1v1h-1zM27 33h1v1h-1zM29 33h1v1h-1zM30 33h1v1h-1zM34 33h1v1h-1zM37 33h1v1h-1zM38 33h1v1h-1zM43 33h1v1h-1zM45 33h1v1h-1zM47 33h1v1h-1zM49 33h1v1h-1zM52 33h1v1h-1zM56 33h1v1h-1zM58 33h1v1h-1zM60 33h1v1h-1zM4 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM9 34h1v1h-1zM10 34h1v1h-1zM11 34h1v1h-1zM12 34h1v1h-1zM17 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM21 34h1v1h-1zM22 34h1v1h-1zM23 34h1v1h-1zM24 34h1v1h-1zM27 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM32 34h1v1h-1zM33 34h1v1h-1zM34 34h1v1h-1zM37 34h1v1h-1zM38 34h1v1h-1zM39 34h1v1h-1zM40 34h1v1h-1zM41 34h1v1h-1zM43 34h1v1h-1zM44 34h1v1h-1zM49 34h1v1h-1zM50 34h1v1h-1zM52 34h1v1h-1zM53 34h1v1h-1zM54 34h1v1h-1zM55 34h1v1h-1zM56 34h1v1h-1zM58 34h1v1h-1zM60 34h1v1h-1zM5 35h1v1h-1zM9 35h1v1h-1zM12 35h1v1h-1zM14 35h1v1h-1zM15 35h1v1h-1zM25 35h1v1h-1zM28 35h1v1h-1zM29 35h1v1h-1zM31 35h1v1h-1zM32 35h1v1h-1zM34 35h1v1h-1zM35 35h1v1h-1zM36 35h1v1h-1zM37 35h1v1h-1zM39 35h1v1h-1zM44 35h1v1h-1zM51 35h1v1h-1zM52 35h1v1h-1zM55 35h1v1h-1zM57 35h1v1h-1zM59 35h1v1h-1zM60 35h1v1h-1zM4 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM10 36h1v1h-1zM11 36h1v1h-1zM13 36h1v1h-1zM22 36h1v1h-1zM26 36h1v1h-1zM27 36h1v1h-1zM28 36h1v1h-1zM32 36h1v1h-1zM34 36h1v1h-1zM35 36h1v1h-1zM36 36h1v1h-1zM37 36h1v1h-1zM39 36h1v1h-1zM40 36h1v1h-1zM42 36h1v1h-1zM44 36h1v1h-1zM46 36h1v1h-1zM48 36h1v1h-1zM50 36h1v1h-1zM51 36h1v1h-1zM54 36h1v1h-1zM55 36h1v1h-1zM58 36h1v1h-1zM59 36h1v1h-1zM60 36h1v1h-1zM6 37h1v1h-1zM8 37h1v1h-1zM12 37h1v1h-1zM15 37h1v1h-1zM18 37h1v1h-1zM19 37h1v1h-1zM21 37h1v1h-1zM23 37h1v1h-1zM24 37h1v1h-1zM26 37h1v1h-1zM27 37h1v1h-1zM28 37h1v1h-1zM31 37h1v1h-1zM37 37h1v1h-1zM39 37h1v1h-1zM43 37h1v1h-1zM48 37h1v1h-1zM51 37h1v1h-1zM53 37h1v1h-1zM55 37h1v1h-1zM58 37h1v1h-1zM59 37h1v1h-1zM60 37h1v1h-1zM5 38h1v1h-1zM6 38h1v1h-1zM8 38h1v1h-1zM9 38h1v1h-1zM10 38h1v1h-1zM11 38h1v1h-1zM12 38h1v1h-1zM13 38h1v1h-1zM14 38h1v1h-1zM16 38h1v1h-1zM18 38h1v1h-1zM22 38h1v1h-1zM23 38h1v1h-1zM27 38h1v1h-1zM31 38h1v1h-1zM32 38h1v1h-1zM34 38h1v1h-1zM37 38h1v1h-1zM38 38h1v1h-1zM39 38h1v1h-1zM40 38h1v1h-1zM43 38h1v1h-1zM46 38h1v1h-1zM47 38h1v1h-1zM48 38h1v1h-1zM49 38h1v1h-1zM51 38h1v1h-1zM52 38h1v1h-1zM53 38h1v1h-1zM54 38h1v1h-1zM56 38h1v1h-1zM57 38h1v1h-1zM59 38h1v1h-1zM4 39h1v1h-1zM9 39h1v1h-1zM13 39h1v1h-1zM15 39h1v1h-1zM16 39h1v1h-1zM17 39h1v1h-1zM19 39h1v1h-1zM21 39h1v1h-1zM22 39h1v1h-1zM23 39h1v1h-1zM24 39h1v1h-1zM27 39h1v1h-1zM28 39h1v1h-1zM29 39h1v1h-1zM33 39h1v1h-1zM34 39h1v1h-1zM37 39h1v1h-1zM39 39h1v1h-1zM40 39h1v1h-1zM41 39h1v1h-1zM42 39h1v1h-1zM47 39h1v1h-1zM48 39h1v1h-1zM50 39h1v1h-1zM52 39h1v1h-1zM54 39h1v1h-1zM56 39h1v1h-1zM57 39h1v1h-1zM6 40h1v1h-1zM7 40h1v1h-1zM10 40h1v1h-1zM11 40h1v1h-1zM12 40h1v1h-1zM13 40h1v1h-1zM14 40h1v1h-1zM16 40h1v1h-1zM17 40h1v1h-1zM20 40h1v1h-1zM21 40h1v1h-1zM22 40h1v1h-1zM25 40h1v1h-1zM27 40h1v1h-1zM32 40h1v1h-1zM36 40h1v1h-1zM38 40h1v1h-1zM40 40h1v1h-1zM44 40h1v1h-1zM45 40h1v1h-1zM47 40h1v1h-1zM48 40h1v1h-1zM51 40h1v1h-1zM52 40h1v1h-1zM54 40h1v1h-1zM57 40h1v1h-1zM59 40h1v1h-1zM60 40h1v1h-1zM4 41h1v1h-1zM5 41h1v1h-1zM6 41h1v1h-1zM7 41h1v1h-1zM12 41h1v1h-1zM13 41h1v1h-1zM16 41h1v1h-1zM17 41h1v1h-1zM18 41h1v1h-1zM20 41h1v1h-1zM21 41h1v1h-1zM22 41h1v1h-1zM24 41h1v1h-1zM25 41h1v1h-1zM27 41h1v1h-1zM29 41h1v1h-1zM34 41h1v1h-1zM37 41h1v1h-1zM39 41h1v1h-1zM40 41h1v1h-1zM43 41h1v1h-1zM45 41h1v1h-1zM48 41h1v1h-1zM51 41h1v1h-1zM57 41h1v1h-1zM58 41h1v1h-1zM59 41h1v1h-1zM60 41h1v1h-1zM4 42h1v1h-1zM10 42h1v1h-1zM11 42h1v1h-1zM12 42h1v1h-1zM17 42h1v1h-1zM18 42h1v1h-1zM21 42h1v1h-1zM24 42h1v1h-1zM26 42h1v1h-1zM29 42h1v1h-1zM32 42h1v1h-1zM34 42h1v1h-1zM35 42h1v1h-1zM36 42h1v1h-1zM37 42h1v1h-1zM40 42h1v1h-1zM41 42h1v1h-1zM43 42h1v1h-1zM46 42h1v1h-1zM47 42h1v1h-1zM48 42h1v1h-1zM51 42h1v1h-1zM52 42h1v1h-1zM53 42h1v1h-1zM54 42h1v1h-1zM56 42h1v1h-1zM58 42h1v1h-1zM60 42h1v1h-1zM4 43h1v1h-1zM5 43h1v1h-1zM7 43h1v1h-1zM8 43h1v1h-1zM13 43h1v1h-1zM15 43h1v1h-1zM16 43h1v1h-1zM18 43h1v1h-1zM20 43h1v1h-1zM22 43h1v1h-1zM25 43h1v1h-1zM29 43h1v1h-1zM34 43h1v1h-1zM35 43h1v1h-1zM43 43h1v1h-1zM46 43h1v1h-1zM48 43h1v1h-1zM50 43h1v1h-1zM51 43h1v1h-1zM52 43h1v1h-1zM53 43h1v1h-1zM54 43h1v1h-1zM55 43h1v1h-1zM59 43h1v1h-1zM60 43h1v1h-1zM6 44h1v1h-1zM10 44h1v1h-1zM11 44h1v1h-1zM12 44h1v1h-1zM17 44h1v1h-1zM19 44h1v1h-1zM20 44h1v1h-1zM21 44h1v1h-1zM22 44h1v1h-1zM25 44h1v1h-1zM26 44h1v1h-1zM27 44h1v1h-1zM29 44h1v1h-1zM31 44h1v1h-1zM34 44h1v1h-1zM36 44h1v1h-1zM38 44h1v1h-1zM39 44h1v1h-1zM40 44h1v1h-1zM42 44h1v1h-1zM43 44h1v1h-1zM44 44h1v1h-1zM45 44h1v1h-1zM48 44h1v1h-1zM49 44h1v1h-1zM51 44h1v1h-1zM52 44h1v1h-1zM53 44h1v1h-1zM56 44h1v1h-1zM57 44h1v1h-1zM58 44h1v1h-1zM59 44h1v1h-1zM60 44h1v1h-1zM4 45h1v1h-1zM5 45h1v1h-1zM6 45h1v1h-1zM7 45h1v1h-1zM8 45h1v1h-1zM11 45h1v1h-1zM12 45h1v1h-1zM13 45h1v1h-1zM14 45h1v1h-1zM16 45h1v1h-1zM18 45h1v1h-1zM19 45h1v1h-1zM20 45h1v1h-1zM21 45h1v1h-1zM23 45h1v1h-1zM27 45h1v1h-1zM31 45h1v1h-1zM33 45h1v1h-1zM36 45h1v1h-1zM37 45h1v1h-1zM39 45h1v1h-1zM43 45h1v1h-1zM45 45h1v1h-1zM48 45h1v1h-1zM49 45h1v1h-1zM54 45h1v1h-1zM55 45h1v1h-1zM57 45h1v1h-1zM60 45h1v1h-1zM4 46h1v1h-1zM7 46h1v1h-1zM9 46h1v1h-1zM10 46h1v1h-1zM11 46h1v1h-1zM12 46h1v1h-1zM13 46h1v1h-1zM14 46h1v1h-1zM15 46h1v1h-1zM16 46h1v1h-1zM21 46h1v1h-1zM22 46h1v1h-1zM25 46h1v1h-1zM27 46h1v1h-1zM28 46h1v1h-1zM31 46h1v1h-1zM32 46h1v1h-1zM34 46h1v1h-1zM35 46h1v1h-1zM37 46h1v1h-1zM38 46h1v1h-1zM42 46h1v1h-1zM43 46h1v1h-1zM44 46h1v1h-1zM45 46h1v1h-1zM47 46h1v1h-1zM50 46h1v1h-1zM51 46h1v1h-1zM52 46h1v1h-1zM54 46h1v1h-1zM58 46h1v1h-1zM60 46h1v1h-1zM8 47h1v1h-1zM9 47h1v1h-1zM11 47h1v1h-1zM12 47h1v1h-1zM16 47h1v1h-1zM17 47h1v1h-1zM19 47h1v1h-1zM21 47h1v1h-1zM23 47h1v1h-1zM24 47h1v1h-1zM25 47h1v1h-1zM26 47h1v1h-1zM27 47h1v1h-1zM28 47h1v1h-1zM29 47h1v1h-1zM31 47h1v1h-1zM32 47h1v1h-1zM34 47h1v1h-1zM39 47h1v1h-1zM43 47h1v1h-1zM44 47h1v1h-1zM52 47h1v1h-1zM53 47h1v1h-1zM55 47h1v1h-1zM56 47h1v1h-1zM57 47h1v1h-1zM59 47h1v1h-1zM4 48h1v1h-1zM6 48h1v1h-1zM7 48h1v1h-1zM8 48h1v1h-1zM9 48h1v1h-1zM10 48h1v1h-1zM11 48h1v1h-1zM16 48h1v1h-1zM18 48h1v1h-1zM19 48h1v1h-1zM20 48h1v1h-1zM21 48h1v1h-1zM23 48h1v1h-1zM25 48h1v1h-1zM26 48h1v1h-1zM28 48h1v1h-1zM29 48h1v1h-1zM31 48h1v1h-1zM37 48h1v1h-1zM38 48h1v1h-1zM40 48h1v1h-1zM44 48h1v1h-1zM47 48h1v1h-1zM48 48h1v1h-1zM49 48h1v1h-1zM51 48h1v1h-1zM52 48h1v1h-1zM53 48h1v1h-1zM55 48h1v1h-1zM56 48h1v1h-1zM57 48h1v1h-1zM58 48h1v1h-1zM60 48h1v1h-1zM5 49h1v1h-1zM9 49h1v1h-1zM11 49h1v1h-1zM12 49h1v1h-1zM13 49h1v1h-1zM14 49h1v1h-1zM15 49h1v1h-1zM18 49h1v1h-1zM19 49h1v1h-1zM20 49h1v1h-1zM21 49h1v1h-1zM23 49h1v1h-1zM24 49h1v1h-1zM27 49h1v1h-1zM30 49h1v1h-1zM31 49h1v1h-1zM34 49h1v1h-1zM36 49h1v1h-1zM37 49h1v1h-1zM47 49h1v1h-1zM49 49h1v1h-1zM51 49h1v1h-1zM52 49h1v1h-1zM54 49h1v1h-1zM55 49h1v1h-1zM58 49h1v1h-1zM59 49h1v1h-1zM60 49h1v1h-1zM4 50h1v1h-1zM6 50h1v1h-1zM9 50h1v1h-1zM10 50h1v1h-1zM11 50h1v1h-1zM13 50h1v1h-1zM14 50h1v1h-1zM17 50h1v1h-1zM18 50h1v1h-1zM19 50h1v1h-1zM21 50h1v1h-1zM22 50h1v1h-1zM23 50h1v1h-1zM24 50h1v1h-1zM26 50h1v1h-1zM27 50h1v1h-1zM29 50h1v1h-1zM30 50h1v1h-1zM31 50h1v1h-1zM37 50h1v1h-1zM39 50h1v1h-1zM40 50h1v1h-1zM41 50h1v1h-1zM44 50h1v1h-1zM49 50h1v1h-1zM50 50h1v1h-1zM51 50h1v1h-1zM54 50h1v1h-1zM57 50h1v1h-1zM59 50h1v1h-1zM60 50h1v1h-1zM4 51h1v1h-1zM5 51h1v1h-1zM6 51h1v1h-1zM7 51h1v1h-1zM8 51h1v1h-1zM11 51h1v1h-1zM13 51h1v1h-1zM16 51h1v1h-1zM17 51h1v1h-1zM18 51h1v1h-1zM19 51h1v1h-1zM21 51h1v1h-1zM22 51h1v1h-1zM24 51h1v1h-1zM26 51h1v1h-1zM28 51h1v1h-1zM29 51h1v1h-1zM31 51h1v1h-1zM36 51h1v1h-1zM39 51h1v1h-1zM40 51h1v1h-1zM41 51h1v1h-1zM42 51h1v1h-1zM43 51h1v1h-1zM44 51h1v1h-1zM45 51h1v1h-1zM49 51h1v1h-1zM52 51h1v1h-1zM53 51h1v1h-1zM55 51h1v1h-1zM57 51h1v1h-1zM10 52h1v1h-1zM11 52h1v1h-1zM13 52h1v1h-1zM14 52h1v1h-1zM16 52h1v1h-1zM17 52h1v1h-1zM18 52h1v1h-1zM19 52h1v1h-1zM20 52h1v1h-1zM25 52h1v1h-1zM29 52h1v1h-1zM30 52h1v1h-1zM31 52h1v1h-1zM32 52h1v1h-1zM33 52h1v1h-1zM34 52h1v1h-1zM36 52h1v1h-1zM38 52h1v1h-1zM39 52h1v1h-1zM40 52h1v1h-1zM42 52h1v1h-1zM43 52h1v1h-1zM44 52h1v1h-1zM45 52h1v1h-1zM46 52h1v1h-1zM47 52h1v1h-1zM48 52h1v1h-1zM49 52h1v1h-1zM50 52h1v1h-1zM51 52h1v1h-1zM52 52h1v1h-1zM53 52h1v1h-1zM54 52h1v1h-1zM55 52h1v1h-1zM56 52h1v1h-1zM57 52h1v1h-1zM58 52h1v1h-1zM12 53h1v1h-1zM13 53h1v1h-1zM14 53h1v1h-1zM16 53h1v1h-1zM19 53h1v1h-1zM20 53h1v1h-1zM21 53h1v1h-1zM22 53h1v1h-1zM23 53h1v1h-1zM27 53h1v1h-1zM30 53h1v1h-1zM34 53h1v1h-1zM35 53h1v1h-1zM40 53h1v1h-1zM44 53h1v1h-1zM45 53h1v1h-1zM52 53h1v1h-1zM56 53h1v1h-1zM60 53h1v1h-1zM4 54h1v1h-1zM5 54h1v1h-1zM6 54h1v1h-1zM7 54h1v1h-1zM8 54h1v1h-1zM9 54h1v1h-1zM10 54h1v1h-1zM12 54h1v1h-1zM14 54h1v1h-1zM15 54h1v1h-1zM16 54h1v1h-1zM18 54h1v1h-1zM20 54h1v1h-1zM22 54h1v1h-1zM23 54h1v1h-1zM24 54h1v1h-1zM26 54h1v1h-1zM28 54h1v1h-1zM30 54h1v1h-1zM32 54h1v1h-1zM34 54h1v1h-1zM35 54h1v1h-1zM38 54h1v1h-1zM41 54h1v1h-1zM43 54h1v1h-1zM44 54h1v1h-1zM48 54h1v1h-1zM49 54h1v1h-1zM50 54h1v1h-1zM52 54h1v1h-1zM54 54h1v1h-1zM56 54h1v1h-1zM57 54h1v1h-1zM58 54h1v1h-1zM60 54h1v1h-1zM4 55h1v1h-1zM10 55h1v1h-1zM13 55h1v1h-1zM14 55h1v1h-1zM15 55h1v1h-1zM18 55h1v1h-1zM21 55h1v1h-1zM24 55h1v1h-1zM26 55h1v1h-1zM27 55h1v1h-1zM30 55h1v1h-1zM34 55h1v1h-1zM37 55h1v1h-1zM38 55h1v1h-1zM42 55h1v1h-1zM44 55h1v1h-1zM45 55h1v1h-1zM46 55h1v1h-1zM47 55h1v1h-1zM52 55h1v1h-1zM56 55h1v1h-1zM57 55h1v1h-1zM59 55h1v1h-1zM4 56h1v1h-1zM6 56h1v1h-1zM7 56h1v1h-1zM8 56h1v1h-1zM10 56h1v1h-1zM13 56h1v1h-1zM14 56h1v1h-1zM16 56h1v1h-1zM17 56h1v1h-1zM18 56h1v1h-1zM19 56h1v1h-1zM20 56h1v1h-1zM25 56h1v1h-1zM28 56h1v1h-1zM30 56h1v1h-1zM31 56h1v1h-1zM32 56h1v1h-1zM33 56h1v1h-1zM34 56h1v1h-1zM36 56h1v1h-1zM37 56h1v1h-1zM41 56h1v1h-1zM42 56h1v1h-1zM44 56h1v1h-1zM45 56h1v1h-1zM48 56h1v1h-1zM49 56h1v1h-1zM50 56h1v1h-1zM52 56h1v1h-1zM53 56h1v1h-1zM54 56h1v1h-1zM55 56h1v1h-1zM56 56h1v1h-1zM57 56h1v1h-1zM58 56h1v1h-1zM59 56h1v1h-1zM4 57h1v1h-1zM6 57h1v1h-1zM7 57h1v1h-1zM8 57h1v1h-1zM10 57h1v1h-1zM13 57h1v1h-1zM14 57h1v1h-1zM15 57h1v1h-1zM16 57h1v1h-1zM17 57h1v1h-1zM18 57h1v1h-1zM20 57h1v1h-1zM23 57h1v1h-1zM24 57h1v1h-1zM25 57h1v1h-1zM30 57h1v1h-1zM32 57h1v1h-1zM35 57h1v1h-1zM40 57h1v1h-1zM44 57h1v1h-1zM45 57h1v1h-1zM46 57h1v1h-1zM47 57h1v1h-1zM49 57h1v1h-1zM52 57h1v1h-1zM53 57h1v1h-1zM54 57h1v1h-1zM57 57h1v1h-1zM58 57h1v1h-1zM4 58h1v1h-1zM6 58h1v1h-1zM7 58h1v1h-1zM8 58h1v1h-1zM10 58h1v1h-1zM12 58h1v1h-1zM13 58h1v1h-1zM15 58h1v1h-1zM16 58h1v1h-1zM18 58h1v1h-1zM24 58h1v1h-1zM25 58h1v1h-1zM28 58h1v1h-1zM29 58h1v1h-1zM32 58h1v1h-1zM34 58h1v1h-1zM35 58h1v1h-1zM41 58h1v1h-1zM42 58h1v1h-1zM45 58h1v1h-1zM46 58h1v1h-1zM48 58h1v1h-1zM50 58h1v1h-1zM52 58h1v1h-1zM56 58h1v1h-1zM57 58h1v1h-1zM59 58h1v1h-1zM60 58h1v1h-1zM4 59h1v1h-1zM10 59h1v1h-1zM15 59h1v1h-1zM16 59h1v1h-1zM19 59h1v1h-1zM22 59h1v1h-1zM23 59h1v1h-1zM29 59h1v1h-1zM32 59h1v1h-1zM36 59h1v1h-1zM37 59h1v1h-1zM38 59h1v1h-1zM39 59h1v1h-1zM40 59h1v1h-1zM41 59h1v1h-1zM42 59h1v1h-1zM47 59h1v1h-1zM48 59h1v1h-1zM49 59h1v1h-1zM52 59h1v1h-1zM53 59h1v1h-1zM56 59h1v1h-1zM57 59h1v1h-1zM4 60h1v1h-1zM5 60h1v1h-1zM6 60h1v1h-1zM7 60h1v1h-1zM8 60h1v1h-1zM9 60h1v1h-1zM10 60h1v1h-1zM12 60h1v1h-1zM13 60h1v1h-1zM14 60h1v1h-1zM15 60h1v1h-1zM17 60h1v1h-1zM18 60h1v1h-1zM19 60h1v1h-1zM20 60h1v1h-1zM22 60h1v1h-1zM24 60h1v1h-1zM25 60h1v1h-1zM26 60h1v1h-1zM27 60h1v1h-1zM30 60h1v1h-1zM31 60h1v1h-1zM32 60h1v1h-1zM33 60h1v1h-1zM35 60h1v1h-1zM36 60h1v1h-1zM37 60h1v1h-1zM38 60h1v1h-1zM40 60h1v1h-1zM44 60h1v1h-1zM47 60h1v1h-1zM48 60h1v1h-1zM49 60h1v1h-1zM50 60h1v1h-1zM54 60h1v1h-1zM55 60h1v1h-1zM57 60h1v1h-1zM60 60h1v1h-1z\"/></svg>"+'<span><strong>Firemní vizitka v telefonu</strong>Naskenujte QR kód fotoaparátem a uložte kontakt na pilu.</span>';all.after(qr);
  }

  function init() {
    if(document.getElementById('pz-kontakt-modul')) return;
    const preview=document.getElementById('pz-kontakt-preview');
    const area=document.querySelector('main.l-m > .sw > .sw-c');
    if(!preview&&!area)return;
    const old=area?.querySelector('.pz-contact-section');
    const host=document.createElement('div');host.id='pz-kontakt-modul';
    const root=host.attachShadow({mode:'open'});
    root.innerHTML='<style>'+CSS+EXTRA_CSS+'</style>'+MARKUP;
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
      const item=document.createElement('div');item.className='pz-document';
      const name=document.createElement('span');name.className='pz-document-name';name.textContent=title+' (PDF)';
      const links=document.createElement('div');links.className='pz-doc-actions';
      const preview=document.createElement('a');preview.className='pz-doc-action';preview.href=new URL('nahledy/'+file,base).href;preview.target='_blank';preview.rel='noopener noreferrer';preview.innerHTML=icon('eye')+' Náhled';preview.setAttribute('aria-label','Otevřít náhled '+title);
      const dl=document.createElement('a');dl.className='pz-doc-action pz-document-download';dl.href=new URL('dokumenty/'+file,base).href;dl.download=file;dl.innerHTML=icon('download')+' Stáhnout';dl.setAttribute('aria-label','Stáhnout '+title+' jako PDF');
      links.append(preview,dl);item.append(template.querySelector('.pz-document-icon').cloneNode(true),name,links);list.append(item);
    }
    enhanceContact(root,status);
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
    // Hide only the replaced Webnode contact hero after successful mounting.
    if(!preview && host.isConnected){
      const preceding=[...area.children].slice(0,[...area.children].indexOf(host));
      const hero=preceding.find(el=>{
        const title=el.querySelector('h1')?.textContent.trim().replace(/\s+/g,' ').toLowerCase();
        if(el.matches('section.s-hc.s-hc-claim-box') && title==='kontaktujte nás')return true;
        // Webnode retains a half-height claim section even after its image and text are removed.
        return location.pathname.replace(/\/$/,'')==='/kontakt' &&
          el.matches('section.s-hc.s-hc-claim.wnd-hh-50') && title==='' &&
          !el.textContent.trim() && !el.querySelector('img,picture,video,iframe,canvas,svg,a,button,input,form,.b-html,.wnd-background-image');
      });
      if(hero)hero.style.setProperty('display','none','important');
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
