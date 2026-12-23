import React from 'react';
import { Globe } from 'lucide-react';

export type Lang =
  | 'pl'
  | 'en'
  | 'de'
  | 'nl'
  | 'fr'
  | 'es'
  | 'pt'
  | 'it'
  | 'uk'
  | 'cs'
  | 'sk'
  | 'ro'
  | 'hu'
  | 'sv'
  | 'no'
  | 'da'
  | 'fi'
  | 'tr'
  | 'ar'
  | 'hi'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'sw';

export type LanguagePref = 'auto' | Lang;

const SUPPORTED_LANGS: Lang[] = [
  'pl', 'en', 'de', 'nl', 'fr', 'es', 'pt', 'it', 'uk', 'cs', 'sk', 'ro',
  'hu', 'sv', 'no', 'da', 'fi', 'tr', 'ar', 'hi', 'zh', 'ja', 'ko', 'sw',
];

const RTL_LANGS: Lang[] = ['ar'];

export const LANGUAGE_OPTIONS: { value: LanguagePref; label: string; short: string; region: string }[] = [
  { value: 'pl', label: 'Polski (domyślny)', short: 'PL', region: 'Polska' },
  { value: 'auto', label: 'Auto (192 kraje)', short: 'AUTO', region: 'System' },
  { value: 'nl', label: 'Nederlands', short: 'NL', region: 'NL · BE · SR' },
  { value: 'de', label: 'Deutsch', short: 'DE', region: 'DE · AT · CH · LI · LU' },
  { value: 'en', label: 'English', short: 'EN', region: 'UK · US · CA · AU · Global' },
  { value: 'fr', label: 'Français', short: 'FR', region: 'FR · BE · CH · Africa' },
  { value: 'es', label: 'Español', short: 'ES', region: 'ES · LATAM (21 krajów)' },
  { value: 'pt', label: 'Português', short: 'PT', region: 'PT · BR · AO · MZ' },
  { value: 'it', label: 'Italiano', short: 'IT', region: 'IT · SM · CH' },
  { value: 'uk', label: 'Українська', short: 'UK', region: 'UA' },
  { value: 'cs', label: 'Čeština', short: 'CS', region: 'CZ' },
  { value: 'sk', label: 'Slovenčina', short: 'SK', region: 'SK' },
  { value: 'ro', label: 'Română', short: 'RO', region: 'RO · MD' },
  { value: 'hu', label: 'Magyar', short: 'HU', region: 'HU' },
  { value: 'sv', label: 'Svenska', short: 'SV', region: 'SE' },
  { value: 'no', label: 'Norsk', short: 'NO', region: 'NO' },
  { value: 'da', label: 'Dansk', short: 'DA', region: 'DK' },
  { value: 'fi', label: 'Suomi', short: 'FI', region: 'FI' },
  { value: 'tr', label: 'Türkçe', short: 'TR', region: 'TR · CY' },
  { value: 'ar', label: 'العربية', short: 'AR', region: 'MENA (22 kraje)' },
  { value: 'hi', label: 'हिन्दी', short: 'HI', region: 'IN · NP · FJ' },
  { value: 'zh', label: '中文', short: 'ZH', region: 'CN · SG · TW · HK' },
  { value: 'ja', label: '日本語', short: 'JA', region: 'JP' },
  { value: 'ko', label: '한국어', short: 'KO', region: 'KR' },
  { value: 'sw', label: 'Kiswahili', short: 'SW', region: 'KE · TZ · UG · RW' },
];

/** Maps ISO 3166-1 alpha-2 country codes across 192 global markets to their primary UI language */
export const COUNTRY_TO_LANG: Record<string, Lang> = {
  // Polish
  PL: 'pl',
  // Dutch
  NL: 'nl', SR: 'nl', AW: 'nl', CW: 'nl', SX: 'nl',
  // German
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  // French
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr', DZ: 'fr', TN: 'fr', MA: 'fr',
  SN: 'fr', CI: 'fr', CM: 'fr', CD: 'fr', CG: 'fr', GA: 'fr', GN: 'fr',
  ML: 'fr', NE: 'fr', BF: 'fr', TG: 'fr', BJ: 'fr', TD: 'fr', CF: 'fr',
  MG: 'fr', HT: 'fr', DJ: 'fr', KM: 'fr', BI: 'fr',
  // Spanish
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es', GQ: 'es',
  // Portuguese
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  // Italian
  IT: 'it', SM: 'it', VA: 'it',
  // Central / Eastern Europe & Nordic
  UA: 'uk', CZ: 'cs', SK: 'sk', RO: 'ro', MD: 'ro', HU: 'hu',
  SE: 'sv', NO: 'no', DK: 'da', FI: 'fi',
  // Turkish
  TR: 'tr', AZ: 'tr',
  // Arabic (MENA)
  AE: 'ar', SA: 'ar', EG: 'ar', IQ: 'ar', JO: 'ar', KW: 'ar', LB: 'ar',
  LY: 'ar', MR: 'ar', OM: 'ar', PS: 'ar', QA: 'ar', SD: 'ar', SY: 'ar',
  YE: 'ar', BH: 'ar', SO: 'ar',
  // South & East Asia
  IN: 'hi', NP: 'hi', FJ: 'hi',
  CN: 'zh', SG: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
  JP: 'ja', KR: 'ko',
  // East Africa
  KE: 'sw', TZ: 'sw', UG: 'sw', RW: 'sw',
  // English & Commonwealth / Global fallback
  GB: 'en', US: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en', ZA: 'en',
  NG: 'en', GH: 'en', ET: 'en', ZW: 'en', ZM: 'en', BW: 'en', NA: 'en',
  MW: 'en', SL: 'en', LR: 'en', GM: 'en', PH: 'en', PK: 'en', BD: 'en',
  LK: 'en', MY: 'en', ID: 'en', TH: 'en', VN: 'en', IL: 'en', MT: 'en',
  CY: 'en', JM: 'en', TT: 'en', BB: 'en', BS: 'en', BZ: 'en', GY: 'en',
  PG: 'en', WS: 'en', TO: 'en', VU: 'en', SB: 'en', KI: 'en', TV: 'en',
  NR: 'en', PW: 'en', FM: 'en', MH: 'en', SC: 'en', MU: 'en',
  AG: 'en', DM: 'en', GD: 'en', KN: 'en', LC: 'en', VC: 'en', SS: 'en',
  ER: 'en', SZ: 'en', LS: 'en',
};

