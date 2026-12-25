import { dutchServices } from "./nl";
import { OFFER } from "./offer";
import type { Lang, WorkTag } from "../i18n/types";
import type { IconKey } from "./icons";
import type { ServiceKey } from "../i18n/sections/services";
import { aiService } from "./ai";
import { platformService } from "./platform";
import { mobileService } from "./mobile";
import { desktopService } from "./desktop";
import { bookingService } from "./booking";
import { seoService } from "./seo";
import { careService } from "./care";

/** Първите четири услуги имат и нидерландски текстове в nl.ts; новите държат всичките си езици в собствен файл. */
export type LegacyServiceId = "menu";
export type ServiceId = LegacyServiceId | "site" | "shop" | "ads" | "ai" | "platform" | "mobile" | "desktop" | "booking" | "seo" | "care";

/** Картината горе вдясно: реален проект от портфолиото (по един за език) или илюстрация в код. */
export type ServiceVisual =
  | { project: Record<Lang, string> }
  | { vignette: "booking" | "mobile" | "desktop" | "apps" | "ai" | "ads" | "seo" | "care" };

export type ServiceContent = {
  /** Латински slug за езика */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  priceLine: string;
  includes: string[];
  forWhom?: string[];
  faq: { q: string; a: string }[];
  /** Конкретни примери какво правим (карти). Без тях страницата показва `includes` като списък. */
  cases?: { title: string; text: string }[];
  /** Стъпките на работа точно за тази услуга. Без тях — общият процес от началната страница. */
  steps?: { title: string; text: string }[];
};

export type Service = {
  id: ServiceId;
  /** Ключът на услугата в главата „Какво правим“ (име в списъци и `?service=` към формата). */
  key: ServiceKey;
  visual: ServiceVisual;
  /** Ръчно подбрани проекти за главата „Реални проекти“ (по ред). Без тях — първите шест с `tag`. */
  projects?: string[];
  /** Икони за картите `cases` (по ред), имена от lucide-react — виж ServicePage. */
  caseIcons?: string[];
  /** Кои проекти от портфолиото се показват (null = няма) */
  tag: WorkTag | null;
  accent: string;
  /** id-та на статии от блога, свързани с услугата */
  relatedPosts: string[];
  /** Икони за плочките „Какво включва“ (по ред на includes) */
  includeIcons: IconKey[];
  /** Икони за картите „За кого е“ (по ред на forWhom) */
  forWhomIcons: IconKey[];
  content: Record<Lang, ServiceContent>;
};

/** Базов път на страниците за услуги за всеки език (без езиков префикс). */
export const SERVICE_BASE: Record<Lang, string> = { bg: "/uslugi", en: "/services", de: "/leistungen", nl: "/diensten" };

