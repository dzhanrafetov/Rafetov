import type { Lang } from "../i18n/types";

/**
 * Разказ за водещите проекти: задачата и до три части от живия сайт (public/work/case/).
 * Админ панелите и подробните списъци са махнати нарочно: конкуренцията също чете сайта (Джан, 25.12.2026).
 */
export type CaseCopy = {
  task: string;
  /** Блокове „Какво направихме“, по ред на `site`. */
  site: { title: string; text: string }[];
  /** Преди и след: само при проекти, в които сменихме стар сайт на клиента. */
  before?: { intro: string; old: string[]; new: string[] };
};

export type CaseDetail = {
  site: string[];
  /**
   * Старият сайт на клиента до новия (снимки 1200×750 на началните страници, заснети на 2026-11-06).
   * Минусите на стария сайт в `copy.before.old` са само проверими неща от самия сайт.
   */
  before?: { oldImg: string; oldHost: string; newImg: string; newHost: string };
  copy: Partial<Record<Lang, CaseCopy>>;
};

export const CASE_DETAILS: Record<string, CaseDetail> = {
  maremov: {
    site: ["/work/case/maremov-services.webp", "/work/case/maremov-slider.webp", "/work/case/maremov-works.webp"],
    copy: {
      bg: {
        task: "Maremov Travaux прави ремонти в Бордо и региона и искаше повече запитвания. Поехме всичко: нов сайт на френски, реклама в Google, Facebook и Instagram и профила на фирмата в Google.",
        site: [
          { title: "Страница за всяка услуга", text: "Гипсокартон, носещи стени, бани, боя, подове. Всяка услуга и всеки град имат своя страница, а телефонът и офертата са винаги пред очите." },
          { title: "Преди и след", text: "Клиентът мести плъзгача и сам вижда разликата. Снимките са от обекти на фирмата." },
          { title: "Истински обекти", text: "Завършените ремонти са подредени по вид работа, за да намери човек бързо нещо като своето." },
        ],
      },
      en: {
        task: "Maremov Travaux renovates homes in and around Bordeaux and wanted more enquiries. We took on all of it: a new website in French, ads on Google, Facebook and Instagram, and the company's Google profile.",
        site: [
          { title: "A page for every service", text: "Drywall, load-bearing walls, bathrooms, painting, floors. Each service and each town has its own page, with the phone number and the quote always in view." },
          { title: "Before and after", text: "Visitors move the slider and see the difference for themselves. The photos are from the company's own jobs." },
          { title: "Real projects", text: "Finished renovations are sorted by type of work, so people quickly find something like theirs." },
        ],
      },
      de: {
        task: "Maremov Travaux renoviert in Bordeaux und Umgebung und wollte mehr Anfragen. Wir haben alles übernommen: eine neue Website auf Französisch, Werbung bei Google, Facebook und Instagram und das Google-Profil der Firma.",
        site: [
          { title: "Eine Seite für jede Leistung", text: "Trockenbau, tragende Wände, Bäder, Malerarbeiten, Böden. Jede Leistung und jeder Ort hat eine eigene Seite, Telefon und Angebot sind immer im Blick." },
          { title: "Vorher und nachher", text: "Besucher bewegen den Regler und sehen den Unterschied selbst. Die Fotos stammen von Baustellen der Firma." },
          { title: "Echte Projekte", text: "Fertige Renovierungen sind nach Art der Arbeit sortiert. So findet man schnell etwas Ähnliches wie das eigene Vorhaben." },
        ],
      },
      nl: {
        task: "Maremov Travaux renoveert in en rond Bordeaux en wilde meer aanvragen. We namen alles op ons: een nieuwe website in het Frans, advertenties op Google, Facebook en Instagram, en het Google-profiel van het bedrijf.",
        site: [
          { title: "Een pagina voor elke dienst", text: "Gipsplaten, dragende muren, badkamers, schilderwerk, vloeren. Elke dienst en elke gemeente heeft een eigen pagina, met telefoon en offerte altijd in beeld." },
          { title: "Voor en na", text: "Bezoekers verschuiven de balk en zien zelf het verschil. De foto’s komen van eigen werven van het bedrijf." },
          { title: "Echte projecten", text: "Afgewerkte renovaties zijn gesorteerd per soort werk, zodat u snel iets vindt dat op uw project lijkt." },
        ],
      },
    },
  },
  "gs-aluminium": {
    site: ["/work/case/gs-aluminium-configurator.webp", "/work/case/gs-aluminium-choice.webp", "/work/case/gs-aluminium-offer.webp"],
    before: { oldImg: "/work/case/gs-aluminium-old.webp", oldHost: "gsaluminium.eu", newImg: "/work/case/gs-aluminium-new.webp", newHost: "gsaluminium.com" },
    copy: {
      bg: {
        task: "GS Aluminium от Русе изработва и монтира зимни градини, перголи, веранди, навеси, плъзгащи системи и дограма, след повече от 15 години работа в Германия и Холандия. Старият им сайт не показваше нищо от това: начална страница с един лозунг и галерия без описания. Искаха нов сайт, който обяснява всяка система, показва истинските обекти и води клиента до безплатен оглед.",
        before: {
          intro: "Старият сайт на gsaluminium.eu беше WordPress тема с четири страници. Направихме изцяло нова визия, ново съдържание и нова структура на gsaluminium.com.",
          old: [
            "Началната страница е един екран с лозунга „Прозорецът към бъдещето“ и не казва какво прави фирмата",
            "При първо влизане прозорец за съгласия с четири превключвателя закрива целия сайт",
            "Услугите са три кратки реда на страницата „За нас“, без отделна страница за никоя",
            "Проектите са снимки без категории и без нито дума текст",
            "Запитването е само обща форма, без Viber и WhatsApp",
            "Заглавието в Google е „Начало - GS Aluminium“, без услуга и без град",
          ],
          new: [
            "Още първият екран казва какво, къде и как: системите, Русе и цяла България, безплатен оглед",
            "Отделна страница за всяка от осемте системи с видове, обекти и подробно описание",
            "3D конфигуратор, който изпраща готова спецификация заедно със запитването",
            "Обекти, филтрирани по вид система, и видео от монтирани конструкции",
            "Запитване в три стъпки със снимки на мястото, плюс Viber, WhatsApp и телефон на всяка страница",
            "Четири езика и заглавия за Google по услуга и град",
          ],
        },
        site: [
          { title: "3D конфигуратор", text: "Клиентът избира пергола, веранда, зимна градина или навес, задава размери, покрив, ламели, цвят и странично затваряне и вижда модела веднага. Конфигурацията тръгва с формата за оферта, вместо да се обяснява по телефона." },
          { title: "Помощ при избора", text: "Който не знае как се казва това, което иска, избира целта: още една стая за цялата година, покрита тераса, сянка, защита за колата. Сайтът показва подходящите системи." },
          { title: "Запитване за безплатен оглед", text: "Три стъпки: какво ви интересува, къде е обектът и как да се свържем. По желание срок, вид обект и до пет снимки на мястото, за да е офертата точна още след първия разговор." },
        ],
      },
      en: {
        task: "GS Aluminium from Ruse makes and installs conservatories, pergolas, verandas, carports, sliding systems and windows, after more than 15 years of work in Germany and the Netherlands. Their old site showed none of this: a home page with one slogan and a gallery without descriptions. They wanted a new site that explains every system, shows the real projects and leads the client to a free site visit.",
        before: {
          intro: "The old site on gsaluminium.eu was a WordPress theme with four pages. We built a completely new look, new content and a new structure on gsaluminium.com.",
          old: [
            "The home page is one screen with the slogan \"The window to the future\" and does not say what the company does",
            "On the first visit a consent window with four switches covers the whole site",
            "The services are three short lines on the \"About us\" page, with no page of their own",
            "The projects are photos without categories and without a single word of text",
            "Enquiries go only through a general form, with no Viber or WhatsApp",
            "The title in Google is \"Начало - GS Aluminium\" (\"Home\"), with no service and no town",
          ],
          new: [
            "The very first screen says what, where and how: the systems, Ruse and all of Bulgaria, a free site visit",
            "A separate page for each of the eight systems with types, projects and a detailed description",
            "A 3D configurator that sends a ready specification together with the enquiry",
            "Projects filtered by type of system, and video of installed structures",
            "A three-step enquiry with photos of the place, plus Viber, WhatsApp and phone on every page",
            "Four languages and Google titles by service and town",
          ],
        },
        site: [
          { title: "3D configurator", text: "The client picks a pergola, veranda, conservatory or carport, sets the size, roof, louvres, colour and side enclosure and sees the model straight away. The configuration goes with the quote form instead of being explained over the phone." },
          { title: "Help choosing", text: "Anyone who does not know what the thing they want is called picks the goal: an extra room for the whole year, a covered terrace, shade, protection for the car. The site shows the systems that fit." },
          { title: "Request for a free site visit", text: "Three steps: what you are interested in, where the property is and how to reach you. Optionally a timeframe, the type of property and up to five photos of the place, so the quote is accurate after the first conversation." },
        ],
      },
      de: {
        task: "GS Aluminium aus Russe fertigt und montiert Wintergärten, Pergolen, Terrassendächer, Carports, Schiebesysteme und Fenster, nach mehr als 15 Jahren Arbeit in Deutschland und den Niederlanden. Die alte Website zeigte nichts davon: eine Startseite mit einem Slogan und eine Galerie ohne Beschreibungen. Gewünscht war eine neue Website, die jedes System erklärt, echte Projekte zeigt und den Kunden zum kostenlosen Vor-Ort-Termin führt.",
        before: {
          intro: "Die alte Website auf gsaluminium.eu war ein WordPress-Theme mit vier Seiten. Wir haben auf gsaluminium.com einen komplett neuen Auftritt mit neuen Inhalten und neuer Struktur gebaut.",
          old: [
            "Die Startseite ist ein Bildschirm mit dem Slogan „Das Fenster zur Zukunft“ und sagt nicht, was die Firma macht",
            "Beim ersten Besuch verdeckt ein Einwilligungsfenster mit vier Schaltern die ganze Website",
            "Die Leistungen sind drei kurze Zeilen auf der Seite „Über uns“, ohne eigene Seite",
            "Die Projekte sind Fotos ohne Kategorien und ohne ein Wort Text",
            "Anfragen nur über ein allgemeines Formular, ohne Viber oder WhatsApp",
            "Der Titel in Google lautet „Начало - GS Aluminium“ („Start“), ohne Leistung und ohne Ort",
          ],
          new: [
            "Schon der erste Bildschirm sagt was, wo und wie: die Systeme, Russe und ganz Bulgarien, kostenloser Vor-Ort-Termin",
            "Eine eigene Seite für jedes der acht Systeme mit Arten, Projekten und ausführlicher Beschreibung",
            "Ein 3D-Konfigurator, der eine fertige Spezifikation mit der Anfrage sendet",
            "Projekte nach Systemart gefiltert und Videos von montierten Konstruktionen",
            "Anfrage in drei Schritten mit Fotos vom Ort, dazu Viber, WhatsApp und Telefon auf jeder Seite",
            "Vier Sprachen und Google-Titel nach Leistung und Ort",
          ],
        },
        site: [
          { title: "3D-Konfigurator", text: "Der Kunde wählt Pergola, Terrassendach, Wintergarten oder Carport, stellt Maße, Dach, Lamellen, Farbe und seitlichen Abschluss ein und sieht das Modell sofort. Die Konfiguration geht mit dem Angebotsformular mit, statt am Telefon erklärt zu werden." },
          { title: "Hilfe bei der Wahl", text: "Wer nicht weiß, wie das heißt, was er möchte, wählt das Ziel: ein zusätzlicher Raum fürs ganze Jahr, eine überdachte Terrasse, Schatten, Schutz fürs Auto. Die Website zeigt die passenden Systeme." },
          { title: "Anfrage für einen Vor-Ort-Termin", text: "Drei Schritte: was Sie interessiert, wo das Objekt ist und wie wir Sie erreichen. Optional Zeitrahmen, Objektart und bis zu fünf Fotos vom Ort, damit das Angebot schon nach dem ersten Gespräch genau ist." },
        ],
      },
      nl: {
        task: "GS Aluminium uit Roese maakt en plaatst serres, pergola's, veranda's, carports, schuifsystemen en ramen, na meer dan 15 jaar werk in Duitsland en Nederland. De oude website toonde daar niets van: een startpagina met één slogan en een galerij zonder beschrijvingen. Ze wilden een nieuwe website die elk systeem uitlegt, de echte projecten toont en de klant naar een gratis plaatsbezoek leidt.",
        before: {
          intro: "De oude website op gsaluminium.eu was een WordPress-thema met vier pagina's. We bouwden een volledig nieuwe uitstraling, nieuwe inhoud en een nieuwe structuur op gsaluminium.com.",
          old: [
            "De startpagina is één scherm met de slogan \"Het venster naar de toekomst\" en zegt niet wat het bedrijf doet",
            "Bij het eerste bezoek bedekt een toestemmingsvenster met vier schakelaars de hele website",
            "De diensten zijn drie korte regels op de pagina \"Over ons\", zonder eigen pagina",
            "De projecten zijn foto's zonder categorieën en zonder één woord tekst",
            "Aanvragen enkel via een algemeen formulier, zonder Viber of WhatsApp",
            "De titel in Google is \"Начало - GS Aluminium\" (\"Start\"), zonder dienst en zonder stad",
          ],
          new: [
            "Het eerste scherm zegt meteen wat, waar en hoe: de systemen, Roese en heel Bulgarije, een gratis plaatsbezoek",
            "Een aparte pagina voor elk van de acht systemen met types, projecten en een uitgebreide beschrijving",
            "Een 3D-configurator die een kant-en-klare specificatie meestuurt met de aanvraag",
            "Projecten gefilterd per type systeem, en video van geplaatste constructies",
            "Een aanvraag in drie stappen met foto's van de plek, plus Viber, WhatsApp en telefoon op elke pagina",
            "Vier talen en Google-titels per dienst en stad",
          ],
        },
        site: [
          { title: "3D-configurator", text: "De klant kiest een pergola, veranda, serre of carport, stelt afmetingen, dak, lamellen, kleur en zijafsluiting in en ziet het model meteen. De configuratie gaat mee met het offerteformulier, in plaats van ze aan de telefoon uit te leggen." },
          { title: "Hulp bij het kiezen", text: "Wie niet weet hoe het heet wat hij wil, kiest het doel: een extra kamer voor het hele jaar, een overdekt terras, schaduw, bescherming voor de auto. De website toont de passende systemen." },
          { title: "Aanvraag voor een gratis plaatsbezoek", text: "Drie stappen: wat u interesseert, waar het pand is en hoe we u bereiken. Optioneel een termijn, het type pand en tot vijf foto's van de plek, zodat de offerte al na het eerste gesprek klopt." },
        ],
      },
    },
  },
  "creative-homes": {
    site: ["/work/case/creative-homes-compare.webp", "/work/case/creative-homes-plan.webp", "/work/case/creative-homes-materials.webp"],
    copy: {
      bg: {
        task: "Студио за интериорен дизайн, ремонт и мебели по поръчка в София искаше сайт, който показва готовите обекти така, както изглеждат на живо, и събира запитвания с истинска информация: площ, бюджет и какво точно трябва. Екипът трябваше сам да добавя проекти, без да чака програмист.",
        site: [
          { title: "Визуализация и реалност", text: "Плъзгач преди/след: 3D визуализацията от проекта и снимка от същата гледна точка след ремонта. Клиентът вижда, че резултатът отговаря на обещаното." },
          { title: "Разпределение на имота", text: "Чертеж на плана към проекта и избор на услуга направо до него: интериорен проект, ремонт или цялостна реализация." },
          { title: "Материали и детайли", text: "Близки кадри на материалите по помещения, за клиентите, които избират по усещане, а не по описание." },
        ],
      },
      en: {
        task: "A studio for interior design, renovation and custom-made furniture in Sofia wanted a site that shows finished projects the way they look in real life and collects enquiries with real information: floor area, budget and exactly what is needed. The team had to be able to add projects themselves, without waiting for a developer.",
        site: [
          { title: "Visualisation and reality", text: "A before/after slider: the 3D visualisation from the project and a photo from the same viewpoint after the renovation. The client sees that the result matches what was promised." },
          { title: "Property layout", text: "The floor plan of the project with a choice of service right next to it: interior design, renovation or full realisation." },
          { title: "Materials and details", text: "Close-up shots of the materials by room, for clients who choose by feel rather than by description." },
        ],
      },
      de: {
        task: "Ein Studio für Innenarchitektur, Renovierung und Möbel nach Maß in Sofia wollte eine Website, die fertige Objekte so zeigt, wie sie in Wirklichkeit aussehen, und Anfragen mit echten Angaben sammelt: Fläche, Budget und was genau gebraucht wird. Das Team sollte Projekte selbst hinzufügen können, ohne auf einen Entwickler zu warten.",
        site: [
          { title: "Visualisierung und Realität", text: "Ein Vorher/Nachher-Schieberegler: die 3D-Visualisierung aus dem Projekt und ein Foto aus demselben Blickwinkel nach der Renovierung. Der Kunde sieht, dass das Ergebnis dem Versprochenen entspricht." },
          { title: "Grundriss der Immobilie", text: "Der Grundrissplan zum Projekt mit der Wahl der Leistung direkt daneben: Innenarchitekturprojekt, Renovierung oder komplette Umsetzung." },
          { title: "Materialien und Details", text: "Nahaufnahmen der Materialien nach Räumen, für Kunden, die nach Gefühl und nicht nach Beschreibung wählen." },
        ],
      },
      nl: {
        task: "Een studio voor interieurontwerp, renovatie en meubels op maat in Sofia wilde een website die afgewerkte projecten toont zoals ze er in het echt uitzien en aanvragen verzamelt met echte informatie: oppervlakte, budget en wat precies nodig is. Het team moest zelf projecten kunnen toevoegen, zonder op een ontwikkelaar te wachten.",
        site: [
          { title: "Visualisatie en realiteit", text: "Een voor/na-schuifbalk: de 3D-visualisatie uit het project en een foto vanuit hetzelfde standpunt na de renovatie. De klant ziet dat het resultaat overeenkomt met wat beloofd is." },
          { title: "Indeling van de woning", text: "Het grondplan van het project met de keuze van de dienst er vlak naast: interieurontwerp, renovatie of volledige uitvoering." },
          { title: "Materialen en details", text: "Close-ups van de materialen per ruimte, voor klanten die op gevoel kiezen en niet op beschrijving." },
        ],
      },
    },
  },

  vulcho: {
    // Кадрите са от новия дизайн (26.12.2026). Старите vulcho-shop и vulcho-recipes не се ползват.
    site: ["/work/case/vulcho-mince.webp", "/work/case/vulcho-package.webp", "/work/case/vulcho-assistant.webp"],
    copy: {
      bg: {
        task: "Месарски магазин в София искаше да продава прясно месо онлайн с доставка до адрес в избран ден и час, без да губи усещането за квартален месар: кайма, смляна по поръчка, пакети по вкус и рецепти към продуктите.",
        site: [
          { title: "Кайма по поръчка", text: "Клиентът избира месо, количество, смилане и подправки, както пред витрината. Цената се вижда веднага, преди да добави каймата в количката." },
          { title: "Направи си сам пакет", text: "Освен готовите пакети клиентът може да сглоби свой: избира меса и количества и вижда сумата, докато добавя." },
          { title: "Рецепти и AI помощник", text: "Рецептите показват нужните продукти от магазина и колко излизат за избрания брой хора. Който не знае какво да сготви, отбелязва какво има вкъщи и помощникът му предлага рецепта." },
        ],
      },
      en: {
        task: "A butcher's shop in Sofia wanted to sell fresh meat online with delivery to an address on a chosen day and time, without losing the feel of a neighbourhood butcher: mince ground to order, boxes to taste and recipes for the products.",
        site: [
          { title: "Mince made to order", text: "The customer picks the meat, the amount, the grind and the seasoning, just like at the counter. The price shows straight away, before the mince goes into the basket." },
          { title: "Build your own box", text: "Besides the ready-made boxes, customers can put together their own: they pick meats and amounts and see the total as they add." },
          { title: "Recipes and an AI assistant", text: "Recipes show the products needed from the shop and what they cost for the chosen number of people. Anyone unsure what to cook ticks what they have at home and the assistant suggests a recipe." },
        ],
      },
      de: {
        task: "Eine Metzgerei in Sofia wollte frisches Fleisch online verkaufen, mit Lieferung an die Adresse am gewählten Tag zur gewählten Zeit, ohne das Gefühl des Metzgers um die Ecke zu verlieren: Hackfleisch frisch nach Wunsch, Pakete nach Geschmack und Rezepte zu den Produkten.",
        site: [
          { title: "Hackfleisch nach Wunsch", text: "Der Kunde wählt Fleisch, Menge, Mahlgrad und Gewürze, wie an der Theke. Der Preis ist sofort sichtbar, noch bevor das Hackfleisch im Warenkorb liegt." },
          { title: "Paket selbst zusammenstellen", text: "Neben den fertigen Paketen stellt der Kunde ein eigenes zusammen: Er wählt Fleisch und Mengen und sieht die Summe beim Hinzufügen." },
          { title: "Rezepte und KI-Assistent", text: "Die Rezepte zeigen die nötigen Produkte aus dem Shop und was sie für die gewählte Personenzahl kosten. Wer nicht weiß, was er kochen soll, wählt aus, was er zu Hause hat, und der Assistent schlägt ein Rezept vor." },
        ],
      },
      nl: {
        task: "Een slagerij in Sofia wilde vers vlees online verkopen met levering aan huis op een gekozen dag en uur, zonder het gevoel van de buurtslager te verliezen: gehakt op maat gemalen, pakketten naar smaak en recepten bij de producten.",
        site: [
          { title: "Gehakt op maat", text: "De klant kiest vlees, hoeveelheid, maling en kruiden, net als aan de toonbank. De prijs is meteen zichtbaar, nog voor het gehakt in het winkelmandje ligt." },
          { title: "Stel zelf een pakket samen", text: "Naast de kant-en-klare pakketten stelt de klant een eigen pakket samen: hij kiest vlees en hoeveelheden en ziet het totaal tijdens het toevoegen." },
          { title: "Recepten en een AI-assistent", text: "De recepten tonen de nodige producten uit de winkel en wat ze kosten voor het gekozen aantal personen. Wie niet weet wat te koken, duidt aan wat er in huis is en de assistent stelt een recept voor." },
        ],
      },
    },
  },

  szo: {
    site: ["/work/case/szo-categories.webp", "/work/case/szo-services.webp"],
    copy: {
      bg: {
        task: "Фирма за системи за сигурност искаше онлайн магазин с камери, аларми и мрежово оборудване и отделна заявка за монтаж. Каталогът на доставчика трябваше да се зарежда автоматично, вместо стотици продукти да се въвеждат на ръка.",
        site: [
          { title: "Каталог по категории", text: "IP и Wi-Fi камери, аналогови системи, аларми, мрежово оборудване, памет и аксесоари, с търсене и филтри." },
          { title: "Услуги и заявка за монтаж", text: "Видеонаблюдение, пожароизвестяване, контрол на достъпа, паркинг системи и периметрова охрана, с форма за монтаж в избран град." },
        ],
      },
      en: {
        task: "A security systems company wanted an online shop with cameras, alarms and network equipment and a separate request for installation. The supplier's catalogue had to load automatically instead of hundreds of products being entered by hand.",
        site: [
          { title: "Catalogue by category", text: "IP and Wi-Fi cameras, analogue systems, alarms, network equipment, storage and accessories, with search and filters." },
          { title: "Services and installation request", text: "Video surveillance, fire detection, access control, parking systems and perimeter security, with an installation form for a chosen city." },
        ],
      },
      de: {
        task: "Ein Unternehmen für Sicherheitssysteme wollte einen Online-Shop mit Kameras, Alarmanlagen und Netzwerktechnik und eine separate Montageanfrage. Der Katalog des Lieferanten sollte automatisch geladen werden, statt Hunderte Produkte von Hand einzugeben.",
        site: [
          { title: "Katalog nach Kategorien", text: "IP- und WLAN-Kameras, analoge Systeme, Alarmanlagen, Netzwerktechnik, Speicher und Zubehör, mit Suche und Filtern." },
          { title: "Leistungen und Montageanfrage", text: "Videoüberwachung, Brandmeldung, Zutrittskontrolle, Parksysteme und Perimeterschutz, mit einem Montageformular für eine gewählte Stadt." },
        ],
      },
      nl: {
        task: "Een bedrijf voor beveiligingssystemen wilde een webshop met camera's, alarmen en netwerkapparatuur en een aparte aanvraag voor installatie. De catalogus van de leverancier moest automatisch worden ingeladen in plaats van honderden producten manueel in te voeren.",
        site: [
          { title: "Catalogus per categorie", text: "IP- en wifi-camera's, analoge systemen, alarmen, netwerkapparatuur, opslag en accessoires, met zoekfunctie en filters." },
          { title: "Diensten en installatieaanvraag", text: "Camerabewaking, branddetectie, toegangscontrole, parkeersystemen en perimeterbeveiliging, met een installatieformulier voor een gekozen stad." },
        ],
      },
    },
  },

  "azteca-site": {
    site: [],
    copy: {
      bg: {
        task: "Вносител на премиум пури и аксесоари искаше онлайн магазин с проверка за пълнолетие и прост панел, в който поръчките и наличностите се движат без обучение, включително цветовете на всяка запалка.",
        site: [],
      },
      en: {
        task: "An importer of premium cigars and accessories wanted an online shop with an age check and a simple panel in which orders and stock are handled without training, including the colours of each lighter.",
        site: [],
      },
      de: {
        task: "Ein Importeur von Premium-Zigarren und Zubehör wollte einen Online-Shop mit Altersprüfung und ein einfaches Panel, in dem Bestellungen und Bestände ohne Schulung bearbeitet werden, einschließlich der Farben jedes Feuerzeugs.",
        site: [],
      },
      nl: {
        task: "Een invoerder van premium sigaren en accessoires wilde een webshop met leeftijdscontrole en een eenvoudig paneel waarin bestellingen en voorraad zonder opleiding worden afgehandeld, inclusief de kleuren van elke aansteker.",
        site: [],
      },
    },
  },

  printtopia: {
    site: ["/work/case/printtopia-design.webp", "/work/case/printtopia-editor.webp", "/work/case/printtopia-b2b.webp"],
    copy: {
      bg: {
        task: "Печатница искаше онлайн магазин, от който човек без опит в печата поръчва сам: вижда крайната цена за своя тираж, предава дизайна по най-лесния за него начин и плаща, а печатницата получава точната цена, тиража и одобрения файл без нито едно обаждане. Отделно фирмите и агенциите, които поръчват редовно, трябваше да виждат свои цени.",
        site: [
          { title: "Цена за тиража и три начина за дизайн", text: "На всеки продукт се избират хартия, печат и тираж, а сумата с ДДС се сменя веднага. После клиентът качва готов файл с безплатна проверка, прави дизайна онлайн или поръчва дизайн от печатницата." },
          { title: "Онлайн редактор", text: "Платно с точния формат, линия на рязане и безопасна зона, лице и гръб. Текст на кирилица с няколко шрифта, снимки, форми, линии и фон, отмяна на стъпка и чернова, която остава след презареждане. Накрая се прави готов PDF за печат, който се проверява сам." },
          { title: "Фирмен профил с едрови цени", text: "Фирмите кандидатстват веднъж и след одобрение виждат своите цени в целия каталог, в количката и в поръчката. Данните за фактура се попълват сами." },
        ],
      },
      en: {
        task: "A print house wanted an online shop where someone with no print experience orders on their own: sees the final price for their quantity, hands over the design in the easiest way for them and pays, while the print house gets the exact price, quantity and approved file without a single phone call. On top of that, companies and agencies that order regularly needed to see their own prices.",
        site: [
          { title: "Price per quantity and three ways to design", text: "Each product lets the customer pick paper, print and quantity, and the total with VAT updates at once. Then they upload a ready file with a free check, design it online or order a design from the print house." },
          { title: "Online editor", text: "A canvas in the exact format with the cut line and safe zone, front and back. Cyrillic text in several fonts, photos, shapes, lines and background, undo and a draft that survives a reload. At the end it produces a print-ready PDF that is checked automatically." },
          { title: "Company account with trade prices", text: "Companies apply once and, after approval, see their own prices across the whole catalogue, in the cart and in the order. Invoice details are filled in automatically." },
        ],
      },
      de: {
        task: "Eine Druckerei wollte einen Onlineshop, in dem auch jemand ohne Druckerfahrung selbst bestellt: den Endpreis für seine Auflage sieht, das Design auf dem für ihn einfachsten Weg übergibt und bezahlt, während die Druckerei den genauen Preis, die Auflage und die freigegebene Datei ohne einen einzigen Anruf erhält. Dazu sollten Firmen und Agenturen, die regelmäßig bestellen, eigene Preise sehen.",
        site: [
          { title: "Preis pro Auflage und drei Wege zum Design", text: "Bei jedem Produkt werden Papier, Druck und Auflage gewählt, der Betrag inkl. MwSt. ändert sich sofort. Danach lädt der Kunde eine fertige Datei mit kostenloser Prüfung hoch, gestaltet online oder bestellt ein Design bei der Druckerei." },
          { title: "Online-Editor", text: "Eine Fläche im genauen Format mit Schnittlinie und Sicherheitszone, Vorder- und Rückseite. Kyrillischer Text in mehreren Schriften, Fotos, Formen, Linien und Hintergrund, Rückgängig und ein Entwurf, der nach dem Neuladen bleibt. Am Ende entsteht ein druckfertiges PDF, das automatisch geprüft wird." },
          { title: "Firmenkonto mit Großhandelspreisen", text: "Firmen bewerben sich einmal und sehen nach der Freigabe ihre Preise im ganzen Katalog, im Warenkorb und in der Bestellung. Die Rechnungsdaten werden automatisch ausgefüllt." },
        ],
      },
      nl: {
        task: "Een drukkerij wilde een webshop waar ook iemand zonder drukervaring zelf bestelt: de eindprijs voor zijn oplage ziet, het ontwerp op de makkelijkste manier aanlevert en betaalt, terwijl de drukkerij de exacte prijs, oplage en het goedgekeurde bestand krijgt zonder één telefoontje. Daarnaast moesten bedrijven en bureaus die regelmatig bestellen hun eigen prijzen zien.",
        site: [
          { title: "Prijs per oplage en drie manieren voor het ontwerp", text: "Bij elk product kiest de klant papier, druk en oplage, en het bedrag met btw verandert meteen. Daarna uploadt hij een kant-en-klaar bestand met gratis controle, ontwerpt online of bestelt een ontwerp bij de drukkerij." },
          { title: "Online editor", text: "Een canvas op exact formaat met snijlijn en veilige zone, voor- en achterkant. Cyrillische tekst in meerdere lettertypes, foto’s, vormen, lijnen en achtergrond, ongedaan maken en een concept dat na herladen blijft. Aan het eind ontstaat een drukklare pdf die automatisch wordt gecontroleerd." },
          { title: "Bedrijfsaccount met groothandelsprijzen", text: "Bedrijven vragen één keer aan en zien na goedkeuring hun eigen prijzen in de hele catalogus, in het winkelmandje en in de bestelling. De factuurgegevens worden automatisch ingevuld." },
        ],
      },
    },
  },

  czpo: {
    site: ["/work/case/czpo-programs.webp", "/work/case/czpo-platform.webp"],
    copy: {
      bg: {
        task: "Лицензиран център за професионално обучение във Варна искаше два продукта в един: сайт, който води до записване и обучение с ваучер, и затворена платформа за дистанционно обучение, готова за изискванията на НАПОО и проверките на Агенцията по заетостта.",
        site: [
          { title: "Професии и записване", text: "Професиите и специалностите с форма и срок на обучение, кандидатстване онлайн и обучение с ваучер за работещи." },
          { title: "Входът към платформата", text: "От сайта курсистът влиза в платформата: занятия, материали и тестове на едно място." },
        ],
      },
      en: {
        task: "A licensed vocational training centre in Varna wanted two products in one: a site that leads to enrolment and voucher-funded training, and a closed distance learning platform ready for the requirements of the national vocational training agency (NAPOO) and the inspections of the Employment Agency.",
        site: [
          { title: "Professions and enrolment", text: "The professions and specialities with the form and length of training, online application and voucher-funded training for people in work." },
          { title: "The way into the platform", text: "From the site the learner enters the platform: classes, materials and tests in one place." },
        ],
      },
      de: {
        task: "Ein lizenziertes Zentrum für Berufsbildung in Warna wollte zwei Produkte in einem: eine Website, die zur Anmeldung und zur Weiterbildung mit Gutschein führt, und eine geschlossene Plattform für Fernunterricht, bereit für die Anforderungen der nationalen Agentur für Berufsbildung (NAPOO) und die Prüfungen der Arbeitsagentur.",
        site: [
          { title: "Berufe und Anmeldung", text: "Die Berufe und Fachrichtungen mit Form und Dauer der Ausbildung, Online-Bewerbung und Weiterbildung mit Gutschein für Berufstätige." },
          { title: "Der Zugang zur Plattform", text: "Von der Website aus gelangt der Teilnehmer in die Plattform: Unterricht, Materialien und Tests an einem Ort." },
        ],
      },
      nl: {
        task: "Een erkend centrum voor beroepsopleiding in Varna wilde twee producten in één: een website die leidt naar inschrijving en opleiding met voucher, en een gesloten platform voor afstandsonderwijs, klaar voor de vereisten van het nationale agentschap voor beroepsopleiding (NAPOO) en de controles van de arbeidsbemiddelingsdienst.",
        site: [
          { title: "Beroepen en inschrijving", text: "De beroepen en specialisaties met vorm en duur van de opleiding, online kandidatuur en opleiding met voucher voor werkenden." },
          { title: "De toegang tot het platform", text: "Vanaf de website gaat de cursist naar het platform: lessen, materiaal en toetsen op één plaats." },
        ],
      },
    },
  },

  /* ——— Проекти без собствен панел: задачата, сайтът и „Още в проекта“. Проверени на живо на 2026-10-24. ——— */

  "hustle-clothing": {
    site: ["/work/case/hustle-clothing-shop.webp", "/work/case/hustle-clothing-product.webp", "/work/case/hustle-clothing-checkout.webp"],
    copy: {
      bg: {
        task: "Българска streetwear марка с лимитирани серии тениски искаше магазин, който изглежда като марката: тъмен, с видео от улицата, без нищо излишно. Поръчката трябваше да е бърза и без регистрация, с Еконт и наложен платеж, а собственикът сам да пуска нови модели, да следи размерите и да води поръчките.",
        site: [
          { title: "Магазин", text: "Всички модели с цена в евро и в лева, сортиране по препоръчани, цена и най-нови. Страницата „Sale“ показва само намалените, а когато няма намаления, казва го." },
          { title: "Продукт", text: "Снимки отпред и отзад, описание, избор на размер и количество. Изчерпаните размери не могат да се изберат, а отдолу стоят другите модели." },
          { title: "Каса без регистрация", text: "Име, телефон и град, доставка с Еконт до офис или до адрес, промокод и бележка. Плащането е наложен платеж, без карта и без профил." },
        ],
      },
      en: {
        task: "A Bulgarian streetwear brand with limited-run T-shirts wanted a shop that looks like the brand: dark, with street video, nothing extra. Ordering had to be quick and without registration, with Econt delivery and cash on delivery, and the owner had to release new designs, track sizes and handle orders himself.",
        site: [
          { title: "Shop", text: "Every design with its price in euro and in leva, sorted by recommended, price or newest. The \"Sale\" page shows only discounted items, and says so when there are none." },
          { title: "Product", text: "Front and back photos, a description, size and quantity. Sold-out sizes cannot be selected, and the other designs sit underneath." },
          { title: "Checkout without registration", text: "Name, phone and town, Econt delivery to an office or to an address, a promo code and a note. Payment is cash on delivery, with no card and no account." },
        ],
      },
      de: {
        task: "Eine bulgarische Streetwear-Marke mit limitierten T-Shirt-Serien wollte einen Shop, der aussieht wie die Marke: dunkel, mit Video von der Straße, nichts Überflüssiges. Bestellen sollte schnell und ohne Registrierung gehen, mit Econt-Versand und Nachnahme, und der Inhaber sollte neue Designs selbst veröffentlichen, Größen verfolgen und Bestellungen bearbeiten.",
        site: [
          { title: "Shop", text: "Alle Designs mit Preis in Euro und in Lewa, sortiert nach Empfehlung, Preis oder neu. Die Seite „Sale“ zeigt nur reduzierte Artikel und sagt es, wenn es keine gibt." },
          { title: "Produkt", text: "Fotos von vorne und hinten, Beschreibung, Größe und Menge. Ausverkaufte Größen lassen sich nicht wählen, darunter stehen die anderen Designs." },
          { title: "Kasse ohne Registrierung", text: "Name, Telefon und Ort, Econt-Versand an eine Filiale oder an die Adresse, Gutscheincode und Notiz. Bezahlt wird per Nachnahme, ohne Karte und ohne Konto." },
        ],
      },
      nl: {
        task: "Een Bulgaars streetwearmerk met gelimiteerde T-shirtreeksen wilde een webshop die eruitziet als het merk: donker, met video van de straat, niets overbodigs. Bestellen moest snel en zonder registratie, met levering via Econt en betaling bij levering, en de eigenaar moest zelf nieuwe ontwerpen lanceren, maten opvolgen en bestellingen afhandelen.",
        site: [
          { title: "Webshop", text: "Alle ontwerpen met prijs in euro en in leva, gesorteerd op aanbevolen, prijs of nieuwste. De pagina \"Sale\" toont enkel afgeprijsde artikelen, en zegt het als er geen zijn." },
          { title: "Product", text: "Foto's van voor en achter, een beschrijving, maat en aantal. Uitverkochte maten zijn niet te kiezen, en eronder staan de andere ontwerpen." },
          { title: "Afrekenen zonder registratie", text: "Naam, telefoon en gemeente, levering via Econt aan een kantoor of aan huis, een promocode en een opmerking. Betalen gebeurt bij levering, zonder kaart en zonder account." },
        ],
      },
    },
  },

  shop4home: {
    site: ["/work/case/shop4home-home.webp", "/work/case/shop4home-categories.webp", "/work/case/shop4home-checkout.webp"],
    copy: {
      bg: {
        task: "Вносител на стоки за дома и смарт уреди искаше онлайн магазин за хиляди продукти в десетки категории: бързо търсене, промоции и най-продавани на видно място и поръчка без регистрация с доставка с Еконт до офис или до адрес.",
        site: [
          { title: "Начало като витрина", text: "Категориите вляво, най-новото и промоциите в средата, банери към сезонните категории вдясно. Отстъпката и цената в евро и лева са на всяка карта." },
          { title: "Каталог по категории", text: "Всяка категория показва колко продукта и подкатегории има. Търсенето се отваря от всяка страница, а любимите продукти се пазят в отделен списък." },
          { title: "Поръчка без регистрация", text: "Количка, после данни за доставка: офис на Еконт или куриер до адрес, фактура за фирма и бележка към поръчката. Клиентът получава имейл с потвърждение." },
        ],
      },
      en: {
        task: "An importer of home goods and smart appliances wanted an online shop for thousands of products in dozens of categories: fast search, promotions and bestsellers in plain view, and ordering without registration with Econt delivery to an office or an address.",
        site: [
          { title: "A home page as a shop window", text: "Categories on the left, the newest products and promotions in the middle, banners for the seasonal categories on the right. The discount and the price in euro and leva sit on every card." },
          { title: "Catalogue by category", text: "Every category shows how many products and subcategories it holds. Search opens from any page, and favourite products are kept in a separate list." },
          { title: "Ordering without registration", text: "Basket, then delivery details: an Econt office or a courier to an address, an invoice for a company and a note to the order. The customer receives a confirmation email." },
        ],
      },
      de: {
        task: "Ein Importeur von Haushaltswaren und smarten Geräten wollte einen Online-Shop für Tausende Produkte in Dutzenden Kategorien: schnelle Suche, Aktionen und Bestseller gut sichtbar und Bestellung ohne Registrierung mit Econt-Lieferung an eine Filiale oder eine Adresse.",
        site: [
          { title: "Startseite als Schaufenster", text: "Die Kategorien links, Neuheiten und Aktionen in der Mitte, Banner zu den Saisonkategorien rechts. Rabatt und Preis in Euro und Lew stehen auf jeder Karte." },
          { title: "Katalog nach Kategorien", text: "Jede Kategorie zeigt, wie viele Produkte und Unterkategorien sie enthält. Die Suche öffnet sich von jeder Seite, und Lieblingsprodukte werden in einer eigenen Liste gespeichert." },
          { title: "Bestellung ohne Registrierung", text: "Warenkorb, dann Lieferdaten: Econt-Filiale oder Kurier an die Adresse, Rechnung für Firmen und eine Notiz zur Bestellung. Der Kunde erhält eine Bestätigung per E-Mail." },
        ],
      },
      nl: {
        task: "Een invoerder van huishoudartikelen en slimme toestellen wilde een webshop voor duizenden producten in tientallen categorieën: snel zoeken, promoties en bestsellers in het zicht, en bestellen zonder registratie met levering via Econt naar een kantoor of een adres.",
        site: [
          { title: "Startpagina als etalage", text: "De categorieën links, nieuwigheden en promoties in het midden, banners naar de seizoenscategorieën rechts. Korting en prijs in euro en lev staan op elke kaart." },
          { title: "Catalogus per categorie", text: "Elke categorie toont hoeveel producten en subcategorieën ze bevat. Zoeken opent vanaf elke pagina, en favoriete producten worden in een aparte lijst bewaard." },
          { title: "Bestellen zonder registratie", text: "Winkelmandje, dan leveringsgegevens: een Econt-kantoor of een koerier aan huis, factuur voor een bedrijf en een opmerking bij de bestelling. De klant krijgt een bevestiging per e-mail." },
        ],
      },
    },
  },

  "active-solar": {
    site: ["/work/case/active-solar-calculator.webp", "/work/case/active-solar-products.webp", "/work/case/active-solar-portal.webp"],
    copy: {
      bg: {
        task: "Фирма за проектиране и монтаж на фотоволтаици, сертифицирана в Нидерландия, искаше двуезичен сайт за домове и бизнес: каталог на оборудването, което монтира, калкулатор, който за минута дава ориентировъчна мощност и цена, и вход за клиенти към данните на тяхната система.",
        site: [
          { title: "Соларен калкулатор", text: "Клиентът избира дом или бизнес, въвежда месечната сметка или годишните kWh, вида и посоката на покрива, фазите и дали иска батерия. Вдясно веднага излиза системен лист: мощност, панели, инвертор, годишно производство и ориентировъчна цена, който се праща с един бутон като запитване." },
          { title: "Каталог на оборудването", text: "Панели, инвертори, батерии, конструкции и аксесоари с филтри по категория и марка и търсене по модел. Цените не се публикуват: продуктите се събират в заявка, а офертата идва от фирмата." },
          { title: "Вход за клиенти", text: "След монтажа клиентът получава имейл и парола и вижда монтираните продукти със серийни номера, гаранцията до коя дата, сигнал за повреда и заявка за профилактика или разширение." },
        ],
      },
      en: {
        task: "A company that designs and installs photovoltaic systems, certified in the Netherlands, wanted a bilingual site for homes and business: a catalogue of the equipment it installs, a calculator that gives an indicative capacity and price in a minute, and a client login to the data of their own system.",
        site: [
          { title: "Solar calculator", text: "The client picks home or business, enters the monthly bill or the yearly kWh, the roof type and orientation, the phases and whether they want a battery. A system sheet appears on the right at once: capacity, panels, inverter, yearly production and an indicative price, sent as an enquiry with one button." },
          { title: "Equipment catalogue", text: "Panels, inverters, batteries, mounting systems and accessories with filters by category and brand and search by model. Prices are not published: products are collected into a request and the quote comes from the company." },
          { title: "Client login", text: "After installation the client receives an email and a password and sees the installed products with serial numbers, the warranty end dates, a fault report and a request for servicing or an extension." },
        ],
      },
      de: {
        task: "Ein in den Niederlanden zertifiziertes Unternehmen für Planung und Montage von Photovoltaikanlagen wollte eine zweisprachige Website für Privathaushalte und Gewerbe: einen Katalog der Technik, die es montiert, einen Rechner, der in einer Minute Leistung und Richtpreis nennt, und einen Kundenzugang zu den Daten der eigenen Anlage.",
        site: [
          { title: "Solarrechner", text: "Der Kunde wählt Haus oder Gewerbe, gibt die Monatsrechnung oder die Jahres-kWh ein, Dachtyp und Ausrichtung, Phasen und ob er einen Speicher möchte. Rechts erscheint sofort ein Systemblatt: Leistung, Module, Wechselrichter, Jahresertrag und Richtpreis, das mit einem Klick als Anfrage gesendet wird." },
          { title: "Katalog der Technik", text: "Module, Wechselrichter, Speicher, Unterkonstruktionen und Zubehör mit Filtern nach Kategorie und Marke und Suche nach Modell. Preise werden nicht veröffentlicht: Die Produkte werden in einer Anfrage gesammelt, das Angebot kommt vom Unternehmen." },
          { title: "Kundenzugang", text: "Nach der Montage erhält der Kunde E-Mail und Passwort und sieht die montierten Produkte mit Seriennummern, die Garantie bis zu welchem Datum, eine Störungsmeldung und eine Anfrage für Wartung oder Erweiterung." },
        ],
      },
      nl: {
        task: "Een in Nederland gecertificeerd bedrijf voor ontwerp en installatie van zonnepanelen wilde een tweetalige website voor woningen en bedrijven: een catalogus van het materiaal dat het plaatst, een calculator die in een minuut een indicatief vermogen en een richtprijs geeft, en een klantenlogin naar de gegevens van de eigen installatie.",
        site: [
          { title: "Zonnecalculator", text: "De klant kiest woning of bedrijf, vult de maandfactuur of de jaarlijkse kWh in, het daktype en de oriëntatie, de fasen en of hij een batterij wil. Rechts verschijnt meteen een systeemblad: vermogen, panelen, omvormer, jaarproductie en richtprijs, dat met één knop als aanvraag wordt verstuurd." },
          { title: "Catalogus van het materiaal", text: "Panelen, omvormers, batterijen, montagesystemen en accessoires met filters per categorie en merk en zoeken op model. Prijzen worden niet gepubliceerd: producten worden verzameld in een aanvraag en de offerte komt van het bedrijf." },
          { title: "Klantenlogin", text: "Na de installatie krijgt de klant een e-mail en wachtwoord en ziet hij de geplaatste producten met serienummers, de garantie tot welke datum, een storingsmelding en een aanvraag voor onderhoud of uitbreiding." },
        ],
      },
    },
  },

  "24tours": {
    site: ["/work/case/24tours-booking.webp", "/work/case/24tours-vouchers.webp", "/work/case/24tours-tours.webp"],
    copy: {
      bg: {
        task: "Фирма за офроуд турове с електрически мотори и джипове край Самоков и София искаше сайт, от който турът се резервира за минути: дата, час, участници, мотори и добавки, с промокод или ваучер. Плюс подаръчни ваучери, които се купуват онлайн и пристигат по имейл.",
        site: [
          { title: "Резервация в пет стъпки", text: "Тур, дата и час, участници и добавки, данни и потвърждение. Обобщението вдясно се смята в движение: мотори, GoPro, отстъпки и крайна сума. Потвърждението идва по имейл." },
          { title: "Подаръчни ваучери", text: "Шест номинала с отстъпка, количество, име на получателя и по желание пластмасов ваучер с куриер. Кодовете пристигат по имейл и се въвеждат като промокод при резервация." },
          { title: "Турове и мотори", text: "Всеки тур с програма, продължителност, ниво, какво е включено и бутон за резервация. Моторите са с въртящ момент, мощност, тегло и максимална скорост." },
        ],
      },
      en: {
        task: "An off-road tour company with electric bikes and jeeps near Samokov and Sofia wanted a site where a tour is booked in minutes: date, time, participants, bikes and extras, with a promo code or a voucher. Plus gift vouchers bought online and delivered by email.",
        site: [
          { title: "Booking in five steps", text: "Tour, date and time, participants and extras, details and confirmation. The summary on the right updates as you go: bikes, GoPro, discounts and the final amount. The confirmation arrives by email." },
          { title: "Gift vouchers", text: "Six values with a discount, quantity, the recipient's name and, if wanted, a plastic voucher by courier. The codes arrive by email and are entered as a promo code when booking." },
          { title: "Tours and bikes", text: "Every tour with a programme, duration, level, what is included and a booking button. The bikes come with torque, power, weight and top speed." },
        ],
      },
      de: {
        task: "Ein Anbieter von Offroad-Touren mit Elektromotorrädern und Jeeps bei Samokow und Sofia wollte eine Website, auf der eine Tour in Minuten gebucht ist: Datum, Uhrzeit, Teilnehmer, Motorräder und Extras, mit Promo-Code oder Gutschein. Dazu Geschenkgutscheine, die online gekauft werden und per E-Mail ankommen.",
        site: [
          { title: "Buchung in fünf Schritten", text: "Tour, Datum und Uhrzeit, Teilnehmer und Extras, Daten und Bestätigung. Die Übersicht rechts rechnet mit: Motorräder, GoPro, Rabatte und Endbetrag. Die Bestätigung kommt per E-Mail." },
          { title: "Geschenkgutscheine", text: "Sechs Werte mit Rabatt, Menge, Name des Empfängers und auf Wunsch ein Plastikgutschein per Kurier. Die Codes kommen per E-Mail und werden bei der Buchung als Promo-Code eingegeben." },
          { title: "Touren und Motorräder", text: "Jede Tour mit Programm, Dauer, Niveau, Leistungen und Buchungsbutton. Die Motorräder mit Drehmoment, Leistung, Gewicht und Höchstgeschwindigkeit." },
        ],
      },
      nl: {
        task: "Een aanbieder van offroadtochten met elektrische motoren en jeeps bij Samokov en Sofia wilde een website waarop een tocht in enkele minuten geboekt is: datum, uur, deelnemers, motoren en extra's, met een promocode of waardebon. Plus cadeaubonnen die online worden gekocht en per e-mail aankomen.",
        site: [
          { title: "Boeken in vijf stappen", text: "Tocht, datum en uur, deelnemers en extra's, gegevens en bevestiging. Het overzicht rechts rekent mee: motoren, GoPro, kortingen en eindbedrag. De bevestiging komt per e-mail." },
          { title: "Cadeaubonnen", text: "Zes waarden met korting, aantal, naam van de ontvanger en desgewenst een plastic bon per koerier. De codes komen per e-mail en worden bij het boeken als promocode ingevoerd." },
          { title: "Tochten en motoren", text: "Elke tocht met programma, duur, niveau, wat inbegrepen is en een boekingsknop. De motoren met koppel, vermogen, gewicht en topsnelheid." },
        ],
      },
    },
  },

  jitara: {
    site: ["/work/case/jitara-catalog.webp", "/work/case/jitara-selection.webp", "/work/case/jitara-en.webp"],
    copy: {
      bg: {
        task: "Мелница и хлебозавод във Враца, на пазара от 1993 г., искаше сайт на български и английски, който представя продуктите пред магазини, вериги и заведения и публикува проектите, съфинансирани от ЕС, така както го изисква програмата.",
        site: [
          { title: "Каталог по категории", text: "Хляб, брашно, питки и козунаци, закуски, крекери и солети, сладкарски изделия. Всеки продукт със снимка, грамаж и кратко описание, без цени: сайтът е за търговски партньори." },
          { title: "Специална селекция", text: "Шест хляба със закваска, показани с етикета, съставките и хранителните стойности на 100 г, както са на опаковката." },
          { title: "На английски", text: "Цялото съдържание има английска версия със собствени адреси, за партньори извън България. Превключването е от менюто на всяка страница." },
        ],
      },
      en: {
        task: "A mill and bakery in Vratsa, in business since 1993, wanted a site in Bulgarian and English that presents the products to shops, retail chains and restaurants and publishes the projects co-funded by the EU, as the programme requires.",
        site: [
          { title: "Catalogue by category", text: "Bread, flour, pitas and kozunak, savoury snacks, crackers and pretzel sticks, pastries. Every product with a photo, weight and a short description, without prices: the site is for trade partners." },
          { title: "Special selection", text: "Six sourdough breads shown with the label, the ingredients and the nutritional values per 100 g, as on the packaging." },
          { title: "In English", text: "All the content has an English version with its own URLs, for partners outside Bulgaria. The switch is in the menu on every page." },
        ],
      },
      de: {
        task: "Eine Mühle und Bäckerei in Wraza, seit 1993 am Markt, wollte eine Website auf Bulgarisch und Englisch, die die Produkte Geschäften, Handelsketten und Gastronomie vorstellt und die von der EU kofinanzierten Projekte veröffentlicht, wie es das Programm verlangt.",
        site: [
          { title: "Katalog nach Kategorien", text: "Brot, Mehl, Fladen und Kozunak, herzhaftes Gebäck, Cracker und Salzstangen, Süßwaren. Jedes Produkt mit Foto, Gewicht und kurzer Beschreibung, ohne Preise: Die Website richtet sich an Handelspartner." },
          { title: "Spezielle Auswahl", text: "Sechs Sauerteigbrote, gezeigt mit Etikett, Zutaten und Nährwerten pro 100 g, wie auf der Verpackung." },
          { title: "Auf Englisch", text: "Alle Inhalte gibt es in einer englischen Version mit eigenen Adressen, für Partner außerhalb Bulgariens. Der Wechsel ist im Menü jeder Seite." },
        ],
      },
      nl: {
        task: "Een maalderij en bakkerij in Vratsa, actief sinds 1993, wilde een website in het Bulgaars en Engels die de producten voorstelt aan winkels, ketens en horeca en de door de EU medegefinancierde projecten publiceert, zoals het programma vereist.",
        site: [
          { title: "Catalogus per categorie", text: "Brood, bloem, pita's en kozunak, hartige snacks, crackers en zoutstengels, gebak. Elk product met foto, gewicht en korte beschrijving, zonder prijzen: de website is voor handelspartners." },
          { title: "Speciale selectie", text: "Zes zuurdesembroden, getoond met het etiket, de ingrediënten en de voedingswaarden per 100 g, zoals op de verpakking." },
          { title: "In het Engels", text: "Alle inhoud heeft een Engelse versie met eigen adressen, voor partners buiten Bulgarije. Wisselen gebeurt via het menu op elke pagina." },
        ],
      },
    },
  },

  "alpha-reiniging": {
    site: ["/work/case/alpha-reiniging-before-after.webp", "/work/case/alpha-reiniging-offerte.webp", "/work/case/alpha-reiniging-regions.webp"],
    copy: {
      bg: {
        task: "Млада фирма за почистване от Гент искаше сайт на нидерландски, който показва истински резултати и води до безплатна оферта: осем услуги със собствени страници, работен район в цяла Фландрия и форма, в която клиентът избира услугите, пише къде е обектът и праща снимки.",
        site: [
          { title: "Преди и след", text: "Плъзгачи със снимки от собствени обекти: веранда, покрив, керемиди отблизо. На сайта пише, че няма стокови изображения, и е така." },
          { title: "Заявка за оферта", text: "Клиентът отбелязва една или няколко услуги, пише пощенски код, срок и тип сграда, добавя до пет снимки или оставя телефон за обратно обаждане в избран часови интервал." },
          { title: "Работен район", text: "Регионите от Гент до Антверпен с общините във всеки и търсене „работите ли в моята община“." },
        ],
      },
      en: {
        task: "A young cleaning company from Ghent wanted a Dutch-language site that shows real results and leads to a free quote: eight services with their own pages, a service area across Flanders and a form in which the client picks the services, says where the property is and sends photos.",
        site: [
          { title: "Before and after", text: "Sliders with photos from the company's own jobs: a veranda, a roof, roof tiles up close. The site says there are no stock images, and there are none." },
          { title: "Quote request", text: "The client ticks one or more services, enters a postcode, a preferred time frame and the type of building, adds up to five photos or leaves a phone number for a call back in a chosen time slot." },
          { title: "Service area", text: "The regions from Ghent to Antwerp with the municipalities in each and a search for \"do you work in my municipality\"." },
        ],
      },
      de: {
        task: "Ein junges Reinigungsunternehmen aus Gent wollte eine niederländischsprachige Website, die echte Ergebnisse zeigt und zum kostenlosen Angebot führt: acht Leistungen mit eigenen Seiten, ein Einsatzgebiet in ganz Flandern und ein Formular, in dem der Kunde die Leistungen wählt, den Ort angibt und Fotos schickt.",
        site: [
          { title: "Vorher und nachher", text: "Schieberegler mit Fotos von eigenen Aufträgen: Veranda, Dach, Dachziegel aus der Nähe. Die Website sagt, dass es keine Stockbilder gibt, und so ist es." },
          { title: "Angebotsanfrage", text: "Der Kunde markiert eine oder mehrere Leistungen, gibt Postleitzahl, Wunschtermin und Gebäudetyp an, fügt bis zu fünf Fotos hinzu oder hinterlässt eine Telefonnummer für einen Rückruf im gewählten Zeitfenster." },
          { title: "Einsatzgebiet", text: "Die Regionen von Gent bis Antwerpen mit den Gemeinden in jeder und einer Suche „Arbeiten Sie in meiner Gemeinde?“." },
        ],
      },
      nl: {
        task: "Een jong schoonmaakbedrijf uit Gent wilde een Nederlandstalige website die echte resultaten toont en naar een gratis offerte leidt: acht diensten met eigen pagina's, een werkgebied in heel Vlaanderen en een formulier waarin de klant de diensten kiest, zegt waar het pand is en foto's stuurt.",
        site: [
          { title: "Voor en na", text: "Schuifbalken met foto's van eigen opdrachten: een veranda, een dak, dakpannen van dichtbij. De website zegt dat er geen stockbeelden zijn, en dat klopt." },
          { title: "Offerteaanvraag", text: "De klant vinkt een of meer diensten aan, vult postcode, gewenste termijn en type gebouw in, voegt tot vijf foto's toe of laat een nummer achter om teruggebeld te worden in een gekozen tijdvak." },
          { title: "Werkgebied", text: "De regio's van Gent tot Antwerpen met de gemeenten in elke regio en een zoekveld \"werken jullie in mijn gemeente\"." },
        ],
      },
    },
  },

  "hotel-fenix": {
    site: ["/work/case/hotel-fenix-rooms.webp", "/work/case/hotel-fenix-reservation.webp", "/work/case/hotel-fenix-packages.webp"],
    copy: {
      bg: {
        task: "Семеен хотел в Чепеларе искаше сайт, който показва стаите, ресторанта и планината така, както ги усещат гостите, и събира запитвания за дати без онлайн плащане: собственикът потвърждава лично по имейл или телефон.",
        site: [
          { title: "Стаи и мезонети", text: "Четири типа с квадратура, легла и брой гости. Всяка стая има страница със снимки, разпределение, удобства и форма за запитване за дати." },
          { title: "Запитване за дати", text: "Настаняване и напускане, тип стая или „още не съм решил“, възрастни и деца, съобщение. Вляво е написано какво следва: проверка на наличността и потвърждение." },
          { title: "Пакети", text: "Десет пакета за лято, за двама, семейства, групи и зима с филтри по вид, какво включва всеки, валидност и минимален престой." },
        ],
      },
      en: {
        task: "A family hotel in Chepelare wanted a site that shows the rooms, the restaurant and the mountain the way guests experience them, and collects date enquiries without online payment: the owner confirms personally by email or phone.",
        site: [
          { title: "Rooms and maisonettes", text: "Four types with floor area, beds and number of guests. Every room has a page with photos, layout, amenities and a date enquiry form." },
          { title: "Date enquiry", text: "Check-in and check-out, room type or \"not decided yet\", adults and children, a message. On the left it says what happens next: an availability check and a confirmation." },
          { title: "Packages", text: "Ten packages for summer, couples, families, groups and winter with filters by type, what each includes, validity and minimum stay." },
        ],
      },
      de: {
        task: "Ein Familienhotel in Tschepelare wollte eine Website, die Zimmer, Restaurant und Berge so zeigt, wie Gäste sie erleben, und Anfragen für Termine ohne Online-Zahlung sammelt: Der Inhaber bestätigt persönlich per E-Mail oder Telefon.",
        site: [
          { title: "Zimmer und Maisonetten", text: "Vier Typen mit Fläche, Betten und Gästezahl. Jedes Zimmer hat eine Seite mit Fotos, Aufteilung, Ausstattung und einem Anfrageformular für Termine." },
          { title: "Terminanfrage", text: "An- und Abreise, Zimmertyp oder „noch nicht entschieden“, Erwachsene und Kinder, Nachricht. Links steht, was danach passiert: Verfügbarkeitsprüfung und Bestätigung." },
          { title: "Pakete", text: "Zehn Pakete für Sommer, zu zweit, Familien, Gruppen und Winter mit Filtern nach Art, Leistungen, Gültigkeit und Mindestaufenthalt." },
        ],
      },
      nl: {
        task: "Een familiehotel in Chepelare wilde een website die de kamers, het restaurant en de bergen toont zoals gasten ze beleven, en aanvragen voor data verzamelt zonder online betaling: de eigenaar bevestigt persoonlijk per e-mail of telefoon.",
        site: [
          { title: "Kamers en maisonnettes", text: "Vier types met oppervlakte, bedden en aantal gasten. Elke kamer heeft een pagina met foto's, indeling, voorzieningen en een aanvraagformulier voor data." },
          { title: "Aanvraag voor data", text: "Aankomst en vertrek, kamertype of \"nog niet beslist\", volwassenen en kinderen, bericht. Links staat wat er daarna gebeurt: beschikbaarheid nakijken en bevestigen." },
          { title: "Arrangementen", text: "Tien arrangementen voor de zomer, voor twee, gezinnen, groepen en winter met filters per soort, wat elk omvat, geldigheid en minimumverblijf." },
        ],
      },
    },
  },

  "emis-cleaning": {
    site: ["/work/case/emis-cleaning-services.webp", "/work/case/emis-cleaning-book.webp", "/work/case/emis-cleaning-process.webp"],
    copy: {
      bg: {
        task: "Фирма за почистване в Югозападен Лондон искаше сайт, който вдъхва доверие на офиси и домакинства и превръща посещението в заявка: четири услуги, районите, които покрива, и резервация на почистване в три стъпки.",
        site: [
          { title: "Четири услуги", text: "Прозорци, офиси и магазини, почистване след строеж и основно почистване. Всяка има собствена страница със снимки преди и след." },
          { title: "Резервация в три стъпки", text: "Клиентът избира една или няколко услуги и колко често: еднократно, всяка седмица, на две седмици или месечно. Вдясно пише какво следва: преглед на заявката, потвърждение по телефона и екип на място." },
          { title: "Как работи", text: "Три стъпки от заявка до екип на адреса, със срок за отговор, и районите в Югозападен Лондон с пощенските им кодове." },
        ],
      },
      en: {
        task: "A cleaning company in South West London wanted a site that earns the trust of offices and households and turns a visit into a request: four services, the areas it covers and booking a clean in three steps.",
        site: [
          { title: "Four services", text: "Windows, offices and retail, after-building cleaning and deep cleaning. Each has its own page with before and after photos." },
          { title: "Booking in three steps", text: "The client picks one or more services and how often: one-off, weekly, fortnightly or monthly. On the right it says what happens next: a review of the request, confirmation by phone and a team on site." },
          { title: "How it works", text: "Three steps from request to a team at the address, with a response time, and the areas in South West London with their postcodes." },
        ],
      },
      de: {
        task: "Ein Reinigungsunternehmen im Südwesten Londons wollte eine Website, die Büros und Haushalten Vertrauen gibt und den Besuch in eine Anfrage verwandelt: vier Leistungen, die abgedeckten Stadtteile und eine Buchung der Reinigung in drei Schritten.",
        site: [
          { title: "Vier Leistungen", text: "Fenster, Büros und Läden, Reinigung nach dem Bau und Grundreinigung. Jede hat eine eigene Seite mit Vorher-nachher-Fotos." },
          { title: "Buchung in drei Schritten", text: "Der Kunde wählt eine oder mehrere Leistungen und die Häufigkeit: einmalig, wöchentlich, alle zwei Wochen oder monatlich. Rechts steht, was danach passiert: Prüfung der Anfrage, Bestätigung per Telefon und Team vor Ort." },
          { title: "So läuft es ab", text: "Drei Schritte von der Anfrage bis zum Team an der Adresse, mit Antwortzeit, und die Stadtteile im Südwesten Londons mit ihren Postleitzahlen." },
        ],
      },
      nl: {
        task: "Een schoonmaakbedrijf in Zuidwest-Londen wilde een website die vertrouwen wekt bij kantoren en gezinnen en een bezoek omzet in een aanvraag: vier diensten, de wijken die het bedient en een schoonmaak boeken in drie stappen.",
        site: [
          { title: "Vier diensten", text: "Ramen, kantoren en winkels, schoonmaak na bouwwerken en grondige schoonmaak. Elke dienst heeft een eigen pagina met foto's voor en na." },
          { title: "Boeken in drie stappen", text: "De klant kiest een of meer diensten en hoe vaak: eenmalig, wekelijks, tweewekelijks of maandelijks. Rechts staat wat er daarna gebeurt: nazicht van de aanvraag, bevestiging per telefoon en een team ter plaatse." },
          { title: "Hoe het werkt", text: "Drie stappen van aanvraag tot een team op het adres, met antwoordtermijn, en de wijken in Zuidwest-Londen met hun postcodes." },
        ],
      },
    },
  },

  "nn-bau": {
    site: ["/work/case/nn-bau-services.webp", "/work/case/nn-bau-projects.webp", "/work/case/nn-bau-anfrage.webp"],
    copy: {
      bg: {
        task: "Строителна фирма от Дуисбург за хидроизолация, саниране, сух строеж и демонтаж искаше сайт на немски, който обяснява кога коя изолация е правилната, показва истински обекти и прави запитването лесно: формуляр в три стъпки или направо в WhatsApp.",
        site: [
          { title: "Четири направления", text: "Хидроизолацията е акцентът, с три подстраници: мазета отвътре, балкони и тераси, външни стълби. До нея саниране, сух строеж и демонтаж, всяко със собствена страница." },
          { title: "Истински обекти", text: "Проекти със снимки и видео преди, по време и след: тераса, външна стълба, мазе с вода. На сайта пише, че няма стокови снимки, и е така." },
          { title: "Запитване в три стъпки", text: "Услуга, обект, контакт. Пощенски код и град стигат, снимки до пет, а въведеното се пази между стъпките. Който предпочита, отваря WhatsApp с вече попълненото." },
        ],
      },
      en: {
        task: "A construction company from Duisburg for waterproofing, renovation, drywall and demolition wanted a German-language site that explains which waterproofing is the right one and when, shows real sites and makes the enquiry easy: a three-step form or straight to WhatsApp.",
        site: [
          { title: "Four areas of work", text: "Waterproofing is the focus, with three subpages: basements from the inside, balconies and terraces, outdoor stairs. Next to it renovation, drywall and demolition, each with its own page." },
          { title: "Real sites", text: "Projects with photos and video before, during and after: a terrace, an outdoor staircase, a basement with water. The site says there are no stock photos, and there are none." },
          { title: "Enquiry in three steps", text: "Service, property, contact. A postcode and town are enough, up to five photos, and what has been entered is kept between the steps. Those who prefer open WhatsApp with what they have already filled in." },
        ],
      },
      de: {
        task: "Ein Bauunternehmen aus Duisburg für Abdichtung, Sanierung, Trockenbau und Abbruch wollte eine deutschsprachige Website, die erklärt, wann welche Abdichtung die richtige ist, echte Baustellen zeigt und die Anfrage leicht macht: ein Formular in drei Schritten oder direkt per WhatsApp.",
        site: [
          { title: "Vier Bereiche", text: "Die Abdichtung ist der Schwerpunkt, mit drei Unterseiten: Keller von innen, Balkone und Terrassen, Außentreppen. Daneben Sanierung, Trockenbau und Abbruch, jeweils mit eigener Seite." },
          { title: "Echte Baustellen", text: "Projekte mit Fotos und Videos vorher, währenddessen und nachher: Terrasse, Außentreppe, Keller mit Wasser. Die Website sagt, dass es keine Stockfotos gibt, und so ist es." },
          { title: "Anfrage in drei Schritten", text: "Leistung, Objekt, Kontakt. Postleitzahl und Ort reichen, bis zu fünf Fotos, und die Angaben bleiben zwischen den Schritten erhalten. Wer möchte, öffnet WhatsApp mit dem bereits Ausgefüllten." },
        ],
      },
      nl: {
        task: "Een bouwbedrijf uit Duisburg voor waterdichting, renovatie, gipskarton en sloop wilde een Duitstalige website die uitlegt wanneer welke waterdichting de juiste is, echte werven toont en de aanvraag makkelijk maakt: een formulier in drie stappen of rechtstreeks via WhatsApp.",
        site: [
          { title: "Vier domeinen", text: "Waterdichting is de focus, met drie subpagina's: kelders van binnenuit, balkons en terrassen, buitentrappen. Daarnaast renovatie, gipskarton en sloop, elk met een eigen pagina." },
          { title: "Echte werven", text: "Projecten met foto's en video voor, tijdens en na: een terras, een buitentrap, een kelder met water. De website zegt dat er geen stockfoto's zijn, en dat klopt." },
          { title: "Aanvraag in drie stappen", text: "Dienst, pand, contact. Postcode en gemeente volstaan, tot vijf foto's, en wat is ingevuld blijft bewaard tussen de stappen. Wie dat verkiest, opent WhatsApp met wat al ingevuld is." },
        ],
      },
    },
  },

  primasell: {
    site: ["/work/case/primasell-home.webp", "/work/case/primasell-occasions.webp", "/work/case/primasell-product.webp"],
    copy: {
      bg: {
        task: "Фирма за рекламни продукти, брандиране за бизнеса и подаръци по поводи искаше един сайт за трите посоки: каталог с цени и минимални количества, отделна част за поводите и бърз път до запитване по телефон, WhatsApp или форма.",
        site: [
          { title: "Начало с актуални оферти", text: "Вдясно стоят актуалните оферти с цена в евро и лева и срок за изработка. Отдолу са трите посоки, популярните продукти, стъпките от запитване до доставка и въпроси и отговори." },
          { title: "Подаръци по поводи", text: "Сватба, кръщене, бал, рожден ден и още поводи, всеки със своя категория: покани, подаръци за гости, табели и аксесоари за масата." },
          { title: "Страница на продукт", text: "Снимки, цена, наличност и три бутона: обаждане, WhatsApp или въпрос. Отдолу има още продукти, които често се поръчват заедно." },
        ],
      },
      en: {
        task: "A company for promotional products, business branding and gifts for occasions wanted one site for all three lines: a catalogue with prices and minimum quantities, a separate part for occasions and a quick way to enquire by phone, WhatsApp or form.",
        site: [
          { title: "A home page with current offers", text: "Current offers sit on the right with the price in euro and leva and the production time. Below are the three lines, popular products, the steps from enquiry to delivery and a FAQ." },
          { title: "Gifts for occasions", text: "Weddings, christenings, proms, birthdays and more, each with its own category: invitations, guest gifts, signs and table accessories." },
          { title: "Product page", text: "Photos, price, availability and three buttons: call, WhatsApp or ask a question. Below are other products that are often ordered together." },
        ],
      },
      de: {
        task: "Ein Anbieter von Werbeartikeln, Firmenbranding und Geschenken zu Anlässen wollte eine Website für alle drei Bereiche: einen Katalog mit Preisen und Mindestmengen, einen eigenen Teil für Anlässe und einen schnellen Weg zur Anfrage per Telefon, WhatsApp oder Formular.",
        site: [
          { title: "Startseite mit aktuellen Angeboten", text: "Rechts stehen die aktuellen Angebote mit Preis in Euro und Lew und der Herstellungszeit. Darunter folgen die drei Bereiche, beliebte Produkte, die Schritte von der Anfrage bis zur Lieferung und häufige Fragen." },
          { title: "Geschenke zu Anlässen", text: "Hochzeit, Taufe, Abschlussball, Geburtstag und weitere Anlässe, jeder mit eigener Kategorie: Einladungen, Gastgeschenke, Schilder und Tischdeko." },
          { title: "Produktseite", text: "Fotos, Preis, Verfügbarkeit und drei Buttons: Anruf, WhatsApp oder Frage. Darunter Produkte, die oft zusammen bestellt werden." },
        ],
      },
      nl: {
        task: "Een bedrijf in reclameartikelen, branding voor bedrijven en geschenken voor gelegenheden wilde één website voor alle drie: een catalogus met prijzen en minimale aantallen, een apart deel voor gelegenheden en een snelle weg naar een aanvraag via telefoon, WhatsApp of formulier.",
        site: [
          { title: "Startpagina met actuele aanbiedingen", text: "Rechts staan de actuele aanbiedingen met prijs in euro en lev en de productietijd. Daaronder de drie richtingen, populaire producten, de stappen van aanvraag tot levering en veelgestelde vragen." },
          { title: "Geschenken per gelegenheid", text: "Huwelijk, doop, schoolbal, verjaardag en meer, elk met een eigen categorie: uitnodigingen, geschenkjes voor gasten, borden en tafelaccessoires." },
          { title: "Productpagina", text: "Foto's, prijs, beschikbaarheid en drie knoppen: bellen, WhatsApp of een vraag. Daaronder producten die vaak samen worden besteld." },
        ],
      },
    },
  },

  "het-pitta-loft": {
    site: ["/work/case/het-pitta-loft-menu.webp", "/work/case/het-pitta-loft-reservation.webp", "/work/case/het-pitta-loft-gallery.webp"],
    copy: {
      bg: {
        task: "Ресторант в Антверпен с пити, капсалони, паста и плата искаше сайт на нидерландски и английски с пълното меню и онлайн резервации, които екипът да приема и управлява сам.",
        site: [
          { title: "Меню с търсене", text: "Цялото меню по категории, от предястия до напитки и десерти, с цена и описание. Търсачка, превключване NL/EN и снимки на част от ястията на цял екран." },
          { title: "Резервация на маса", text: "Име, телефон, имейл, дата, час на всеки 15 минути и брой хора. Над формата стои бележка, че след 16:30 се резервира по телефона." },
          { title: "Галерия", text: "Снимки на ястията, залата и терасата в мрежа, която се отваря на цял екран." },
        ],
      },
      en: {
        task: "A restaurant in Antwerp serving pittas, kapsalons, pasta and platters wanted a site in Dutch and English with the full menu and online reservations that the team accepts and manages on its own.",
        site: [
          { title: "Menu with search", text: "The whole menu by category, from starters to drinks and desserts, with price and description. A search box, an NL/EN switch and full-screen photos for some of the dishes." },
          { title: "Table reservation", text: "Name, phone, email, date, a time every 15 minutes and party size. A note above the form says that bookings after 16:30 go by phone." },
          { title: "Gallery", text: "Photos of the dishes, the dining room and the terrace in a grid that opens full screen." },
        ],
      },
      de: {
        task: "Ein Restaurant in Antwerpen mit Pitas, Kapsalons, Pasta und Tellergerichten wollte eine Website auf Niederländisch und Englisch mit der vollständigen Speisekarte und Online-Reservierungen, die das Team selbst annimmt und verwaltet.",
        site: [
          { title: "Speisekarte mit Suche", text: "Die ganze Karte nach Kategorien, von Vorspeisen bis zu Getränken und Desserts, mit Preis und Beschreibung. Suchfeld, Umschalter NL/EN und Vollbildfotos zu einem Teil der Gerichte." },
          { title: "Tischreservierung", text: "Name, Telefon, E-Mail, Datum, Uhrzeit im 15-Minuten-Takt und Personenzahl. Ein Hinweis über dem Formular sagt, dass nach 16:30 telefonisch reserviert wird." },
          { title: "Galerie", text: "Fotos der Gerichte, des Gastraums und der Terrasse in einem Raster, das sich im Vollbild öffnet." },
        ],
      },
      nl: {
        task: "Een restaurant in Antwerpen met pitta's, kapsalons, pasta's en schotels wilde een website in het Nederlands en Engels met de volledige menukaart en online reserveringen die het team zelf ontvangt en beheert.",
        site: [
          { title: "Menu met zoekfunctie", text: "De hele kaart per categorie, van voorgerechten tot dranken en desserts, met prijs en omschrijving. Een zoekveld, een NL/EN-schakelaar en foto's op volledig scherm bij een deel van de gerechten." },
          { title: "Tafel reserveren", text: "Naam, telefoon, e-mail, datum, een tijdstip per kwartier en het aantal personen. Boven het formulier staat dat reserveren na 16:30 telefonisch gaat." },
          { title: "Galerij", text: "Foto's van de gerechten, de zaal en het terras in een raster dat op volledig scherm opent." },
        ],
      },
    },
  },

  metesso: {
    site: ["/work/case/metesso-projects.webp", "/work/case/metesso-project.webp", "/work/case/metesso-services.webp"],
    copy: {
      bg: {
        task: "Фирма за мебели по поръчка и ремонти в Пловдив искаше сайт, който показва завършените интериори като портфолио, обяснява услугите от проекта до монтажа и води към запитване, а екипът сам да добавя нови проекти и продукти.",
        site: [
          { title: "Портфолио по помещения", text: "Проектите стоят в мрежа от снимки: апартамент, дневна, баня, спалня, хотелска стая, офис. При посочване излизат името и категорията." },
          { title: "Страница на проект", text: "Всеки проект има голяма начална снимка, галерия от целия обект и свързани проекти отдолу." },
          { title: "Услуги стъпка по стъпка", text: "Мебели по поръчка, ремонт и управление на проекта, а после пътят на клиента: разговор, оглед на място, производство, монтаж и поддръжка след това." },
        ],
      },
      en: {
        task: "A custom furniture and renovation company in Plovdiv wanted a site that presents finished interiors as a portfolio, explains the services from design to installation and leads to an enquiry, while the team adds new projects and products on its own.",
        site: [
          { title: "Portfolio by room", text: "Projects sit in a photo grid: apartment, living room, bathroom, bedroom, hotel room, office. On hover the name and category appear." },
          { title: "Project page", text: "Each project has a large opening image, a gallery of the whole space and related projects below." },
          { title: "Services step by step", text: "Custom furniture, renovation and project management, followed by the client's path: a first talk, a site survey, production, installation and after-sales support." },
        ],
      },
      de: {
        task: "Ein Unternehmen für Möbel nach Maß und Renovierungen in Plowdiw wollte eine Website, die fertige Interieurs als Portfolio zeigt, die Leistungen vom Entwurf bis zur Montage erklärt und zur Anfrage führt. Neue Projekte und Produkte sollte das Team selbst einpflegen.",
        site: [
          { title: "Portfolio nach Räumen", text: "Die Projekte stehen in einem Bilderraster: Wohnung, Wohnzimmer, Bad, Schlafzimmer, Hotelzimmer, Büro. Beim Darüberfahren erscheinen Name und Kategorie." },
          { title: "Projektseite", text: "Jedes Projekt hat ein großes Titelbild, eine Galerie des ganzen Objekts und verwandte Projekte darunter." },
          { title: "Leistungen Schritt für Schritt", text: "Möbel nach Maß, Renovierung und Projektleitung, danach der Weg des Kunden: Erstgespräch, Aufmaß vor Ort, Fertigung, Montage und Betreuung danach." },
        ],
      },
      nl: {
        task: "Een bedrijf voor maatmeubelen en renovaties in Plovdiv wilde een website die afgewerkte interieurs als portfolio toont, de diensten van ontwerp tot plaatsing uitlegt en naar een aanvraag leidt. Nieuwe projecten en producten moest het team zelf kunnen toevoegen.",
        site: [
          { title: "Portfolio per ruimte", text: "De projecten staan in een fotoraster: appartement, woonkamer, badkamer, slaapkamer, hotelkamer, kantoor. Bij aanwijzen verschijnen naam en categorie." },
          { title: "Projectpagina", text: "Elk project heeft een grote openingsfoto, een galerij van de hele ruimte en verwante projecten eronder." },
          { title: "Diensten stap voor stap", text: "Maatmeubelen, renovatie en projectbeheer, daarna het traject van de klant: een eerste gesprek, opmeting ter plaatse, productie, plaatsing en opvolging achteraf." },
        ],
      },
    },
  },

  "korn-metal": {
    site: ["/work/case/korn-metal-categories.webp", "/work/case/korn-metal-services.webp", "/work/case/korn-metal-product.webp"],
    copy: {
      bg: {
        task: "Фирма за търговия с черни и цветни метали, термопанели и металообработка искаше сайт, на който клиентът намира профила, ламарината или услугата, вижда наличните размери и пуска запитване за цена и срок, без да звъни за всяка подробност.",
        site: [
          { title: "Категории метали", text: "Кухи профили, тръби, ламарина, шини, арматура, термопанели и винкели, всяка категория с основните си видове. Списъкът води към продуктите в нея." },
          { title: "Услуги по групи", text: "Разкрой и рязане, огъване и заваряване в отделни раздели. Всяка услуга има своя страница с технически данни, например дебелини по материал, и форма за запитване." },
          { title: "Продукт с размери и запитване", text: "Таблица с вариантите на склад във формат дебелина х широчина х дължина, а до нея форма. Продуктът е попълнен предварително, клиентът пише размер и количество." },
        ],
      },
      en: {
        task: "A trader in ferrous and non-ferrous metals, thermal panels and metal-working services wanted a site where customers find the profile, the sheet metal or the service, see the sizes in stock and send an enquiry for price and lead time without calling about every detail.",
        site: [
          { title: "Metal categories", text: "Hollow sections, tubes, sheet metal, flat and round bars, rebar, thermal panels and angles, each category with its main types. The list leads to the products inside." },
          { title: "Services by group", text: "Cutting, bending and welding in separate tabs. Each service has its own page with technical data, such as thickness by material, and an enquiry form." },
          { title: "Product with sizes and enquiry", text: "A table of the variants in stock as thickness x width x length, with a form next to it. The product is filled in already; the customer adds size and quantity." },
        ],
      },
      de: {
        task: "Ein Händler für Eisen- und Nichteisenmetalle, Sandwichpaneele und Metallbearbeitung wollte eine Website, auf der Kunden das Profil, das Blech oder die Leistung finden, die vorrätigen Maße sehen und eine Anfrage zu Preis und Lieferzeit senden, ohne wegen jedem Detail anzurufen.",
        site: [
          { title: "Metallkategorien", text: "Hohlprofile, Rohre, Bleche, Flach- und Rundstahl, Bewehrungsstahl, Sandwichpaneele und Winkel, jede Kategorie mit ihren Hauptsorten. Die Liste führt zu den Produkten darin." },
          { title: "Leistungen nach Gruppen", text: "Zuschnitt, Biegen und Schweißen in eigenen Reitern. Jede Leistung hat eine eigene Seite mit technischen Daten, etwa Stärken je Material, und ein Anfrageformular." },
          { title: "Produkt mit Maßen und Anfrage", text: "Eine Tabelle der Lagervarianten als Stärke x Breite x Länge, daneben ein Formular. Das Produkt ist schon eingetragen, der Kunde ergänzt Maß und Menge." },
        ],
      },
      nl: {
        task: "Een handelaar in ferro- en non-ferrometalen, sandwichpanelen en metaalbewerking wilde een website waar klanten het profiel, de plaat of de dienst vinden, de maten op voorraad zien en een aanvraag voor prijs en levertijd sturen, zonder voor elk detail te bellen.",
        site: [
          { title: "Metaalcategorieën", text: "Kokerprofielen, buizen, plaatstaal, platte en ronde staven, betonstaal, sandwichpanelen en hoekprofielen, elke categorie met haar belangrijkste soorten. De lijst leidt naar de producten erin." },
          { title: "Diensten per groep", text: "Snijden, plooien en lassen in aparte tabbladen. Elke dienst heeft een eigen pagina met technische gegevens, zoals diktes per materiaal, en een aanvraagformulier." },
          { title: "Product met maten en aanvraag", text: "Een tabel met de varianten op voorraad als dikte x breedte x lengte, met een formulier ernaast. Het product staat al ingevuld, de klant vult maat en aantal aan." },
        ],
      },
    },
  },

  aloeway: {
    site: ["/work/case/aloeway-choice.webp", "/work/case/aloeway-subscription.webp", "/work/case/aloeway-business.webp"],
    copy: {
      bg: {
        task: "Независим партньор на LR Health & Beauty искаше един сайт за две различни неща: онлайн магазин за продуктите с месечни абонаментни комплекти и отделна част, която обяснява партньорството спокойно и без обещания, с рекламни страници за Facebook и Instagram.",
        site: [
          { title: "Здраве или бизнес", text: "Още на входа посетителят избира пътя си. Двете части имат собствено меню, цветове и блог, а превключвателят горе води от едната в другата." },
          { title: "Абонаментни комплекти", text: "Избраният комплект идва всеки месец с отстъпка и безплатна доставка и може да се смени във всеки месец. Поръчката е без регистрация, с наложен платеж." },
          { title: "Бизнес частта", text: "Как работи партньорството, без обещания за доход, и кратък тест от четири въпроса, след който човек вижда дали изобщо има смисъл да започне." },
        ],
      },
      en: {
        task: "An independent LR Health & Beauty partner wanted one site for two different things: an online shop for the products with monthly subscription sets, and a separate part that explains the partnership calmly and without promises, with landing pages for Facebook and Instagram ads.",
        site: [
          { title: "Health or business", text: "Right at the entrance the visitor picks a path. Each part has its own menu, colours and blog, and the switch at the top leads from one to the other." },
          { title: "Subscription sets", text: "The chosen set arrives every month with a discount and free delivery, and it can be changed in any month. Ordering needs no account and is paid on delivery." },
          { title: "The business part", text: "How the partnership works, with no income promises, and a short four-question test that shows whether starting makes sense at all." },
        ],
      },
      de: {
        task: "Ein unabhängiger Partner von LR Health & Beauty wollte eine Website für zwei verschiedene Dinge: einen Online-Shop für die Produkte mit monatlichen Abo-Sets und einen eigenen Bereich, der die Partnerschaft ruhig und ohne Versprechen erklärt, mit Landingpages für Werbung auf Facebook und Instagram.",
        site: [
          { title: "Gesundheit oder Business", text: "Schon am Eingang wählt der Besucher seinen Weg. Beide Bereiche haben eigenes Menü, eigene Farben und einen eigenen Blog, und der Umschalter oben führt vom einen zum anderen." },
          { title: "Abo-Sets", text: "Das gewählte Set kommt jeden Monat mit Rabatt und kostenloser Lieferung und lässt sich in jedem Monat wechseln. Bestellt wird ohne Registrierung, bezahlt per Nachnahme." },
          { title: "Der Business-Bereich", text: "Wie die Partnerschaft funktioniert, ohne Einkommensversprechen, und ein kurzer Test mit vier Fragen, der zeigt, ob ein Einstieg überhaupt sinnvoll ist." },
        ],
      },
      nl: {
        task: "Een onafhankelijke partner van LR Health & Beauty wilde één website voor twee verschillende dingen: een webshop voor de producten met maandelijkse abonnementspakketten, en een apart deel dat het partnerschap rustig en zonder beloftes uitlegt, met landingspagina's voor advertenties op Facebook en Instagram.",
        site: [
          { title: "Gezondheid of business", text: "Meteen bij de ingang kiest de bezoeker zijn weg. Elk deel heeft een eigen menu, eigen kleuren en een eigen blog, en de schakelaar bovenaan leidt van het ene naar het andere." },
          { title: "Abonnementspakketten", text: "Het gekozen pakket komt elke maand met korting en gratis levering, en kan in elke maand worden gewisseld. Bestellen kan zonder account, betalen bij levering." },
          { title: "Het businessdeel", text: "Hoe het partnerschap werkt, zonder inkomensbeloftes, en een korte test van vier vragen die toont of beginnen überhaupt zin heeft." },
        ],
      },
    },
  },

  "opaka-fits": {
    site: ["/work/case/opaka-fits-booking.webp", "/work/case/opaka-fits-menu.webp", "/work/case/opaka-fits-menu-phone.webp"],
    copy: {
      bg: {
        task: "Комплекс в Опака с басейн, ресторант и две стаи за нощувка искаше сайт, през който гостите изпращат заявка за свободни дати без онлайн плащане, и дигитално меню за ресторанта на три езика, което се поддържа актуално от самия комплекс.",
        site: [
          { title: "Заявка за нощувка", text: "Гостът избира дати, брой хора и стая и вижда дали стаята е свободна. Заявката не е резервация и през сайта не се плаща: комплексът потвърждава лично, а при нужда иска депозит по банков път." },
          { title: "Дигитално меню", text: "Отделен сайт с менюто на ресторанта: категории, търсене, грамаж и цена на всяко ястие. Отваря се от бутон на сайта на комплекса." },
          { title: "Менюто на телефона", text: "На български, турски и английски, с лента с категориите, която остава горе при скролиране. Телефонът и работното време са с едно натискане." },
        ],
      },
      en: {
        task: "A complex in Opaka with a pool, a restaurant and two guest rooms wanted a site where guests send a request for free dates without paying online, and a digital restaurant menu in three languages that the complex keeps up to date itself.",
        site: [
          { title: "Stay request", text: "The guest picks dates, number of people and a room and sees whether the room is free. The request is not a booking and nothing is paid on the site: the complex confirms personally and, when needed, asks for a deposit by bank transfer." },
          { title: "Digital menu", text: "A separate site with the restaurant menu: categories, search, weight and price for every dish. It opens from a button on the complex's site." },
          { title: "The menu on a phone", text: "In Bulgarian, Turkish and English, with a category bar that stays on top while scrolling. Phone number and opening hours are one tap away." },
        ],
      },
      de: {
        task: "Eine Anlage in Opaka mit Pool, Restaurant und zwei Gästezimmern wollte eine Website, über die Gäste eine Anfrage für freie Termine ohne Online-Zahlung schicken, und eine digitale Speisekarte in drei Sprachen, die die Anlage selbst aktuell hält.",
        site: [
          { title: "Übernachtungsanfrage", text: "Der Gast wählt Daten, Personenzahl und Zimmer und sieht, ob das Zimmer frei ist. Die Anfrage ist keine Buchung und auf der Website wird nichts bezahlt: Die Anlage bestätigt persönlich und verlangt bei Bedarf eine Anzahlung per Überweisung." },
          { title: "Digitale Speisekarte", text: "Eine eigene Website mit der Speisekarte des Restaurants: Kategorien, Suche, Gewicht und Preis jedes Gerichts. Sie öffnet sich über einen Button auf der Website der Anlage." },
          { title: "Die Karte auf dem Handy", text: "Auf Bulgarisch, Türkisch und Englisch, mit einer Kategorieleiste, die beim Scrollen oben bleibt. Telefon und Öffnungszeiten sind einen Tipp entfernt." },
        ],
      },
      nl: {
        task: "Een complex in Opaka met een zwembad, een restaurant en twee gastenkamers wilde een website waarop gasten een aanvraag voor vrije data sturen zonder online te betalen, en een digitale menukaart in drie talen die het complex zelf actueel houdt.",
        site: [
          { title: "Aanvraag voor een verblijf", text: "De gast kiest data, aantal personen en een kamer en ziet of de kamer vrij is. De aanvraag is geen boeking en op de website wordt niets betaald: het complex bevestigt persoonlijk en vraagt indien nodig een voorschot via overschrijving." },
          { title: "Digitale menukaart", text: "Een aparte website met de kaart van het restaurant: categorieën, zoeken, gewicht en prijs van elk gerecht. Ze opent via een knop op de website van het complex." },
          { title: "De kaart op de gsm", text: "In het Bulgaars, Turks en Engels, met een categoriebalk die bovenaan blijft tijdens het scrollen. Telefoon en openingsuren zijn één tik verwijderd." },
        ],
      },
    },
  },
};