export function detectBrowserLang(): Lang {
  if (typeof navigator === 'undefined') return 'pl';
  const candidates = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || 'pl'];
  for (const raw of candidates) {
    const normalized = raw.toLowerCase();
    const base = normalized.slice(0, 2);
    if (base === 'nb' || base === 'nn') return 'no';
    if (SUPPORTED_LANGS.includes(base as Lang)) return base as Lang;
    const regionPart = raw.split('-')[1]?.toUpperCase();
    if (regionPart && COUNTRY_TO_LANG[regionPart]) {
      return COUNTRY_TO_LANG[regionPart];
    }
  }
  return 'pl';
}

export interface Translations {
  // Nav & common
  navHome: string;
  navMarketplace: string;
  navLeasing: string;
  navGallery: string;
  navInfo: string;
  b2bPortal: string;
  backHome: string;
  backMarketplace: string;
  visitApp: string;
  portfolioAndGallery: string;
  openFullPortfolio: string;
  openAiStudioApp: string;
  openApp: string;
  openModule: string;
  openPlatform: string;
  openPositions: string;
  mtcAnalysis: string;
  preAgreement: string;
  exportFleet: string;
  contactB2B: string;
  logoutTooltip: string;
  all: string;

  // Login gate
  loginSubtitle: string;
  signInGoogle: string;
  signingIn: string;
  enterGuest: string;
  loginGuestHint: string;
  ecosystemEntities: string;

  // Home
  homeSubtitle: string;
  homeBannerTag: string;
  homeBannerTitle: string;
  homeBannerDesc: string;
  allEntitiesRegistry: string;
  openGallery: string;
  pillarMarketplaceTitle: string;
  pillarMarketplaceDesc: string;
  pillarLeasingTitle: string;
  pillarLeasingDesc: string;
  pillarInfoTitle: string;
  pillarInfoDesc: string;
  agreementTag: string;
  agreementTitle: string;
  agreementDesc: string;
  agreementSignInPrompt: string;
  agreementSubmit: string;
  agreementSaved: string;

  // Entity detail
  menuInfo: string;
  menuOffers: string;
  menuGallery: string;
  menuPayments: string;
  fullMarketplace: string;
  whatWeDo: string;
  lookingFor: string;
  entityOffersTitle: string;
  seeAllOffers: string;
  noEntityOffers: string;
  paymentsTitle: string;
  paymentsDesc: string;
  submitPreAgreement: string;
  galleryTitle: string;
  editGalleryAdmin: string;
  galleryEmptyTitle: string;
  galleryEmptyDesc: string;
  openGalleryEditor: string;
  otherEntities: string;
  catAll: string;
  catVenue: string;
  catVehicle: string;
  catOffer: string;
  catProduct: string;
  catOther: string;

  // Portfolio
  portfolioTitle: string;
  portfolioSubtitle: string;

  // Marketplace
  marketplaceTitle: string;
  marketplaceSubtitle: string;
  searchOfferPlaceholder: string;

  // Leasing
  leasingTitle: string;
  leasingSubtitle: string;

  // Gallery & Info
  globalGalleryTitle: string;
  globalGallerySubtitle: string;
  filterByLogo: string;
  approvedVenuesTitle: string;
  infoTitle: string;
  infoSubtitle: string;
  footerPolicy: string;
  footerHome: string;
  footerLeasing: string;
  supportedMarketsNote: string;
}