export const SERVICES: Service[] = [
  {
    id: "site",
    key: "sites",
    projects: ["chef-resat-site", "emis-cleaning", "santander", "creative-homes", "abi-studio", "nn-bau"],
    visual: { project: { bg: "zirve1", en: "emis-cleaning", de: "nn-bau", nl: "alpha-reiniging" } },
    tag: "site",
    accent: "rgb(var(--accent))",
    relatedPosts: ["kolko-struva-sait", "7-greshki", "kolko-vreme"],
    includeIcons: ["palette", "phone", "search", "form", "globe", "server"],
    forWhomIcons: ["tools", "utensils", "globe", "refresh"],
    content: OFFER.site,
  },
  {
    id: "shop",
    key: "shop",
    visual: { project: { bg: "shop4home", en: "shop4home", de: "shop4home", nl: "shop4home" } },
    projects: ["vulcho", "printtopia", "zirve1", "azteca-site", "szo", "24tours"],
    tag: "shop",
    accent: "#34D399",
    relatedPosts: ["onlain-magazin-dostavki", "kolko-struva-sait"],
    includeIcons: ["box", "card", "truck", "tag", "dashboard", "shield"],
    forWhomIcons: ["store", "briefcase", "refresh", "ticket"],
    content: OFFER.shop,
  },
  {
    id: "menu",
    key: "menu",
    visual: { project: { bg: "chef-resat-menu", en: "amalfi-menu", de: "amalfi-menu", nl: "amalfi-menu" } },
    tag: "menu",
    accent: "#A78BFA",
    relatedPosts: ["digitalno-menu-restorant", "google-business-restorant"],
    includeIcons: ["list", "globe", "qr", "edit", "palette", "link"],
    forWhomIcons: ["utensils", "clock", "hotel", "image"],
    content: {
      nl: dutchServices.menu,
      bg: {
        slug: "digitalno-menu",
        metaTitle: "Дигитално меню за ресторант с QR код | Rafetov.com",
        metaDescription:
          "QR меню за ресторант, кафене или бар: снимки, категории, алергени, няколко езика, промяна на цените от телефона за минута. Без препечатване. Готово за няколко дни.",
        title: "Дигитално меню с QR код за вашето заведение",
        intro:
          "Гостът сканира QR кода на масата и вижда менюто на телефона си, на своя език, със снимки и алергени. Вие сменяте цена или ястие за минута, от телефона, без нов печат.",
        priceLine: "Индивидуална оферта според броя ястия и езици. Фиксирана цена след кратък разговор.",
        includes: [
          "Категории, ястия, снимки, цени, алергени",
          "Няколко езика: български, английски, немски, турски и др.",
          "QR кодове за маси, витрина и вход",
          "Промяна от телефона за минута, без да ни търсите",
          "Дизайн в стила на заведението, отваря се за под 2 секунди",
          "Линк за Google Business профила и социалните мрежи",
        ],
        forWhom: [
          "Ресторанти и кафенета с чуждестранни гости",
          "Заведения, при които цените се променят често",
          "Хотели с ресторант и румсервиз",
          "Барове и бистра, които искат да добавят снимки към менюто",
        ],
        faq: [
          {
            q: "Трябва ли гостът да инсталира приложение?",
            a: "Не. Сканира QR кода с камерата на телефона и менюто се отваря в браузъра веднага.",
          },
          {
            q: "Може ли и онлайн поръчка?",
            a: "Да, като допълнителна функция: поръчка от масата или за доставка. Обсъждаме го в разговора.",
          },
          {
            q: "За колко време е готово?",
            a: "Няколко дни, ако имаме менюто и снимките. Езиковите версии превеждаме ние.",
          },
        ],
      },
      en: {
        slug: "digital-menu",
        metaTitle: "Digital QR menu for restaurants | Rafetov.com",
        metaDescription:
          "A QR menu for restaurants, cafés and bars: photos, categories, allergens, several languages, price changes from your phone in a minute. No reprinting. Ready in a few days.",
        title: "A digital QR menu for your restaurant",
        intro:
          "The guest scans the QR code on the table and sees the menu on their phone, in their language, with photos and allergens. You change a price or a dish in a minute, from your phone, with no reprinting.",
        priceLine: "An individual quote based on the number of dishes and languages. Fixed price after a short call.",
        includes: [
          "Categories, dishes, photos, prices, allergens",
          "Several languages: English, German, Bulgarian, Turkish and more",
          "QR codes for tables, window and entrance",
          "Changes from your phone in a minute, without calling us",
          "Design in the style of your restaurant, opens in under 2 seconds",
          "A link for your Google Business Profile and social media",
        ],
        forWhom: [
          "Restaurants and cafés with foreign guests",
          "Places where prices change often",
          "Hotels with a restaurant and room service",
          "Bars and bistros that want photos next to the dishes",
        ],
        faq: [
          {
            q: "Does the guest need to install an app?",
            a: "No. They scan the QR code with the phone camera and the menu opens in the browser instantly.",
          },
          {
            q: "Can it take online orders too?",
            a: "Yes, as an additional feature: ordering from the table or for delivery. We discuss it on the call.",
          },
          {
            q: "How long until it is ready?",
            a: "A few days once we have the menu and the photos. We translate the language versions.",
          },
        ],
      },
      de: {
        slug: "digitale-speisekarte",
        metaTitle: "Digitale Speisekarte mit QR-Code für Restaurants | Rafetov.com",
        metaDescription:
          "QR-Speisekarte für Restaurant, Café oder Bar: Fotos, Kategorien, Allergene, mehrere Sprachen, Preisänderungen vom Handy in einer Minute. Kein Neudruck. In wenigen Tagen fertig.",
        title: "Digitale Speisekarte mit QR-Code für Ihr Lokal",
        intro:
          "Der Gast scannt den QR-Code auf dem Tisch und sieht die Karte auf seinem Handy, in seiner Sprache, mit Fotos und Allergenen. Sie ändern einen Preis oder ein Gericht in einer Minute, vom Handy, ohne Neudruck.",
        priceLine: "Individuelles Angebot je nach Anzahl der Gerichte und Sprachen. Festpreis nach einem kurzen Gespräch.",
        includes: [
          "Kategorien, Gerichte, Fotos, Preise, Allergene",
          "Mehrere Sprachen: Deutsch, Englisch, Bulgarisch, Türkisch und mehr",
          "QR-Codes für Tische, Schaufenster und Eingang",
          "Änderungen vom Handy in einer Minute, ohne uns anzurufen",
          "Design im Stil Ihres Lokals, öffnet in unter 2 Sekunden",
          "Link für Ihr Google-Unternehmensprofil und soziale Netzwerke",
        ],
        forWhom: [
          "Restaurants und Cafés mit ausländischen Gästen",
          "Lokale, in denen sich Preise oft ändern",
          "Hotels mit Restaurant und Zimmerservice",
          "Bars und Bistros, die Fotos neben den Gerichten wollen",
        ],
        faq: [
          {
            q: "Muss der Gast eine App installieren?",
            a: "Nein. Er scannt den QR-Code mit der Handykamera, und die Karte öffnet sich sofort im Browser.",
          },
          {
            q: "Geht auch Online-Bestellung?",
            a: "Ja, als Zusatzfunktion: Bestellung vom Tisch oder zur Lieferung. Das besprechen wir im Gespräch.",
          },
          {
            q: "Wie lange dauert es?",
            a: "Wenige Tage, sobald wir die Karte und die Fotos haben. Die Sprachversionen übersetzen wir.",
          },
        ],
      },
    },
  },
  {
    id: "ads",
    key: "ads",
    visual: { vignette: "ads" },
    tag: null,
    accent: "#FBBF24",
    relatedPosts: ["sait-ili-facebook", "lokalno-seo", "google-business-restorant"],
    includeIcons: ["search", "image", "layout", "bell", "sliders", "chart"],
    forWhomIcons: ["rocket", "megaphone", "target", "cart"],
    content: OFFER.ads,
  },
  bookingService,
  platformService,
  mobileService,
  desktopService,
  aiService,
  seoService,
  careService,
];

export function servicePath(s: Service, lang: Lang): string {
  return `${SERVICE_BASE[lang]}/${s.content[lang].slug}`;
}

export function serviceAlternates(s: Service): Record<Lang, string> {
  return { bg: servicePath(s, "bg"), en: servicePath(s, "en"), de: servicePath(s, "de"), nl: servicePath(s, "nl") };
}

export function findService(lang: Lang, base: string, slug: string): Service | undefined {
  if (`/${base}` !== SERVICE_BASE[lang]) return undefined;
  return SERVICES.find((s) => s.content[lang].slug === slug);
}

/** Slug от друг език → услугата и езикът ѝ (за redirect към правилния адрес). */
export function findServiceAnyLang(base: string, slug: string): { service: Service; lang: Lang } | undefined {
  for (const lang of ["bg", "en", "de", "nl"] as Lang[]) {
    const s = findService(lang, base, slug);
    if (s) return { service: s, lang };
  }
  return undefined;
}

export function serviceById(id: ServiceId): Service {
  return SERVICES.find((s) => s.id === id)!;
}
