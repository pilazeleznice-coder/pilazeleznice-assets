# Platební pás – Pila Železnice

Samostatný veřejný widget pro Webnode. Zdroj: složka payment-showcase v pilazeleznice-assets. Vercel projekt: platby-pila-zeleznice. Produkční větev: main.

## Vložení

Ponechte existující FAQ a patičku. Na konec jejich HTML přidejte obsah webnode.html. Skript v původním místě nahradí první starý platební pás (.pzfaqpay-widget, .plw-alt-widget nebo .payment-logo-widget). Ostatní části patičky ponechá. Pokud žádný starý pás neexistuje, vloží se v místě skriptu; pro nové umístění lze před skript vložit `<div id="pz-payment-showcase"></div>`.

Nikdy nenechávejte více kopií krátkého kódu. Opakované načtení nevytvoří druhý widget. Shadow DOM izoluje vzhled od Webnode. Umístění vůči levému menu přebírá z existujícího obalu, widget neposouvá FAQ ani copyright. Opravuje také staré adresy platebních log uvnitř #pz-faq.

## Aktualizace

Upravit payment-showcase/widget.js nebo assets, commitnout a pushnout do main. Git integrace Vercelu publikuje novou verzi. Krátký kód se nemění. Skript se při otevření/obnovení stránky znovu validuje (max-age=0, must-revalidate). Nejde o automatické obnovování otevřené stránky. Loga mají max-age=3600; při okamžité výměně použijte nový název souboru a upravte widget.js.

## Vzhled

4 stejné sady × 7 log: Visa, VPay, Mastercard, Maestro, Google Pay, Apple Pay, KB SmartPay. Desktop: 52 px, rozestup 85 px, 28 s. Mobil do 768 px: 38 px, 55 px, 22 s. Fade clamp(35px,8vw,130px). Pozadí #269b32 navazuje na současnou patičku. Posun -25 %. Animace je nepřetržitá dle původního zadání. Loga dodána uživatelem 17.12.2026, originály zachovány jako soubory v assets (přejmenované); přehled v logos.json.

## Návrat a závady

Odstraňte krátký skript z Webnode a vraťte předchozí HTML, nebo vraťte poslední commit a nechte Vercel znovu nasadit. Staré CDN odkazy Webnode vracely 403. Nové soubory jsou hostované v témže Vercel projektu. Při chybě kontrolujte HTTP status widget.js a assets, ochranu nasazení, konzoli a poslední Git commit. Widget nepotřebuje API, přihlášení ani tajné hodnoty. Neprovádí platby a nenačítá Google hodnocení.

## Celé FAQ a patička jedním skriptem
Pro úplnou náhradu původního společného bloku použijte footer-webnode.html. Smažte celý původní blok od prvního style s #pz-footer-bundle po závěrečný script a na stejné místo vložte pouze tento krátký kód. Odeberte také samostatný widget.js, pokud byl přidán. footer.js obsahuje všech 25 původních otázek, sociální sítě, kontakty, odsazení od menu, copyright, cookies a bannery Firmy.cz/Mapy.com. Sám načte widget.js s opravenými platebními logy. Zdroj vychází z dodaného Vložený text.txt. Náhled: /footer-preview.html. Starý blok je záloha; nedávejte jej současně s footer.js. Google recenzní banner v dodaném podkladu nebyl a není přidáván.