const PL: Translations = {
  navHome: 'Strona główna',
  navMarketplace: 'Marketplace',
  navLeasing: 'Leasingi',
  navGallery: 'Galeria',
  navInfo: 'Info',
  b2bPortal: 'Panel B2B',
  backHome: 'Powrót do strony głównej',
  backMarketplace: 'Powrót do Marketplace',
  visitApp: 'Odwiedź aplikację',
  portfolioAndGallery: 'Portfolio i galeria',
  openFullPortfolio: 'Pełny opis i galeria',
  openAiStudioApp: 'Otwórz aplikację AI Studio',
  openApp: 'Otwórz aplikację',
  openModule: 'Otwórz moduł / oferty',
  openPlatform: 'Otwórz platformę',
  openPositions: 'Zobacz oferty pracy',
  mtcAnalysis: 'Analiza MTC OS',
  preAgreement: 'Przedumowa / Partnerstwo',
  exportFleet: 'Eksportuj fleet.json',
  contactB2B: 'Kontakt B2B',
  logoutTooltip: 'Ekran logowania / Wyloguj',
  all: 'Wszystkie',

  loginSubtitle: 'Oficjalny portal inwestorski, portfolio projektów, Marketplace oraz panel zarządzania ekosystemem MTC OS.',
  signInGoogle: 'Zaloguj przez Google',
  signingIn: 'Logowanie...',
  enterGuest: 'Zaloguj jako gość',
  loginGuestHint: 'Gość ma dostęp do wszystkich projektów, opisów, galerii i Marketplace · Logowanie Google dla partnerów i administratora',
  ecosystemEntities: 'Podmioty w ekosystemie MicroTechCorpo',

  homeSubtitle: 'Kliknij wybrane logo projektu, aby otworzyć podstronę informacyjną: czym się zajmuje, kogo szukamy oraz galerię lokali, pojazdów i ofert biznesowych.',
  homeBannerTag: 'Jeden ekosystem dla inwestorów, deweloperów i klientów',
  homeBannerTitle: 'Od przedumowy i zaliczek po gotowe lokale, pojazdy i 192 rynki',
  homeBannerDesc: 'Każda aplikacja ekosystemu MicroTechCorpo ma własną podstronę informacyjną z logotypem, profilem działalności, listą poszukiwanych partnerów oraz edytowalną galerią zdjęć.',
  allEntitiesRegistry: 'Rejestr wszystkich podmiotów',
  openGallery: 'Otwórz galerię',
  pillarMarketplaceTitle: 'Jeden Duży Marketplace',
  pillarMarketplaceDesc: 'Łączy wszystkie kategorie: MMT, MK Express, MK AI Sport & Fit, DilloCrocoDillo, Rec Global Eco i narzędzia budowlane.',
  pillarLeasingTitle: 'Leasingi & Najem od Producentów',
  pillarLeasingDesc: 'Ghost Drive 1M+, helikoptery i odrzutowce, pojazdy dla lokali MMT, kurierzy EV oraz mobilne fabryki Rec Global Eco.',
  pillarInfoTitle: 'MTC OS · Regulaminy & Księgi',
  pillarInfoDesc: 'Nadzór prawno-podatkowy, polityka prywatności Zero-Data, przedumowy, wpłaty zaliczek i rozliczenia całego systemu.',
  agreementTag: 'MTC OS · Cyfrowe Przedumowy & Zaliczki',
  agreementTitle: 'Podpisz przedumowę, zgłoś partnerstwo lub zarezerwuj zaliczkę',
  agreementDesc: 'Dedykowany formularz dla małych i dużych inwestorów, deweloperów oraz producentów pojazdów i artykułów. Każde zgłoszenie trafia bezpośrednio do panelu administratora MTC OS.',
  agreementSignInPrompt: 'Aby zapisać wniosek i podpisać przedumowę w MTC OS, zaloguj się przez Google.',
  agreementSubmit: 'Wyślij wniosek do MTC OS',
  agreementSaved: 'Wniosek zapisany w panelu administratora.',

  menuInfo: 'Informacje i profil',
  menuOffers: 'Oferty',
  menuGallery: 'Galeria',
  menuPayments: 'Płatności (1 bramka)',
  fullMarketplace: 'Cały Marketplace →',
  whatWeDo: 'Czym się zajmuje',
  lookingFor: 'Kogo szukamy',
  entityOffersTitle: 'Oferty podmiotu',
  seeAllOffers: 'Zobacz wszystkie oferty →',
  noEntityOffers: 'Ten podmiot nie ma jeszcze opublikowanych ofert w Marketplace. Dodasz je w zakładce Panel B2B → Oferty Marketplace.',
  paymentsTitle: 'Jedna bramka płatnicza dla całego ekosystemu',
  paymentsDesc: 'Wszystkie płatności za oferty Marketplace, licencje, opłaty umowne oraz zaliczki inwestycyjne zostaną podpięte później pod jedną wspólną bramkę płatniczą obsługującą wszystkie podmioty MicroTechCorpo.',
  submitPreAgreement: 'Zgłoś przedumowę',
  galleryTitle: 'Galeria: lokale, pojazdy i oferty biznesowe',
  editGalleryAdmin: 'Edytuj galerię w Panelu B2B',
  galleryEmptyTitle: 'Brak wgranych zdjęć dla podmiotu',
  galleryEmptyDesc: 'Galeria nie zawiera żadnych zastępczych grafik. Dodaj własne zdjęcia lokali, pojazdów lub ofert biznesowych w zakładce Panel B2B → Edytor Galerii.',
  openGalleryEditor: 'Otwórz Edytor Galerii',
  otherEntities: 'Pozostałe podmioty w ekosystemie',
  catAll: 'Wszystkie zdjęcia',
  catVenue: 'Lokale',
  catVehicle: 'Pojazdy',
  catOffer: 'Oferty biznesowe',
  catProduct: 'Produkty',
  catOther: 'Inne',

  portfolioTitle: 'Ekosystem MicroTechCorpo',
  portfolioSubtitle: 'Kliknij logo podmiotu, aby zobaczyć jego portfolio lub otworzyć pełną podstronę informacyjną z galerią lokali, pojazdów i ofert.',

  marketplaceTitle: 'MicroTechCorpo Marketplace',
  marketplaceSubtitle: 'Jeden duży rynek łączący wszystkie kategorie, marki partnerskie, narzędzia budowlane i oferty deweloperskie (192 kraje)',
  searchOfferPlaceholder: 'Szukaj oferty lub podmiotu...',

  leasingTitle: 'Leasingi & Najem od Producentów',
  leasingSubtitle: 'Flota dla lokali Micro Med Therapeutics, projekty deweloperskie, kurierzy EV MK Express, pojazdy Ghost Drive 1M+, lotnictwo oraz mobilne fabryki Rec Global Eco.',

  globalGalleryTitle: 'Galeria Podmiotów, Lokali & Pojazdów',
  globalGallerySubtitle: 'Wybierz oficjalne logo podmiotu, aby przefiltrować wyłącznie zatwierdzone zdjęcia dodane przez administratora w Edytorze Galerii.',
  filterByLogo: 'Filtruj według logo podmiotu:',
  approvedVenuesTitle: 'Zatwierdzone projekty lokali',
  infoTitle: 'Info, Polityka Prywatności & Regulaminy',
  infoSubtitle: 'Kompletna baza wiedzy cyfrowej MicroTechCorpo (MTC OS): nadzór prawno-podatkowy, przedumowy, wpłaty zaliczek, księgi rachunkowe oraz zasady dla inwestorów, deweloperów i klientów.',
  footerPolicy: 'Polityka i Regulaminy',
  footerHome: 'Strona główna',
  footerLeasing: 'Leasingi & Najem',
  supportedMarketsNote: 'Obsługa 192 krajów · 24 języki',
};

