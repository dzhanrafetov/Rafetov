import type { Lang, WorkTag } from "../types";
import type { Branch } from "../../constants/projects";

/**
 * Копие само за глава 02 „Проекти“ на началната страница (редизайн 2026-10).
 * Заглавието, описанията на проектите, типовете и бутонът „Покажи всички“ се взимат от t.work.*.
 */
export type ProjectsCopy = {
  /** Етикет на възела от пътя: „02 проекти“. */
  label: string;
  /** Чипове за филтър по тип (множествено число). */
  filters: Record<WorkTag, string>;
  /** Връзка към страницата на проекта. */
  view: string;
  /** Бутонът на телефон след първите проекти; {n} = колко остават. */
  more: string;
  /** Чипове за филтър по бранш (кратко, за да се побират на телефон). */
  branches: Record<Branch, string>;
  /** Страницата на един бранш: заглавие (две части), подзаглавие и SEO. */
  branchPage: Record<Branch, { h1a: string; h1b: string; sub: string; title: string; description: string }>;
};

export const PROJECTS_COPY: Record<Lang, ProjectsCopy> = {
  bg: {
    label: "Проекти",
    filters: { site: "Сайтове", shop: "Магазини", platform: "Платформи", menu: "Менюта" },
    view: "Виж проекта",
    more: "Покажи още {n} проекта",
    branches: { build: "Строителство", shop: "Онлайн магазини", food: "Ресторанти и хотели", services: "Услуги", platform: "Платформи" },
    branchPage: {
      build: { h1a: "Сайтове за строителни", h1b: "и ремонтни фирми.", sub: "Ремонти, покриви, дограма, подове, метал и нови сгради — в България, Германия и Франция. Всеки сайт може да се отвори на живо.", title: "Сайтове за строителни и ремонтни фирми: проекти | Rafetov.com", description: "Сайтове, които направихме за строителни, ремонтни и монтажни фирми в България, Германия и Франция. Всеки проект може да се отвори на живо." },
      shop: { h1a: "Онлайн магазини,", h1b: "които продават.", sub: "Храни, мед, козметика, дрехи, техника и печат — с поръчка без регистрация, доставка и админ панел.", title: "Онлайн магазини: проекти | Rafetov.com", description: "Онлайн магазини, които направихме за храни, козметика, дрехи, техника и печат, с админ панел за поръчките. Всеки може да се отвори на живо." },
      food: { h1a: "Сайтове за ресторанти", h1b: "и хотели.", sub: "Сайтове с резервации, дигитални менюта с QR код и хотели със стаи и пакети.", title: "Сайтове и менюта за ресторанти и хотели: проекти | Rafetov.com", description: "Сайтове с резервации, дигитални менюта с QR код и хотелски сайтове, които направихме. Всеки проект може да се отвори на живо." },
      services: { h1a: "Сайтове за фирми", h1b: "с услуги.", sub: "Почистване, транспорт, митница, козметика, печат и други — сайтове, които водят до запитване.", title: "Сайтове за фирми с услуги: проекти | Rafetov.com", description: "Сайтове за почистване, транспорт, митница, козметика и други услуги, които направихме. Всеки проект може да се отвори на живо." },
      platform: { h1a: "Платформи", h1b: "по поръчка.", sub: "Обучения, резервации на турове и продажба на билети — с профили, плащания и админ панел.", title: "Платформи по поръчка: проекти | Rafetov.com", description: "Платформи за обучения, турове и билети, които направихме, с профили, плащания и админ панел." },
    },
  },
  en: {
    label: "Projects",
    filters: { site: "Websites", shop: "Online stores", platform: "Platforms", menu: "Menus" },
    view: "View project",
    more: "Show {n} more projects",
    branches: { build: "Construction", shop: "Online stores", food: "Restaurants & hotels", services: "Services", platform: "Platforms" },
    branchPage: {
      build: { h1a: "Websites for construction", h1b: "and renovation firms.", sub: "Renovation, roofing, windows, floors, metalwork and new buildings — in Bulgaria, Germany and France. Every site can be opened live.", title: "Websites for construction and renovation firms: projects | Rafetov.com", description: "Websites we built for construction, renovation and installation firms in Bulgaria, Germany and France. Every project can be opened live." },
      shop: { h1a: "Online stores", h1b: "that sell.", sub: "Food, honey, cosmetics, clothing, electronics and print — with guest checkout, delivery and an admin panel.", title: "Online stores: projects | Rafetov.com", description: "Online stores we built for food, cosmetics, clothing, electronics and print, with an admin panel for orders. Every one can be opened live." },
      food: { h1a: "Websites for restaurants", h1b: "and hotels.", sub: "Websites with reservations, QR-code digital menus and hotel sites with rooms and packages.", title: "Websites and menus for restaurants and hotels: projects | Rafetov.com", description: "Websites with reservations, QR-code digital menus and hotel sites we built. Every project can be opened live." },
      services: { h1a: "Websites for", h1b: "service businesses.", sub: "Cleaning, transport, customs, beauty, print and more — websites that lead to an enquiry.", title: "Websites for service businesses: projects | Rafetov.com", description: "Websites for cleaning, transport, customs, beauty and other services we built. Every project can be opened live." },
      platform: { h1a: "Custom", h1b: "platforms.", sub: "Training, tour bookings and ticket sales — with accounts, payments and an admin panel.", title: "Custom platforms: projects | Rafetov.com", description: "Platforms for training, tours and tickets we built, with accounts, payments and an admin panel." },
    },
  },
  de: {
    label: "Projekte",
    filters: { site: "Webseiten", shop: "Onlineshops", platform: "Plattformen", menu: "Speisekarten" },
    view: "Projekt ansehen",
    more: "{n} weitere Projekte zeigen",
    branches: { build: "Bau & Renovierung", shop: "Onlineshops", food: "Gastronomie & Hotels", services: "Dienstleistungen", platform: "Plattformen" },
    branchPage: {
      build: { h1a: "Webseiten für Bau-", h1b: "und Renovierungsfirmen.", sub: "Sanierung, Dächer, Fenster, Böden, Metallbau und Neubauten — in Bulgarien, Deutschland und Frankreich. Jede Webseite ist live zu sehen.", title: "Webseiten für Bau- und Renovierungsfirmen: Projekte | Rafetov.com", description: "Webseiten, die wir für Bau-, Renovierungs- und Montagefirmen in Bulgarien, Deutschland und Frankreich erstellt haben. Jedes Projekt ist live zu sehen." },
      shop: { h1a: "Onlineshops,", h1b: "die verkaufen.", sub: "Lebensmittel, Honig, Kosmetik, Mode, Technik und Druck — mit Bestellung ohne Konto, Versand und Admin-Bereich.", title: "Onlineshops: Projekte | Rafetov.com", description: "Onlineshops für Lebensmittel, Kosmetik, Mode, Technik und Druck mit Admin-Bereich für Bestellungen. Jeder ist live zu sehen." },
      food: { h1a: "Webseiten für Restaurants", h1b: "und Hotels.", sub: "Webseiten mit Reservierung, digitale Speisekarten mit QR-Code und Hotels mit Zimmern und Paketen.", title: "Webseiten und Speisekarten für Restaurants und Hotels: Projekte | Rafetov.com", description: "Webseiten mit Reservierung, digitale Speisekarten mit QR-Code und Hotelseiten, die wir erstellt haben. Jedes Projekt ist live zu sehen." },
      services: { h1a: "Webseiten für", h1b: "Dienstleister.", sub: "Reinigung, Transport, Zoll, Kosmetik, Druck und mehr — Webseiten, die zur Anfrage führen.", title: "Webseiten für Dienstleister: Projekte | Rafetov.com", description: "Webseiten für Reinigung, Transport, Zoll, Kosmetik und andere Dienstleistungen. Jedes Projekt ist live zu sehen." },
      platform: { h1a: "Individuelle", h1b: "Plattformen.", sub: "Schulungen, Tourbuchungen und Ticketverkauf — mit Konten, Zahlungen und Admin-Bereich.", title: "Individuelle Plattformen: Projekte | Rafetov.com", description: "Plattformen für Schulungen, Touren und Tickets mit Konten, Zahlungen und Admin-Bereich." },
    },
  },
  nl: {
    label: "Projecten",
    filters: { site: "Websites", shop: "Webshops", platform: "Platformen", menu: "Menukaarten" },
    view: "Project bekijken",
    more: "Toon nog {n} projecten",
    branches: { build: "Bouw & renovatie", shop: "Webshops", food: "Horeca & hotels", services: "Diensten", platform: "Platformen" },
    branchPage: {
      build: { h1a: "Websites voor bouw-", h1b: "en renovatiebedrijven.", sub: "Renovatie, daken, ramen, vloeren, metaalwerk en nieuwbouw — in Bulgarije, Duitsland en Frankrijk. Elke website is live te bekijken.", title: "Websites voor bouw- en renovatiebedrijven: projecten | Rafetov.com", description: "Websites die we maakten voor bouw-, renovatie- en installatiebedrijven in Bulgarije, Duitsland en Frankrijk. Elk project is live te bekijken." },
      shop: { h1a: "Webshops", h1b: "die verkopen.", sub: "Voeding, honing, cosmetica, kleding, techniek en drukwerk — bestellen zonder account, levering en een beheerpaneel.", title: "Webshops: projecten | Rafetov.com", description: "Webshops voor voeding, cosmetica, kleding, techniek en drukwerk met een beheerpaneel voor bestellingen. Elke webshop is live te bekijken." },
      food: { h1a: "Websites voor restaurants", h1b: "en hotels.", sub: "Websites met reserveringen, digitale menukaarten met QR-code en hotels met kamers en arrangementen.", title: "Websites en menukaarten voor horeca en hotels: projecten | Rafetov.com", description: "Websites met reserveringen, digitale menukaarten met QR-code en hotelwebsites die we maakten. Elk project is live te bekijken." },
      services: { h1a: "Websites voor", h1b: "dienstverleners.", sub: "Schoonmaak, transport, douane, beauty, drukwerk en meer — websites die tot een aanvraag leiden.", title: "Websites voor dienstverleners: projecten | Rafetov.com", description: "Websites voor schoonmaak, transport, douane, beauty en andere diensten. Elk project is live te bekijken." },
      platform: { h1a: "Platformen", h1b: "op maat.", sub: "Opleidingen, tourboekingen en ticketverkoop — met accounts, betalingen en een beheerpaneel.", title: "Platformen op maat: projecten | Rafetov.com", description: "Platformen voor opleidingen, tours en tickets met accounts, betalingen en een beheerpaneel." },
    },
  },
};
