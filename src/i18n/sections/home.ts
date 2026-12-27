import type { CountryCode, Lang } from "../types";

/**
 * Текстовете на началната страница (редизайн 2026-12). Кратко и на прост език: собственик на фирма, 30+.
 * Числата в `ads.results` са истински (източниците са в бележките на Джан). На сайта НЕ пишем кой е клиентът, коя обява е,
 * колко е похарчено и как управляваме рекламата — конкуренцията също чете сайта (решение на Джан, 25.12.2026).
 */
export type NeedKey = "site" | "shop" | "ads" | "both";
export const NEED_KEYS: NeedKey[] = ["site", "both", "ads", "shop"];

export type HomeCopy = {
  meta: { title: string; description: string };
  nav: { work: string; services: string; sites: string; ads: string; shops: string; reviews: string; faq: string; contact: string; cta: string; menu: string; close: string; call: string };
  bar: { call: string; offer: string };
  hero: { h1: string; sub: string; cta: string; cta2: string; reviews: string; countries: string; reply: string; replyLabel: string; showcase: string };
  work: { h2: string; sub: string; view: string; all: string; items: Record<string, { what: string; made: string }>; countriesTitle: string; countriesSub: string };
  why: { h2: string; text: string; without: string; withSite: string; query: string; nothing: string; withoutEnd: string; withEnd: string };
  services: { h2: string; rows: { key: "sites" | "ads" | "shop"; name: string; text: string; side: string }[]; whoTitle: string; who: { build: string; clean: string; shop: string } };
  ads: { h2: string; sub: string; results: { n: string; unit: string; who: string }[]; note: string; careTitle: string; care: string[]; cta: string };
  shops: { h2: string; sub: string; points: { t: string; d: string }[]; cta: string };
  reviews: { h2: string; more: string; less: string; all: string; translated: string };
  process: { h2: string; sub: string; steps: { t: string; d: string }[] };
  faq: { h2: string; items: { q: string; a: string }[] };
  contact: {
    h2: string; text: string; role: string; photoAlt: string; needLabel: string; needs: Record<NeedKey, string>;
    name: string; phone: string; trade: string; optional: string; tradePlaceholder: string; submit: string; sending: string; privacy: string; privacyLink: string;
    errName: string; errPhone: string; okTitle: string; okText: string; failTitle: string; failText: string; or: string;
  };
  footer: { line: string; more: string };
};

export const REVIEW_PICKS: { name: string; country: CountryCode }[] = [
  { name: "Alpha Reiniging", country: "BE" },
  { name: "behlul kamber", country: "DE" },
  { name: "Osman Toko", country: "BE" },
  { name: "CONCRETE ART", country: "FR" },
  { name: "Aptula Cholak", country: "DE" },
  { name: "Богомил Ивайлов", country: "BG" },
];

