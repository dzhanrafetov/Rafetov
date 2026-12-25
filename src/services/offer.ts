import type { Lang } from "../i18n/types";
import type { ServiceContent } from "./index";

/**
 * Трите услуги, които предлагаме: сайт, реклама, онлайн магазин. Кратко и без подробности как работим,
 * защото и конкуренцията чете сайта. Единствената цена е „сайт от 500 €“ (решения на Джан, 25.12.2026).
 */
export const OFFER: Record<"site" | "ads" | "shop", Record<Lang, ServiceContent>> = {
  site: {
    bg: {
      slug: "izrabotka-na-sait", metaTitle: "Изработка на сайт за фирма от 500 € | Rafetov.com",
      metaDescription: "Сайт за вашата фирма: подреден за телефон, с ваши снимки и лесен начин да ви пишат или звъннат. От 500 €, цената знаете предварително.",
      title: "Сайт за вашата фирма", intro: "Клиентът отваря, вижда какво работите и ви звъни. Толкова просто трябва да е.",
      priceLine: "От 500 €. Точната цена знаете, преди да започнем.",
      includes: ["Подреден първо за телефон", "Вашите снимки, услуги и район", "Бутони за обаждане, Viber и WhatsApp", "Форма за запитване", "На езика на вашите клиенти", "Готов да се показва в Google"],
      faq: [
        { q: "Колко време отнема?", a: "Обикновено 1–2 седмици, след като имаме снимките и данните ви. Точния срок пишем в офертата." },
        { q: "Нямам текстове. Проблем ли е?", a: "Не. Разказвате ни за фирмата си, а текстовете подготвяме ние. Вие ги одобрявате." },
        { q: "Плащам ли всеки месец?", a: "Не. Първите 30 дни дребните промени са безплатни. След това плащате само ако поискате промяна." },
      ],
    },
    en: {
      slug: "website-development", metaTitle: "Business websites from €500 | Rafetov.com",
      metaDescription: "A website for your business: made for phones, with your photos and an easy way to write or call. From €500, with the price agreed up front.",
      title: "A website for your business", intro: "Customers open it, see your work and call you. It should be that simple.",
      priceLine: "From €500. You know the exact price before we start.",
      includes: ["Made for phones first", "Your photos, services and area", "Call, Viber and WhatsApp buttons", "Enquiry form", "In your customers’ language", "Ready to appear on Google"],
      faq: [
        { q: "How long does it take?", a: "Usually 1–2 weeks once we have your photos and details. The exact deadline is in the offer." },
        { q: "I have no texts. Is that a problem?", a: "No. You tell us about your business and we prepare the texts. You approve them." },
        { q: "Do I pay every month?", a: "No. Small changes are free for the first 30 days. After that you pay only when you ask for a change." },
      ],
    },
    de: {
      slug: "webseite-erstellen", metaTitle: "Firmenwebsite erstellen lassen ab 500 € | Rafetov.com",
      metaDescription: "Eine Website für Ihre Firma: fürs Handy gemacht, mit Ihren Fotos und einfachem Kontakt. Ab 500 €, der Preis steht vorher fest.",
      title: "Eine Website für Ihre Firma", intro: "Kunden öffnen sie, sehen Ihre Arbeit und rufen an. So einfach soll es sein.",
      priceLine: "Ab 500 €. Den genauen Preis kennen Sie, bevor wir anfangen.",
      includes: ["Zuerst fürs Handy gemacht", "Ihre Fotos, Leistungen und Region", "Buttons für Anruf, Viber und WhatsApp", "Anfrageformular", "In der Sprache Ihrer Kunden", "Bereit für Google"],
      faq: [
        { q: "Wie lange dauert es?", a: "Meist 1–2 Wochen, sobald wir Ihre Fotos und Angaben haben. Den genauen Termin finden Sie im Angebot." },
        { q: "Ich habe keine Texte. Ist das ein Problem?", a: "Nein. Sie erzählen uns von Ihrer Firma, wir schreiben die Texte. Sie geben sie frei." },
        { q: "Zahle ich jeden Monat?", a: "Nein. Kleine Änderungen sind in den ersten 30 Tagen kostenlos. Danach zahlen Sie nur, wenn Sie eine Änderung möchten." },
      ],
    },
    nl: {
      slug: "website-laten-maken", metaTitle: "Bedrijfswebsite laten maken vanaf € 500 | Rafetov.com",
      metaDescription: "Een website voor uw bedrijf: gemaakt voor de telefoon, met uw foto’s en eenvoudig contact. Vanaf € 500, de prijs staat vooraf vast.",
      title: "Een website voor uw bedrijf", intro: "Klanten openen hem, zien uw werk en bellen u. Zo eenvoudig moet het zijn.",
      priceLine: "Vanaf € 500. U kent de exacte prijs voordat we beginnen.",
      includes: ["Eerst gemaakt voor de telefoon", "Uw foto’s, diensten en regio", "Knoppen voor bellen, Viber en WhatsApp", "Aanvraagformulier", "In de taal van uw klanten", "Klaar voor Google"],
      faq: [
        { q: "Hoe lang duurt het?", a: "Meestal 1–2 weken zodra we uw foto’s en gegevens hebben. De exacte planning staat in de offerte." },
        { q: "Ik heb geen teksten. Is dat een probleem?", a: "Nee. U vertelt ons over uw bedrijf en wij schrijven de teksten. U keurt ze goed." },
        { q: "Betaal ik elke maand?", a: "Nee. Kleine wijzigingen zijn de eerste 30 dagen gratis. Daarna betaalt u alleen als u iets wilt wijzigen." },
      ],
    },
  },
  ads: {
    bg: {
      slug: "reklama-google-facebook", metaTitle: "Реклама в Google и Facebook за фирми | Rafetov.com",
      metaDescription: "Реклама в Google, Facebook и Instagram за фирми. Пускаме я, следим я всеки ден и ви казваме какво е донесла.",
      title: "Реклама в Google и Facebook", intro: "Показваме ви на хора, които търсят вашата услуга във вашия район.",
      priceLine: "Цената казваме след кратък разговор.",
      includes: ["Реклама в Google, Facebook и Instagram", "Снимки и текстове за рекламата", "Гледаме я всеки ден", "Казваме ви колко е похарчено и какво е дошло"],
      faq: [
        { q: "Колко пари ми трябват за реклама?", a: "Зависи от услугата и района. Казваме ви го предварително, а ако рекламата няма смисъл за вас, казваме и това." },
        { q: "Кога ще има запитвания?", a: "Различно е при всяка фирма, затова не обещаваме брой. Показваме ви истинските числа, каквито са." },
        { q: "Мога ли да спра?", a: "Да, няма дългосрочен договор. Рекламните профили са ваши и остават при вас." },
      ],
    },
    en: {
      slug: "google-facebook-ads", metaTitle: "Google and Facebook ads for businesses | Rafetov.com",
      metaDescription: "Google, Facebook and Instagram ads for businesses. We launch them, check them every day and tell you what they brought in.",
      title: "Google and Facebook ads", intro: "We show you to people looking for your service in your area.",
      priceLine: "We give you a price after a short talk.",
      includes: ["Ads on Google, Facebook and Instagram", "Photos and texts for the ads", "We check them every day", "We tell you what was spent and what came in"],
      faq: [
        { q: "How much money do I need for ads?", a: "It depends on your service and area. We tell you in advance, and if ads make no sense for you, we tell you that too." },
        { q: "When will enquiries come in?", a: "It is different for every business, so we don’t promise a number. We show you the real figures as they are." },
        { q: "Can I stop?", a: "Yes, there is no long-term contract. The ad accounts are yours and stay with you." },
      ],
    },
    de: {
      slug: "google-facebook-werbung", metaTitle: "Google- und Facebook-Werbung für Firmen | Rafetov.com",
      metaDescription: "Werbung bei Google, Facebook und Instagram für Firmen. Wir starten sie, prüfen sie jeden Tag und sagen Ihnen, was sie gebracht hat.",
      title: "Werbung bei Google und Facebook", intro: "Wir zeigen Sie Menschen, die Ihre Leistung in Ihrer Region suchen.",
      priceLine: "Den Preis nennen wir nach einem kurzen Gespräch.",
      includes: ["Werbung bei Google, Facebook und Instagram", "Fotos und Texte für die Werbung", "Wir prüfen sie jeden Tag", "Wir sagen Ihnen, was ausgegeben wurde und was kam"],
      faq: [
        { q: "Wie viel Geld brauche ich für Werbung?", a: "Das hängt von Leistung und Region ab. Wir sagen es Ihnen vorher, und auch, wenn sich Werbung für Sie nicht lohnt." },
        { q: "Wann kommen Anfragen?", a: "Das ist bei jeder Firma anders, deshalb versprechen wir keine Zahl. Wir zeigen Ihnen die echten Ergebnisse." },
        { q: "Kann ich aufhören?", a: "Ja, es gibt keinen langfristigen Vertrag. Die Werbekonten gehören Ihnen und bleiben bei Ihnen." },
      ],
    },
    nl: {
      slug: "online-advertenties", metaTitle: "Google- en Facebook-advertenties voor bedrijven | Rafetov.com",
      metaDescription: "Advertenties op Google, Facebook en Instagram voor bedrijven. Wij starten ze, bekijken ze elke dag en vertellen wat ze opleveren.",
      title: "Advertenties op Google en Facebook", intro: "We tonen u aan mensen die uw dienst in uw regio zoeken.",
      priceLine: "De prijs geven we na een kort gesprek.",
      includes: ["Advertenties op Google, Facebook en Instagram", "Foto’s en teksten voor de advertenties", "We bekijken ze elke dag", "We vertellen wat er is uitgegeven en wat er binnenkwam"],
      faq: [
        { q: "Hoeveel geld heb ik nodig voor advertenties?", a: "Dat hangt af van uw dienst en regio. We zeggen het u vooraf, ook als adverteren voor u geen zin heeft." },
        { q: "Wanneer komen er aanvragen?", a: "Dat is bij elk bedrijf anders, dus we beloven geen aantal. We laten u de echte cijfers zien." },
        { q: "Kan ik stoppen?", a: "Ja, er is geen langlopend contract. De advertentieaccounts zijn van u en blijven van u." },
      ],
    },
  },
  shop: {
    bg: {
      slug: "onlain-magazin", metaTitle: "Изработка на онлайн магазин | Rafetov.com",
      metaDescription: "Онлайн магазин с плащане с карта, наложен платеж и доставка с вашия куриер. Сами сменяте цени, продукти и снимки.",
      title: "Онлайн магазин", intro: "Клиентът избира, плаща и получава. Вие виждате поръчката и я изпращате.",
      priceLine: "Цената казваме след кратък разговор за продуктите ви.",
      includes: ["Лесна поръчка от телефон", "Плащане с карта и наложен платеж", "Плащане на вноски, ако искате", "Доставка с куриера, с който работите", "Сами сменяте цени, продукти и снимки", "Реклама за продуктите ви"],
      faq: [
        { q: "Колко време отнема?", a: "Обикновено 2–4 седмици според броя продукти. Точния срок пишем в офертата." },
        { q: "Колко продукта мога да кача?", a: "Колкото искате. Съветваме да започнете с тези, които най-много се търсят." },
        { q: "Трудно ли се управлява?", a: "Не. Показваме ви как да добавяте продукти и да сменяте цени, от телефон или компютър." },
      ],
    },
    en: {
      slug: "online-store", metaTitle: "Online store development | Rafetov.com",
      metaDescription: "An online store with card payments, cash on delivery and delivery by your courier. Change prices, products and photos yourself.",
      title: "Online store", intro: "Customers choose, pay and receive. You see the order and send it.",
      priceLine: "We give you a price after a short talk about your products.",
      includes: ["Easy ordering from a phone", "Card payments and cash on delivery", "Instalments, if you want them", "Delivery by the courier you work with", "Change prices, products and photos yourself", "Ads for your products"],
      faq: [
        { q: "How long does it take?", a: "Usually 2–4 weeks, depending on the number of products. The exact deadline is in the offer." },
        { q: "How many products can I add?", a: "As many as you like. We suggest starting with the ones people ask for most." },
        { q: "Is it hard to manage?", a: "No. We show you how to add products and change prices from a phone or a computer." },
      ],
    },
    de: {
      slug: "onlineshop", metaTitle: "Onlineshop erstellen lassen | Rafetov.com",
      metaDescription: "Ein Onlineshop mit Kartenzahlung, Nachnahme und Lieferung mit Ihrem Versanddienst. Preise, Produkte und Fotos ändern Sie selbst.",
      title: "Onlineshop", intro: "Der Kunde wählt aus, zahlt und bekommt die Ware. Sie sehen die Bestellung und versenden sie.",
      priceLine: "Den Preis nennen wir nach einem kurzen Gespräch über Ihre Produkte.",
      includes: ["Einfach bestellen am Handy", "Kartenzahlung und Nachnahme", "Ratenzahlung auf Wunsch", "Lieferung mit Ihrem Versanddienst", "Preise, Produkte und Fotos ändern Sie selbst", "Werbung für Ihre Produkte"],
      faq: [
        { q: "Wie lange dauert es?", a: "Meist 2–4 Wochen, je nach Anzahl der Produkte. Den genauen Termin finden Sie im Angebot." },
        { q: "Wie viele Produkte kann ich anlegen?", a: "So viele Sie möchten. Wir empfehlen, mit den gefragtesten anzufangen." },
        { q: "Ist die Pflege schwierig?", a: "Nein. Wir zeigen Ihnen, wie Sie Produkte anlegen und Preise ändern, am Handy oder am Computer." },
      ],
    },
    nl: {
      slug: "webshop-laten-maken", metaTitle: "Webshop laten maken | Rafetov.com",
      metaDescription: "Een webshop met kaartbetaling en levering via uw bezorgdienst. Prijzen, producten en foto’s wijzigt u zelf.",
      title: "Webshop", intro: "De klant kiest, betaalt en ontvangt. U ziet de bestelling en verstuurt die.",
      priceLine: "De prijs geven we na een kort gesprek over uw producten.",
      includes: ["Eenvoudig bestellen op de telefoon", "Betalen met kaart of bij levering", "Betalen in termijnen, als u dat wilt", "Levering met uw bezorgdienst", "Prijzen, producten en foto’s wijzigt u zelf", "Advertenties voor uw producten"],
      faq: [
        { q: "Hoe lang duurt het?", a: "Meestal 2–4 weken, afhankelijk van het aantal producten. De exacte planning staat in de offerte." },
        { q: "Hoeveel producten kan ik toevoegen?", a: "Zoveel u wilt. We raden aan te beginnen met de producten waar het meest naar gevraagd wordt." },
        { q: "Is het beheer moeilijk?", a: "Nee. We laten zien hoe u producten toevoegt en prijzen wijzigt, op telefoon of computer." },
      ],
    },
  },
};