const EN: Translations = {
  navHome: 'Home',
  navMarketplace: 'Marketplace',
  navLeasing: 'Leasing',
  navGallery: 'Gallery',
  navInfo: 'Info',
  b2bPortal: 'B2B Portal',
  backHome: 'Back to Home',
  backMarketplace: 'Back to Marketplace',
  visitApp: 'Visit App',
  portfolioAndGallery: 'Portfolio & Gallery',
  openFullPortfolio: 'Full Info & Gallery',
  openAiStudioApp: 'Open AI Studio App',
  openApp: 'Open App',
  openModule: 'Open Module / Offers',
  openPlatform: 'Open Platform',
  openPositions: 'Open Positions',
  mtcAnalysis: 'MTC OS Analysis',
  preAgreement: 'Pre-Agreement / Partnership',
  exportFleet: 'Export fleet.json',
  contactB2B: 'B2B Contact',
  logoutTooltip: 'Login Screen / Sign Out',
  all: 'All',

  loginSubtitle: 'Official investor portal, project portfolio, unified Marketplace, and MTC OS ecosystem hub.',
  signInGoogle: 'Sign in with Google',
  signingIn: 'Signing in...',
  enterGuest: 'Continue as Guest',
  loginGuestHint: 'Guests can browse all projects, profiles, galleries, and Marketplace · Google sign-in for partners and admin',
  ecosystemEntities: 'Entities in the MicroTechCorpo Ecosystem',

  homeSubtitle: 'Click any project logo to open its dedicated info page: what it does, who we seek, and its gallery of venues, vehicles, and business offers.',
  homeBannerTag: 'One ecosystem for investors, developers, and clients',
  homeBannerTitle: 'From pre-agreements and deposits to turnkey venues, vehicles, and 192 markets',
  homeBannerDesc: 'Every MicroTechCorpo entity features its own portfolio page with logo, activity scope, partner needs, and editable photo gallery.',
  allEntitiesRegistry: 'All Entities Registry',
  openGallery: 'Open Gallery',
  pillarMarketplaceTitle: 'One Unified Marketplace',
  pillarMarketplaceDesc: 'Combines all categories: MMT, MK Express, MK AI Sport & Fit, DilloCrocoDillo, Rec Global Eco, and construction tools.',
  pillarLeasingTitle: 'OEM Leasing & Rentals',
  pillarLeasingDesc: 'Ghost Drive 1M+, helicopters and jets, MMT clinic fleets, EV couriers, and Rec Global Eco mobile factories.',
  pillarInfoTitle: 'MTC OS · Policies & Ledger',
  pillarInfoDesc: 'Legal & tax oversight, Zero-Data privacy policy, pre-agreements, deposit tracking, and unified accounting.',
  agreementTag: 'MTC OS · Digital Pre-Agreements & Deposits',
  agreementTitle: 'Sign a pre-agreement, request partnership, or reserve a deposit',
  agreementDesc: 'Dedicated form for investors, developers, and vehicle/product manufacturers. Every submission goes directly to the MTC OS admin panel.',
  agreementSignInPrompt: 'Please sign in with Google to submit and save a pre-agreement in MTC OS.',
  agreementSubmit: 'Submit to MTC OS',
  agreementSaved: 'Request saved in the admin panel.',

  menuInfo: 'Info & Profile',
  menuOffers: 'Offers',
  menuGallery: 'Gallery',
  menuPayments: 'Payments (1 gateway)',
  fullMarketplace: 'Full Marketplace →',
  whatWeDo: 'What We Do',
  lookingFor: 'Who We Are Looking For',
  entityOffersTitle: 'Offers by',
  seeAllOffers: 'View all offers →',
  noEntityOffers: 'No published Marketplace offers for this entity yet. Add them in B2B Portal → Marketplace Offers.',
  paymentsTitle: 'One Unified Payment Gateway for the Entire Ecosystem',
  paymentsDesc: 'All Marketplace payments, license fees, contractual fees, and investment deposits will connect to a single unified payment gateway serving every MicroTechCorpo entity.',
  submitPreAgreement: 'Request Pre-Agreement',
  galleryTitle: 'Gallery: venues, vehicles, and business offers',
  editGalleryAdmin: 'Edit Gallery in B2B Portal',
  galleryEmptyTitle: 'No uploaded photos for',
  galleryEmptyDesc: 'No stock or placeholder graphics are used. Upload real venue, vehicle, or business offer photos in B2B Portal → Gallery Editor.',
  openGalleryEditor: 'Open Gallery Editor',
  otherEntities: 'Other Ecosystem Entities',
  catAll: 'All Photos',
  catVenue: 'Venues',
  catVehicle: 'Vehicles',
  catOffer: 'Business Offers',
  catProduct: 'Products',
  catOther: 'Other',

  portfolioTitle: 'MicroTechCorpo Ecosystem',
  portfolioSubtitle: 'Click an entity logo to view its portfolio or open the full info page with venues, vehicles, and offers.',

  marketplaceTitle: 'MicroTechCorpo Marketplace',
  marketplaceSubtitle: 'One unified market connecting all categories, partner brands, construction tools, and developer offers (192 countries)',
  searchOfferPlaceholder: 'Search offer or entity...',

  leasingTitle: 'OEM Leasing & Rentals',
  leasingSubtitle: 'Fleets for Micro Med Therapeutics venues, developer projects, MK Express EV couriers, Ghost Drive 1M+ luxury vehicles, aviation, and Rec Global Eco mobile factories.',

  globalGalleryTitle: 'Entity, Venue & Vehicle Gallery',
  globalGallerySubtitle: 'Select an official entity logo to filter approved photos uploaded by the administrator in the Gallery Editor.',
  filterByLogo: 'Filter by entity logo:',
  approvedVenuesTitle: 'Approved Venue Projects',
  infoTitle: 'Info, Privacy Policy & Terms',
  infoSubtitle: 'Complete MicroTechCorpo (MTC OS) knowledge base: legal/tax oversight, pre-agreements, deposits, accounting, and rules for investors, developers, and clients.',
  footerPolicy: 'Privacy & Terms',
  footerHome: 'Home',
  footerLeasing: 'Leasing & Rentals',
  supportedMarketsNote: '192 countries supported · 24 languages',
};