export const HOME: Record<Lang, HomeCopy> = {
  bg: {
    meta: {
      title: "Сайт и реклама за вашата фирма | Rafetov.com",
      description: "Правим сайтове и онлайн магазини и водим реклама в Google и Facebook. Клиенти в 7 държави, 5,0 в Google. Отговаряме до 24 часа.",
    },
    nav: { work: "Проекти", services: "Услуги", sites: "Сайтове", ads: "Реклама", shops: "Онлайн магазини", reviews: "Отзиви", faq: "Въпроси", contact: "Контакт", cta: "Искам оферта", menu: "Меню", close: "Затвори", call: "Обадете се" },
    bar: { call: "Обаждане", offer: "Оферта" },
    hero: {
      h1: "Сайт и реклама, с които клиентите ви намират.",
      sub: "Правим сайта, пускаме рекламата в Google и Facebook и следим какво ви носи.",
      cta: "Искам оферта", cta2: "Вижте проектите",
      reviews: "{n} отзива в Google", countries: "държави с наши клиенти", reply: "до 24 ч", replyLabel: "отговор на запитване",
      showcase: "Сайтове на наши клиенти",
    },
    work: {
      h2: "Фирми от 7 държави ни се довериха.",
      sub: "Истински сайтове, които можете да отворите.",
      view: "Вижте проекта", all: "Вижте всички проекти", countriesTitle: "Къде са клиентите ни", countriesSub: "Натиснете сайт, за да го разгледате.",
      items: {
        "alpha-reiniging": { what: "Фирма за почистване, Гент", made: "Сайт, Google и Facebook реклама" },
        maremov: { what: "Ремонти, Бордо", made: "Сайт, Google и Facebook реклама" },
        "gs-aluminium": { what: "Зимни градини, Русе", made: "Сайт на 4 езика" },
        "creative-homes": { what: "Ремонти, София", made: "Сайт и реклама" },
        vulcho: { what: "Месарница, София", made: "Онлайн магазин" },
        "azteca-site": { what: "Пури и аксесоари", made: "Онлайн магазин" },
      },
    },
    why: {
      h2: "Препоръчват ви. После ви търсят в Google.",
      text: "Клиентът иска да види какво работите, преди да звънне.",
      without: "Без сайт", withSite: "Със сайт", query: "вашата фирма", nothing: "Няма намерени резултати",
      withoutEnd: "Звъни на друг.", withEnd: "Вижда работата ви и звъни на вас.",
    },
    services: {
      h2: "Какво правим",
      rows: [
        { key: "sites", name: "Сайт", text: "Подреден за телефон, с вашите снимки, услуги и лесен начин да ви пишат или звъннат.", side: "Цена след разговор" },
        { key: "ads", name: "Реклама в Google и Facebook", text: "Показваме ви на хората, които търсят вашата услуга във вашия район.", side: "Цена след разговор" },
        { key: "shop", name: "Онлайн магазин", text: "Продукти, поръчки, плащане и доставка на едно място.", side: "Цена след разговор" },
      ],
      whoTitle: "Най-често ни търсят",
      who: { build: "Строителни фирми", clean: "Фирми за почистване", shop: "Онлайн магазини" },
    },
    ads: {
      h2: "Пускаме рекламата и оставаме до вас.",
      sub: "Ето колко души са потърсили наши клиенти.",
      results: [
        { n: "193", unit: "запитвания за 4 седмици", who: "Перголи и щори, Варна" },
        { n: "20", unit: "запитвания за 7 дни", who: "Соларни системи, България" },
        { n: "20+", unit: "запитвания за три месеца", who: "Почистване, Белгия" },
      ],
      note: "Числата са от рекламните профили на клиентите. При всяка фирма резултатът е различен.",
      careTitle: "Какво правим, докато рекламата върви",
      care: ["Гледаме я всеки ден, за да не харчите напразно.", "Казваме ви колко е похарчено и колко души са ви потърсили.", "Пишете ни направо, когато имате въпрос."],
      cta: "Искам реклама",
    },
    shops: {
      h2: "Онлайн магазин, готов за поръчки.",
      sub: "Правим го от начало до край и ви показваме как да го ползвате.",
      points: [
        { t: "Плащане", d: "С карта, наложен платеж, а ако искате, и на вноски." },
        { t: "Доставка", d: "Свързана с куриера, с който работите." },
        { t: "Лесно управление", d: "Сами сменяте цени, продукти и снимки." },
        { t: "Реклама", d: "Показваме продуктите ви в Google и Facebook." },
      ],
      cta: "Искам онлайн магазин",
    },
    reviews: { h2: "Какво казват клиентите", more: "Целият отзив", less: "Скрий", all: "Всички {n} отзива в Google", translated: "Превод" },
    process: {
      h2: "Как започваме",
      sub: "Проверяваме всяка страница на телефон и на компютър, преди да я видите.",
      steps: [
        { t: "Пишете ни", d: "Казвате с какво се занимавате." },
        { t: "Получавате цена", d: "До 24 часа, преди да сте платили нещо." },
        { t: "Виждате сайта", d: "Обикновено за 1–2 седмици. Поправяме, докато ви хареса." },
        { t: "Пускаме го", d: "И рекламата, ако я искате." },
      ],
    },
    faq: {
      h2: "Чести въпроси",
      items: [
        { q: "Колко струва?", a: "Фирмен сайт започва от 500 €. Точната цена зависи от броя страници и езици и я знаете, преди да започнем. За онлайн магазин и реклама казваме цена след кратък разговор." },
        { q: "Колко време отнема?", a: "Сайт: около 1–2 седмици. Онлайн магазин: около 2–4 седмици. Точния срок пишем в офертата." },
        { q: "Не разбирам от сайтове. Проблем ли е?", a: "Не. Разказвате ни за фирмата си, останалото е наша работа. Накрая ви показваме как да ползвате сайта." },
        { q: "Плащам ли всеки месец за сайта?", a: "Не. Първите 30 дни дребните промени са безплатни. След това плащате само ако поискате промяна." },
        { q: "Работите ли с фирми извън България?", a: "Да. Имаме клиенти във Франция, Белгия, Германия, Великобритания, Испания и Норвегия. Правим сайта на езика на вашите клиенти." },
      ],
    },
    contact: {
      h2: "Кажете ни с какво се занимавате.",
      text: "Аз съм Джан. Чета всяко запитване лично и отговарям до 24 часа.",
      role: "Rafetov", photoAlt: "Джан Рафетов с лаптоп",
      needLabel: "Какво ви трябва?",
      needs: { site: "Сайт", both: "Сайт и реклама", ads: "Реклама", shop: "Онлайн магазин" },
      name: "Име", phone: "Телефон или имейл", trade: "С какво се занимавате?", optional: "по желание", tradePlaceholder: "Напр. покриви в Пловдив",
      submit: "Изпрати запитване", sending: "Изпращаме…", privacy: "Ползваме данните само за да ви отговорим.", privacyLink: "Поверителност",
      errName: "Напишете името си.", errPhone: "Напишете телефон или имейл, за да ви отговорим.",
      okTitle: "Получихме запитването.", okText: "Ще ви отговорим до 24 часа.",
      failTitle: "Не успяхме да го изпратим.", failText: "Пишете ни във Viber или WhatsApp, или се обадете.", or: "Или направо",
    },
    footer: { line: "Сайтове, онлайн магазини и реклама.", more: "Още" },
  },

  en: {
    meta: {
      title: "Websites and ads for your business | Rafetov.com",
      description: "We build websites and online stores and run Google and Facebook ads. Clients in 7 countries, 5.0 on Google. We reply within 24 hours.",
    },
    nav: { work: "Projects", services: "Services", sites: "Websites", ads: "Ads", shops: "Online stores", reviews: "Reviews", faq: "Questions", contact: "Contact", cta: "Get a quote", menu: "Menu", close: "Close", call: "Call us" },
    bar: { call: "Call", offer: "Quote" },
    hero: {
      h1: "A website and ads that help customers find you.",
      sub: "We build the site, run your Google and Facebook ads and keep track of what they bring in.",
      cta: "Get a quote", cta2: "See the projects",
      reviews: "{n} reviews on Google", countries: "countries with our clients", reply: "in 24 h", replyLabel: "we reply to every enquiry",
      showcase: "Our clients’ websites",
    },
    work: {
      h2: "Businesses in 7 countries trust us.",
      sub: "Real websites you can open.",
      view: "See the project", all: "See all projects", countriesTitle: "Where our clients are", countriesSub: "Click a website to take a look.",
      items: {
        "alpha-reiniging": { what: "Cleaning company, Ghent", made: "Website, Google and Facebook ads" },
        maremov: { what: "Renovations, Bordeaux", made: "Website, Google and Facebook ads" },
        "gs-aluminium": { what: "Conservatories, Ruse", made: "Site in 4 languages" },
        "creative-homes": { what: "Renovations, Sofia", made: "Website and ads" },
        vulcho: { what: "Butcher, Sofia", made: "Online store" },
        "azteca-site": { what: "Cigars", made: "Online store" },
      },
    },
    why: {
      h2: "People recommend you. Then they google you.",
      text: "Customers want to see your work before they call.",
      without: "No website", withSite: "With a website", query: "your company", nothing: "No results found",
      withoutEnd: "They call someone else.", withEnd: "They see your work and call you.",
    },
    services: {
      h2: "What we do",
      rows: [
        { key: "sites", name: "Website", text: "Made for phones first, with your photos, your services and an easy way to write or call.", side: "Price after a talk" },
        { key: "ads", name: "Google and Facebook ads", text: "We show you to people looking for your service in your area.", side: "Price after a talk" },
        { key: "shop", name: "Online store", text: "Products, orders, payment and delivery in one place.", side: "Price after a talk" },
      ],
      whoTitle: "Who usually contacts us",
      who: { build: "Construction firms", clean: "Cleaning companies", shop: "Online stores" },
    },
    ads: {
      h2: "We launch your ads and stay with you.",
      sub: "This is how many people contacted our clients.",
      results: [
        { n: "193", unit: "enquiries in 4 weeks", who: "Pergolas and blinds, Varna" },
        { n: "20", unit: "enquiries in 7 days", who: "Solar systems, Bulgaria" },
        { n: "20+", unit: "enquiries in three months", who: "Cleaning, Belgium" },
      ],
      note: "Figures from our clients’ ad accounts. Results differ for every business.",
      careTitle: "What we do while your ads run",
      care: ["We check them every day, so you don’t waste money.", "We tell you how much was spent and how many people got in touch.", "You write to us directly whenever you have a question."],
      cta: "I want ads",
    },
    shops: {
      h2: "An online store, ready for orders.",
      sub: "We build it from start to finish and show you how to use it.",
      points: [
        { t: "Payment", d: "By card, cash on delivery and, if you want, in instalments." },
        { t: "Delivery", d: "Connected to the courier you work with." },
        { t: "Easy to manage", d: "Change prices, products and photos yourself." },
        { t: "Ads", d: "We show your products on Google and Facebook." },
      ],
      cta: "I want an online store",
    },
    reviews: { h2: "What clients say", more: "Full review", less: "Hide", all: "All {n} reviews on Google", translated: "Translated" },
    process: {
      h2: "How we start",
      sub: "We check every page on a phone and on a computer before you see it.",
      steps: [
        { t: "Write to us", d: "Tell us what you do." },
        { t: "Get a price", d: "Within 24 hours, before you pay anything." },
        { t: "See the site", d: "Usually in 1–2 weeks. We adjust it until you like it." },
        { t: "We launch it", d: "And the ads, if you want them." },
      ],
    },
    faq: {
      h2: "Common questions",
      items: [
        { q: "How much does it cost?", a: "A business website starts at €500. The exact price depends on the number of pages and languages, and you know it before we start. For online stores and ads we give a price after a short talk." },
        { q: "How long does it take?", a: "A website: about 1–2 weeks. An online store: about 2–4 weeks. The exact deadline is in the offer." },
        { q: "I know nothing about websites. Is that a problem?", a: "No. You tell us about your business, the rest is our job. At the end we show you how to use the site." },
        { q: "Do I pay for the site every month?", a: "No. Small changes are free for the first 30 days. After that you pay only when you ask for a change." },
        { q: "Do you work with businesses outside Bulgaria?", a: "Yes. We have clients in France, Belgium, Germany, the UK, Spain and Norway. We build the site in your customers’ language." },
      ],
    },
    contact: {
      h2: "Tell us what you do.",
      text: "I’m Dzhan. I read every enquiry myself and reply within 24 hours.",
      role: "Rafetov", photoAlt: "Dzhan Rafetov with a laptop",
      needLabel: "What do you need?",
      needs: { site: "Website", both: "Website and ads", ads: "Ads", shop: "Online store" },
      name: "Name", phone: "Phone or email", trade: "What do you do?", optional: "optional", tradePlaceholder: "E.g. roofing in Leeds",
      submit: "Send enquiry", sending: "Sending…", privacy: "We use your details only to reply to you.", privacyLink: "Privacy",
      errName: "Please enter your name.", errPhone: "Please enter a phone number or email so we can reply.",
      okTitle: "We got your enquiry.", okText: "We will reply within 24 hours.",
      failTitle: "We couldn’t send it.", failText: "Write to us on WhatsApp or Viber, or call us.", or: "Or directly",
    },
    footer: { line: "Websites, online stores and ads.", more: "More" },
  },

  de: {
    meta: {
      title: "Website und Werbung für Ihre Firma | Rafetov.com",
      description: "Wir bauen Websites und Onlineshops und betreuen Werbung bei Google und Facebook. Kunden in 7 Ländern, 5,0 bei Google. Antwort in 24 Stunden.",
    },
    nav: { work: "Projekte", services: "Leistungen", sites: "Websites", ads: "Werbung", shops: "Onlineshops", reviews: "Bewertungen", faq: "Fragen", contact: "Kontakt", cta: "Angebot anfragen", menu: "Menü", close: "Schließen", call: "Anrufen" },
    bar: { call: "Anrufen", offer: "Angebot" },
    hero: {
      h1: "Website und Werbung, mit denen Kunden Sie finden.",
      sub: "Wir bauen die Website, schalten Ihre Werbung bei Google und Facebook und behalten im Blick, was sie bringt.",
      cta: "Angebot anfragen", cta2: "Projekte ansehen",
      reviews: "{n} Bewertungen bei Google", countries: "Länder mit unseren Kunden", reply: "in 24 Std.", replyLabel: "antworten wir auf Anfragen",
      showcase: "Websites unserer Kunden",
    },
    work: {
      h2: "Firmen aus 7 Ländern vertrauen uns.",
      sub: "Echte Websites, die Sie öffnen können.",
      view: "Projekt ansehen", all: "Alle Projekte ansehen", countriesTitle: "Wo unsere Kunden sind", countriesSub: "Klicken Sie auf eine Website, um sie anzusehen.",
      items: {
        "alpha-reiniging": { what: "Reinigungsfirma, Gent", made: "Website, Google- und Facebook-Werbung" },
        maremov: { what: "Renovierungen, Bordeaux", made: "Website, Google- und Facebook-Werbung" },
        "gs-aluminium": { what: "Wintergärten, Russe", made: "In 4 Sprachen" },
        "creative-homes": { what: "Renovierung, Sofia", made: "Website, Werbung" },
        vulcho: { what: "Metzgerei, Sofia", made: "Onlineshop" },
        "azteca-site": { what: "Zigarren", made: "Onlineshop" },
      },
    },
    why: {
      h2: "Man empfiehlt Sie. Dann sucht man Sie bei Google.",
      text: "Kunden möchten Ihre Arbeit sehen, bevor sie anrufen.",
      without: "Ohne Website", withSite: "Mit Website", query: "Ihre Firma", nothing: "Keine Ergebnisse gefunden",
      withoutEnd: "Der Kunde ruft woanders an.", withEnd: "Er sieht Ihre Arbeit und ruft Sie an.",
    },
    services: {
      h2: "Was wir machen",
      rows: [
        { key: "sites", name: "Website", text: "Fürs Handy gemacht, mit Ihren Fotos und Leistungen. Kunden schreiben oder rufen einfach an.", side: "Preis nach Gespräch" },
        { key: "ads", name: "Werbung bei Google und Facebook", text: "Wir zeigen Sie den Menschen, die Ihre Leistung in Ihrer Region suchen.", side: "Preis nach Gespräch" },
        { key: "shop", name: "Onlineshop", text: "Produkte, Bestellungen, Zahlung und Lieferung an einem Ort.", side: "Preis nach Gespräch" },
      ],
      whoTitle: "Wer uns am häufigsten anfragt",
      who: { build: "Baufirmen", clean: "Reinigungsfirmen", shop: "Onlineshops" },
    },
    ads: {
      h2: "Wir starten Ihre Werbung und bleiben dran.",
      sub: "So viele Menschen haben sich bei unseren Kunden gemeldet.",
      results: [
        { n: "193", unit: "Anfragen in 4 Wochen", who: "Pergolen und Markisen, Warna" },
        { n: "20", unit: "Anfragen in 7 Tagen", who: "Solaranlagen, Bulgarien" },
        { n: "20+", unit: "Anfragen in drei Monaten", who: "Reinigung, Belgien" },
      ],
      note: "Die Zahlen stammen aus den Werbekonten unserer Kunden. Das Ergebnis ist bei jeder Firma anders.",
      careTitle: "Was wir tun, während Ihre Werbung läuft",
      care: ["Wir prüfen sie jeden Tag, damit Sie kein Geld verschwenden.", "Wir sagen Ihnen, was ausgegeben wurde und wie viele sich gemeldet haben.", "Bei Fragen schreiben Sie uns direkt."],
      cta: "Ich möchte Werbung",
    },
    shops: {
      h2: "Ein Onlineshop, bereit für Bestellungen.",
      sub: "Wir bauen ihn von Anfang bis Ende und zeigen Ihnen, wie Sie ihn nutzen.",
      points: [
        { t: "Zahlung", d: "Per Karte, Nachnahme und auf Wunsch in Raten." },
        { t: "Lieferung", d: "Verbunden mit dem Versanddienst, mit dem Sie arbeiten." },
        { t: "Einfach zu pflegen", d: "Preise, Produkte und Fotos ändern Sie selbst." },
        { t: "Werbung", d: "Wir zeigen Ihre Produkte bei Google und Facebook." },
      ],
      cta: "Ich möchte einen Onlineshop",
    },
    reviews: { h2: "Was Kunden sagen", more: "Ganze Bewertung", less: "Ausblenden", all: "Alle {n} Bewertungen bei Google", translated: "Übersetzt" },
    process: {
      h2: "So fangen wir an",
      sub: "Wir prüfen jede Seite auf dem Handy und am Computer, bevor Sie sie sehen.",
      steps: [
        { t: "Sie schreiben uns", d: "Sagen Sie uns, was Sie machen." },
        { t: "Sie bekommen den Preis", d: "Innerhalb von 24 Stunden, bevor Sie etwas zahlen." },
        { t: "Sie sehen die Website", d: "Meist in 1–2 Wochen. Wir ändern, bis sie Ihnen gefällt." },
        { t: "Wir gehen online", d: "Auf Wunsch auch mit Werbung." },
      ],
    },
    faq: {
      h2: "Häufige Fragen",
      items: [
        { q: "Was kostet es?", a: "Eine Firmenwebsite beginnt bei 500 €. Der genaue Preis hängt von der Zahl der Seiten und Sprachen ab, und Sie kennen ihn, bevor wir anfangen. Für Onlineshops und Werbung nennen wir den Preis nach einem kurzen Gespräch." },
        { q: "Wie lange dauert es?", a: "Eine Website: etwa 1–2 Wochen. Ein Onlineshop: etwa 2–4 Wochen. Den genauen Termin finden Sie im Angebot." },
        { q: "Ich kenne mich mit Websites nicht aus. Ist das ein Problem?", a: "Nein. Sie erzählen uns von Ihrer Firma, der Rest ist unsere Arbeit. Am Ende zeigen wir Ihnen, wie Sie die Website nutzen." },
        { q: "Zahle ich jeden Monat für die Website?", a: "Nein. Kleine Änderungen sind in den ersten 30 Tagen kostenlos. Danach zahlen Sie nur, wenn Sie eine Änderung möchten." },
        { q: "Arbeiten Sie mit Firmen außerhalb Bulgariens?", a: "Ja. Wir haben Kunden in Deutschland, Frankreich, Belgien, Großbritannien, Spanien und Norwegen. Die Website machen wir in der Sprache Ihrer Kunden." },
      ],
    },
    contact: {
      h2: "Sagen Sie uns, was Sie machen.",
      text: "Ich bin Dzhan. Ich lese jede Anfrage selbst und antworte innerhalb von 24 Stunden.",
      role: "Rafetov", photoAlt: "Dzhan Rafetov mit Laptop",
      needLabel: "Was brauchen Sie?",
      needs: { site: "Website", both: "Website und Werbung", ads: "Werbung", shop: "Onlineshop" },
      name: "Name", phone: "Telefon oder E-Mail", trade: "Was macht Ihre Firma?", optional: "freiwillig", tradePlaceholder: "Z. B. Dächer in Köln",
      submit: "Anfrage senden", sending: "Wird gesendet…", privacy: "Wir nutzen Ihre Daten nur, um Ihnen zu antworten.", privacyLink: "Datenschutz",
      errName: "Bitte geben Sie Ihren Namen ein.", errPhone: "Bitte geben Sie Telefon oder E-Mail an, damit wir antworten können.",
      okTitle: "Ihre Anfrage ist angekommen.", okText: "Wir antworten innerhalb von 24 Stunden.",
      failTitle: "Das Senden hat nicht geklappt.", failText: "Schreiben Sie uns per WhatsApp oder Viber oder rufen Sie an.", or: "Oder direkt",
    },
    footer: { line: "Websites, Onlineshops und Werbung.", more: "Mehr" },
  },

  nl: {
    meta: {
      title: "Website en reclame voor uw bedrijf | Rafetov.com",
      description: "Wij maken websites en webshops en beheren reclame op Google en Facebook. Klanten in 7 landen, 5,0 op Google. Antwoord binnen 24 uur.",
    },
    nav: { work: "Projecten", services: "Diensten", sites: "Websites", ads: "Reclame", shops: "Webshops", reviews: "Reviews", faq: "Vragen", contact: "Contact", cta: "Offerte aanvragen", menu: "Menu", close: "Sluiten", call: "Bel ons" },
    bar: { call: "Bellen", offer: "Offerte" },
    hero: {
      h1: "Een website en reclame waarmee klanten u vinden.",
      sub: "Wij maken de website, starten uw reclame op Google en Facebook en volgen wat die oplevert.",
      cta: "Offerte aanvragen", cta2: "Bekijk de projecten",
      reviews: "{n} reviews op Google", countries: "landen met onze klanten", reply: "in 24 uur", replyLabel: "antwoord op uw aanvraag",
      showcase: "Websites van onze klanten",
    },
    work: {
      h2: "Bedrijven uit 7 landen vertrouwen ons.",
      sub: "Echte websites die u kunt openen.",
      view: "Bekijk het project", all: "Bekijk alle projecten", countriesTitle: "Waar onze klanten zijn", countriesSub: "Klik op een website om die te bekijken.",
      items: {
        "alpha-reiniging": { what: "Schoonmaakbedrijf, Gent", made: "Website, Google- en Facebook-advertenties" },
        maremov: { what: "Renovaties, Bordeaux", made: "Website, Google- en Facebook-advertenties" },
        "gs-aluminium": { what: "Serres, Ruse", made: "Site in 4 talen" },
        "creative-homes": { what: "Renovatie, Sofia", made: "Site en advertenties" },
        vulcho: { what: "Slagerij, Sofia", made: "Webshop" },
        "azteca-site": { what: "Sigaren", made: "Webshop" },
      },
    },
    why: {
      h2: "Men beveelt u aan. Daarna zoekt men u op Google.",
      text: "Klanten willen uw werk zien voordat ze bellen.",
      without: "Zonder website", withSite: "Met website", query: "uw bedrijf", nothing: "Geen resultaten gevonden",
      withoutEnd: "De klant belt iemand anders.", withEnd: "Hij ziet uw werk en belt u.",
    },
    services: {
      h2: "Wat wij doen",
      rows: [
        { key: "sites", name: "Website", text: "Gemaakt voor de telefoon, met uw foto’s en diensten. Klanten schrijven of bellen u gemakkelijk.", side: "Prijs na een gesprek" },
        { key: "ads", name: "Reclame op Google en Facebook", text: "Wij tonen u aan mensen die uw dienst zoeken in uw regio.", side: "Prijs na een gesprek" },
        { key: "shop", name: "Webshop", text: "Producten, bestellingen, betaling en levering op één plek.", side: "Prijs na een gesprek" },
      ],
      whoTitle: "Wie ons het vaakst contacteert",
      who: { build: "Bouwbedrijven", clean: "Schoonmaakbedrijven", shop: "Webshops" },
    },
    ads: {
      h2: "Wij starten uw reclame en blijven erbij.",
      sub: "Zoveel mensen namen contact op met onze klanten.",
      results: [
        { n: "193", unit: "aanvragen in 4 weken", who: "Pergola’s en zonwering, Varna" },
        { n: "20", unit: "aanvragen in 7 dagen", who: "Zonnepanelen, Bulgarije" },
        { n: "20+", unit: "aanvragen in drie maanden", who: "Schoonmaak, België" },
      ],
      note: "De cijfers komen uit de advertentieaccounts van onze klanten. Het resultaat verschilt per bedrijf.",
      careTitle: "Wat wij doen terwijl uw reclame loopt",
      care: ["Wij bekijken ze elke dag, zodat u geen geld verspilt.", "U hoort wat er is uitgegeven en hoeveel mensen contact opnamen.", "U schrijft ons rechtstreeks als u een vraag hebt."],
      cta: "Ik wil reclame",
    },
    shops: {
      h2: "Een webshop, klaar voor bestellingen.",
      sub: "Wij maken hem van begin tot eind en laten zien hoe u hem gebruikt.",
      points: [
        { t: "Betaling", d: "Met kaart, onder rembours en desgewenst in termijnen." },
        { t: "Levering", d: "Gekoppeld aan de koerier waarmee u werkt." },
        { t: "Eenvoudig beheer", d: "U past zelf prijzen, producten en foto’s aan." },
        { t: "Reclame", d: "Wij tonen uw producten op Google en Facebook." },
      ],
      cta: "Ik wil een webshop",
    },
    reviews: { h2: "Wat klanten zeggen", more: "Volledige review", less: "Verbergen", all: "Alle {n} reviews op Google", translated: "Vertaald" },
    process: {
      h2: "Zo beginnen we",
      sub: "We controleren elke pagina op telefoon en computer voordat u die ziet.",
      steps: [
        { t: "U schrijft ons", d: "U vertelt wat uw bedrijf doet." },
        { t: "U krijgt een prijs", d: "Binnen 24 uur, voordat u iets betaalt." },
        { t: "U ziet de website", d: "Meestal in 1–2 weken. Wij passen aan tot u tevreden bent." },
        { t: "Wij zetten hem online", d: "En de reclame, als u die wilt." },
      ],
    },
    faq: {
      h2: "Veelgestelde vragen",
      items: [
        { q: "Wat kost het?", a: "Een bedrijfswebsite begint vanaf € 500. De exacte prijs hangt af van het aantal pagina’s en talen en u kent die voordat we beginnen. Voor webshops en reclame geven we een prijs na een kort gesprek." },
        { q: "Hoelang duurt het?", a: "Een website: ongeveer 1–2 weken. Een webshop: ongeveer 2–4 weken. De exacte termijn staat in de offerte." },
        { q: "Ik ken niets van websites. Is dat een probleem?", a: "Nee. U vertelt over uw bedrijf, de rest is ons werk. Op het einde tonen we hoe u de website gebruikt." },
        { q: "Betaal ik elke maand voor de website?", a: "Nee. Kleine aanpassingen zijn de eerste 30 dagen gratis. Daarna betaalt u alleen als u een wijziging vraagt." },
        { q: "Werkt u met bedrijven buiten Bulgarije?", a: "Ja. We hebben klanten in België, Frankrijk, Duitsland, het Verenigd Koninkrijk, Spanje en Noorwegen. We maken de website in de taal van uw klanten." },
      ],
    },
    contact: {
      h2: "Vertel ons wat u doet.",
      text: "Ik ben Dzhan. Ik lees elke aanvraag zelf en antwoord binnen 24 uur.",
      role: "Rafetov", photoAlt: "Dzhan Rafetov met laptop",
      needLabel: "Wat hebt u nodig?",
      needs: { site: "Website", both: "Website en reclame", ads: "Reclame", shop: "Webshop" },
      name: "Naam", phone: "Telefoon of e-mail", trade: "Wat doet uw bedrijf?", optional: "optioneel", tradePlaceholder: "Bv. daken in Gent",
      submit: "Aanvraag versturen", sending: "Versturen…", privacy: "We gebruiken uw gegevens alleen om u te antwoorden.", privacyLink: "Privacy",
      errName: "Vul uw naam in.", errPhone: "Vul een telefoonnummer of e-mail in, zodat we kunnen antwoorden.",
      okTitle: "We hebben uw aanvraag ontvangen.", okText: "We antwoorden binnen 24 uur.",
      failTitle: "Versturen is niet gelukt.", failText: "Schrijf ons via WhatsApp of Viber, of bel ons.", or: "Of rechtstreeks",
    },
    footer: { line: "Websites, webshops en reclame.", more: "Meer" },
  },
};
