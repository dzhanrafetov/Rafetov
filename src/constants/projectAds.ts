import type { Lang } from "../i18n/types";

/**
 * Рекламите, които сме пускали за клиенти: истинските визии (4:5, 800×1000) и думи от обявите, на езика на клиента.
 * Без измислени харесвания, без бюджети, насочване и резултати (Джан, 26.12.2026).
 * Google се показва само там, където обявата се вижда в adstransparency.google.com.
 */
export type AdCreative = { on: "facebook" | "instagram"; img: string; text: string; headline: string; video?: boolean };

export type ProjectAds = {
  /** Езикът на обявите. */
  lang: string;
  name: string;
  host: string;
  avatar: string;
  cta: string;
  /** Профилът в Instagram; нужен е само при обява за Instagram. */
  handle?: string;
  creatives: AdCreative[];
  google?: { query: string; headline: string; line: string };
  /** Видът на фирмата в Google бизнес профила. */
  kind?: string;
  copy: Record<Lang, { text: string; captions: string[]; google?: string; profile?: { text: string; done: string[] } }>;
};

/** Думите на самите платформи, на езика на обявата. */
export const AD_WORDS: Record<string, { sponsored: string; more: string }> = {
  bg: { sponsored: "Спонсорирано", more: "Вижте още" },
  de: { sponsored: "Gesponsert", more: "Mehr ansehen" },
  fr: { sponsored: "Sponsorisé", more: "Voir plus" },
  nl: { sponsored: "Gesponsord", more: "Meer weergeven" },
};

export const ADS_UI: Record<Lang, { title: string; one: string; google: string; sponsored: string; profile: string }> = {
  bg: { title: "Рекламите, които пуснахме", one: "Рекламата, която пуснахме", google: "Реклама в Google", sponsored: "Спонсорирано", profile: "Google бизнес профил" },
  en: { title: "The ads we launched", one: "The ad we launched", google: "Google ads", sponsored: "Sponsored", profile: "Google Business Profile" },
  de: { title: "Die Anzeigen, die wir geschaltet haben", one: "Die Anzeige, die wir geschaltet haben", google: "Werbung bei Google", sponsored: "Gesponsert", profile: "Google-Unternehmensprofil" },
  nl: { title: "De advertenties die we lanceerden", one: "De advertentie die we lanceerden", google: "Adverteren op Google", sponsored: "Gesponsord", profile: "Google-bedrijfsprofiel" },
};

const img = (name: string) => `/work/case/${name}.webp`;