const DE: Translations = {
  ...EN,
  navHome: 'Startseite',
  navMarketplace: 'Marktplatz',
  navLeasing: 'Leasing',
  navGallery: 'Galerie',
  navInfo: 'Info',
  b2bPortal: 'B2B-Portal',
  backHome: 'Zurück zur Startseite',
  backMarketplace: 'Zurück zum Marktplatz',
  visitApp: 'App besuchen',
  portfolioAndGallery: 'Portfolio & Galerie',
  openFullPortfolio: 'Vollinfo & Galerie',
  openAiStudioApp: 'AI Studio App öffnen',
  openApp: 'App öffnen',
  openModule: 'Modul / Angebote öffnen',
  openPlatform: 'Plattform öffnen',
  openPositions: 'Offene Stellen',
  mtcAnalysis: 'MTC OS Analyse',
  preAgreement: 'Vorvertrag / Partnerschaft',
  exportFleet: 'fleet.json exportieren',
  contactB2B: 'B2B-Kontakt',
  logoutTooltip: 'Login-Screen / Abmelden',
  all: 'Alle',

  loginSubtitle: 'Offizielles Investorenportal, Projektportfolio, Marktplatz und MTC OS Ökosystem-Zentrale.',
  signInGoogle: 'Mit Google anmelden',
  signingIn: 'Anmeldung...',
  enterGuest: 'Als Gast fortfahren',
  loginGuestHint: 'Gäste haben Zugriff auf alle Projekte, Profile, Galerien und den Marktplatz · Google-Login für Partner und Admin',
  ecosystemEntities: 'Einheiten im MicroTechCorpo-Ökosystem',

  homeSubtitle: 'Klicken Sie auf ein Projektlogo, um die Infoseite zu öffnen: Tätigkeitsfeld, gesuchte Partner sowie Galerie von Standorten, Fahrzeugen und Angeboten.',
  homeBannerTag: 'Ein Ökosystem für Investoren, Entwickler und Kunden',
  homeBannerTitle: 'Von Vorverträgen und Anzahlungen bis zu fertigen Standorten, Fahrzeugen und 192 Märkten',
  homeBannerDesc: 'Jede Einheit von MicroTechCorpo besitzt eine eigene Portfolioseite mit Logo, Leistungsprofil, Partnerbedarf und bearbeitbarer Galerie.',
  allEntitiesRegistry: 'Alle Einheiten',
  openGallery: 'Galerie öffnen',
  pillarMarketplaceTitle: 'Ein Großer Marktplatz',
  pillarMarketplaceDesc: 'Verbindet alle Kategorien: MMT, MK Express, MK AI Sport & Fit, DilloCrocoDillo, Rec Global Eco und Bauwerkzeuge.',
  pillarLeasingTitle: 'Hersteller-Leasing & Miete',
  pillarLeasingDesc: 'Ghost Drive 1M+, Hubschrauber und Jets, MMT-Flotten, EV-Kuriere und mobile Fabriken von Rec Global Eco.',
  pillarInfoTitle: 'MTC OS · Richtlinien & Bücher',
  pillarInfoDesc: 'Rechts- und Steueraufsicht, Zero-Data-Datenschutz, Vorverträge, Anzahlungen und Buchhaltung.',
  agreementTag: 'MTC OS · Digitale Vorverträge & Anzahlungen',
  agreementTitle: 'Vorvertrag abschließen, Partnerschaft anfragen oder Anzahlung reservieren',
  agreementDesc: 'Formular für Investoren, Entwickler sowie Fahrzeug- und Produkthersteller. Jede Anfrage geht direkt an das MTC OS Admin-Panel.',
  agreementSignInPrompt: 'Bitte melden Sie sich mit Google an, um einen Vorvertrag in MTC OS zu speichern.',
  agreementSubmit: 'An MTC OS senden',
  agreementSaved: 'Anfrage im Admin-Panel gespeichert.',

  menuInfo: 'Info & Profil',
  menuOffers: 'Angebote',
  menuGallery: 'Galerie',
  menuPayments: 'Zahlungen (1 Gateway)',
  fullMarketplace: 'Zum Marktplatz →',
  whatWeDo: 'Was wir tun',
  lookingFor: 'Wen wir suchen',
  entityOffersTitle: 'Angebote von',
  seeAllOffers: 'Alle Angebote →',
  noEntityOffers: 'Noch keine veröffentlichten Marktplatz-Angebote. Im B2B-Portal → Marktplatz-Angebote hinzufügen.',
  paymentsTitle: 'Ein gemeinsames Zahlungs-Gateway für das gesamte Ökosystem',
  paymentsDesc: 'Alle Marktplatz-Zahlungen, Lizenzgebühren und Vertragsanzahlungen werden später über ein einziges zentrales Zahlungs-Gateway abgewickelt.',
  submitPreAgreement: 'Vorvertrag anfragen',
  galleryTitle: 'Galerie: Standorte, Fahrzeuge & Angebote',
  editGalleryAdmin: 'Galerie im B2B-Portal bearbeiten',
  galleryEmptyTitle: 'Keine Fotos hochgeladen für',
  galleryEmptyDesc: 'Keine Platzhaltergrafiken. Laden Sie echte Fotos im B2B-Portal → Galerie-Editor hoch.',
  openGalleryEditor: 'Galerie-Editor öffnen',
  otherEntities: 'Weitere Einheiten im Ökosystem',
  catAll: 'Alle Fotos',
  catVenue: 'Standorte',
  catVehicle: 'Fahrzeuge',
  catOffer: 'Angebote',
  catProduct: 'Produkte',
  catOther: 'Sonstige',

  portfolioTitle: 'MicroTechCorpo Ökosystem',
  portfolioSubtitle: 'Klicken Sie auf ein Logo, um das Portfolio oder die vollständige Infoseite mit Galerie zu öffnen.',
  marketplaceTitle: 'MicroTechCorpo Marktplatz',
  marketplaceSubtitle: 'Ein Marktplatz für alle Kategorien, Partnermarken, Bauwerkzeuge und Entwicklungsangebote (192 Länder)',
  searchOfferPlaceholder: 'Angebot oder Einheit suchen...',
  leasingTitle: 'Hersteller-Leasing & Miete',
  leasingSubtitle: 'Flotten für MMT-Standorte, Entwicklerprojekte, MK Express EV-Kuriere, Ghost Drive 1M+, Luftfahrt und mobile Fabriken von Rec Global Eco.',
  globalGalleryTitle: 'Galerie: Einheiten, Standorte & Fahrzeuge',
  globalGallerySubtitle: 'Wählen Sie ein offizielles Logo, um nur genehmigte Fotos aus dem Galerie-Editor anzuzeigen.',
  filterByLogo: 'Nach Logo filtern:',
  approvedVenuesTitle: 'Genehmigte Standortprojekte',
  infoTitle: 'Info, Datenschutz & Bedingungen',
  infoSubtitle: 'Wissensdatenbank von MicroTechCorpo (MTC OS): Rechts- und Steueraufsicht, Vorverträge, Anzahlungen und Regeln für Investoren und Kunden.',
  footerPolicy: 'Datenschutz & AGB',
  footerHome: 'Startseite',
  footerLeasing: 'Leasing & Miete',
  supportedMarketsNote: '192 Länder unterstützt · 24 Sprachen',
};

