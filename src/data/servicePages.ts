export type ServicePageSlug =
  | 'webdesign-koeln'
  | 'shopify-onlineshop'
  | 'google-meta-ads-koeln'
  | 'foto-video-nrw'
  | 'social-media-strategie-nrw';

export const SERVICE_ROUTE_MAP: Record<string, string> = {
  landingpage: '/leistungen/webdesign-koeln/',
  shopify: '/leistungen/shopify-onlineshop/',
  'meta-ads': '/leistungen/google-meta-ads-koeln/',
  'photo-video': '/leistungen/foto-video-nrw/',
  'social-audit': '/leistungen/social-media-strategie-nrw/',
};

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServicePageLocaleContent {
  eyebrow: string;
  h1: string;
  lead: string;
  priceLabel: string;
  priceValue: string;
  priceNote: string;
  timelineLabel: string;
  timelineValue: string;
  prefillService: string;
  prefillBudget: string;
  prefillTotal: number;
  ctaLabel: string;
  deliverablesTitle: string;
  deliverables: string[];
  highlightsTitle: string;
  highlights: { title: string; desc: string }[];
  idealForTitle: string;
  idealFor: string[];
  regionNote: string;
  proofSection?: {
    title: string;
    description: string;
    links: { label: string; href: string; external?: boolean; rel?: string; meta: string }[];
  };
  faqTitle: string;
  faqs: ServiceFaqItem[];
}

export interface ServicePageConfig {
  slug: ServicePageSlug;
  routePath: string;
  cardTitle: { de: string; en: string };
  cardSummary: { de: string; en: string };
  cardPrice: { de: string; en: string };
  cardTimeline: { de: string; en: string };
  content: {
    de: ServicePageLocaleContent;
    en: ServicePageLocaleContent;
  };
}