export const PROJECT_ADS: Record<string, ProjectAds> = {
  maremov: {
    lang: "fr", name: "Maremov Travaux 33", host: "maremov-travaux.fr", avatar: img("maremov-avatar"), cta: "Obtenir un devis", handle: "maremovtreavaux33", kind: "Plâtrier · Cenon",
    creatives: [
      { on: "facebook", img: img("maremov-ad-ceiling"), text: "Votre plafond est fissuré ou garde les traces d’une ancienne fuite ?", headline: "Votre plafond est à refaire ?" },
      { on: "facebook", img: img("maremov-ad-bathroom"), text: "Votre salle de bains a besoin d’un coup de neuf ?", headline: "Rénovez votre salle de bains" },
      { on: "instagram", img: img("maremov-ad-wall"), text: "Vous aimeriez ouvrir votre cuisine sur le salon ? À Bordeaux et aux alentours, on vient sur place pour étudier votre projet", headline: "Ouverture de mur porteur à Bordeaux" },
      { on: "instagram", img: img("maremov-ad-quote"), text: "Vous attendez toujours un devis pour vos travaux à Bordeaux ou aux alentours ? Parlez directement à notre équipe", headline: "Toujours pas de devis ?" },
    ],
    google: { query: "rénovation salle de bain", headline: "Rénovation de salle de bain · Salle de bain à Bordeaux", line: "Douche, baignoire, faïence, plomberie : une seule équipe, de la dépose aux finitions." },
    copy: {
      bg: {
        text: "Четири обяви във Facebook и Instagram. Всяка говори за един проблем и води към страница точно за него.",
        captions: ["Ремонт на таван", "Нова баня", "Отваряне на стена", "Бърза оферта"],
        google: "За хората, които в момента търсят майстор в района.",
        profile: { text: "Оправихме бизнес профила, за да излиза фирмата с точните услуги и градове.", done: ["Сложихме новия сайт", "Махнахме излишните категории", "Добавихме ремонта на бани", "Добавихме градовете, в които работи"] },
      },
      en: {
        text: "Four ads on Facebook and Instagram. Each one is about a single problem and leads to a page about exactly that.",
        captions: ["Ceiling repair", "New bathroom", "Opening a wall", "A quick quote"],
        google: "For people in the area who are looking for a tradesman right now.",
        profile: { text: "We fixed the business profile so the company shows up with the right services and towns.", done: ["Linked the new website", "Removed categories that didn't fit", "Added bathroom renovation", "Added the towns they work in"] },
      },
      de: {
        text: "Vier Anzeigen auf Facebook und Instagram. Jede spricht ein Problem an und führt zu einer Seite genau dazu.",
        captions: ["Decke sanieren", "Neues Bad", "Wand öffnen", "Schnelles Angebot"],
        google: "Für Menschen in der Region, die gerade einen Handwerker suchen.",
        profile: { text: "Wir haben das Unternehmensprofil in Ordnung gebracht, damit die Firma mit den richtigen Leistungen und Orten erscheint.", done: ["Neue Website eingetragen", "Unpassende Kategorien entfernt", "Badsanierung ergänzt", "Einsatzorte ergänzt"] },
      },
      nl: {
        text: "Vier advertenties op Facebook en Instagram. Elke advertentie gaat over één probleem en leidt naar een pagina precies daarover.",
        captions: ["Plafond herstellen", "Nieuwe badkamer", "Muur openmaken", "Snelle offerte"],
        google: "Voor mensen in de regio die nu een vakman zoeken.",
        profile: { text: "We brachten het bedrijfsprofiel op orde, zodat het bedrijf met de juiste diensten en gemeenten verschijnt.", done: ["Nieuwe website gekoppeld", "Verkeerde categorieën verwijderd", "Badkamerrenovatie toegevoegd", "Gemeenten toegevoegd waar ze werken"] },
      },
    },
  },
  "alpha-reiniging": {
    lang: "nl", name: "Alpha Reiniging", host: "alphareiniging.be", avatar: img("alpha-avatar"), cta: "Offerte aanvragen", handle: "alphareiniging.be",
    creatives: [
      { on: "facebook", img: img("alpha-ad-gutter"), text: "Goot vol water en bladeren? Wij maken ze vrij, in Gent en omstreken", headline: "Goot vol water en bladeren?" },
      { on: "facebook", img: img("alpha-ad-roof"), text: "Mos, algen of korstmos op uw dak? Wij reinigen uw dak in Gent en omstreken", headline: "Dakreiniging in regio Gent" },
      { on: "instagram", img: img("alpha-ad-team"), text: "Ons eigen vaste team wast uw ramen, ook op hoogte. Ook veranda’s en dakramen", headline: "Ramen wassen in regio Gent" },
      { on: "instagram", img: img("alpha-ad-holidays"), text: "Bezoek tijdens de feestdagen? Wij wassen uw ramen binnen en buiten, in Gent en omstreken", headline: "Heldere ramen voor de feestdagen" },
    ],
    google: { query: "dak reinigen gent", headline: "Dak reinigen in Gent - Dakreiniging in Gent", line: "Dakpannen, leien, EPDM, bitumen, PVC of metaal: we stemmen de druk af op het materiaal." },
    copy: {
      bg: { text: "Обяви за покриви, улуци и прозорци. Всяка води към страница точно за услугата.", captions: ["Запушени улуци", "Почистване на покрив", "Миене на прозорци", "Прозорци за празниците"], google: "За хората в Гент, които в момента търсят почистване." },
      en: { text: "Ads for roofs, gutters and windows. Each one leads to a page about exactly that service.", captions: ["Blocked gutters", "Roof cleaning", "Window cleaning", "Windows for the holidays"], google: "For people in Ghent who are looking for cleaning right now." },
      de: { text: "Anzeigen für Dächer, Dachrinnen und Fenster. Jede führt zu einer Seite genau über diese Leistung.", captions: ["Verstopfte Dachrinnen", "Dachreinigung", "Fensterreinigung", "Fenster für die Feiertage"], google: "Für Menschen in Gent, die gerade eine Reinigung suchen." },
      nl: { text: "Advertenties voor daken, dakgoten en ramen. Elke advertentie leidt naar een pagina over precies die dienst.", captions: ["Verstopte dakgoten", "Dakreiniging", "Ramen wassen", "Ramen voor de feestdagen"], google: "Voor mensen in Gent die nu een reiniging zoeken." },
    },
  },
  "creative-homes": {
    lang: "bg", name: "CreativeHomes", host: "creativehomes.bg", avatar: img("creative-homes-avatar"), cta: "Заявете оферта", handle: "creativehomesbg",
    creatives: [
      { on: "facebook", img: img("creative-homes-ad-team"), text: "CreativeHomes поема всичко с един екип: интериорен проект, ремонт, мебели по поръчка", headline: "Проект, ремонт и мебели от един екип" },
      { on: "facebook", img: img("creative-homes-ad-keys"), text: "Купихте жилище и предстои ремонт? Не го правете майстор по майстор", headline: "Проект, ремонт и мебели от един екип" },
      { on: "instagram", img: img("creative-homes-ad-video"), text: "Един екип за целия ремонт: проект, майстори, мебели по поръчка и монтаж", headline: "Проект, ремонт и мебели от един екип", video: true },
      { on: "instagram", img: img("creative-homes-ad-real"), text: "Това, което виждате във визуализацията, е това, което получавате", headline: "Проект, ремонт и мебели от един екип" },
    ],
    copy: {
      bg: { text: "Обяви за хора от София, на които им предстои ремонт. Всяка казва едно: целият ремонт е с един екип.", captions: ["Целият ремонт", "Ново жилище", "Видео от готов дом", "От проекта до дома"] },
      en: { text: "Ads for people in Sofia with a renovation ahead. Each one says the same thing: one team for the whole job.", captions: ["The whole renovation", "A new home", "Video from a finished home", "From design to home"] },
      de: { text: "Anzeigen für Menschen in Sofia, die vor einer Renovierung stehen. Jede sagt dasselbe: ein Team für alles.", captions: ["Die ganze Renovierung", "Neue Wohnung", "Video aus einer fertigen Wohnung", "Vom Entwurf zum Zuhause"] },
      nl: { text: "Advertenties voor mensen in Sofia die gaan renoveren. Elke advertentie zegt hetzelfde: één team voor alles.", captions: ["De hele renovatie", "Een nieuwe woning", "Video uit een afgewerkte woning", "Van ontwerp tot thuis"] },
    },
  },
  "gs-aluminium": {
    lang: "bg", name: "GS Aluminium", host: "gsaluminium.com", avatar: img("gs-aluminium-avatar"), cta: "Обадете се",
    creatives: [
      { on: "facebook", img: img("gs-aluminium-ad-winter"), text: "Колко струва зимна градина? Зависи от вашата тераса", headline: "Зимна градина по ваш размер" },
      { on: "facebook", img: img("gs-aluminium-ad-summer"), text: "Отворена през лятото. Затворена през зимата", headline: "Зимни и летни градини" },
      { on: "facebook", img: img("gs-aluminium-ad-evening"), text: "Вечер навън. Дори през януари", headline: "Зимна градина за цялата година" },
      { on: "facebook", img: img("gs-aluminium-ad-carport"), text: "Сутрин без стъргане на лед. Алуминиеви навеси за кола", headline: "Навеси за кола по ваш размер" },
    ],
    copy: {
      bg: { text: "Обяви със снимки от техни обекти. Клиентът натиска бутона и се обажда направо.", captions: ["Зимна градина", "Лятна градина", "Вечер в градината", "Навес за кола"] },
      en: { text: "Ads with photos of their own projects. The customer taps the button and calls straight away.", captions: ["Winter garden", "Summer garden", "Evening in the garden", "Carport"] },
      de: { text: "Anzeigen mit Fotos eigener Projekte. Der Kunde tippt auf den Button und ruft direkt an.", captions: ["Wintergarten", "Sommergarten", "Abend im Garten", "Carport"] },
      nl: { text: "Advertenties met foto’s van eigen projecten. De klant tikt op de knop en belt meteen.", captions: ["Wintertuin", "Zomertuin", "Avond in de tuin", "Carport"] },
    },
  },
  "nn-bau": {
    lang: "de", name: "N&N Bau Duisburg", host: "nnbau-sanierung.de", avatar: img("nn-bau-avatar"), cta: "Angebot anfordern",
    creatives: [
      { on: "facebook", img: img("nn-bau-ad-stairs"), text: "Außentreppe undicht? Wir beschichten Ihre Treppe nahtlos und wetterfest", headline: "Treppenabdichtung in Duisburg" },
      { on: "facebook", img: img("nn-bau-ad-cellar"), text: "Feuchte Wände oder Wasser im Keller? Wir dichten Ihren Keller von innen ab", headline: "Kellerabdichtung in Duisburg" },
      { on: "facebook", img: img("nn-bau-ad-terrace"), text: "Balkon oder Terrasse undicht? Wir dichten die Fläche nahtlos ab", headline: "Balkonabdichtung in Duisburg" },
      { on: "facebook", img: img("nn-bau-ad-mould"), text: "Schimmel an der Wand? Mit Klimaplatten saniert", headline: "Schimmel an der Wand?" },
    ],
    copy: {
      bg: { text: "Обяви за Дуисбург и района. Всяка започва с проблема, който човек вижда у дома.", captions: ["Външно стълбище", "Вода в мазето", "Балкон и тераса", "Мухъл по стената"] },
      en: { text: "Ads for Duisburg and the area. Each one starts with a problem people see at home.", captions: ["Outdoor stairs", "Water in the basement", "Balcony and terrace", "Mould on the wall"] },
      de: { text: "Anzeigen für Duisburg und Umgebung. Jede beginnt mit einem Problem, das man zu Hause sieht.", captions: ["Außentreppe", "Wasser im Keller", "Balkon und Terrasse", "Schimmel an der Wand"] },
      nl: { text: "Advertenties voor Duisburg en omgeving. Elke advertentie begint met een probleem dat mensen thuis zien.", captions: ["Buitentrap", "Water in de kelder", "Balkon en terras", "Schimmel op de muur"] },
    },
  },
  taupe: {
    lang: "bg", name: "TAUPE", host: "taupe.bg", avatar: img("taupe-avatar"), cta: "Научете повече", handle: "taupe_gorublyane",
    creatives: [
      { on: "facebook", img: img("taupe-ad-snow"), text: "Зимата идва. Новият ви дом в Горубляне — също", headline: "Нов дом в Горубляне, София" },
      { on: "facebook", img: img("taupe-ad-evening"), text: "Всяка вечер се прибирате тук. Апартаменти в TAUPE, Горубляне", headline: "Свободни апартаменти в TAUPE" },
      { on: "instagram", img: img("taupe-ad-living"), text: "Уютно у дома през цялата зима. Светли дневни с големи прозорци в TAUPE, Горубляне", headline: "Апартаменти в Горубляне, София" },
      { on: "instagram", img: img("taupe-ad-winter"), text: "Хареса ли ти локацията в Горубляне? Остави контакт и ще ти предложим подходящи варианти", headline: "Нов дом в Горубляне, София" },
    ],
    copy: {
      bg: { text: "Обяви за новите апартаменти в Горубляне. Показват как ще се живее там, преди сградата да е готова.", captions: ["Сградата в снега", "Вечер на входа", "Вкъщи през зимата", "Дворът през зимата"] },
      en: { text: "Ads for the new apartments in Gorublyane. They show what living there will be like before the building is finished.", captions: ["The building in snow", "Evening at the entrance", "At home in winter", "The yard in winter"] },
      de: { text: "Anzeigen für die neuen Wohnungen in Gorubljane. Sie zeigen das Leben dort, bevor das Gebäude fertig ist.", captions: ["Das Haus im Schnee", "Abends am Eingang", "Zu Hause im Winter", "Der Hof im Winter"] },
      nl: { text: "Advertenties voor de nieuwe appartementen in Gorubljane. Ze tonen hoe het is om er te wonen, nog voor het gebouw klaar is.", captions: ["Het gebouw in de sneeuw", "’s Avonds bij de ingang", "Thuis in de winter", "De tuin in de winter"] },
    },
  },
  "active-solar": {
    lang: "bg", name: "Active Solar Energy", host: "activesolar-energy.com", avatar: img("active-solar-avatar"), cta: "Вземете оферта",
    creatives: [
      { on: "facebook", img: img("active-solar-ad-bill"), text: "Плащате над 200 € на месец за ток?", headline: "Безплатна оферта за фотоволтаици" },
      { on: "facebook", img: img("active-solar-ad-home"), text: "Сметката за ток идва всеки месец. Слънцето на покрива ви – също", headline: "Фотоволтаици за дом и бизнес" },
      { on: "facebook", img: img("active-solar-ad-dutch"), text: "Монтирали сме соларни системи в Нидерландия. Сега правим същото в България", headline: "Монтаж по холандски стандарт" },
      { on: "facebook", img: img("active-solar-ad-business"), text: "Покривът на склада, цеха или магазина ви може да произвежда ток за вашите нужди", headline: "Фотоволтаици за дом и бизнес" },
    ],
    copy: {
      bg: { text: "Обяви за къщи и фирми в цяла България. Всяка говори за една причина човек да сложи панели.", captions: ["Високи сметки", "За къщата", "Холандски стандарт", "За фирмата"] },
      en: { text: "Ads for homes and companies across Bulgaria. Each one gives a single reason to go solar.", captions: ["High bills", "For the home", "Dutch standard", "For the business"] },
      de: { text: "Anzeigen für Häuser und Firmen in ganz Bulgarien. Jede nennt einen Grund für eine Solaranlage.", captions: ["Hohe Stromrechnung", "Fürs Haus", "Niederländischer Standard", "Für die Firma"] },
      nl: { text: "Advertenties voor woningen en bedrijven in heel Bulgarije. Elke advertentie geeft één reden voor zonnepanelen.", captions: ["Hoge rekening", "Voor de woning", "Nederlandse norm", "Voor het bedrijf"] },
    },
  },
  aloeway: {
    lang: "bg", name: "AloeWay", host: "aloeway.eu", avatar: img("aloeway-avatar"), cta: "Кандидатствайте",
    creatives: [{ on: "facebook", img: img("aloeway-ad-video"), text: "Ако търсиш работа на заплата или бързи пари, това видео не е за теб", headline: "Собствен бизнес с LR, не работа на заплата", video: true }],
    copy: {
      bg: { text: "Видео обява във Facebook. Човек от екипа говори направо пред камерата и кани хората на разговор, а запитването идва от самата обява.", captions: ["Видео обява"] },
      en: { text: "A video ad on Facebook. Someone from the team speaks straight to the camera and invites people to talk, and the enquiry comes from the ad itself.", captions: ["Video ad"] },
      de: { text: "Eine Videoanzeige auf Facebook. Jemand aus dem Team spricht direkt in die Kamera und lädt zum Gespräch ein, die Anfrage kommt aus der Anzeige selbst.", captions: ["Videoanzeige"] },
      nl: { text: "Een videoadvertentie op Facebook. Iemand van het team spreekt recht in de camera en nodigt uit tot een gesprek, de aanvraag komt uit de advertentie zelf.", captions: ["Videoadvertentie"] },
    },
  },
  masterwalls: {
    lang: "bg", name: "Master Walls BG", host: "masterwalls.bg", avatar: img("masterwalls-avatar"), cta: "Заявете оферта",
    creatives: [
      { on: "facebook", img: img("masterwalls-ad-keys"), text: "Взехте ключовете за ново жилище в София, а стените още са голи?", headline: "Безплатен оглед в София" },
      { on: "facebook", img: img("masterwalls-ad-new"), text: "Шпакловаме и боядисваме цели апартаменти и къщи", headline: "Безплатен оглед в София" },
      { on: "facebook", img: img("masterwalls-ad-house"), text: "Поемаме стените и таваните до боядисване", headline: "Нова къща на груб строеж?" },
      { on: "facebook", img: img("masterwalls-ad-renovation"), text: "Предстои ви ремонт? Започнете с безплатен оглед", headline: "Предстои ви ремонт?" },
    ],
    copy: {
      bg: { text: "Обяви за хора, които току-що са взели ключовете или им предстои ремонт.", captions: ["Взехте ключовете", "Ново жилище", "Нова къща", "Предстои ремонт"] },
      en: { text: "Ads for people who have just got the keys or have a renovation ahead.", captions: ["You have the keys", "A new home", "A new house", "Renovation ahead"] },
      de: { text: "Anzeigen für Menschen, die gerade die Schlüssel bekommen haben oder vor einer Renovierung stehen.", captions: ["Schlüssel in der Hand", "Neue Wohnung", "Neues Haus", "Renovierung steht an"] },
      nl: { text: "Advertenties voor mensen die net de sleutels hebben of gaan renoveren.", captions: ["De sleutels zijn er", "Nieuwe woning", "Nieuw huis", "Renovatie op komst"] },
    },
  },
  arugen: {
    lang: "bg", name: "Аръген Пчелин", host: "arugen.eu", avatar: img("arugen-avatar"), cta: "Пазарувай",
    creatives: [
      { on: "facebook", img: img("arugen-ad-hive"), text: "От нашите кошери до твоята маса", headline: "Мед направо от кошера" },
      { on: "facebook", img: img("arugen-ad-family"), text: "Акациев мед направо от нашия пчелин край Попово", headline: "Акациев мед, 990 г – 9 €" },
      { on: "facebook", img: img("arugen-ad-table"), text: "Поръчваш за минута, плащаш, когато получиш меда", headline: "Акациев мед, 990 г – 9 €" },
      { on: "facebook", img: img("arugen-ad-christmas"), text: "Подари буркан мед за Коледа", headline: "Подари мед за Коледа" },
    ],
    copy: {
      bg: { text: "Обяви за меда на семейния пчелин. Цената се вижда още на снимката, а бутонът води към магазина.", captions: ["Направо от кошера", "За семейството", "За трапезата", "За Коледа"] },
      en: { text: "Ads for the family apiary's honey. The price is right there in the picture and the button leads to the shop.", captions: ["Straight from the hive", "For the family", "For the table", "For Christmas"] },
      de: { text: "Anzeigen für den Honig der Familienimkerei. Der Preis steht schon im Bild, der Button führt zum Shop.", captions: ["Direkt vom Bienenstock", "Für die Familie", "Für den Tisch", "Zu Weihnachten"] },
      nl: { text: "Advertenties voor de honing van de familie-imkerij. De prijs staat al op de foto en de knop leidt naar de winkel.", captions: ["Recht uit de bijenkast", "Voor het gezin", "Voor aan tafel", "Voor Kerstmis"] },
    },
  },
  "abi-studio": {
    lang: "bg", name: "ABI STUDIO", host: "abistudiovarna.com", avatar: img("abi-studio-avatar"), cta: "Резервирайте", handle: "abistudiovarna",
    creatives: [
      { on: "facebook", img: img("abi-studio-ad-laser"), text: "Гладка кожа без бръснене. Диоден лазер за лице и тяло", headline: "Лазерна епилация" },
      { on: "facebook", img: img("abi-studio-ad-face"), text: "Чиста и сияйна кожа. Ултразвуково и дълбоко почистване, аква пилинг", headline: "Почистване на лице" },
      { on: "instagram", img: img("abi-studio-ad-carbon"), text: "Свежа, гладка кожа. Лазерен карбонов пилинг за цяло лице", headline: "Карбонов пилинг" },
      { on: "instagram", img: img("abi-studio-ad-plasma"), text: "Студена плазма: подмладяване, пигментация, акне и мазна кожа", headline: "Студена плазма" },
    ],
    copy: {
      bg: { text: "Обяви за жени от Варна, по една за всяка процедура. Бутонът води направо към записване на час.", captions: ["Лазерна епилация", "Почистване на лице", "Карбонов пилинг", "Студена плазма"] },
      en: { text: "Ads for women in Varna, one for each treatment. The button goes straight to booking an appointment.", captions: ["Laser hair removal", "Facial cleansing", "Carbon peel", "Cold plasma"] },
      de: { text: "Anzeigen für Frauen in Warna, eine für jede Behandlung. Der Button führt direkt zur Terminanfrage.", captions: ["Laser-Haarentfernung", "Gesichtsreinigung", "Carbon-Peeling", "Kaltes Plasma"] },
      nl: { text: "Advertenties voor vrouwen in Varna, één voor elke behandeling. De knop leidt meteen naar een afspraak.", captions: ["Laserontharing", "Gezichtsreiniging", "Carbonpeeling", "Koud plasma"] },
    },
  },
};