const NL: Translations = {
  ...EN,
  navHome: 'Startpagina',
  navMarketplace: 'Marktplaats',
  navLeasing: 'Leasing',
  navGallery: 'Galerij',
  navInfo: 'Info',
  b2bPortal: 'B2B Portaal',
  backHome: 'Terug naar startpagina',
  backMarketplace: 'Terug naar Marktplaats',
  visitApp: 'Bezoek app',
  portfolioAndGallery: 'Portfolio & galerij',
  openFullPortfolio: 'Volledige info & galerij',
  openAiStudioApp: 'Open AI Studio App',
  openApp: 'Open app',
  openModule: 'Open module / aanbod',
  openPlatform: 'Open platform',
  openPositions: 'Vacatures bekijken',
  mtcAnalysis: 'MTC OS Analyse',
  preAgreement: 'Voorovereenkomst / Partnerschap',
  exportFleet: 'Exporteer fleet.json',
  contactB2B: 'B2B Contact',
  logoutTooltip: 'Inlogscherm / Uitloggen',
  all: 'Alle',

  loginSubtitle: 'Officieel investeerdersportaal, projectportfolio, Marktplaats en MTC OS ecosysteem.',
  signInGoogle: 'Inloggen met Google',
  signingIn: 'Inloggen...',
  enterGuest: 'Doorgaan als gast',
  loginGuestHint: 'Gasten hebben toegang tot alle projecten, profielen, galerijen en de Marktplaats · Google-login voor partners en beheerder',
  ecosystemEntities: 'Onderdelen binnen MicroTechCorpo',

  homeSubtitle: 'Klik op een projectlogo om de infopagina te openen: wat we doen, wie we zoeken en de galerij met locaties, voertuigen en zakelijke aanbiedingen.',
  homeBannerTag: 'Eén ecosysteem voor investeerders, ontwikkelaars en klanten',
  homeBannerTitle: 'Van voorovereenkomsten en aanbetalingen tot locaties, voertuigen en 192 markten',
  homeBannerDesc: 'Elk onderdeel van MicroTechCorpo heeft een eigen portfoliopagina met logo, profiel, partnerbehoefte en bewerkbare fotogalerij.',
  allEntitiesRegistry: 'Alle onderdelen',
  openGallery: 'Open galerij',
  pillarMarketplaceTitle: 'Eén Grote Marktplaats',
  pillarMarketplaceDesc: 'Combineert alle categorieën: MMT, MK Express, MK AI Sport & Fit, DilloCrocoDillo, Rec Global Eco en bouwgereedschap.',
  pillarLeasingTitle: 'Leasing & Verhuur van Fabrikanten',
  pillarLeasingDesc: 'Ghost Drive 1M+, helikopters en jets, MMT-vloten, EV-koeriers en mobiele fabrieken van Rec Global Eco.',
  pillarInfoTitle: 'MTC OS · Reglementen & Boekhouding',
  pillarInfoDesc: 'Juridisch en fiscaal toezicht, Zero-Data privacy, voorovereenkomsten, aanbetalingen en boekhouding.',
  agreementTag: 'MTC OS · Digitale Voorovereenkomsten & Aanbetalingen',
  agreementTitle: 'Teken een voorovereenkomst, vraag partnerschap aan of reserveer een aanbetaling',
  agreementDesc: 'Formulier voor investeerders, ontwikkelaars en fabrikanten. Elke aanvraag gaat rechtstreeks naar het MTC OS beheerderspaneel.',
  agreementSignInPrompt: 'Log in met Google om een voorovereenkomst in MTC OS op te slaan.',
  agreementSubmit: 'Verstuur naar MTC OS',
  agreementSaved: 'Aanvraag opgeslagen in het beheerderspaneel.',

  menuInfo: 'Info & profiel',
  menuOffers: 'Aanbiedingen',
  menuGallery: 'Galerij',
  menuPayments: 'Betalingen (1 gateway)',
  fullMarketplace: 'Volledige Marktplaats →',
  whatWeDo: 'Wat we doen',
  lookingFor: 'Wie we zoeken',
  entityOffersTitle: 'Aanbiedingen van',
  seeAllOffers: 'Alle aanbiedingen →',
  noEntityOffers: 'Nog geen gepubliceerde aanbiedingen. Voeg ze toe in B2B Portaal → Marktplaats-aanbiedingen.',
  paymentsTitle: 'Eén gezamenlijke betaalgateway voor het hele ecosysteem',
  paymentsDesc: 'Alle marktplaatsbetalingen, licentiekosten en aanbetalingen worden later aangesloten op één centrale betaalgateway.',
  submitPreAgreement: 'Voorovereenkomst aanvragen',
  galleryTitle: 'Galerij: locaties, voertuigen & aanbiedingen',
  editGalleryAdmin: 'Bewerk galerij in B2B Portaal',
  galleryEmptyTitle: 'Geen geüploade foto’s voor',
  galleryEmptyDesc: 'Geen stockfoto’s. Upload eigen foto’s in B2B Portaal → Galerij-editor.',
  openGalleryEditor: 'Open Galerij-editor',
  otherEntities: 'Overige onderdelen',
  catAll: 'Alle foto’s',
  catVenue: 'Locaties',
  catVehicle: 'Voertuigen',
  catOffer: 'Aanbiedingen',
  catProduct: 'Producten',
  catOther: 'Overig',

  portfolioTitle: 'MicroTechCorpo Ecosysteem',
  portfolioSubtitle: 'Klik op een logo om het portfolio of de volledige infopagina met galerij te openen.',
  marketplaceTitle: 'MicroTechCorpo Marktplaats',
  marketplaceSubtitle: 'Eén marktplaats voor alle categorieën, partnermerken, bouwgereedschap en ontwikkelprojecten (192 landen)',
  searchOfferPlaceholder: 'Zoek aanbod of merk...',
  leasingTitle: 'Leasing & Verhuur van Fabrikanten',
  leasingSubtitle: 'Vloten voor MMT-locaties, projectontwikkeling, MK Express EV-koeriers, Ghost Drive 1M+, luchtvaart en mobiele fabrieken van Rec Global Eco.',
  globalGalleryTitle: 'Galerij van merken, locaties & voertuigen',
  globalGallerySubtitle: 'Selecteer een officieel logo om alleen goedgekeurde foto’s uit de Galerij-editor te tonen.',
  filterByLogo: 'Filter op logo:',
  approvedVenuesTitle: 'Goedgekeurde locatieprojecten',
  infoTitle: 'Info, Privacybeleid & Voorwaarden',
  infoSubtitle: 'Kennisbank van MicroTechCorpo (MTC OS): juridisch toezicht, voorovereenkomsten, aanbetalingen en regels.',
  footerPolicy: 'Privacy & Voorwaarden',
  footerHome: 'Startpagina',
  footerLeasing: 'Leasing & Verhuur',
  supportedMarketsNote: '192 landen ondersteund · 24 talen',
};

