import type { Lang } from "../i18n/types";

/**
 * Допълнението към страниците „Сайт“, „Реклама“ и „Онлайн магазин“: познатият проблем → какво правим →
 * пътят на клиента в четири стъпки → от какво зависи цената. Подредбата идва от страниците на Alpha Reiniging.
 * Без методи и суми за реклама: конкуренцията чете сайта (решение на Джан, 25.12.2026).
 */
export type MainId = "site" | "ads" | "shop";
type TD = { t: string; d: string };

export type Extras = {
  /** Заглавие до формата и какво влияе на цената (три неща, икони в ServicePage). */
  quote: { h2: string; text: string; factorsTitle: string; factors: TD[] };
  /** t = проблемът с думите на клиента, d = какво правим ние. */
  problems: TD[];
  journey: { h: string; steps: TD[]; query: string; job: string };
  steps: TD[];
};

export type ExtrasCommon = {
  problems: string; why: string; process: string; reviews: string; replay: string; stepOf: string; example: string;
  firm: string; other: string; sponsored: string; newLead: string; newOrder: string; now: string; person: string; name: string; phone: string; send: string;
  rating: string; total: string; pay: [string, string, string]; order: [string, string, string]; more: string; shops: { see: string; all: string };
  channels: { h2: string; google: TD; facebook: TD };
};

export const COMMON: Record<Lang, ExtrasCommon> = {
  bg: {
    problems: "Познато ли ви е?", why: "Какво правим ние", process: "Как работим", reviews: "Какво казват клиентите", replay: "Отначало", stepOf: "Стъпка {n} от 4", example: "Пример",
    firm: "Вашата фирма", other: "Друга фирма", sponsored: "Реклама", newLead: "Ново запитване", newOrder: "Нова поръчка", now: "сега", person: "Иван Петров", name: "Име", phone: "Телефон", send: "Изпрати",
    rating: "Отзиви от клиенти", total: "Общо", pay: ["Карта", "Наложен платеж", "На вноски"], order: ["Приета", "Изпратена", "Получена"], more: "Вижте повече", shops: { see: "Вижте магазините", all: "Вижте всички магазини" },
    channels: { h2: "Google или Facebook?", google: { t: "В Google ви търсят", d: "Човекът вече има нужда и пише какво търси. Тогава излиза вашата реклама." }, facebook: { t: "Във Facebook и Instagram ви виждат", d: "Показваме работата ви на хора от вашия район, преди да са тръгнали да търсят." } },
  },
  en: {
    problems: "Sound familiar?", why: "What we do", process: "How we work", reviews: "What clients say", replay: "Start again", stepOf: "Step {n} of 4", example: "Example",
    firm: "Your business", other: "Another company", sponsored: "Ad", newLead: "New enquiry", newOrder: "New order", now: "now", person: "John Smith", name: "Name", phone: "Phone", send: "Send",
    rating: "Customer reviews", total: "Total", pay: ["Card", "Cash on delivery", "Instalments"], order: ["Received", "Shipped", "Delivered"], more: "See more", shops: { see: "See the stores", all: "See all online stores" },
    channels: { h2: "Google or Facebook?", google: { t: "On Google they look for you", d: "The person already needs the service and types it in. That is when your ad appears." }, facebook: { t: "On Facebook and Instagram they notice you", d: "We show your work to people in your area before they start searching." } },
  },
  de: {
    problems: "Kennen Sie das?", why: "Was wir tun", process: "So arbeiten wir", reviews: "Was Kunden sagen", replay: "Von vorn", stepOf: "Schritt {n} von 4", example: "Beispiel",
    firm: "Ihre Firma", other: "Andere Firma", sponsored: "Anzeige", newLead: "Neue Anfrage", newOrder: "Neue Bestellung", now: "jetzt", person: "Peter Müller", name: "Name", phone: "Telefon", send: "Senden",
    rating: "Kundenbewertungen", total: "Summe", pay: ["Karte", "Nachnahme", "Ratenzahlung"], order: ["Eingegangen", "Versendet", "Geliefert"], more: "Mehr erfahren", shops: { see: "Onlineshops ansehen", all: "Alle Onlineshops ansehen" },
    channels: { h2: "Google oder Facebook?", google: { t: "Bei Google werden Sie gesucht", d: "Jemand hat schon Bedarf und tippt ihn ein. Genau dann erscheint Ihre Anzeige." }, facebook: { t: "Auf Facebook und Instagram werden Sie gesehen", d: "Wir zeigen Ihre Arbeit Menschen in Ihrer Region, noch bevor sie suchen." } },
  },
  nl: {
    problems: "Herkent u dit?", why: "Wat wij doen", process: "Zo werken we", reviews: "Wat klanten zeggen", replay: "Opnieuw", stepOf: "Stap {n} van 4", example: "Voorbeeld",
    firm: "Uw bedrijf", other: "Ander bedrijf", sponsored: "Advertentie", newLead: "Nieuwe aanvraag", newOrder: "Nieuwe bestelling", now: "nu", person: "Jan Peeters", name: "Naam", phone: "Telefoon", send: "Versturen",
    rating: "Klantbeoordelingen", total: "Totaal", pay: ["Kaart", "Bij levering", "In termijnen"], order: ["Ontvangen", "Verzonden", "Geleverd"], more: "Lees meer", shops: { see: "Bekijk de webshops", all: "Bekijk alle webshops" },
    channels: { h2: "Google of Facebook?", google: { t: "Op Google zoeken ze u", d: "Iemand heeft de dienst al nodig en typt die in. Dan verschijnt uw advertentie." }, facebook: { t: "Op Facebook en Instagram zien ze u", d: "We tonen uw werk aan mensen in uw regio, nog voordat ze gaan zoeken." } },
  },
};