/** Обявите в страницата „Реклама“ (проект + визия) и в страницата за строители: по една на клиент. */
export type AdPick = [project: string, image: string];
const PICK = {
  creative: ["creative-homes", "creative-homes-ad-video"], gs: ["gs-aluminium", "gs-aluminium-ad-evening"], alpha: ["alpha-reiniging", "alpha-ad-roof"],
  arugen: ["arugen", "arugen-ad-family"], nnbau: ["nn-bau", "nn-bau-ad-terrace"], solar: ["active-solar", "active-solar-ad-home"],
} satisfies Record<string, AdPick>;
export const AD_PICKS: Record<Lang, AdPick[]> = {
  bg: [PICK.creative, PICK.gs, PICK.arugen, PICK.alpha],
  en: [PICK.alpha, PICK.creative, PICK.nnbau, PICK.arugen],
  de: [PICK.nnbau, PICK.alpha, PICK.creative, PICK.gs],
  nl: [PICK.alpha, PICK.nnbau, PICK.creative, PICK.gs],
};
export const BUILDER_ADS: AdPick[] = [PICK.creative, PICK.gs, PICK.solar, PICK.nnbau];

/** Обявата по проект и визия; тук всички се показват в картата на Facebook, за да са на една линия. */
export function findAd([project, image]: AdPick): { ads: ProjectAds; ad: AdCreative } {
  const ads = PROJECT_ADS[project];
  return { ads, ad: { ...ads.creatives.find((c) => c.img === img(image))!, on: "facebook" } };
}