const ES: Translations = {
  ...EN,
  navHome: 'Inicio',
  navMarketplace: 'Marketplace',
  navLeasing: 'Leasing',
  navGallery: 'Galería',
  navInfo: 'Info',
  b2bPortal: 'Portal B2B',
  backHome: 'Volver al inicio',
  backMarketplace: 'Volver al Marketplace',
  visitApp: 'Visitar aplicación',
  portfolioAndGallery: 'Portafolio y galería',
  openFullPortfolio: 'Info y galería completa',
  openAiStudioApp: 'Abrir app en AI Studio',
  openApp: 'Abrir aplicación',
  openPlatform: 'Abrir plataforma',
  openPositions: 'Ver vacantes',
  preAgreement: 'Preacuerdo / Alianza',
  contactB2B: 'Contacto B2B',
  all: 'Todos',
  loginSubtitle: 'Portal oficial de inversores, portafolio de proyectos, Marketplace y panel MTC OS.',
  signInGoogle: 'Iniciar sesión con Google',
  signingIn: 'Accediendo...',
  enterGuest: 'Entrar como invitado',
  ecosystemEntities: 'Proyectos del ecosistema MicroTechCorpo',
  homeSubtitle: 'Haz clic en el logo de cualquier proyecto para abrir su página informativa: qué hace, a quién buscamos y su galería de locales, vehículos y ofertas.',
  whatWeDo: 'Qué hacemos',
  lookingFor: 'A quién buscamos',
  menuInfo: 'Info y perfil',
  menuOffers: 'Ofertas',
  menuGallery: 'Galería',
  menuPayments: 'Pagos (1 pasarela)',
  paymentsTitle: 'Una única pasarela de pagos para todo el ecosistema',
  paymentsDesc: 'Todos los pagos del Marketplace, licencias y anticipos contractuales se conectarán más adelante a una única pasarela de pago.',
  galleryTitle: 'Galería: locales, vehículos y ofertas',
  otherEntities: 'Otros proyectos del ecosistema',
  catAll: 'Todas las fotos',
  catVenue: 'Locales',
  catVehicle: 'Vehículos',
  catOffer: 'Ofertas',
  catProduct: 'Productos',
  catOther: 'Otros',
  searchOfferPlaceholder: 'Buscar oferta o entidad...',
  globalGalleryTitle: 'Galería de entidades, locales y vehículos',
  filterByLogo: 'Filtrar por logo:',
  infoTitle: 'Info, Privacidad y Condiciones',
  footerPolicy: 'Privacidad y Términos',
  footerHome: 'Inicio',
  footerLeasing: 'Leasing y alquiler',
  supportedMarketsNote: '192 países · 24 idiomas',
};

const FR: Translations = {
  ...EN,
  navHome: 'Accueil',
  navMarketplace: 'Marketplace',
  navLeasing: 'Leasing',
  navGallery: 'Galerie',
  navInfo: 'Info',
  b2bPortal: 'Portail B2B',
  backHome: 'Retour à l’accueil',
  backMarketplace: 'Retour au Marketplace',
  visitApp: 'Visiter l’application',
  portfolioAndGallery: 'Portfolio & galerie',
  openFullPortfolio: 'Infos & galerie',
  openAiStudioApp: 'Ouvrir l’app AI Studio',
  openApp: 'Ouvrir l’application',
  openPlatform: 'Ouvrir la plateforme',
  openPositions: 'Voir les postes',
  preAgreement: 'Pré-accord / Partenariat',
  contactB2B: 'Contact B2B',
  all: 'Tous',
  loginSubtitle: 'Portail officiel investisseurs, portfolio des projets, Marketplace et hub MTC OS.',
  signInGoogle: 'Se connecter avec Google',
  signingIn: 'Connexion...',
  enterGuest: 'Entrer en invité',
  ecosystemEntities: 'Entités de l’écosystème MicroTechCorpo',
  homeSubtitle: 'Cliquez sur le logo d’un projet pour ouvrir sa page d’information : activités, profils recherchés et galerie de locaux, véhicules et offres.',
  whatWeDo: 'Ce que nous faisons',
  lookingFor: 'Qui nous recherchons',
  menuInfo: 'Infos & profil',
  menuOffers: 'Offres',
  menuGallery: 'Galerie',
  menuPayments: 'Paiements (1 passerelle)',
  paymentsTitle: 'Une seule passerelle de paiement pour tout l’écosystème',
  paymentsDesc: 'Tous les paiements Marketplace, licences et acomptes contractuels seront reliés ultérieurement à une unique passerelle de paiement.',
  galleryTitle: 'Galerie : locaux, véhicules & offres',
  otherEntities: 'Autres entités',
  catAll: 'Toutes les photos',
  catVenue: 'Locaux',
  catVehicle: 'Véhicules',
  catOffer: 'Offres',
  catProduct: 'Produits',
  catOther: 'Autres',
  searchOfferPlaceholder: 'Rechercher une offre...',
  globalGalleryTitle: 'Galerie des entités, locaux & véhicules',
  filterByLogo: 'Filtrer par logo :',
  infoTitle: 'Info, Confidentialité & Conditions',
  footerPolicy: 'Confidentialité & CGU',
  footerHome: 'Accueil',
  footerLeasing: 'Leasing & location',
  supportedMarketsNote: '192 pays · 24 langues',
};

const makeLang = (overrides: Partial<Translations>): Translations => ({ ...EN, ...overrides });