export const SERVICE_PAGES: Record<ServicePageSlug, ServicePageConfig> = {
  'webdesign-koeln': {
    slug: 'webdesign-koeln',
    routePath: '/leistungen/webdesign-koeln/',
    cardTitle: {
      de: 'Webdesign Köln & NRW',
      en: 'Web Design Cologne & NRW',
    },
    cardSummary: {
      de: 'Mobile-first Websites & Landingpages für Handwerker, Kfz-Betriebe, Praxen & Studios mit 1-Klick WhatsApp-Anfrage.',
      en: 'Mobile-first websites & landing pages for trades, auto shops, clinics & studios with 1-click WhatsApp inquiries.',
    },
    cardPrice: { de: '500 € Festpreis', en: '€500 Fixed Price' },
    cardTimeline: { de: '5–7 Werktage', en: '5–7 business days' },
    content: {
      de: {
        eyebrow: 'WEBDESIGN KÖLN & NRW',
        h1: 'Websites & Landingpages ab 500 € – gemacht für echte Anfragen.',
        lead: 'Schnelle, mobile-optimierte Websites für Handwerker, Kfz-Werkstätten, Beauty-Studios, Praxen und lokale Dienstleister in Köln, Bergisch Gladbach, Düsseldorf und ganz NRW. Ohne Abo-Zwang, mit klarem Festpreis gemäß § 19 UStG.',
        priceLabel: 'Festpreis (§ 19 UStG)',
        priceValue: '500 €',
        priceNote: 'Einmalig, keine Umsatzsteuer, kein Pflicht-Abo.',
        timelineLabel: 'Umsetzungszeit',
        timelineValue: '5–7 Werktage',
        prefillService: 'Web-Start Landingpage (500 €)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 500,
        ctaLabel: 'Website zum Festpreis anfragen',
        deliverablesTitle: 'Was im Web-Start Paket enthalten ist',
        deliverables: [
          'Individuelles Mobile-First Design – optimiert für Smartphones',
          'Klare deutsche Texte, abgestimmt auf Ihre lokalen Kunden',
          '1-Klick WhatsApp-Anfrage-Button & direktes Kontaktformular',
          'Google Maps & Unternehmensprofil-Einrichtung (Local SEO Basis)',
          'Technische Einbindung von Impressum & Datenschutz (DSGVO)',
          'Volle Kontrolle: Domain & Hosting direkt auf Ihrem eigenen Konto',
        ],
        highlightsTitle: 'Warum lokale Betriebe uns beauftragen',
        highlights: [
          {
            title: 'Klarer Kontaktweg',
            desc: 'Besucher finden Telefon, WhatsApp und Angebotsformular sofort ohne langes Suchen.',
          },
          {
            title: 'Saubere Technik',
            desc: 'Schlanker Code, starke mobile Lesbarkeit und saubere SEO-Struktur für Google.',
          },
          {
            title: 'Direkter Ansprechpartner',
            desc: 'Kein Callcenter – Sie sprechen direkt mit uns in Köln per Telefon oder WhatsApp.',
          },
        ],
        idealForTitle: 'Ideal geeignet für',
        idealFor: [
          'Handwerker & Innenausbau',
          'Kfz-Werkstätten & Aufbereitung',
          'Beauty-Studios, Kosmetik & Tattoo',
          'Praxen, Coaches & lokale Dienstleister',
        ],
        regionNote: 'Vor-Ort-Termine möglich in Köln, Bergisch Gladbach, Düsseldorf, Duisburg, Essen, Oberhausen & Dortmund.',
        proofSection: {
          title: 'Ausgewählte Website-Projekte',
          description: 'Schauen Sie sich reale Webauftritte aus Köln, Bergisch Gladbach und NRW in unserer Projektübersicht an.',
          links: [
            {
              label: 'Alle Projekte & Case Studies ansehen',
              href: '/projekte/',
              meta: 'Portfolio auf agency.milkyboss.de',
            },
          ],
        },
        faqTitle: 'Häufige Fragen zum Webdesign in Köln',
        faqs: [
          {
            q: 'Was kostet eine Website im Web-Start Paket?',
            a: 'Das Web-Start Paket kostet einmalig 500 € als Endpreis gemäß § 19 UStG (keine Umsatzsteuer, kein Agentur-Abo). Laufende Kosten für Domain & Hosting (ca. 5–10 €/Monat) zahlen Sie direkt an Ihren eigenen Anbieter.',
          },
          {
            q: 'Wie schnell ist meine neue Website online?',
            a: 'Nach unserem kurzen Erstgespräch und Erhalt Ihrer Inhalte (Logo, Leistungen, ggf. Fotos) ist Ihre Website in der Regel innerhalb von 5–7 Werktagen live.',
          },
          {
            q: 'Gehört mir die Website nach der Fertigstellung?',
            a: 'Ja, zu 100 %. Domain, Hosting und alle Zugänge laufen direkt auf Ihren Namen. Sie bleiben jederzeit unabhängig.',
          },
        ],
      },
      en: {
        eyebrow: 'WEB DESIGN COLOGNE & NRW',
        h1: 'Websites & Landing Pages from €500 – built for real inquiries.',
        lead: 'Fast, mobile-first websites for trades, auto workshops, beauty studios, clinics, and local service businesses in Cologne, Bergisch Gladbach, Düsseldorf, and NRW. Transparent fixed price under § 19 UStG, no mandatory retainer.',
        priceLabel: 'Fixed Price (§ 19 UStG)',
        priceValue: '€500',
        priceNote: 'One-time fee, VAT-exempt, no forced subscription.',
        timelineLabel: 'Delivery Time',
        timelineValue: '5–7 business days',
        prefillService: 'Web-Start Landing Page (€500)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 500,
        ctaLabel: 'Request fixed-price website',
        deliverablesTitle: 'Included in the Web-Start Package',
        deliverables: [
          'Custom mobile-first design optimized for smartphones',
          'Clear German/English copy tailored to local customers',
          '1-click WhatsApp inquiry button & direct contact form',
          'Google Maps & Business Profile setup (Local SEO foundation)',
          'Technical integration of Imprint & Privacy Policy (GDPR)',
          '100% ownership: domain & hosting registered in your name',
        ],
        highlightsTitle: 'Why local businesses choose us',
        highlights: [
          {
            title: 'Frictionless contact',
            desc: 'Visitors reach phone, WhatsApp, and your quote form immediately without hunting around.',
          },
          {
            title: 'Clean engineering',
            desc: 'Lightweight code, sharp mobile readability, and solid search-engine structure.',
          },
          {
            title: 'Direct contact in Cologne',
            desc: 'No call center—speak directly with our team by phone or WhatsApp.',
          },
        ],
        idealForTitle: 'Best suited for',
        idealFor: [
          'Trades & Interior Renovation',
          'Auto Workshops & Detailing',
          'Beauty, PMU & Tattoo Studios',
          'Clinics, Coaches & Local Services',
        ],
        regionNote: 'On-site consultations available in Cologne, Bergisch Gladbach, Düsseldorf, Duisburg, Essen, Oberhausen & Dortmund.',
        proofSection: {
          title: 'Selected website projects',
          description: 'Explore live web projects built for businesses across Cologne, Bergisch Gladbach, and NRW.',
          links: [
            {
              label: 'Browse all projects & case studies',
              href: '/projekte/',
              meta: 'Portfolio on agency.milkyboss.de',
            },
          ],
        },
        faqTitle: 'Frequently asked questions',
        faqs: [
          {
            q: 'How much does a Web-Start website cost?',
            a: 'The Web-Start package is a €500 one-time final price under § 19 UStG (no VAT added, no agency retainer). Ongoing domain/hosting fees (~€5–10/month) are billed directly by your own provider.',
          },
          {
            q: 'How quickly will my website go live?',
            a: 'After our discovery call and receiving your details (logo, services, photos), your site usually goes live within 5–7 business days.',
          },
          {
            q: 'Do I own the website after launch?',
            a: 'Yes, 100%. Domain, hosting, and all accounts are set up directly in your name.',
          },
        ],
      },
    },
  },
  'shopify-onlineshop': {
    slug: 'shopify-onlineshop',
    routePath: '/leistungen/shopify-onlineshop/',
    cardTitle: {
      de: 'Shopify Onlineshop',
      en: 'Shopify Online Store',
    },
    cardSummary: {
      de: 'Verkaufsfertige Shopify Stores ab 950 € inkl. PayPal/Klarna/Stripe, DE-Setup und Google Merchant Feed-Sync.',
      en: 'Launch-ready Shopify stores from €950 including PayPal/Klarna/Stripe, DE setup & Google Merchant feed sync.',
    },
    cardPrice: { de: 'ab 950 € Festpreis', en: 'from €950 Fixed' },
    cardTimeline: { de: '7–12 Werktage', en: '7–12 business days' },
    content: {
      de: {
        eyebrow: 'SHOPIFY ONLINESHOP · E-COMMERCE',
        h1: 'Shopify Onlineshop erstellen lassen – ab 950 € startklar.',
        lead: 'Wir bauen Ihren verkaufsfertigen Shopify-Store für Marken, Händler und lokale Geschäfte in Köln, NRW und ganz Deutschland. Inklusive Zahlungsanbietern, Versandregeln, technischem DE-Setup und Google Merchant Center Feed-Sync.',
        priceLabel: 'Festpreis (§ 19 UStG)',
        priceValue: 'ab 950 €',
        priceNote: 'Einmalig ohne Umsatzsteuer. Shopify-Abo direkt auf Ihrem Konto.',
        timelineLabel: 'Umsetzungszeit',
        timelineValue: '7–12 Werktage',
        prefillService: 'Shopify Onlineshop Setup (ab 950 €)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 950,
        ctaLabel: 'Shopify Onlineshop anfragen',
        deliverablesTitle: 'Leistungsumfang Shopify Onlineshop Setup',
        deliverables: [
          'Komplette Einrichtung inkl. bis zu 15 Produkten & Kategorien',
          'Integration von PayPal, Klarna, Stripe & Versandregeln (DE/EU)',
          'Technisches Deutschland-Setup (Einbindung von AGB, Widerruf, Impressum & DSGVO)',
          'Automatisierter XML/CSV Produktfeed-Sync für Google Merchant Center',
          'Instagram Shopping & Meta Pixel / Conversion-Tracking Vorbereitung',
          'Mobile-First Storefront & übersichtlicher Checkout für Smartphone-Käufer',
        ],
        highlightsTitle: 'Technisch sauber für Deutschland & Europa',
        highlights: [
          {
            title: '100 % Feed-Synchronisation',
            desc: 'Sauber strukturierte Produktdaten für Google Shopping, Instagram & Katalog-Kampagnen.',
          },
          {
            title: 'Reibungsloser Checkout',
            desc: 'Beliebte deutsche Zahlungsmethoden wie PayPal, Klarna und Kreditkarte direkt startklar.',
          },
          {
            title: 'Eigenes Shopify-Konto',
            desc: 'Sie behalten jederzeit volle Eigentums- und Administrationsrechte an Store und Kundendaten.',
          },
        ],
        idealForTitle: 'Ideal geeignet für',
        idealFor: [
          'D2C-Marken & Produkt-Gründer',
          'Beauty- & Kosmetik-Studios mit Produktverkauf',
          'Lokale Einzelhändler mit Versand-Ausbau',
          'Nischen-Shops mit Google Shopping Fokus',
        ],
        regionNote: 'Hinweis: Wir übernehmen die technische Einbindung Ihrer Rechtstexte (keine Rechtsberatung). Shopify-Tarif (ab ca. 27–36 €/Monat) läuft direkt über Ihr eigenes Konto.',
        proofSection: {
          title: 'Eigenes Shopify-Projekt in der Praxis',
          description: 'Unsere eigene Marke Milky Boss läuft live auf Shopify mit strukturiertem XML/CSV Feed-Sync und mobile-first Checkout.',
          links: [
            {
              label: 'milkyboss.de live ansehen',
              href: 'https://milkyboss.de/',
              external: true,
              rel: 'noopener noreferrer',
              meta: 'Eigenes Projekt · Live Shopify Store',
            },
            {
              label: 'Weitere Projekte ansehen',
              href: '/projekte/',
              meta: 'Portfolio auf agency.milkyboss.de',
            },
          ],
        },
        faqTitle: 'Häufige Fragen zum Shopify Onlineshop',
        faqs: [
          {
            q: 'Was kostet ein Shopify Onlineshop Setup?',
            a: 'Das Setup startet ab 950 € als transparenter Festpreis gemäß § 19 UStG (keine Umsatzsteuer). Darin enthalten sind bis zu 15 Produkte, Zahlungs- & Versandregeln, technisches DE-Setup sowie Google Merchant Center Feed-Sync.',
          },
          {
            q: 'Wie lange dauert die Erstellung des Shops?',
            a: 'In der Regel ist Ihr Onlineshop innerhalb von 7–12 Werktagen startklar – inklusive Testbestellung und Einweisung in die tägliche Verwaltung.',
          },
          {
            q: 'Welche laufenden Kosten entstehen direkt bei Shopify?',
            a: 'Sie schließen Ihr Shopify-Abo (derzeit ab ca. 27–36 €/Monat) sowie ggf. Domainkosten direkt auf Ihren eigenen Namen ab. Es gibt keinen Abo-Zwang bei unserer Agentur.',
          },
        ],
      },
      en: {
        eyebrow: 'SHOPIFY ONLINE STORE · E-COMMERCE',
        h1: 'Launch your Shopify online store – ready from €950.',
        lead: 'We build launch-ready Shopify stores for brands, merchants, and local retailers across Cologne, NRW, and Germany—including payment providers, shipping rules, technical DE setup, and Google Merchant Center feed sync.',
        priceLabel: 'Fixed Price (§ 19 UStG)',
        priceValue: 'from €950',
        priceNote: 'One-time fee, VAT-exempt. Shopify subscription directly on your account.',
        timelineLabel: 'Delivery Time',
        timelineValue: '7–12 business days',
        prefillService: 'Shopify Online Store Setup (from €950)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 950,
        ctaLabel: 'Request Shopify store setup',
        deliverablesTitle: 'Included in Shopify Store Setup',
        deliverables: [
          'Full setup including up to 15 products & collections',
          'Integration of PayPal, Klarna, Stripe & shipping rules (DE/EU)',
          'Technical Germany setup (embedding T&Cs, withdrawal policy, Imprint & GDPR)',
          'Automated XML/CSV product feed sync for Google Merchant Center',
          'Instagram Shopping & Meta Pixel / conversion tracking preparation',
          'Mobile-first storefront & streamlined checkout',
        ],
        highlightsTitle: 'Built for the German & EU market',
        highlights: [
          {
            title: 'Automated feed sync',
            desc: 'Cleanly structured product feeds for Google Shopping and catalog ads.',
          },
          {
            title: 'Local payment trust',
            desc: 'PayPal, Klarna, and card payments ready for German buyers from day one.',
          },
          {
            title: '100% account ownership',
            desc: 'Your store, domain, and customer data stay completely in your hands.',
          },
        ],
        idealForTitle: 'Best suited for',
        idealFor: [
          'D2C Brands & Product Founders',
          'Beauty & Skincare Studios selling products',
          'Local Retailers expanding online',
          'Niche Shops focused on Google Shopping',
        ],
        regionNote: 'Note: We handle technical integration of your legal texts (no legal advice). Shopify plan fees (~€27–36/month) are paid directly to Shopify on your account.',
        proofSection: {
          title: 'In-house Shopify store in production',
          description: 'Our own brand Milky Boss runs live on Shopify with XML/CSV feed sync and mobile-first checkout.',
          links: [
            {
              label: 'Visit milkyboss.de live',
              href: 'https://milkyboss.de/',
              external: true,
              rel: 'noopener noreferrer',
              meta: 'Own Project · Live Shopify Store',
            },
            {
              label: 'Browse all projects',
              href: '/projekte/',
              meta: 'Portfolio on agency.milkyboss.de',
            },
          ],
        },
        faqTitle: 'Frequently asked questions',
        faqs: [
          {
            q: 'How much does a Shopify store setup cost?',
            a: 'Setup starts from €950 fixed price under § 19 UStG (no VAT added), covering up to 15 products, payment/shipping setup, technical DE setup, and Google Merchant feed sync.',
          },
          {
            q: 'How long does launch take?',
            a: 'Most Shopify stores launch within 7–12 business days including test checkout and a short handover walkthrough.',
          },
          {
            q: 'Are there ongoing agency fees?',
            a: 'No mandatory retainer. Your Shopify subscription (~€27–36/month) and domain remain directly on your own accounts.',
          },
        ],
      },
    },
  },
  'google-meta-ads-koeln': {
    slug: 'google-meta-ads-koeln',
    routePath: '/leistungen/google-meta-ads-koeln/',
    cardTitle: {
      de: 'Google & Meta Ads Köln',
      en: 'Google & Meta Ads Cologne',
    },
    cardSummary: {
      de: 'Kombi-Paket Website + Google Ads Start (750 €) inkl. Conversion-Tracking, 15 Keywords & regionalem Umkreis-Targeting.',
      en: 'Website + Google Ads Start bundle (€750) including conversion tracking, 15 keywords & local radius targeting.',
    },
    cardPrice: { de: '750 € Kombi-Paket', en: '€750 Bundle' },
    cardTimeline: { de: '7–10 Werktage', en: '7–10 business days' },
    content: {
      de: {
        eyebrow: 'GOOGLE ADS & META ADS LOKAL · NRW',
        h1: 'Lokale Google Ads & Meta Ads für planbare Kundenanfragen.',
        lead: 'Das Kombi-Paket „Website + Google Ads Start“ (750 €) verbindet eine mobile-first Website mit einer sauber aufgesetzten lokalen Kampagne. Optional begleiten wir Ihre Kampagnen laufend ab 250 €/Monat.',
        priceLabel: 'Kombi-Paket (§ 19 UStG)',
        priceValue: '750 €',
        priceNote: 'Optional: laufende Betreuung +250 €/Monat (jederzeit kündbar).',
        timelineLabel: 'Umsetzungszeit',
        timelineValue: '7–10 Werktage',
        prefillService: 'Website + Google Ads Start (750 €)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 750,
        ctaLabel: 'Google & Meta Ads anfragen',
        deliverablesTitle: 'Was im Kombi-Paket (750 €) enthalten ist',
        deliverables: [
          'Komplette Web-Start Landingpage (mobil optimiert, DSGVO & WhatsApp)',
          'Konto-Setup von Google Ads & Google Analytics auf Ihrem eigenen Namen',
          'Sauberes Conversion-Tracking (Formular-Anfragen, Anrufe & WhatsApp-Klicks)',
          'Recherche von bis zu 15 kaufstarken lokalen Keywords & Ausschlussbegriffen',
          'Anzeigenerstellung für bis zu 5 Kernleistungen',
          'Regionales Umkreis-Targeting rund um Ihren Standort in Köln & NRW',
        ],
        highlightsTitle: 'Kein Blindflug mit Ihrem Werbebudget',
        highlights: [
          {
            title: 'Messbare Anfragen',
            desc: 'Sie sehen klar, welche Kampagne Anrufe, Formulare oder WhatsApp-Nachrichten auslöst.',
          },
          {
            title: 'Volles Konto-Eigentum',
            desc: 'Google Ads und Meta Business Manager laufen direkt auf Ihrem eigenen Konto.',
          },
          {
            title: 'Ohne Knebelvertrag',
            desc: 'Optionales monatliches Management (+250 €/Monat) ist jederzeit flexibel pausierbar.',
          },
        ],
        idealForTitle: 'Optimal für lokale Branchen',
        idealFor: [
          'Handwerksbetriebe & Notdienste',
          'Kfz-Service, Folierung & Aufbereitung',
          'Beauty-, PMU- & Tattoo-Studios',
          'Cafés, Events & lokale Dienstleister',
        ],
        regionNote: 'Hinweis: Ihr direktes Google- oder Meta-Werbebudget zahlen Sie selbst an Google bzw. Meta – transparent ohne Agentur-Aufschlag.',
        proofSection: {
          title: 'Verifizierte Meta Ads Case Studies',
          description: 'Einblicke in echte lokale Kampagnen aus Köln und Bergisch Gladbach finden Sie in unseren Case Studies.',
          links: [
            {
              label: 'Case Studies auf /projekte/ öffnen',
              href: '/projekte/',
              meta: 'Anastasiia PMU Art & Café Kundera',
            },
          ],
        },
        faqTitle: 'Häufige Fragen zu Google & Meta Ads',
        faqs: [
          {
            q: 'Ist das Werbebudget in den 750 € enthalten?',
            a: 'Nein. Die 750 € decken die komplette Website sowie die technische Einrichtung der Google-Ads-Kampagne ab. Ihr laufendes Klickbudget legen Sie selbst fest und zahlen es direkt an Google oder Meta.',
          },
          {
            q: 'Muss ich eine monatliche Betreuung buchen?',
            a: 'Nein. Auf Wunsch übernehmen wir die laufende Optimierung für 250 €/Monat – Sie können aber ebenso gut eigenständig weitersteuern.',
          },
          {
            q: 'Welchen Umkreis können wir bewerben?',
            a: 'Vom 2–4 km Radius rund um Ihren Laden (ideal für Gastronomie & Studios) bis hin zu ganz Köln, Düsseldorf oder NRW.',
          },
        ],
      },
      en: {
        eyebrow: 'LOCAL GOOGLE & META ADS · NRW',
        h1: 'Local Google Ads & Meta Ads for predictable inquiries.',
        lead: 'Our “Website + Google Ads Start” bundle (€750) combines a mobile-first website with a properly structured local campaign. Optional ongoing management is available for €250/month.',
        priceLabel: 'Bundle Price (§ 19 UStG)',
        priceValue: '€750',
        priceNote: 'Optional ongoing management: +€250/month (cancel anytime).',
        timelineLabel: 'Delivery Time',
        timelineValue: '7–10 business days',
        prefillService: 'Website + Google Ads Start (€750)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 750,
        ctaLabel: 'Request Ads setup',
        deliverablesTitle: 'Included in the €750 Bundle',
        deliverables: [
          'Complete mobile-first Web-Start landing page (GDPR & WhatsApp)',
          'Google Ads & Analytics account setup under your own ownership',
          'Clean conversion tracking (form leads, calls & WhatsApp clicks)',
          'Up to 15 high-intent local keywords plus negative keywords',
          'Ad copy covering up to 5 core services',
          'Local radius targeting around Cologne & NRW',
        ],
        highlightsTitle: 'Clear tracking, zero guesswork',
        highlights: [
          {
            title: 'Measurable leads',
            desc: 'Track which keywords and ads generate real calls, forms, and WhatsApp messages.',
          },
          {
            title: 'Direct account control',
            desc: 'Google Ads and Meta Business Manager always stay in your name.',
          },
          {
            title: 'Flexible management',
            desc: 'Optional optimization (+€250/month) with no lock-in contracts.',
          },
        ],
        idealForTitle: 'Great fit for local businesses',
        idealFor: [
          'Trades & Repair Services',
          'Auto Service & Detailing',
          'Beauty, PMU & Tattoo Studios',
          'Cafés, Events & Local Venues',
        ],
        regionNote: 'Note: Your ad spend is paid directly to Google or Meta with zero agency markup.',
        proofSection: {
          title: 'Verified local Meta Ads case studies',
          description: 'See documented local campaigns from Cologne and Bergisch Gladbach in our portfolio.',
          links: [
            {
              label: 'Open case studies on /projekte/',
              href: '/projekte/',
              meta: 'Anastasiia PMU Art & Café Kundera',
            },
          ],
        },
        faqTitle: 'Frequently asked questions',
        faqs: [
          {
            q: 'Is ad spend included in the €750 price?',
            a: 'No. €750 covers the website plus full Google Ads setup and tracking. You set and pay your ad budget directly to Google or Meta.',
          },
          {
            q: 'Is monthly management mandatory?',
            a: 'No. Ongoing optimization (+€250/month) is completely optional and can be paused anytime.',
          },
          {
            q: 'What radius can we target?',
            a: 'Anything from a 2–4 km neighborhood radius to all of Cologne, Düsseldorf, or NRW.',
          },
        ],
      },
    },
  },
  'foto-video-nrw': {
    slug: 'foto-video-nrw',
    routePath: '/leistungen/foto-video-nrw/',
    cardTitle: {
      de: 'Foto & Video vor Ort (NRW)',
      en: 'On-Site Photo & Video (NRW)',
    },
    cardSummary: {
      de: '1,5–2 Std. Shooting in Ihrem Betrieb inkl. 15–20 Fotos & 2–3 Reels – 350 € einmalig in Köln, Düsseldorf & Ruhrgebiet.',
      en: '1.5–2 hr shoot at your business with 15–20 photos & 2–3 Reels – €350 one-time across NRW.',
    },
    cardPrice: { de: '350 € einmalig', en: '€350 one-time' },
    cardTimeline: { de: '1,5–2 Std. vor Ort', en: '1.5–2 hrs on site' },
    content: {
      de: {
        eyebrow: 'VOR-ORT FOTO- & VIDEOPRODUKTION NRW',
        h1: 'Authentische Fotos & Reels direkt in Ihrem Betrieb – 350 €.',
        lead: 'Echte Einblicke statt austauschbarer Stockfotos. Wir kommen 1,5–2 Stunden direkt zu Ihnen nach Köln, Düsseldorf, Duisburg, Essen, Oberhausen oder Dortmund und produzieren 15–20 bearbeitete Fotos sowie 2–3 geschnittene Reels.',
        priceLabel: 'Festpreis (§ 19 UStG)',
        priceValue: '350 €',
        priceNote: 'Einmalig für Website, Google Maps, Instagram & Werbeanzeigen.',
        timelineLabel: 'Drehzeit vor Ort',
        timelineValue: '1,5–2 Stunden',
        prefillService: 'Vor-Ort Foto- & Videoproduktion NRW (350 €)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 350,
        ctaLabel: 'Shooting-Termin anfragen',
        deliverablesTitle: 'Was im Shooting-Paket (350 €) enthalten ist',
        deliverables: [
          '1,5–2 Stunden Dreh- & Fotoshooting direkt bei Ihnen im Betrieb',
          '15–20 professionell bearbeitete Fotos für Website & Google Maps',
          '2–3 fertig geschnittene Kurzvideos / Reels (9:16 für Instagram & TikTok)',
          'Persönliche Anleitung vor der Kamera – kein Model-Auftritt nötig',
          'Aufbereitet für schnelle Website-Ladezeiten & Social Media',
          'Freie gewerbliche Nutzung auf Ihren eigenen Kanälen',
        ],
        highlightsTitle: 'Echte Bilder bauen sofort Vertrauen auf',
        highlights: [
          {
            title: 'Einsatzgebiet ganz NRW',
            desc: 'Regelmäßige Anfahrt in Köln, Düsseldorf, Duisburg, Essen, Oberhausen & Dortmund.',
          },
          {
            title: 'Direkt kombinierbar',
            desc: 'Optimal als Zusatzmodul zur neuen Website (500 €) oder zum Shopify-Shop (ab 950 €).',
          },
          {
            title: 'Kurze Produktionszeit',
            desc: 'Unkomplizierte Terminabsprache und schnelle Auslieferung der finalen Dateien.',
          },
        ],
        idealForTitle: 'Einsatzgebiete in NRW',
        idealFor: [
          'Köln & Bergisch Gladbach',
          'Düsseldorf & Neuss',
          'Duisburg, Essen & Oberhausen',
          'Dortmund & Umgebung',
        ],
        regionNote: 'Anfahrt im Raum Köln/NRW nach kurzer Abstimmung der genauen Adresse inklusive bzw. transparent vorab bestätigt.',
        faqTitle: 'Häufige Fragen zum Shooting vor Ort',
        faqs: [
          {
            q: 'Müssen wir selbst wissen, was wir vor der Kamera sagen?',
            a: 'Nein. Wir planen gemeinsam die wichtigsten Motive und geben Ihnen vor Ort klare, kurze Regieanweisungen, damit alles natürlich wirkt.',
          },
          {
            q: 'Wofür darf ich die Fotos und Videos nutzen?',
            a: 'Für Ihre Website, Google Unternehmensprofil, Instagram, Facebook, TikTok sowie bezahlte Werbeanzeigen – ohne laufende Lizenzgebühren.',
          },
          {
            q: 'Kann ich das Shooting auch ohne Website buchen?',
            a: 'Ja, das Paket (350 €) ist sowohl eigenständig als auch kombiniert mit einer Website oder einem Shopify-Shop buchbar.',
          },
        ],
      },
      en: {
        eyebrow: 'ON-SITE PHOTO & VIDEO PRODUCTION NRW',
        h1: 'Authentic photos & Reels shot at your business – €350.',
        lead: 'Real visuals beat generic stock photos. We spend 1.5–2 hours on site in Cologne, Düsseldorf, Duisburg, Essen, Oberhausen, or Dortmund producing 15–20 edited photos and 2–3 edited Reels.',
        priceLabel: 'Fixed Price (§ 19 UStG)',
        priceValue: '€350',
        priceNote: 'One-time fee for website, Google Maps, Instagram & ads.',
        timelineLabel: 'On-Site Shoot',
        timelineValue: '1.5–2 hours',
        prefillService: 'On-Site Photo & Video Production NRW (€350)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 350,
        ctaLabel: 'Book an on-site shoot',
        deliverablesTitle: 'Included in the €350 Shoot Package',
        deliverables: [
          '1.5–2 hours on-site photo & video shoot at your location',
          '15–20 professionally edited photos for web & Google Maps',
          '2–3 edited vertical Reels (9:16 for Instagram & TikTok)',
          'Relaxed on-camera guidance—no modeling experience required',
          'Optimized exports for fast web loading & social platforms',
          'Full commercial usage rights across your own channels',
        ],
        highlightsTitle: 'Real imagery builds instant trust',
        highlights: [
          {
            title: 'Coverage across NRW',
            desc: 'Available in Cologne, Düsseldorf, Duisburg, Essen, Oberhausen & Dortmund.',
          },
          {
            title: 'Pairs with web projects',
            desc: 'Easy add-on to any website (€500) or Shopify store (from €950).',
          },
          {
            title: 'Fast turnaround',
            desc: 'Simple scheduling and quick delivery of final web-ready files.',
          },
        ],
        idealForTitle: 'Service area in NRW',
        idealFor: [
          'Cologne & Bergisch Gladbach',
          'Düsseldorf & Neuss',
          'Duisburg, Essen & Oberhausen',
          'Dortmund & surrounding cities',
        ],
        regionNote: 'Travel within Cologne/NRW confirmed transparently up front based on your exact address.',
        faqTitle: 'Frequently asked questions',
        faqs: [
          {
            q: 'Do we need to prepare scripts in advance?',
            a: 'No—we help map out key shots beforehand and guide you step by step on site so everything looks natural.',
          },
          {
            q: 'Where can we use the delivered photos and videos?',
            a: 'On your website, Google Business Profile, Instagram, Facebook, TikTok, and paid ads with no recurring licensing fees.',
          },
          {
            q: 'Can we book a shoot without ordering a website?',
            a: 'Yes, the €350 package is available both standalone and bundled with web or Shopify work.',
          },
        ],
      },
    },
  },
  'social-media-strategie-nrw': {
    slug: 'social-media-strategie-nrw',
    routePath: '/leistungen/social-media-strategie-nrw/',
    cardTitle: {
      de: 'Social Media Strategie & Content-Plan',
      en: 'Social Media Strategy & 30-Day Plan',
    },
    cardSummary: {
      de: 'Kanal-Audit, Wettbewerbsanalyse, USP-Schärfung & 30-Tage Content-Plan inkl. Video-Skripten für 450 € einmalig.',
      en: 'Channel audit, competitor review, USP positioning & 30-day content plan with video scripts for €450.',
    },
    cardPrice: { de: '450 € einmalig', en: '€450 one-time' },
    cardTimeline: { de: '30-Tage Fahrplan', en: '30-day roadmap' },
    content: {
      de: {
        eyebrow: 'SOCIAL MEDIA STRATEGIE & 30-TAGE-PLAN',
        h1: 'Klare Social Media Strategie statt planlos posten – 450 €.',
        lead: 'Wir analysieren Ihren Instagram- oder TikTok-Auftritt, untersuchen relevante Wettbewerber, schärfen Ihren USP und liefern einen konkreten 30-Tage Content-Plan inklusive fertiger Video-Skripte und Hooks.',
        priceLabel: 'Festpreis (§ 19 UStG)',
        priceValue: '450 €',
        priceNote: 'Einmaliges Strategie-Paket – kein laufendes Pflicht-Abo.',
        timelineLabel: 'Ergebnis',
        timelineValue: '30-Tage Content-Plan',
        prefillService: 'Social Media Strategie & 30-Tage Content-Plan (450 €)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 450,
        ctaLabel: 'Social Media Strategie anfragen',
        deliverablesTitle: 'Was im Strategie-Paket (450 €) enthalten ist',
        deliverables: [
          'Tiefgehendes Kanal-Audit (Bio, Highlights, Positionierung & Conversion-Wege)',
          'Lokale Wettbewerbsanalyse Ihrer direkten Konkurrenz in der Region',
          'Schärfung Ihres USP & Definition der kaufkräftigsten Zielgruppe',
          'Konkreter 30-Tage Content-Plan (Formate, Themen, Posting-Rhythmus)',
          'Ausformulierte Video-Skripte, Hooks & Handlungsaufforderungen (CTAs)',
          'Praxisnahe Empfehlungen für Reels, Story-Funnel & WhatsApp-Anfragen',
        ],
        highlightsTitle: 'Basierend auf echten Kunden-Analysen',
        highlights: [
          {
            title: 'Umsetzbar statt Theorie',
            desc: 'Sie erhalten klare Themen und Skripte, die Sie sofort selbst oder mit uns abdrehen können.',
          },
          {
            title: 'Fokus auf Anfragen',
            desc: 'Nicht bloß Likes – wir optimieren den Weg vom Profilbesuch zur direkten Terminbuchung.',
          },
          {
            title: 'Sauber kombinierbar',
            desc: 'Direkt erweiterbar mit unserem Vor-Ort Foto- & Videoshooting (350 €).',
          },
        ],
        idealForTitle: 'Ideal geeignet für',
        idealFor: [
          'Beauty-, Kosmetik- & PMU-Studios',
          'Gastronomie, Cafés & lokale Events',
          'Personenmarken & lokale Dienstleister',
          'Online-Shops mit Instagram-Fokus',
        ],
        regionNote: 'Die Strategie erstellen wir digital deutschlandweit – mit persönlichem Vor-Ort-Fokus für Köln, Bergisch Gladbach & ganz NRW.',
        proofSection: {
          title: '3 verifizierte SMM-Case Studies',
          description: 'Schauen Sie sich unsere dokumentierten Social-Media-Ergebnisse von Caramel Beauty Space, Café Kundera und Anastasiia PMU Art an.',
          links: [
            {
              label: 'Caramel Beauty Space · +27.000 Reels-Aufrufe',
              href: '/projekte/',
              meta: '1.929 Ø Aufrufe pro Reel',
            },
            {
              label: 'Café & Weinbar Kundera · 42,2× Reichweite',
              href: '/projekte/',
              meta: '95.136 & 236.738 erreichte Personen',
            },
            {
              label: 'Anastasiia PMU Art · +191 % Umsatz & 7,21 % CTR',
              href: '/projekte/',
              meta: 'Dokumentierte Meta-Ads & SMM Case Study',
            },
          ],
        },
        faqTitle: 'Häufige Fragen zur Social Media Strategie',
        faqs: [
          {
            q: 'Bekomme ich ein PDF-Strategiepapier oder nur ein Gespräch?',
            a: 'Sie erhalten ein strukturiertes Audit inklusive Wettbewerbsüberblick, 30-Tage-Content-Plan und fertigen Video-Skripten – plus eine persönliche Besprechung.',
          },
          {
            q: 'Muss ich danach ein laufendes SMM-Retainer buchen?',
            a: 'Nein. Das Strategie-Paket (450 €) steht für sich allein und befähigt Sie sofort zur eigenen Umsetzung.',
          },
          {
            q: 'Kann das Shooting vor Ort direkt dazu gebucht werden?',
            a: 'Ja, im Zusammenspiel mit dem Foto- & Videoshooting (350 €) setzen wir Ihren Content-Plan direkt vor Ort um.',
          },
        ],
      },
      en: {
        eyebrow: 'SOCIAL MEDIA STRATEGY & 30-DAY PLAN',
        h1: 'Clear social media strategy instead of random posting – €450.',
        lead: 'We audit your Instagram or TikTok profile, benchmark local competitors, sharpen your USP, and deliver an actionable 30-day content plan including ready-to-shoot video scripts and hooks.',
        priceLabel: 'Fixed Price (§ 19 UStG)',
        priceValue: '€450',
        priceNote: 'One-time strategy package—no mandatory retainer.',
        timelineLabel: 'Deliverable',
        timelineValue: '30-day content plan',
        prefillService: 'Social Media Strategy & 30-Day Content Plan (€450)',
        prefillBudget: '500 € – 1.500 €',
        prefillTotal: 450,
        ctaLabel: 'Request strategy package',
        deliverablesTitle: 'Included in the €450 Strategy Package',
        deliverables: [
          'In-depth channel audit (bio, highlights, positioning & conversion path)',
          'Local competitor analysis across your direct service area',
          'USP sharpening & target buyer definition',
          'Structured 30-day content plan (formats, topics, cadence)',
          'Ready-to-film video scripts, hooks & CTAs',
          'Practical Reels, Story-funnel & WhatsApp booking guidance',
        ],
        highlightsTitle: 'Grounded in real client audits',
        highlights: [
          {
            title: 'Actionable, not theory',
            desc: 'Clear topics and scripts you can film immediately on your own or with our crew.',
          },
          {
            title: 'Conversion-focused',
            desc: 'Designed to move profile visitors toward direct bookings—not vanity likes.',
          },
          {
            title: 'Pairs with production',
            desc: 'Combine directly with our on-site photo & video shoot (€350).',
          },
        ],
        idealForTitle: 'Best suited for',
        idealFor: [
          'Beauty, Cosmetics & PMU Studios',
          'Cafés, Hospitality & Local Events',
          'Founder-led Local Services',
          'E-Commerce Brands on Instagram',
        ],
        regionNote: 'Available remotely across Germany, with local on-site focus for Cologne, Bergisch Gladbach & NRW.',
        proofSection: {
          title: '3 verified SMM case studies',
          description: 'Review documented results for Caramel Beauty Space, Café Kundera, and Anastasiia PMU Art.',
          links: [
            {
              label: 'Caramel Beauty Space · +27,000 Reel views',
              href: '/projekte/',
              meta: '1,929 avg. views per Reel',
            },
            {
              label: 'Café & Weinbar Kundera · 42.2× reach',
              href: '/projekte/',
              meta: '95,136 & 236,738 reach',
            },
            {
              label: 'Anastasiia PMU Art · +191% revenue & 7.21% CTR',
              href: '/projekte/',
              meta: 'Documented Meta Ads & SMM case study',
            },
          ],
        },
        faqTitle: 'Frequently asked questions',
        faqs: [
          {
            q: 'Do I receive concrete scripts and a written plan?',
            a: 'Yes—you get the structured channel audit, competitor insights, 30-day content calendar, and film-ready scripts plus a walkthrough call.',
          },
          {
            q: 'Is a monthly SMM retainer required afterward?',
            a: 'No. The €450 package is standalone and built so you can execute immediately.',
          },
          {
            q: 'Can we bundle an on-site shoot?',
            a: 'Yes, add our €350 photo & video production to film the plan right at your location.',
          },
        ],
      },
    },
  },
};

export const SERVICE_PAGE_LIST: ServicePageConfig[] = [
  SERVICE_PAGES['webdesign-koeln'],
  SERVICE_PAGES['shopify-onlineshop'],
  SERVICE_PAGES['google-meta-ads-koeln'],
  SERVICE_PAGES['foto-video-nrw'],
  SERVICE_PAGES['social-media-strategie-nrw'],
];