export const EXTRAS: Record<MainId, Record<Lang, Extras>> = {
  site: {
    bg: {
      quote: { h2: "Колко ще струва вашият сайт?", text: "Фирмен сайт започва от 500 €. Оставете телефон и до 24 часа казваме точната цена.", factorsTitle: "Цената зависи от:", factors: [{ t: "Броя страници", d: "Колко услуги искате да покажете." }, { t: "Езиците", d: "Само български или и други." }, { t: "Снимките и текстовете", d: "Имате ги или ги подготвяме ние." }] },
      problems: [
        { t: "Търсят ме в Google, а ме няма.", d: "Правим сайт с името, услугите и района ви, готов за Google." },
        { t: "Пращам снимки на всеки поотделно.", d: "Пращате един адрес. Там са обектите, услугите и телефонът ви." },
        { t: "Имам сайт, но на телефон не се чете.", d: "Правим нов, подреден първо за телефон." },
      ],
      journey: { h: "Как един клиент стига до вас", query: "ремонт на апартамент", job: "Ремонт на апартамент, 80 м²", steps: [{ t: "Търси", d: "Пише в Google какво му трябва." }, { t: "Отваря сайта ви", d: "Веднага разбира какво правите и къде." }, { t: "Вижда, че сте истински", d: "Снимки от обекти и отзиви от хора." }, { t: "Пише или звъни", d: "Запитването идва направо при вас." }] },
      steps: [{ t: "Пишете ни", d: "Казвате с какво се занимавате." }, { t: "Получавате цена", d: "До 24 часа, преди да сте платили нещо." }, { t: "Виждате сайта", d: "Обикновено за 1–2 седмици. Поправяме, докато ви хареса." }, { t: "Пускаме го", d: "И оставаме насреща, ако нещо потрябва." }],
    },
    en: {
      quote: { h2: "How much will your website cost?", text: "A business website starts at €500. Leave your phone and we give you the exact price within 24 hours.", factorsTitle: "The price depends on:", factors: [{ t: "The number of pages", d: "How many services you want to show." }, { t: "The languages", d: "One language or several." }, { t: "Photos and texts", d: "You have them, or we prepare them." }] },
      problems: [
        { t: "People look for me on Google and find nothing.", d: "We build a site with your name, services and area, ready for Google." },
        { t: "I send photos to every customer one by one.", d: "You send one address. Your work, services and phone are all there." },
        { t: "I have a site, but it is unreadable on a phone.", d: "We build a new one, made for phones first." },
      ],
      journey: { h: "How a customer gets to you", query: "flat renovation", job: "Flat renovation, 80 m²", steps: [{ t: "They search", d: "They type what they need into Google." }, { t: "They open your site", d: "They see at once what you do and where." }, { t: "They see you are real", d: "Photos of your work and reviews from people." }, { t: "They write or call", d: "The enquiry comes straight to you." }] },
      steps: [{ t: "Write to us", d: "Tell us what you do." }, { t: "Get a price", d: "Within 24 hours, before you pay anything." }, { t: "See the site", d: "Usually in 1–2 weeks. We adjust it until you like it." }, { t: "We launch it", d: "And we stay around if you need anything." }],
    },
    de: {
      quote: { h2: "Was kostet Ihre Website?", text: "Eine Firmenwebsite beginnt bei 500 €. Hinterlassen Sie Ihre Nummer, den genauen Preis nennen wir innerhalb von 24 Stunden.", factorsTitle: "Der Preis hängt ab von:", factors: [{ t: "Anzahl der Seiten", d: "Wie viele Leistungen Sie zeigen möchten." }, { t: "Sprachen", d: "Eine Sprache oder mehrere." }, { t: "Fotos und Texte", d: "Sie haben sie, oder wir bereiten sie vor." }] },
      problems: [
        { t: "Man sucht mich bei Google und findet nichts.", d: "Wir bauen eine Website mit Name, Leistungen und Region, bereit für Google." },
        { t: "Ich schicke jedem Kunden einzeln Fotos.", d: "Sie schicken eine Adresse. Dort stehen Arbeiten, Leistungen und Telefon." },
        { t: "Meine Website ist am Handy nicht lesbar.", d: "Wir bauen eine neue, zuerst fürs Handy gemacht." },
      ],
      journey: { h: "So kommt ein Kunde zu Ihnen", query: "wohnung renovieren", job: "Wohnung renovieren, 80 m²", steps: [{ t: "Er sucht", d: "Er tippt bei Google ein, was er braucht." }, { t: "Er öffnet Ihre Website", d: "Er sieht sofort, was Sie machen und wo." }, { t: "Er sieht, dass es Sie gibt", d: "Fotos Ihrer Arbeit und echte Bewertungen." }, { t: "Er schreibt oder ruft an", d: "Die Anfrage kommt direkt zu Ihnen." }] },
      steps: [{ t: "Sie schreiben uns", d: "Sagen Sie uns, was Sie machen." }, { t: "Sie bekommen den Preis", d: "Innerhalb von 24 Stunden, bevor Sie etwas zahlen." }, { t: "Sie sehen die Website", d: "Meist in 1–2 Wochen. Wir ändern, bis sie Ihnen gefällt." }, { t: "Wir gehen online", d: "Und bleiben erreichbar, wenn Sie etwas brauchen." }],
    },
    nl: {
      quote: { h2: "Wat kost uw website?", text: "Een bedrijfswebsite begint bij € 500. Laat uw nummer achter en u krijgt de exacte prijs binnen 24 uur.", factorsTitle: "De prijs hangt af van:", factors: [{ t: "Het aantal pagina’s", d: "Hoeveel diensten u wilt tonen." }, { t: "De talen", d: "Eén taal of meerdere." }, { t: "Foto’s en teksten", d: "U hebt ze, of wij maken ze klaar." }] },
      problems: [
        { t: "Ze zoeken me op Google en vinden niets.", d: "We maken een site met uw naam, diensten en regio, klaar voor Google." },
        { t: "Ik stuur elke klant apart foto’s.", d: "U stuurt één adres. Daar staan uw werk, diensten en telefoon." },
        { t: "Mijn site is op de telefoon niet leesbaar.", d: "We maken een nieuwe, eerst voor de telefoon." },
      ],
      journey: { h: "Zo komt een klant bij u", query: "appartement renoveren", job: "Appartement renoveren, 80 m²", steps: [{ t: "Hij zoekt", d: "Hij typt op Google wat hij nodig heeft." }, { t: "Hij opent uw site", d: "Hij ziet meteen wat u doet en waar." }, { t: "Hij ziet dat u echt bent", d: "Foto’s van uw werk en beoordelingen." }, { t: "Hij schrijft of belt", d: "De aanvraag komt rechtstreeks bij u." }] },
      steps: [{ t: "U schrijft ons", d: "U vertelt wat uw bedrijf doet." }, { t: "U krijgt een prijs", d: "Binnen 24 uur, voordat u iets betaalt." }, { t: "U ziet de website", d: "Meestal in 1–2 weken. Wij passen aan tot u tevreden bent." }, { t: "Wij zetten hem online", d: "En we blijven bereikbaar als u iets nodig hebt." }],
    },
  },
  ads: {
    bg: {
      quote: { h2: "Има ли смисъл от реклама при вас?", text: "Оставете телефон. До 24 часа ви казваме честно дали си струва и колко би струвало.", factorsTitle: "Цената зависи от:", factors: [{ t: "Услугата", d: "Някои се търсят повече от други." }, { t: "Района", d: "Един град или цялата страна." }, { t: "Къде се показва", d: "Google, Facebook или и двете." }] },
      problems: [
        { t: "Работя само с препоръки, а има празни седмици.", d: "Показваме ви и на хора, които още не ви познават." },
        { t: "Пусках реклама, но не знам какво е донесла.", d: "Казваме ви колко е похарчено и колко души са се обадили." },
        { t: "Нямам време да се занимавам.", d: "Гледаме я всеки ден вместо вас. Вие вдигате телефона." },
      ],
      journey: { h: "Какво става, когато рекламата тръгне", query: "почистване на покрив", job: "Почистване на покрив, 120 м²", steps: [{ t: "Човекът ви вижда", d: "В Google или докато гледа Facebook." }, { t: "Отваря страницата ви", d: "Вижда точно услугата, която търси." }, { t: "Оставя телефон", d: "Кратка форма, без излишни въпроси." }, { t: "Вие се обаждате", d: "Запитването е при вас веднага." }] },
      steps: [{ t: "Пишете ни", d: "Казвате какво работите и къде." }, { t: "Получавате цена", d: "До 24 часа, преди да сте платили нещо." }, { t: "Одобрявате рекламата", d: "Виждате снимките и текста, преди да тръгне." }, { t: "Пускаме я", d: "Следим я всеки ден и ви казваме какво идва." }],
    },
    en: {
      quote: { h2: "Would ads make sense for you?", text: "Leave your phone. Within 24 hours we tell you honestly whether it is worth it and what it would cost.", factorsTitle: "The price depends on:", factors: [{ t: "The service", d: "Some are searched for more than others." }, { t: "The area", d: "One city or the whole country." }, { t: "Where it shows", d: "Google, Facebook or both." }] },
      problems: [
        { t: "I live on referrals, and some weeks are empty.", d: "We also show you to people who don’t know you yet." },
        { t: "I ran ads, but I don’t know what they brought.", d: "We tell you what was spent and how many people got in touch." },
        { t: "I have no time to deal with it.", d: "We check the ads every day for you. You answer the phone." },
      ],
      journey: { h: "What happens once the ad is running", query: "roof cleaning", job: "Roof cleaning, 120 m²", steps: [{ t: "People see you", d: "On Google or while scrolling Facebook." }, { t: "They open your page", d: "They see exactly the service they need." }, { t: "They leave a phone number", d: "A short form with no needless questions." }, { t: "You call them", d: "The enquiry reaches you right away." }] },
      steps: [{ t: "Write to us", d: "Tell us what you do and where." }, { t: "Get a price", d: "Within 24 hours, before you pay anything." }, { t: "Approve the ad", d: "You see the photos and text before it starts." }, { t: "We launch it", d: "We check it daily and tell you what comes in." }],
    },
    de: {
      quote: { h2: "Lohnt sich Werbung für Sie?", text: "Hinterlassen Sie Ihre Nummer. Innerhalb von 24 Stunden sagen wir ehrlich, ob es sich lohnt und was es kostet.", factorsTitle: "Der Preis hängt ab von:", factors: [{ t: "Ihrer Leistung", d: "Manche werden öfter gesucht als andere." }, { t: "Ihrer Region", d: "Eine Stadt oder das ganze Land." }, { t: "Dem Ort der Werbung", d: "Google, Facebook oder beides." }] },
      problems: [
        { t: "Ich lebe von Empfehlungen, und manche Wochen sind leer.", d: "Wir zeigen Sie auch Menschen, die Sie noch nicht kennen." },
        { t: "Ich hatte Werbung, weiß aber nicht, was sie gebracht hat.", d: "Wir sagen Ihnen, was ausgegeben wurde und wie viele sich gemeldet haben." },
        { t: "Ich habe dafür keine Zeit.", d: "Wir prüfen sie jeden Tag für Sie. Sie gehen ans Telefon." },
      ],
      journey: { h: "Was passiert, wenn die Werbung läuft", query: "dachreinigung", job: "Dachreinigung, 120 m²", steps: [{ t: "Man sieht Sie", d: "Bei Google oder beim Blick auf Facebook." }, { t: "Man öffnet Ihre Seite", d: "Dort steht genau die gesuchte Leistung." }, { t: "Man hinterlässt die Nummer", d: "Ein kurzes Formular ohne unnötige Fragen." }, { t: "Sie rufen an", d: "Die Anfrage ist sofort bei Ihnen." }] },
      steps: [{ t: "Sie schreiben uns", d: "Was Sie machen und wo." }, { t: "Sie bekommen den Preis", d: "Innerhalb von 24 Stunden, bevor Sie etwas zahlen." }, { t: "Sie geben die Werbung frei", d: "Sie sehen Fotos und Text, bevor sie startet." }, { t: "Wir starten", d: "Wir prüfen täglich und sagen, was hereinkommt." }],
    },
    nl: {
      quote: { h2: "Heeft adverteren zin voor u?", text: "Laat uw nummer achter. Binnen 24 uur zeggen we eerlijk of het de moeite is en wat het zou kosten.", factorsTitle: "De prijs hangt af van:", factors: [{ t: "De dienst", d: "Sommige worden vaker gezocht dan andere." }, { t: "De regio", d: "Eén stad of het hele land." }, { t: "Waar u te zien bent", d: "Google, Facebook of allebei." }] },
      problems: [
        { t: "Ik leef van aanbevelingen en sommige weken zijn leeg.", d: "We tonen u ook aan mensen die u nog niet kennen." },
        { t: "Ik adverteerde, maar weet niet wat het opbracht.", d: "We vertellen wat er is uitgegeven en hoeveel mensen contact opnamen." },
        { t: "Ik heb er geen tijd voor.", d: "Wij bekijken de advertenties elke dag. U neemt de telefoon op." },
      ],
      journey: { h: "Wat er gebeurt als de advertentie loopt", query: "dak reinigen", job: "Dak reinigen, 120 m²", steps: [{ t: "Mensen zien u", d: "Op Google of terwijl ze Facebook bekijken." }, { t: "Ze openen uw pagina", d: "Ze zien precies de dienst die ze zoeken." }, { t: "Ze laten hun nummer achter", d: "Een kort formulier zonder onnodige vragen." }, { t: "U belt terug", d: "De aanvraag is meteen bij u." }] },
      steps: [{ t: "U schrijft ons", d: "Wat u doet en waar." }, { t: "U krijgt een prijs", d: "Binnen 24 uur, voordat u iets betaalt." }, { t: "U keurt de advertentie goed", d: "U ziet foto’s en tekst voordat ze start." }, { t: "We starten", d: "We kijken elke dag en vertellen wat er binnenkomt." }],
    },
  },
  shop: {
    bg: {
      quote: { h2: "Колко ще струва вашият магазин?", text: "Оставете телефон и ни кажете какво продавате. До 24 часа ви се обаждаме за цената.", factorsTitle: "Цената зависи от:", factors: [{ t: "Броя продукти", d: "Десет или хиляда." }, { t: "Плащането и доставката", d: "Карта, наложен платеж, вноски, куриер." }, { t: "Езиците", d: "Само за България или и за чужбина." }] },
      problems: [
        { t: "Приемам поръчки в чата и се губят.", d: "Всички поръчки са на едно място, с име, адрес и сума." },
        { t: "Все питат за цена и дали го има.", d: "Виждат цената, снимките и наличността, без да питат." },
        { t: "За всяка промяна чакам някого.", d: "Сами сменяте цени, снимки и продукти. Показваме ви как." },
      ],
      journey: { h: "Пътят на една поръчка", query: "", job: "Поръчка № 1042", steps: [{ t: "Избира", d: "Разглежда продуктите от телефона си." }, { t: "Плаща", d: "С карта, при доставка или на вноски." }, { t: "Вие виждате поръчката", d: "Име, адрес, продукти и сума." }, { t: "Куриерът я носи", d: "Клиентът знае докъде е стигнала." }] },
      steps: [{ t: "Пишете ни", d: "Казвате какво продавате." }, { t: "Получавате цена", d: "До 24 часа, преди да сте платили нещо." }, { t: "Виждате магазина", d: "Обикновено за 2–4 седмици. Поправяме, докато ви хареса." }, { t: "Започвате да продавате", d: "Показваме ви как се работи с него." }],
    },
    en: {
      quote: { h2: "How much will your store cost?", text: "Leave your phone and tell us what you sell. We call you about the price within 24 hours.", factorsTitle: "The price depends on:", factors: [{ t: "The number of products", d: "Ten or a thousand." }, { t: "Payment and delivery", d: "Card, cash on delivery, instalments, courier." }, { t: "The languages", d: "One country or several." }] },
      problems: [
        { t: "I take orders in chat and lose some.", d: "All orders in one place, with name, address and amount." },
        { t: "People keep asking for price and stock.", d: "They see the price, photos and stock without asking." },
        { t: "For every change I wait for someone.", d: "You change prices, photos and products yourself. We show you how." },
      ],
      journey: { h: "The path of an order", query: "", job: "Order no. 1042", steps: [{ t: "They choose", d: "They browse the products on their phone." }, { t: "They pay", d: "By card, on delivery or in instalments." }, { t: "You see the order", d: "Name, address, products and amount." }, { t: "The courier delivers", d: "The customer knows where it is." }] },
      steps: [{ t: "Write to us", d: "Tell us what you sell." }, { t: "Get a price", d: "Within 24 hours, before you pay anything." }, { t: "See the store", d: "Usually in 2–4 weeks. We adjust it until you like it." }, { t: "You start selling", d: "We show you how everything works." }],
    },
    de: {
      quote: { h2: "Was kostet Ihr Onlineshop?", text: "Hinterlassen Sie Ihre Nummer und sagen Sie uns, was Sie verkaufen. Wir melden uns innerhalb von 24 Stunden mit dem Preis.", factorsTitle: "Der Preis hängt ab von:", factors: [{ t: "Anzahl der Produkte", d: "Zehn oder tausend." }, { t: "Zahlung und Lieferung", d: "Karte, Nachnahme, Raten, Versand." }, { t: "Sprachen", d: "Ein Land oder mehrere." }] },
      problems: [
        { t: "Bestellungen im Chat gehen verloren.", d: "Alle Bestellungen an einem Ort, mit Name, Adresse und Summe." },
        { t: "Ständig fragt man nach Preis und Bestand.", d: "Kunden sehen Preis, Fotos und Bestand, ohne zu fragen." },
        { t: "Für jede Änderung warte ich auf jemanden.", d: "Sie ändern Preise, Fotos und Produkte selbst. Wir zeigen, wie." },
      ],
      journey: { h: "Der Weg einer Bestellung", query: "", job: "Bestellung Nr. 1042", steps: [{ t: "Der Kunde wählt", d: "Er schaut sich die Produkte am Handy an." }, { t: "Er zahlt", d: "Mit Karte, per Nachnahme oder in Raten." }, { t: "Sie sehen die Bestellung", d: "Name, Adresse, Produkte und Summe." }, { t: "Das Paket kommt an", d: "Der Kunde weiß, wo es gerade ist." }] },
      steps: [{ t: "Sie schreiben uns", d: "Sagen Sie uns, was Sie verkaufen." }, { t: "Sie bekommen den Preis", d: "Innerhalb von 24 Stunden, bevor Sie etwas zahlen." }, { t: "Sie sehen den Shop", d: "Meist in 2–4 Wochen. Wir ändern, bis er Ihnen gefällt." }, { t: "Sie verkaufen", d: "Wir zeigen Ihnen, wie alles funktioniert." }],
    },
    nl: {
      quote: { h2: "Wat kost uw webshop?", text: "Laat uw nummer achter en vertel wat u verkoopt. We bellen u binnen 24 uur over de prijs.", factorsTitle: "De prijs hangt af van:", factors: [{ t: "Het aantal producten", d: "Tien of duizend." }, { t: "Betaling en levering", d: "Kaart, bij levering, termijnen, koerier." }, { t: "De talen", d: "Eén land of meerdere." }] },
      problems: [
        { t: "Bestellingen in de chat raken kwijt.", d: "Alle bestellingen op één plek, met naam, adres en bedrag." },
        { t: "Ze vragen steeds naar prijs en voorraad.", d: "Klanten zien prijs, foto’s en voorraad zonder te vragen." },
        { t: "Voor elke wijziging wacht ik op iemand.", d: "U wijzigt prijzen, foto’s en producten zelf. Wij tonen hoe." },
      ],
      journey: { h: "De weg van een bestelling", query: "", job: "Bestelling nr. 1042", steps: [{ t: "De klant kiest", d: "Hij bekijkt de producten op zijn telefoon." }, { t: "Hij betaalt", d: "Met kaart, bij levering of in termijnen." }, { t: "U ziet de bestelling", d: "Naam, adres, producten en bedrag." }, { t: "De koerier levert", d: "De klant weet waar het pakket is." }] },
      steps: [{ t: "U schrijft ons", d: "U vertelt wat u verkoopt." }, { t: "U krijgt een prijs", d: "Binnen 24 uur, voordat u iets betaalt." }, { t: "U ziet de webshop", d: "Meestal in 2–4 weken. We passen aan tot u tevreden bent." }, { t: "U begint te verkopen", d: "We laten zien hoe alles werkt." }],
    },
  },
};