const DICTIONARIES: Record<Lang, Translations> = {
  pl: PL,
  en: EN,
  de: DE,
  nl: NL,
  es: ES,
  fr: FR,
  pt: makeLang({
    navHome: 'Início', navMarketplace: 'Marketplace', navLeasing: 'Leasing', navGallery: 'Galeria',
    visitApp: 'Visitar app', signInGoogle: 'Entrar com Google', enterGuest: 'Entrar como convidado',
    openPlatform: 'Abrir plataforma', whatWeDo: 'O que fazemos', lookingFor: 'Quem procuramos',
    footerPolicy: 'Privacidade e Termos', footerHome: 'Início',
  }),
  it: makeLang({
    navHome: 'Home', navMarketplace: 'Marketplace', navLeasing: 'Leasing', navGallery: 'Galleria',
    visitApp: 'Visita app', signInGoogle: 'Accedi con Google', enterGuest: 'Entra come ospite',
    openPlatform: 'Apri piattaforma', whatWeDo: 'Cosa facciamo', lookingFor: 'Chi cerchiamo',
    footerPolicy: 'Privacy e Termini',
  }),
  uk: makeLang({
    navHome: 'Головна', navMarketplace: 'Маркетплейс', navLeasing: 'Лізинг', navGallery: 'Галерея',
    b2bPortal: 'B2B Портал', visitApp: 'Відкрити застосунок', signInGoogle: 'Увійти через Google',
    enterGuest: 'Увійти як гість', openPlatform: 'Відкрити платформу',
  }),
  cs: makeLang({
    navHome: 'Domů', navMarketplace: 'Tržiště', navLeasing: 'Leasing', navGallery: 'Galerie',
    visitApp: 'Navštívit aplikaci', signInGoogle: 'Přihlásit se přes Google', enterGuest: 'Pokračovat jako host',
  }),
  sk: makeLang({
    navHome: 'Domov', navMarketplace: 'Trhovisko', navLeasing: 'Lízing', navGallery: 'Galéria',
    visitApp: 'Navštíviť aplikáciu', signInGoogle: 'Prihlásiť sa cez Google', enterGuest: 'Pokračovať ako hosť',
  }),
  ro: makeLang({
    navHome: 'Acasă', navMarketplace: 'Piață', navLeasing: 'Leasing', navGallery: 'Galerie',
    visitApp: 'Vizitează aplicația', signInGoogle: 'Conectare cu Google', enterGuest: 'Continuă ca vizitator',
  }),
  hu: makeLang({
    navHome: 'Kezdőlap', navMarketplace: 'Piactér', navLeasing: 'Lízing', navGallery: 'Galéria',
    visitApp: 'Alkalmazás megnyitása', signInGoogle: 'Bejelentkezés Google-lel', enterGuest: 'Folytatás vendégként',
  }),
  sv: makeLang({
    navHome: 'Hem', navMarketplace: 'Marknadsplats', navLeasing: 'Leasing', navGallery: 'Galleri',
    visitApp: 'Besök app', signInGoogle: 'Logga in med Google', enterGuest: 'Fortsätt som gäst',
  }),
  no: makeLang({
    navHome: 'Hjem', navMarketplace: 'Markedsplass', navLeasing: 'Leasing', navGallery: 'Galleri',
    visitApp: 'Besøk app', signInGoogle: 'Logg inn med Google', enterGuest: 'Fortsett som gjest',
  }),
  da: makeLang({
    navHome: 'Hjem', navMarketplace: 'Markedsplads', navLeasing: 'Leasing', navGallery: 'Galleri',
    visitApp: 'Besøg app', signInGoogle: 'Log ind med Google', enterGuest: 'Fortsæt som gæst',
  }),
  fi: makeLang({
    navHome: 'Etusivu', navMarketplace: 'Kauppapaikka', navLeasing: 'Leasing', navGallery: 'Galleria',
    visitApp: 'Avaa sovellus', signInGoogle: 'Kirjaudu Googlella', enterGuest: 'Jatka vieraana',
  }),
  tr: makeLang({
    navHome: 'Ana Sayfa', navMarketplace: 'Pazaryeri', navLeasing: 'Leasing', navGallery: 'Galeri',
    visitApp: 'Uygulamayı aç', signInGoogle: 'Google ile giriş yap', enterGuest: 'Misafir olarak devam et',
  }),
  ar: makeLang({
    navHome: 'الرئيسية', navMarketplace: 'السوق', navLeasing: 'التأجير', navGallery: 'المعرض',
    navInfo: 'معلومات', visitApp: 'افتح التطبيق', signInGoogle: 'تسجيل الدخول عبر Google',
    enterGuest: 'الدخول كضيف', openPlatform: 'افتح المنصة',
  }),
  hi: makeLang({
    navHome: 'होम', navMarketplace: 'मार्केटप्लेस', navLeasing: 'लीज़िंग', navGallery: 'गैलरी',
    visitApp: 'ऐप खोलें', signInGoogle: 'Google से साइन इन करें', enterGuest: 'अतिथि के रूप में जारी रखें',
  }),
  zh: makeLang({
    navHome: '首页', navMarketplace: '市场', navLeasing: '租赁', navGallery: '图库',
    navInfo: '信息', visitApp: '访问应用', signInGoogle: '使用 Google 登录', enterGuest: '以访客身份进入',
    openPlatform: '打开平台',
  }),
  ja: makeLang({
    navHome: 'ホーム', navMarketplace: 'マーケット', navLeasing: 'リース', navGallery: 'ギャラリー',
    visitApp: 'アプリを開く', signInGoogle: 'Googleでログイン', enterGuest: 'ゲストとして続行',
  }),
  ko: makeLang({
    navHome: '홈', navMarketplace: '마켓플레이스', navLeasing: '리스', navGallery: '갤러리',
    visitApp: '앱 방문', signInGoogle: 'Google로 로그인', enterGuest: '게스트로 계속',
  }),
  sw: makeLang({
    navHome: 'Nyumbani', navMarketplace: 'Soko', navLeasing: 'Ukodishaji', navGallery: 'Matunzio',
    visitApp: 'Tembelea programu', signInGoogle: 'Ingia na Google', enterGuest: 'Endelea kama mgeni',
  }),
};

interface I18nContextValue {
  pref: LanguagePref;
  lang: Lang;
  setPref: (next: LanguagePref) => void;
  t: Translations;
}

const I18nContext = React.createContext<I18nContextValue>({
  pref: 'pl',
  lang: 'pl',
  setPref: () => {},
  t: PL,
});

const STORAGE_KEY = 'mtc_lang_pref';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pref, setPrefState] = React.useState<LanguagePref>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as LanguagePref | null;
      if (saved === 'auto' || (saved && SUPPORTED_LANGS.includes(saved as Lang))) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    // Polish is the default language per user request
    return 'pl';
  });

  const lang: Lang = pref === 'auto' ? detectBrowserLang() : pref;

  React.useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  const setPref = React.useCallback((next: LanguagePref) => {
    setPrefState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = React.useMemo(
    () => ({ pref, lang, setPref, t: DICTIONARIES[lang] || PL }),
    [pref, lang, setPref],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  return React.useContext(I18nContext);
}

export const LanguageSwitcher: React.FC<{ variant?: 'dark' | 'light' }> = ({
  variant = 'dark',
}) => {
  const { pref, lang, setPref } = useI18n();
  const isDark = variant === 'dark';

  return (
    <label
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
        isDark
          ? 'border-white/25 bg-[#052D1D]/60 text-white hover:border-[#C8A246]'
          : 'border-[#D4DED7] bg-white text-[#083B26] hover:border-[#C8A246]'
      }`}
      title={`Język / Language (${lang.toUpperCase()} — 192 kraje)`}
    >
      <Globe className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-[#E2C572]' : 'text-[#08442C]'}`} />
      <select
        value={pref}
        onChange={(e) => setPref(e.target.value as LanguagePref)}
        aria-label="Wybór języka / Language (192 countries)"
        className={`bg-transparent text-xs font-semibold focus:outline-none cursor-pointer pr-0.5 max-w-[138px] ${
          isDark ? 'text-white [&>option]:text-[#083B26] [&>option]:bg-white' : 'text-[#083B26]'
        }`}
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {pref === 'auto' && opt.value === 'auto'
              ? `AUTO (${lang.toUpperCase()})`
              : `${opt.short} · ${opt.label}`}
          </option>
        ))}
      </select>
    </label>
  );
};
