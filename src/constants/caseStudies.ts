import type { Lang } from "../i18n/types";

/**
 * Съдържание на страницата на всеки проект: какво включва сайтът, на четирите езика.
 * Само проверими неща от самия сайт — без измислени „проблеми“ и „резултати“.
 * Уводът на страницата е описанието от i18n (work.projects), а фактите (тип, държава, езици) идват от projects.ts.
 */
export type CaseStudy = Record<Lang, { includes: string[] }>;

const cs = (bg: string[], en: string[], de: string[], nl: string[]): CaseStudy => ({
  bg: { includes: bg }, en: { includes: en }, de: { includes: de }, nl: { includes: nl },
});

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "chef-resat-site": cs(
    ["Представяне на кухнята и атмосферата със снимки", "Работно време, адрес и телефон с едно докосване", "Връзка към дигиталното меню на три езика"],
    ["Cuisine and atmosphere presented with photos", "Opening hours, address and one-tap phone", "Link to the digital menu in three languages"],
    ["Küche und Atmosphäre mit Fotos vorgestellt", "Öffnungszeiten, Adresse und Telefon mit einem Tipp", "Link zur digitalen Speisekarte in drei Sprachen"],
    ["Keuken en sfeer gepresenteerd met foto’s", "Openingsuren, adres en telefoon met één tik", "Link naar de digitale menukaart in drie talen"],
  ),
  vulcho: cs(
    ["Кайма по поръчка: месо, смилане и подправки", "Готови пакети и пакет по избор", "Рецепти с продуктите от магазина и AI помощник", "Доставка в избран ден и час", "Лоялна програма и промокодове", "Админ панел за поръчки и наличности"],
    ["Mince made to order: meat, grind and seasoning", "Ready-made boxes and a build-your-own box", "Recipes with products from the shop and an AI assistant", "Delivery on a chosen day and time", "Loyalty programme and promo codes", "Admin panel for orders and stock"],
    ["Hackfleisch nach Wunsch: Fleisch, Mahlgrad und Gewürze", "Fertige Pakete und ein Paket zum Selbstzusammenstellen", "Rezepte mit Produkten aus dem Shop und KI-Assistent", "Lieferung am gewählten Tag zur gewählten Zeit", "Treueprogramm und Gutscheincodes", "Admin-Bereich für Bestellungen und Lager"],
    ["Gehakt op maat: vlees, maling en kruiden", "Kant-en-klare pakketten en een zelf samengesteld pakket", "Recepten met producten uit de winkel en een AI-assistent", "Levering op een gekozen dag en uur", "Loyaliteitsprogramma en promocodes", "Beheerpaneel voor bestellingen en voorraad"],
  ),
  zirve1: cs(
    ["Каталог с металдетектори и аксесоари", "Онлайн поръчка с доставка до държави в Европа", "Страници с характеристики и сравнение на модели"],
    ["Metal detector and accessory catalogue", "Online ordering with delivery across Europe", "Specification pages and model comparison"],
    ["Katalog mit Metalldetektoren und Zubehör", "Online-Bestellung mit Lieferung in ganz Europa", "Datenblätter und Modellvergleich"],
    ["Catalogus met metaaldetectoren en accessoires", "Online bestellen met levering in heel Europa", "Specificatiepagina’s en modelvergelijking"],
  ),
  "emis-cleaning": cs(
    ["Услуги за почистване с ясни описания и цени", "Бърза онлайн резервация", "Оптимизиран за търсения в Лондон"],
    ["Cleaning services with clear descriptions and prices", "Fast online booking", "Optimised for searches in London"],
    ["Reinigungsleistungen mit klaren Beschreibungen und Preisen", "Schnelle Online-Buchung", "Optimiert für Suchanfragen in London"],
    ["Schoonmaakdiensten met duidelijke beschrijvingen en prijzen", "Snel online boeken", "Geoptimaliseerd voor zoekopdrachten in Londen"],
  ),
  santander: cs(
    ["Форма за резервация на такси в няколко стъпки", "Телефон и WhatsApp с едно докосване", "Представяне на маршрути и услуги"],
    ["Multi-step taxi booking form", "One-tap phone and WhatsApp", "Routes and services presented"],
    ["Taxi-Buchungsformular in mehreren Schritten", "Telefon und WhatsApp mit einem Tipp", "Strecken und Leistungen vorgestellt"],
    ["Taxireservering in enkele stappen", "Telefoon en WhatsApp met één tik", "Routes en diensten gepresenteerd"],
  ),
  beca: cs(
    ["Отделни страници за частни, фирмени и други премествания", "Кратка форма за оферта: откъде и накъде", "Анимация, която показва преместването стъпка по стъпка", "Сайт на немски и английски"],
    ["Separate pages for private, office and other moves", "Short quote form: from where to where", "Animation showing the move step by step", "Website in German and English"],
    ["Eigene Seiten für Privat-, Firmen- und weitere Umzüge", "Kurzes Angebotsformular: von wo nach wo", "Animation, die den Umzug Schritt für Schritt zeigt", "Webseite auf Deutsch und Englisch"],
    ["Aparte pagina’s voor particuliere, zakelijke en andere verhuizingen", "Kort offerteformulier: van waar naar waar", "Animatie die de verhuizing stap voor stap toont", "Website in het Duits en Engels"],
  ),
  "amalfi-menu": cs(
    ["Меню на норвежки и английски", "Категории, снимки и алергени", "Промени от телефона без нов печат"],
    ["Menu in Norwegian and English", "Categories, photos and allergens", "Updates from a phone, no reprinting"],
    ["Speisekarte auf Norwegisch und Englisch", "Kategorien, Fotos und Allergene", "Änderungen vom Handy, ohne Neudruck"],
    ["Menukaart in het Noors en Engels", "Categorieën, foto’s en allergenen", "Aanpassen vanaf de telefoon, zonder herdruk"],
  ),
  "chef-resat-menu": cs(
    ["Меню на български, турски и английски", "Категории, снимки и цени", "QR кодове за масите"],
    ["Menu in Bulgarian, Turkish and English", "Categories, photos and prices", "QR codes for the tables"],
    ["Speisekarte auf Bulgarisch, Türkisch und Englisch", "Kategorien, Fotos und Preise", "QR-Codes für die Tische"],
    ["Menukaart in het Bulgaars, Turks en Engels", "Categorieën, foto’s en prijzen", "QR-codes voor de tafels"],
  ),
  "pancetita-menu": cs(
    ["Меню на норвежки и английски", "Пици, категории и алергени", "Бърза промяна на цени от телефона"],
    ["Menu in Norwegian and English", "Pizzas, categories and allergens", "Quick price changes from a phone"],
    ["Speisekarte auf Norwegisch und Englisch", "Pizzen, Kategorien und Allergene", "Schnelle Preisänderungen vom Handy"],
    ["Menukaart in het Noors en Engels", "Pizza’s, categorieën en allergenen", "Snel prijzen aanpassen vanaf de telefoon"],
  ),
  "abi-studio": cs(
    ["Процедури с описание, продължителност и цени", "Представяне на апаратурата", "Контакт и запазване на час"],
    ["Treatments with description, duration and prices", "Equipment presented", "Contact and appointment request"],
    ["Behandlungen mit Beschreibung, Dauer und Preisen", "Geräte vorgestellt", "Kontakt und Terminanfrage"],
    ["Behandelingen met beschrijving, duur en prijzen", "Apparatuur gepresenteerd", "Contact en afspraak aanvragen"],
  ),
  metesso: cs(
    ["Каталог с колекции мебели по помещения", "Галерии на шоурума", "Форма за запитване и адрес с карта"],
    ["Furniture collections catalogue by room", "Showroom galleries", "Enquiry form and address with map"],
    ["Möbelkatalog nach Räumen", "Galerien des Showrooms", "Anfrageformular und Adresse mit Karte"],
    ["Meubelcatalogus per ruimte", "Galerijen van de showroom", "Aanvraagformulier en adres met kaart"],
  ),
  "opaka-fits": cs(
    ["Басейн, ресторант и стаи на един сайт", "Дигитално меню на ресторанта", "Заявка за резервация"],
    ["Pool, restaurant and rooms on one site", "Digital menu for the restaurant", "Booking request"],
    ["Pool, Restaurant und Zimmer auf einer Webseite", "Digitale Speisekarte des Restaurants", "Reservierungsanfrage"],
    ["Zwembad, restaurant en kamers op één website", "Digitale menukaart van het restaurant", "Reserveringsaanvraag"],
  ),
  taupe: cs(
    ["Представяне на жилищния проект с визуализации", "Планове и характеристики на имотите", "Форма за запитване"],
    ["Residential project presented with renders", "Floor plans and property details", "Enquiry form"],
    ["Wohnprojekt mit Visualisierungen", "Grundrisse und Objektdaten", "Anfrageformular"],
    ["Woonproject gepresenteerd met visualisaties", "Plattegronden en kenmerken", "Aanvraagformulier"],
  ),
  "azteca-site": cs(
    ["Каталог с премиум пури и запалки", "Онлайн поръчка и доставка", "Проверка за възраст при вход"],
    ["Premium cigar and lighter catalogue", "Online ordering and delivery", "Age verification on entry"],
    ["Katalog mit Premium-Zigarren und Feuerzeugen", "Online-Bestellung und Lieferung", "Altersprüfung beim Aufruf"],
    ["Catalogus met premium sigaren en aanstekers", "Online bestellen en levering", "Leeftijdscontrole bij binnenkomst"],
  ),
  "dudo-group": cs(
    ["Каталог със строителни материали по категории", "Представяне на магазините и контакти", "Запитване за наличност и цена"],
    ["Building materials catalogue by category", "Stores and contacts presented", "Availability and price enquiry"],
    ["Baustoffkatalog nach Kategorien", "Filialen und Kontakte", "Anfrage zu Verfügbarkeit und Preis"],
    ["Catalogus bouwmaterialen per categorie", "Winkels en contact", "Aanvraag voor beschikbaarheid en prijs"],
  ),
  "het-pitta-loft": cs(
    ["Вградена резервационна система", "Имейл известия за гостите и ресторанта", "Управление на резервациите от собственика"],
    ["Built-in reservation system", "Email notifications for guests and the restaurant", "Reservation management by the owner"],
    ["Integriertes Reservierungssystem", "E-Mail-Benachrichtigungen für Gäste und Restaurant", "Reservierungsverwaltung durch den Inhaber"],
    ["Ingebouwd reserveringssysteem", "E-mailmeldingen voor gasten en restaurant", "Reserveringsbeheer door de eigenaar"],
  ),
  "pet-zvezdi": cs(
    ["Каталог с налични автомобили", "Внос от Канада, Европа и Южна Корея", "Форма за поръчка на конкретен автомобил"],
    ["Catalogue of available cars", "Imports from Canada, Europe and South Korea", "Order form for a specific vehicle"],
    ["Katalog verfügbarer Fahrzeuge", "Import aus Kanada, Europa und Südkorea", "Bestellformular für ein bestimmtes Fahrzeug"],
    ["Catalogus van beschikbare auto’s", "Import uit Canada, Europa en Zuid-Korea", "Bestelformulier voor een specifieke auto"],
  ),
  "hh-edelstahl": cs(
    ["Изделия от неръждаема стомана и вентилация", "Лазерно и водоструйно рязане по поръчка", "Форма за оферта на немски"],
    ["Stainless steel products and ventilation", "Laser and waterjet cutting to order", "Quote form in German"],
    ["Edelstahlprodukte und Lüftung", "Laser- und Wasserstrahlschneiden nach Maß", "Angebotsformular auf Deutsch"],
    ["Roestvrijstalen producten en ventilatie", "Laser- en waterstraalsnijden op maat", "Offerteformulier in het Duits"],
  ),
  primasell: cs(
    ["Печат, брандиране и персонализирани подаръци", "Галерия с реализирани поръчки", "Система за запитвания"],
    ["Printing, branding and personalised gifts", "Gallery of completed orders", "Enquiry system"],
    ["Druck, Branding und personalisierte Geschenke", "Galerie mit ausgeführten Aufträgen", "Anfragesystem"],
    ["Drukwerk, branding en gepersonaliseerde geschenken", "Galerij met uitgevoerde bestellingen", "Aanvraagsysteem"],
  ),
  szo: cs(
    ["Камери, алармени системи и рекордери", "Онлайн поръчка", "Запитване за монтаж"],
    ["Cameras, alarm systems and recorders", "Online ordering", "Installation request"],
    ["Kameras, Alarmanlagen und Rekorder", "Online-Bestellung", "Montageanfrage"],
    ["Camera’s, alarmsystemen en recorders", "Online bestellen", "Installatieaanvraag"],
  ),
  "24tours": cs(
    ["Онлайн резервации и плащания за турове", "Подаръчни ваучери, промокодове и отстъпки", "Админ панел за турове и дати"],
    ["Online tour bookings and payments", "Gift vouchers, promo codes and discounts", "Admin panel for tours and dates"],
    ["Online-Buchung und Bezahlung von Touren", "Geschenkgutscheine, Gutscheincodes und Rabatte", "Admin-Bereich für Touren und Termine"],
    ["Online boeken en betalen van tours", "Cadeaubonnen, promocodes en kortingen", "Beheerpaneel voor tours en data"],
  ),
  "hustle-clothing": cs(
    ["Каталог с тениски по размери, с цена в евро и лева", "Админ панел за продукти, поръчки и промокодове", "Поръчка без регистрация с Еконт и наложен платеж"],
    ["T-shirt catalogue by size, priced in euro and leva", "Admin panel for products, orders and promo codes", "Ordering without registration with Econt and cash on delivery"],
    ["T-Shirt-Katalog nach Größen, mit Preisen in Euro und Lewa", "Admin-Bereich für Produkte, Bestellungen und Gutscheincodes", "Bestellung ohne Registrierung mit Econt und Nachnahme"],
    ["T-shirtcatalogus per maat, met prijzen in euro en leva", "Beheerpaneel voor producten, bestellingen en promocodes", "Bestellen zonder registratie met Econt en betaling bij levering"],
  ),
  shop4home: cs(
    ["Широк асортимент за дома по категории", "Удобна поръчка от телефон", "Админ панел за поръчки, продукти и категории"],
    ["Wide home product range by category", "Easy ordering from a phone", "Admin panel for orders, products and categories"],
    ["Breites Sortiment für Haushalt und Wohnen", "Bequeme Bestellung vom Handy", "Admin-Bereich für Bestellungen, Produkte und Kategorien"],
    ["Breed assortiment voor thuis per categorie", "Eenvoudig bestellen vanaf de telefoon", "Beheerpaneel voor bestellingen, producten en categorieën"],
  ),
  "korn-metal": cs(
    ["Каталог с метали и термопанели", "Портфолио от метални конструкции", "Система за запитвания"],
    ["Metal and thermal panel catalogue", "Portfolio of metal structures", "Enquiry system"],
    ["Katalog für Metalle und Thermopaneele", "Referenzen im Metallbau", "Anfragesystem"],
    ["Catalogus metalen en thermopanelen", "Portfolio van metaalconstructies", "Aanvraagsysteem"],
  ),
  "hotel-fenix": cs(
    ["Стаи, ресторант и пакети със снимки", "Галерия на хотела", "Система за резервационни запитвания"],
    ["Rooms, restaurant and packages with photos", "Hotel gallery", "Booking enquiry system"],
    ["Zimmer, Restaurant und Pakete mit Fotos", "Galerie des Hotels", "System für Reservierungsanfragen"],
    ["Kamers, restaurant en arrangementen met foto’s", "Galerij van het hotel", "Systeem voor reserveringsaanvragen"],
  ),
  slapfight: cs(
    ["Продажба на билети за събития онлайн", "Бърза покупка от телефон", "Информация за всяко събитие"],
    ["Online event ticket sales", "Fast checkout from a phone", "Information for every event"],
    ["Online-Ticketverkauf für Veranstaltungen", "Schneller Kauf vom Handy", "Informationen zu jedem Event"],
    ["Online ticketverkoop voor evenementen", "Snel afrekenen vanaf de telefoon", "Informatie over elk evenement"],
  ),
  "mig-group": cs(
    ["Кадастър, трасиране и заснемане с дрон", "3D лазерно сканиране", "Форма за запитване за обект"],
    ["Cadastre, setting out and drone surveying", "3D laser scanning", "Project enquiry form"],
    ["Kataster, Absteckung und Drohnenvermessung", "3D-Laserscanning", "Anfrageformular für Projekte"],
    ["Kadaster, uitzetten en dronemetingen", "3D-laserscanning", "Aanvraagformulier voor een project"],
  ),
  "innenausbau-ahmedov": cs(
    ["Довършителни работи с портфолио от проекти", "Форма за оферта", "Сайт на немски език за Ханау и района"],
    ["Interior finishing with a project portfolio", "Quote request form", "German-language site for Hanau and the area"],
    ["Innenausbau mit Projektreferenzen", "Angebotsformular", "Deutschsprachige Webseite für Hanau und Umgebung"],
    ["Afwerking met een projectportfolio", "Offerteformulier", "Duitstalige website voor Hanau en omgeving"],
  ),
  "nn-bau": cs(
    ["Хидроизолация, саниране, гипсокартон и демонтаж", "Ясно представяне на всяка услуга", "Форма за оферта на немски"],
    ["Waterproofing, renovation, drywall and demolition", "Clear presentation of each service", "Quote form in German"],
    ["Abdichtung, Sanierung, Trockenbau und Abbruch", "Klare Darstellung jeder Leistung", "Angebotsformular auf Deutsch"],
    ["Waterdichting, renovatie, gyproc en sloop", "Duidelijke presentatie van elke dienst", "Offerteformulier in het Duits"],
  ),
  "bk-handwerk": cs(
    ["PVC- и алуминиеви прозорци, входни врати, ролетни и слънцезащита", "Заявка за оферта, телефон и WhatsApp", "Сайт на немски за Мюнхен и района"],
    ["PVC and aluminium windows, entry doors, roller shutters and sun protection", "Quote request, phone and WhatsApp", "German-language site for Munich and the area"],
    ["Kunststoff- und Aluminiumfenster, Haustüren, Rollläden und Sonnenschutz", "Angebotsanfrage, Telefon und WhatsApp", "Deutschsprachige Webseite für München und Umgebung"],
    ["Pvc- en aluminium ramen, voordeuren, rolluiken en zonwering", "Offerteaanvraag, telefoon en WhatsApp", "Duitstalige website voor München en omgeving"],
  ),
  "alpha-reiniging": cs(
    ["Прозорци, покриви, фасади и соларни панели", "Заявка за оферта в няколко стъпки", "Сайт на нидерландски за Гент и региона"],
    ["Windows, roofs, facades and solar panels", "Multi-step quote request", "Dutch-language site for Ghent and the region"],
    ["Fenster, Dächer, Fassaden und Solaranlagen", "Angebotsanfrage in mehreren Schritten", "Niederländische Webseite für Gent und Umgebung"],
    ["Ramen, daken, gevels en zonnepanelen", "Offerteaanvraag in enkele stappen", "Nederlandstalige website voor Gent en omstreken"],
  ),
  "active-solar": cs(
    ["Каталог с панели, инвертори и батерии", "Соларен калкулатор", "Клиентски профил с гаранции и сервиз", "Две езикови версии"],
    ["Panel, inverter and battery catalogue", "Solar calculator", "Client account with warranties and service", "Two language versions"],
    ["Katalog für Module, Wechselrichter und Speicher", "Solarrechner", "Kundenkonto mit Garantie und Service", "Zwei Sprachversionen"],
    ["Catalogus panelen, omvormers en batterijen", "Zonnecalculator", "Klantaccount met garanties en service", "Twee taalversies"],
  ),
  "creative-homes": cs(
    ["Портфолио с реализирани проекти", "Сравнение преди/след", "Блог", "Форма за оферта по площ и бюджет"],
    ["Portfolio of completed projects", "Before/after comparisons", "Blog", "Quote form by area and budget"],
    ["Portfolio mit umgesetzten Projekten", "Vorher-nachher-Vergleiche", "Blog", "Angebotsformular nach Fläche und Budget"],
    ["Portfolio van uitgevoerde projecten", "Voor/na-vergelijkingen", "Blog", "Offerteformulier op basis van oppervlakte en budget"],
  ),
  jitara: cs(
    ["Каталог с хляб, брашно, закуски и сладкиши", "Страница за проектите, съфинансирани от ЕС", "Две езикови версии"],
    ["Bread, flour, snacks and sweets catalogue", "Page for the EU co-funded projects", "Two language versions"],
    ["Katalog für Brot, Mehl, Snacks und Süßwaren", "Seite zu den EU-kofinanzierten Projekten", "Zwei Sprachversionen"],
    ["Catalogus brood, meel, snacks en zoetwaren", "Pagina voor de door de EU medegefinancierde projecten", "Twee taalversies"],
  ),
  "pachka-stil": cs(
    ["Услуги с реални снимки преди и след", "Форма за оглед и оферта", "Връзка по WhatsApp с едно докосване", "Оптимизиран за търсения в района"],
    ["Services with real before/after photos", "Inspection and quote form", "One-tap WhatsApp contact", "Optimised for local searches"],
    ["Leistungen mit echten Vorher-nachher-Fotos", "Formular für Besichtigung und Angebot", "WhatsApp-Kontakt mit einem Tipp", "Optimiert für lokale Suchanfragen"],
    ["Diensten met echte voor/na-foto’s", "Formulier voor plaatsbezoek en offerte", "WhatsApp-contact met één tik", "Geoptimaliseerd voor lokale zoekopdrachten"],
  ),
  kapisel: cs(
    ["14 марки с филтри по марка и проблем на косата", "Поръчка без регистрация", "Наложен платеж, Еконт и Спиди"],
    ["14 brands with filters by brand and hair concern", "Ordering without registration", "Cash on delivery and courier shipping"],
    ["14 Marken mit Filtern nach Marke und Haarproblem", "Bestellung ohne Registrierung", "Nachnahme und Kurierversand"],
    ["14 merken met filters op merk en haarprobleem", "Bestellen zonder registratie", "Rembours en koerierslevering"],
  ),
  aloeway: cs(
    ["Продуктите на LR с абонаментни пакети", "Месечна доставка", "Поръчка без регистрация", "Страница за бизнес партньорство"],
    ["LR products with subscription packages", "Monthly delivery", "Ordering without registration", "Business partnership page"],
    ["LR-Produkte mit Abo-Paketen", "Monatliche Lieferung", "Bestellung ohne Registrierung", "Seite zur Geschäftspartnerschaft"],
    ["LR-producten met abonnementspakketten", "Maandelijkse levering", "Bestellen zonder registratie", "Pagina voor zakelijk partnerschap"],
  ),
  czpo: cs(
    ["Профили за администратори, преподаватели, курсисти и инспектори", "Онлайн кандидатстване, учебни групи и график", "Онлайн уроци с отчет на присъствието", "Учебни материали и тестове с автоматична проверка"],
    ["Accounts for admins, teachers, students and inspectors", "Online applications, training groups and schedules", "Live online lessons with attendance reports", "Course materials and tests with automatic scoring"],
    ["Bereiche für Administratoren, Lehrkräfte, Teilnehmende und Prüfer", "Online-Bewerbung, Kursgruppen und Stundenpläne", "Live-Unterricht mit Anwesenheitsberichten", "Lernmaterialien und Tests mit automatischer Auswertung"],
    ["Accounts voor beheerders, docenten, cursisten en inspecteurs", "Online inschrijven, lesgroepen en roosters", "Online lessen met aanwezigheidsrapporten", "Lesmateriaal en toetsen met automatische verbetering"],
  ),
  printtopia: cs(
    ["Каталог с печатни, презентационни и сувенирни продукти", "Цена с ДДС за всеки тираж веднага, без запитване", "Качване на файл с безплатна проверка, шаблони с точните размери или поръчка на дизайн", "Доставка с Еконт до адрес или офис, или вземане от печатницата", "Админ панел за продукти, цени, файлове и поръчки"],
    ["Catalogue of print, display and branded products", "Price with VAT for every quantity at once, no enquiry needed", "File upload with a free check, templates in the exact size or a design order", "Econt delivery to an address or office, or pickup at the print house", "Admin panel for products, prices, files and orders"],
    ["Katalog mit Druck-, Präsentations- und Werbeartikeln", "Preis inkl. MwSt. für jede Auflage sofort, ohne Anfrage", "Datei-Upload mit kostenloser Prüfung, Vorlagen im exakten Format oder Design-Auftrag", "Versand mit Econt an Adresse oder Filiale oder Abholung in der Druckerei", "Admin-Bereich für Produkte, Preise, Dateien und Bestellungen"],
    ["Catalogus met drukwerk, presentatiemateriaal en relatiegeschenken", "Prijs met btw voor elke oplage meteen, zonder offerteaanvraag", "Bestand uploaden met gratis controle, sjablonen op exact formaat of een ontwerp bestellen", "Levering met Econt naar adres of kantoor, of afhalen bij de drukkerij", "Beheerpaneel voor producten, prijzen, bestanden en bestellingen"],
  ),
  "concrete-art": cs(
    ["Отделна страница за всяка от 11-те системи: смола, микроцимент, каменен килим", "Реализирани обекти и сравнения преди и след", "Кой под за какво помещение, като първа насока", "Запитване за оферта с форма, WhatsApp или телефон", "Админ панел за снимки, текстове и запитвания"],
    ["A page for each of the 11 systems: resin, microcement, stone carpet", "Completed projects and before-and-after comparisons", "Which floor suits which room, as a first guide", "Quote request by form, WhatsApp or phone", "Admin panel for photos, texts and enquiries"],
    ["Eine Seite für jedes der 11 Systeme: Harz, Mikrozement, Steinteppich", "Referenzen und Vorher-Nachher-Vergleiche", "Welcher Boden für welchen Raum, als erste Orientierung", "Angebotsanfrage per Formular, WhatsApp oder Telefon", "Admin-Bereich für Fotos, Texte und Anfragen"],
    ["Een pagina voor elk van de 11 systemen: hars, microcement, steentapijt", "Gerealiseerde projecten en voor-en-navergelijkingen", "Welke vloer bij welke ruimte past, als eerste houvast", "Offerteaanvraag via formulier, WhatsApp of telefoon", "Beheerpaneel voor foto’s, teksten en aanvragen"],
  ),
  maremov: cs(
    ["Отделна страница за всяка услуга и всеки град", "Снимки преди и след от истински обекти", "Запитване с кратка форма, телефон или WhatsApp"],
    ["A separate page for each service and town", "Before-and-after photos from real jobs", "Enquiries by short form, phone or WhatsApp"],
    ["Eine eigene Seite für jede Leistung und jeden Ort", "Vorher-Nachher-Fotos von echten Baustellen", "Anfrage per kurzem Formular, Telefon oder WhatsApp"],
    ["Een aparte pagina voor elke dienst en gemeente", "Foto’s voor en na van echte werven", "Aanvraag via kort formulier, telefoon of WhatsApp"],
  ),
  krisped: cs(
    ["Митническо представителство, гаранции за транзит и хладилен транспорт", "Представителство пред БАБХ с отделен телефон", "Страници за офисите в Свиленград и Видин", "Документите се пращат през WhatsApp или Viber преди границата", "Пет езика: български, английски, немски, турски и румънски"],
    ["Customs representation, transit guarantees and refrigerated transport", "Representation before the food safety agency, with its own phone line", "Pages for the offices in Svilengrad and Vidin", "Documents sent via WhatsApp or Viber before the border", "Five languages: Bulgarian, English, German, Turkish and Romanian"],
    ["Zollvertretung, Transitbürgschaften und Kühltransport", "Vertretung bei der Lebensmittelbehörde mit eigener Telefonnummer", "Seiten für die Büros in Swilengrad und Widin", "Dokumente per WhatsApp oder Viber schon vor der Grenze", "Fünf Sprachen: Bulgarisch, Englisch, Deutsch, Türkisch und Rumänisch"],
    ["Douanevertegenwoordiging, transitgaranties en koeltransport", "Vertegenwoordiging bij de voedselveiligheidsdienst met een eigen nummer", "Pagina’s voor de kantoren in Svilengrad en Vidin", "Documenten via WhatsApp of Viber al vóór de grens", "Vijf talen: Bulgaars, Engels, Duits, Turks en Roemeens"],
  ),
  masterwalls: cs(
    ["Страница за всяка от шестте услуги", "Реални обекти от Норвегия и Дания", "Сравнения преди и след с плъзгач", "Квалификациите от Норвегия с документите", "Страници за София и Варна, съвети и запитване в четири стъпки"],
    ["A page for each of the six services", "Real projects from Norway and Denmark", "Before-and-after comparisons with a slider", "The Norwegian qualifications with the documents", "Pages for Sofia and Varna, advice articles and a four-step enquiry"],
    ["Eine Seite für jede der sechs Leistungen", "Echte Projekte aus Norwegen und Dänemark", "Vorher-Nachher-Vergleiche mit Schieberegler", "Die norwegischen Qualifikationen mit den Nachweisen", "Seiten für Sofia und Warna, Ratgeber und Anfrage in vier Schritten"],
    ["Een pagina voor elk van de zes diensten", "Echte projecten uit Noorwegen en Denemarken", "Voor-en-navergelijkingen met een schuifbalk", "De Noorse kwalificaties met de documenten", "Pagina’s voor Sofia en Varna, advies en een aanvraag in vier stappen"],
  ),
  arugen: cs(
    ["Акациев и полифлорен мед и комплекти по избор", "Поръчка без регистрация и наложен платеж", "Доставка с Еконт до офис, Еконтомат или адрес", "Рецепти и блог за меда", "Админ панел за поръчките"],
    ["Acacia and wildflower honey, plus bundles of your choice", "Ordering without registration and cash on delivery", "Econt delivery to an office, parcel locker or address", "Honey recipes and a blog", "Admin panel for orders"],
    ["Akazien- und Blütenhonig sowie frei kombinierbare Sets", "Bestellung ohne Registrierung und Zahlung per Nachnahme", "Versand mit Econt an Filiale, Paketautomat oder Adresse", "Rezepte und ein Blog rund um Honig", "Admin-Bereich für Bestellungen"],
    ["Acaciahoning en bloemenhoning, plus zelf samengestelde sets", "Bestellen zonder registratie en betalen bij levering", "Levering met Econt naar kantoor, pakketautomaat of adres", "Recepten en een blog over honing", "Beheerpaneel voor bestellingen"],
  ),
  burgundy: cs(
    ["Представяне на сградата и квартала", "Свободни апартаменти и схема на плащане", "Запитване за апартамент, офис или паркомясто", "Форма за предлагане на парцел", "Админ панел за цени и статус на обектите"],
    ["The building and the neighbourhood presented", "Available apartments and the payment plan", "Enquiry for an apartment, office or parking space", "Form for offering a land plot", "Admin panel for prices and unit status"],
    ["Vorstellung des Gebäudes und des Viertels", "Freie Wohnungen und Zahlungsplan", "Anfrage für Wohnung, Büro oder Stellplatz", "Formular für Grundstücksangebote", "Admin-Bereich für Preise und Status der Einheiten"],
    ["Het gebouw en de wijk in beeld", "Beschikbare appartementen en het betalingsschema", "Aanvraag voor een appartement, kantoor of parkeerplaats", "Formulier om grond aan te bieden", "Beheerpaneel voor prijzen en status van de units"],
  ),
  "gs-aluminium": cs(
    ["Нова визия на мястото на стария сайт", "Страница за всяка от осемте системи", "3D конфигуратор за пергола, веранда, зимна градина и навес", "Запитване за безплатен оглед със снимки на мястото"],
    ["A new look replacing the old site", "A page for each of the eight systems", "3D configurator for pergolas, verandas, conservatories and carports", "Request for a free site visit with photos of the place"],
    ["Neuer Auftritt anstelle der alten Website", "Eine Seite für jedes der acht Systeme", "3D-Konfigurator für Pergola, Veranda, Wintergarten und Carport", "Anfrage für einen kostenlosen Vor-Ort-Termin mit Fotos"],
    ["Een nieuwe uitstraling in plaats van de oude website", "Een pagina voor elk van de acht systemen", "3D-configurator voor pergola, veranda, serre en carport", "Aanvraag voor een gratis plaatsbezoek met foto's van de plek"],
  ),
};
