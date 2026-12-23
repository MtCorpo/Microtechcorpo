import logoMkFit from '../assets/logos/mk_fit.jpg';
import logoMkSport from '../assets/logos/mk_sport.jpg';
import logoMtcWork from '../assets/logos/mtc_work.jpg';
import logoGhostDrive from '../assets/logos/ghost_drive.jpg';
import logoMmt from '../assets/logos/mmt.jpg';
import logoMkExpress from '../assets/logos/mk_express.jpg';
import logoMtcOs from '../assets/logos/mtc_os.jpg';
import logoRecGlobalEco from '../assets/logos/rec_global_eco.jpg';
import logoDillo from '../assets/logos/dillocrocodillo.jpg';
import logoMicroTechCorpo from '../assets/logos/microtechcorpo.jpg';
import type {
  FleetEntity,
  LeasingOffer,
  LicenseRecord,
  Offer,
  PartnerAgreement,
  VenueProject,
} from '../types';

export const MAIN_LOGO = logoMicroTechCorpo;

export const ENTITY_LOGOS: Record<string, string> = {
  'MK-FIT': logoMkFit,
  'MK-SPORT': logoMkSport,
  WORK: logoMtcWork,
  GHOST: logoGhostDrive,
  MMT: logoMmt,
  'MK-EXP': logoMkExpress,
  'MTC-OS': logoMtcOs,
  REC: logoRecGlobalEco,
  DILLO: logoDillo,
  MICROTECHCORPO: logoMicroTechCorpo,
};

export function getEntityLogo(entityId: string): string {
  return ENTITY_LOGOS[entityId] || MAIN_LOGO;
}

export interface EntityProfile {
  headline: string;
  whatWeDo: string[];
  lookingFor: string[];
  galleryHint: string;
}

export const ENTITY_PROFILES: Record<string, EntityProfile> = {
  MMT: {
    headline: 'Cyfrowa platforma telemedyczna i licencyjna sieć aptek oraz sklepików CBD/THC',
    whatWeDo: [
      'Obsługa konsultacji telemedycznych Zero-Data e-Rx bez przechowywania wrażliwych danych pacjenta.',
      'Tworzenie i licencjonowanie lokali: apteki konopne, sklepiki CBD/THC, strefy S2 oraz recepcje NFC Lounge.',
      'Automatyczny fallback „Zielona Strefa” MK Express na rynkach o ograniczonych regulacjach.',
    ],
    lookingFor: [
      'Inwestorów i franczyzobiorców pod otwarcie gotowych lokali aptecznych i sklepików CBD/THC.',
      'Partnerów nieruchomościowych oraz deweloperów z lokalami w centrach miast.',
      'Lekarzy, farmaceutów i dostawców certyfikowanych produktów medycznych.',
      'Kierowców i firmy leasingowe do obsługi pojazdów medycznych MMT.',
    ],
    galleryHint: 'Wnętrza lokali aptecznych, strefy NFC, gabinety konsultacyjne, pojazdy medyczne i oferty licencyjne.',
  },
  GHOST: {
    headline: 'Ekskluzywny przewóz osób globalnie, auta 1M+, helikoptery i odrzutowce',
    whatWeDo: [
      'Międzynarodowy przewóz VIP dla zarządów, inwestorów i gości projektów deweloperskich.',
      'Pośrednictwo leasingowe i najem pojazdów luksusowych w cenach od 1 mln PLN wzwyż.',
      'Organizacja leasingu i transferów helikopterami oraz odrzutowcami biznesowymi przez MTC OS.',
    ],
    lookingFor: [
      'Producentów, dealerów OEM oraz firmy leasingowe oferujące pojazdy luksusowe (1M+).',
      'Operatorów lotniczych (helikoptery, odrzutowce biznesowe) do współpracy prowizyjnej.',
      'Szoferów VIP i partnerów flotowych na rynkach europejskich i globalnych.',
      'Deweloperów i klientów korporacyjnych zainteresowanych obsługą transportową VIP.',
    ],
    galleryHint: 'Zdjęcia limuzyn VIP, helikopterów, odrzutowców, flot partnerskich i ofert leasingowych.',
  },
  DILLO: {
    headline: 'Cyfrowa platforma społecznościowo-edukacyjno-informacyjna i eco streetwear NFC',
    whatWeDo: [
      'Programy edukacyjne i informacyjne poświęcone ochronie przyrody oraz herpetologii.',
      'Budowa społeczności wokół ekologii, ogrodów zoologicznych i świadomego stylu życia.',
      'Projektowanie certyfikowanej odzieży eco streetwear z tagami autentyczności NFC.',
    ],
    lookingFor: [
      'Ogrody zoologiczne, fundacje edukacyjne i instytucje przyrodnicze do partnerstw.',
      'Producentów odzieży organicznej, szwalnie i partnerów technologii NFC.',
      'Inwestorów pod showroomy edukacyjno-sprzedażowe DilloCrocoDillo.',
      'Twórców treści, ambasadorów i lokalne społeczności ekologiczne.',
    ],
    galleryHint: 'Showroomy edukacyjne, kolekcje odzieży NFC, współprace z zoo i wydarzenia społecznościowe.',
  },
  'MK-EXP': {
    headline: 'Sieć lokali śniadaniowych obsługi ekspresowej z własną siecią logistyczną EV',
    whatWeDo: [
      'Prowadzenie ekspresowych lokali śniadaniowych (zamówienia do ręki oraz abonamentowe).',
      'Rozbudowa infrastruktury miejskiej pod pojazdy elektryczne i „Zielone Strefy” MK Express.',
      'Ekspresowe dostawy wody, protein i posiłków treningowych dla użytkowników MK AI Fit.',
    ],
    lookingFor: [
      'Franczyzobiorców i właścicieli lokali pod otwarcie punktów śniadaniowych MK Express.',
      'Kurierów z pojazdami elektrycznymi oraz partnerów infrastruktury ładowania EV.',
      'Dostawców świeżych składników, kawy i żywności funkcjonalnej.',
      'Deweloperów planujących zielone strefy przy inwestycjach mieszkaniowych i biurowych.',
    ],
    galleryHint: 'Lokale śniadaniowe, zielone strefy EV, pojazdy kurierskie i przykładowe oferty abonamentowe.',
  },
  'MK-SPORT': {
    headline: 'Platforma kontroli formy sportowców z marketplace 192 krajów i AI dietetykiem',
    whatWeDo: [
      'Monitorowanie i utrzymywanie formy dla sportowców amatorskich oraz zawodowych.',
      'Obsługa globalnego marketplace renomowanych marek sportowych w 192 krajach.',
      'Wsparcie AI dietetyka opracowującego spersonalizowane plany żywieniowe dla sportowców.',
    ],
    lookingFor: [
      'Renomowane marki sprzętu sportowego, odzieży i suplementacji do marketplace.',
      'Kluby sportowe, trenerów personalnych i dietetyków do współpracy B2B.',
      'Producentów zainteresowanych sprzedażą międzynarodową na 192 rynkach.',
      'Inwestorów skalujących infrastrukturę e-commerce i AI w branży sportowej.',
    ],
    galleryHint: 'Zdjęcia sprzętu, ofert marek partnerskich, współpracy z klubami i wydarzeń sportowych.',
  },
  'MK-FIT': {
    headline: 'Globalna platforma treningowa z kontrolą zdrowienia i dostawami podczas treningu',
    whatWeDo: [
      'Kontrola treningu, regeneracji, zdrowienia i codziennego żywienia w 192 krajach.',
      'Marketplace odżywek, akcesoriów treningowych i usług wellness.',
      'Ekspresowe dostawy wody, protein i żywności treningowej w trakcie zajęć przez MK Express.',
    ],
    lookingFor: [
      'Siłownie, studia fitness i fizjoterapeutów zainteresowanych integracją dostaw MK Express.',
      'Producentów protein, izotoników, wody i żywności funkcjonalnej.',
      'Partnerów logistycznych obsługujących szybkie dostawy miejskie.',
      'Inwestorów i ambasadorów zdrowia oraz aktywnego stylu życia.',
    ],
    galleryHint: 'Strefy treningowe, pakiety żywieniowe, dostawy MK Express i partnerzy fitness.',
  },
  REC: {
    headline: 'Autonomiczny recykling u klienta, mobilne fabryki i marketplace budowlany',
    whatWeDo: [
      'Autonomiczny recykling i przetwórstwo odpadów budowlanych, tekstylnych oraz papierowych prosto u klienta.',
      'Własny marketplace z produktami z odzysku oraz akcesoriami montażowo-budowlanymi.',
      'Wynajem i leasing mobilnych fabryk produkcyjno-przetwórczych dla firm i samorządów.',
    ],
    lookingFor: [
      'Firmy budowlane, deweloperów i zakłady produkcyjne szukające recyklingu na miejscu.',
      'Producentów narzędzi i akcesoriów montażowo-budowlanych do naszego marketplace.',
      'Inwestorów i operatorów zainteresowanych najmem mobilnych fabryk Rec Global Eco.',
      'Producentów podwozi ciężarowych, maszyn przemysłowych i partnerów leasingowych.',
    ],
    galleryHint: 'Mobilne fabryki przetwórcze, pojazdy ciężarowe, produkty z recyklingu i akcesoria budowlane.',
  },
  'MTC-OS': {
    headline: 'Centralny system nadzoru prawnego, podatkowego, księgowego i inwestycyjnego',
    whatWeDo: [
      'Nadzór nad zgodnością prawną, podatkową i strategiczną wszystkich podmiotów ekosystemu.',
      'Tworzenie i obsługa umów partnerskich, przedumów, wniosków oraz rozliczeń zaliczek.',
      'Prowadzenie ksiąg rachunkowych całego systemu oraz przygotowanie ofert deweloperskich i inwestycyjnych.',
    ],
    lookingFor: [
      'Inwestorów indywidualnych i instytucjonalnych (małe oraz duże projekty).',
      'Deweloperów poszukujących kompleksowej obsługi prawno-inwestycyjnej i marketingowej.',
      'Kancelarie prawne, biura rachunkowe i audytorów międzynarodowych.',
      'Producentów oraz partnerów B2B gotowych na podpisanie umowy ekosystemowej.',
    ],
    galleryHint: 'Realizacje deweloperskie, prezentacje inwestycyjne, dokumentacja ofertowa i siedziby.',
  },
  WORK: {
    headline: 'Globalny rynek pracy, rekrutacja transgraniczna i obsługa kadrowa MTC Grupa',
    whatWeDo: [
      'Rekrutacja pracowników, kurierów EV, specjalistów i partnerów B2B dla wszystkich spółek MTC.',
      'Obsługa ofert transgranicznych w Europie i na rynkach globalnych.',
      'Prosty i przejrzysty system rozliczeń (BLIK Only) oraz weryfikacja kandydatów.',
    ],
    lookingFor: [
      'Kandydatów na stanowiska kurierskie EV, handlowe, medyczne, budowlane i techniczne.',
      'Pracodawców i podwykonawców poszukujących sprawdzonych zespołów B2B.',
      'Agencje rekrutacyjne i partnerów HR w krajach UE.',
      'Operatorów lokali MK Express, MMT oraz mobilnych jednostek Rec Eco.',
    ],
    galleryHint: 'Zdjęcia zespołów, środowisk pracy, szkoleń oraz aktualnych ofert zatrudnienia.',
  },
  MICROTECHCORPO: {
    headline: 'Centralny portal i hub ekosystemu MicroTechCorpo — portfolio, inwestycje i flota',
    whatWeDo: [
      'Prezentacja wszystkich podmiotów, ofert B2B, leasingu i projektów inwestycyjnych grupy.',
      'Bezpośrednie przekierowania do aplikacji WWW całego ekosystemu MicroTechCorpo.',
      'Obsługa partnerów, inwestorów i administratorów w jednym spójnym panelu.',
    ],
    lookingFor: [
      'Inwestorów strategicznych oraz partnerów biznesowych B2B.',
      'Kontrahentów, producentów i dostawców technologii.',
      'Przedstawicieli regionalnych na rynkach europejskich i globalnych.',
    ],
    galleryHint: 'Prezentacje grupy MicroTechCorpo, wydarzenia, dokumentacja i realizacje.',
  },
};

export const MTC_ASSETS = {
  logoMkFit,
  logoMkSport,
  logoMtcWork,
  logoGhostDrive,
  logoMmt,
  logoMkExpress,
  logoMtcOs,
  logoRecGlobalEco,
  logoDillo,
  logoMicroTechCorpo,
};

/**
 * Exact GitHub Pages host paths (including /dist/ subpaths where applicable).
 * All 10 MicroTechCorpo ecosystem apps are now hosted on mtcorpo.github.io.
 */
export const GITHUB_PAGES_REPOS: Record<string, string> = {
  'MTC-OS': 'Mtcos/',
  REC: 'Rge/rec-global-eco-hub/dist/',
  MMT: 'Mmt/',
  GHOST: 'Ghost-Drive-/ghost-drive-elite/dist/',
  'MK-EXP': 'Mk-express/',
  'MK-SPORT': 'Mk-ai-sport-/',
  'MK-FIT': 'Mtc-ai-sport-/',
  WORK: 'MtcWork/',
  MICROTECHCORPO: 'Microtechcorpo/dist/app.html',
  DILLO: 'Dcd/',
};

const CONFIRMED_LIVE_URLS: Record<string, string> = {
  'MTC-OS': 'https://mtcorpo.github.io/Mtcos/',
  REC: 'https://mtcorpo.github.io/Rge/rec-global-eco-hub/dist/',
  MMT: 'https://mtcorpo.github.io/Mmt/',
  GHOST: 'https://mtcorpo.github.io/Ghost-Drive-/ghost-drive-elite/dist/',
  'MK-EXP': 'https://mtcorpo.github.io/Mk-express/',
  'MK-SPORT': 'https://mtcorpo.github.io/Mk-ai-sport-/',
  'MK-FIT': 'https://mtcorpo.github.io/Mtc-ai-sport-/',
  WORK: 'https://mtcorpo.github.io/MtcWork/',
  MICROTECHCORPO: 'https://mtcorpo.github.io/Microtechcorpo/dist/app.html',
  DILLO: 'https://mtcorpo.github.io/Dcd/',
};

function detectGithubPagesOwner(): string | null {
  const envOwner = (import.meta.env.VITE_GITHUB_OWNER as string | undefined)?.trim();
  const envAuto = import.meta.env.VITE_AUTO_GITHUB_PAGES === 'true';
  if (envAuto && envOwner) return envOwner.toLowerCase();

  if (typeof window !== 'undefined') {
    const host = window.location.hostname.toLowerCase();
    if (host.endsWith('.github.io')) {
      return host.slice(0, -'.github.io'.length);
    }
    if (host === 'microtechcorpo.pl' || host.endsWith('.microtechcorpo.pl')) {
      return envOwner ? envOwner.toLowerCase() : 'mtcorpo';
    }
  }
  return null;
}

export function resolveEntityHostUrl(entityId: string, fallbackUrl = ''): string {
  const owner = detectGithubPagesOwner();
  const repoPath = GITHUB_PAGES_REPOS[entityId];
  if (owner && repoPath) {
    return `https://${owner}.github.io/${repoPath}`;
  }
  if (CONFIRMED_LIVE_URLS[entityId]) {
    return CONFIRMED_LIVE_URLS[entityId];
  }
  return fallbackUrl;
}

const RAW_INITIAL_FLEET: FleetEntity[] = [
  {
    id: 'MTC-OS',
    name: 'MTC OS',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Mtcos',
    url: 'https://mtcorpo.github.io/Mtcos/',
    compliance: 'Nadzór Prawno-Podatkowy',
    sector: 'Nadzór, Księgi & Inwestycje',
    status: 'active',
    desc: 'System nadzoru i regulacji prawnych, podatkowych i strategicznych weryfikujących działania podmiotów. Tworzenie umów partnerskich, przedumów, wniosków, rozliczeń księgowych całego systemu oraz ofert deweloperskich i inwestycyjnych.',
  },
  {
    id: 'REC',
    name: 'Rec Global Eco',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Rge/rec-global-eco-hub/dist',
    url: 'https://mtcorpo.github.io/Rge/rec-global-eco-hub/dist/',
    compliance: 'Eco / Prefab / Mobilne Fabryki',
    sector: 'Recykling & Budownictwo',
    status: 'active',
    desc: 'Autonomiczny system recyklingu i przetwórstwa odpadów budowlanych, tekstylnych oraz papierowych prosto u klienta. Własny marketplace z produktami i akcesoriami montażowo-budowlanymi oraz wynajem mobilnych fabryk produkcyjno-przetwórczych.',
  },
  {
    id: 'MMT',
    name: 'Micro Med Therapeutics',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Mmt',
    url: 'https://mtcorpo.github.io/Mmt/',
    compliance: 'Zero-Data e-Rx',
    sector: 'Telemedycyna & Apteki Konopne',
    status: 'active',
    desc: 'Cyfrowa platforma telemedyczna obsługująca i tworząca licencyjne lokale, apteki, sklepiki CBD/THC oraz apteki konopne na całym świecie. Licencje F1–F5, strefa S2 i bezpieczny fallback „Zielona Strefa” MK Express.',
  },
  {
    id: 'GHOST',
    name: 'Ghost Drive',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Ghost-Drive-/ghost-drive-elite/dist',
    url: 'https://mtcorpo.github.io/Ghost-Drive-/ghost-drive-elite/dist/',
    compliance: 'OEM Leasing Direct',
    sector: 'Przewóz VIP, 1M+ & Lotnictwo',
    status: 'active',
    desc: 'Ekskluzywny przewóz osób globalnie. Pośrednictwo leasingowe pojazdów luksusowych w cenach od 1 mln wzwyż, helikopterów i odrzutowców oraz cross-sell dla projektów deweloperskich.',
  },
  {
    id: 'MK-EXP',
    name: 'MK Express',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Mk-express',
    url: 'https://mtcorpo.github.io/Mk-express/',
    compliance: '192 Rynki Fallback',
    sector: 'Lokale Śniadaniowe & EV',
    status: 'active',
    desc: 'Sieć lokali śniadaniowych obsługi ekspresowej z własną siecią logistyczną, rozbudową infrastruktury miejskiej pod pojazdy elektryczne i „zielone strefy” MK Express przy lokalach obsługujących ekspresowe zamówienia do ręki i abonamentowe.',
  },
  {
    id: 'MK-SPORT',
    name: 'MK AI Sport',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Mk-ai-sport-',
    url: 'https://mtcorpo.github.io/Mk-ai-sport-/',
    compliance: '192 Kraje / AI Dietetyk',
    sector: 'Sport, Diety AI & Marketplace',
    status: 'active',
    desc: 'Platforma poświęcona kontrolowaniu i utrzymywaniu formy dla sportowców z obsługą marketplace w 192 krajach renomowanych marek oraz wsparciem AI dietetyka opracowującego diety sportowców.',
  },
  {
    id: 'MK-FIT',
    name: 'MTC AI Sport',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Mtc-ai-sport-',
    url: 'https://mtcorpo.github.io/Mtc-ai-sport-/',
    compliance: 'Zielona Strefa',
    sector: 'Trening, Zdrowienie & Dostawy',
    status: 'active',
    desc: 'Globalna platforma treningowa i marketplace w 192 krajach: kontrola zdrowienia, kontrola żywienia i ekspresowa obsługa żywieniowa przez MK Express (dostawy wody, protein i żywności treningowej podczas treningów).',
  },
  {
    id: 'WORK',
    name: 'MTC Work',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'MtcWork',
    url: 'https://mtcorpo.github.io/MtcWork/',
    compliance: 'BLIK Only',
    sector: 'Praca & Rekrutacja',
    status: 'active',
    desc: 'Rynek pracy, oferty transgraniczne i obsługa kadrowa dla całej sieci MicroTechCorpo z zachowaniem prostych zasad rozliczeń.',
  },
  {
    id: 'MICROTECHCORPO',
    name: 'MicroTechCorpo',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Microtechcorpo/dist/app.html',
    url: 'https://mtcorpo.github.io/Microtechcorpo/dist/app.html',
    compliance: 'Hub Główny',
    sector: 'Portfolio & Ekosystem WWW',
    status: 'active',
    desc: 'Główna aplikacja portfelowa MicroTechCorpo — centralny punkt dostępu do podmiotów, ofert B2B, leasingu i dokumentacji całej grupy.',
  },
  {
    id: 'DILLO',
    name: 'DilloCrocoDillo',
    tag: 'GitHub Pages',
    hostType: 'GitHub Pages',
    repo: 'Dcd',
    url: 'https://mtcorpo.github.io/Dcd/',
    compliance: 'NFC / Zero-Data',
    sector: 'Społeczność, Edukacja & NFC',
    status: 'active',
    desc: 'Cyfrowa platforma społecznościowo-edukacyjno-informacyjna: ochrona przyrody, herpetologia, partnerstwa zoo, eco streetwear NFC i baza wiedzy dla społeczności.',
  },
];

export const INITIAL_FLEET: FleetEntity[] = RAW_INITIAL_FLEET.map((entity) => {
  const autoUrl = resolveEntityHostUrl(entity.id, entity.url);
  return {
    ...entity,
    url: autoUrl,
  };
});

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'off-mmt-pharmacy',
    entityId: 'MMT',
    sector: 'Micro Med Therapeutics',
    title: 'Licencyjna Apteka Konopna & Sklepik CBD/THC (Zero-Data e-Rx)',
    summary: 'Gotowy pakiet uruchomienia licencyjnego lokalu telemedycznego z dostępem NFC, strefą S2 i automatycznym przełączeniem na format MK Express tam, gdzie wymagają tego przepisy.',
    priceLabel: '2 400 EUR / mc',
    marketScope: 'Rynki regulowane globalnie',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-mkexp-zone',
    entityId: 'MK-EXP',
    sector: 'MK Express',
    title: 'Lokal Śniadaniowy MK Express + Zielona Strefa EV',
    summary: 'Ekspresowa obsługa do ręki i w abonamencie wraz z infrastrukturą ładowania pojazdów elektrycznych oraz węzłem dla kurierów miejskich.',
    priceLabel: '1 650 EUR / mc',
    marketScope: '192 kraje',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-mksport-diet',
    entityId: 'MK-SPORT',
    sector: 'MK AI Sport',
    title: 'Pakiet Sportowy Pro + AI Dietetyk (Marketplace 192 kraje)',
    summary: 'Kontrola formy sportowców, personalizowane diety AI oraz dostęp do renomowanych marek odżywek i sprzętu sportowego.',
    priceLabel: 'od 49 EUR / mc',
    marketScope: '192 kraje',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-mkfit-live',
    entityId: 'MK-FIT',
    sector: 'MK AI Fit',
    title: 'Abonament Treningowy z Dostawą Wody & Protein podczas Treningu',
    summary: 'Monitoring zdrowienia i żywienia połączony z ekspresową dostawą wody, protein oraz posiłków treningowych realizowaną przez MK Express.',
    priceLabel: 'od 69 EUR / mc',
    marketScope: '192 kraje',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-rec-tools',
    entityId: 'REC',
    sector: 'Narzędzia Budowlane',
    title: 'Zestaw Produktów i Akcesoriów Montażowo-Budowlanych Rec Eco',
    summary: 'Elementy z autonomicznego recyklingu odpadów budowlanych, tekstylnych i papierowych prosto u klienta oraz narzędzia montażowe dla ekip i deweloperów.',
    priceLabel: 'od 1 200 EUR / paleta',
    marketScope: 'UE / Global',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-dillo-edu',
    entityId: 'DILLO',
    sector: 'DilloCrocoDillo',
    title: 'Partnerstwo Edukacyjne & Kolekcja Eco Streetwear NFC',
    summary: 'Dostęp do platformy społecznościowo-edukacyjnej DilloCrocoDillo, materiałów dla ogrodów zoologicznych oraz certyfikowanej odzieży z tagiem NFC.',
    priceLabel: 'od 185 EUR / pakiet',
    marketScope: 'Global',
    status: 'published',
    featured: false,
  },
  {
    id: 'off-mtcos-dev',
    entityId: 'MTC-OS',
    sector: 'Oferty Deweloperskie',
    title: 'Pakiet Inwestycyjno-Deweloperski MTC Grupa (Przedumowa + Księgi)',
    summary: 'Kompleksowe przygotowanie oferty deweloperskiej, weryfikacja prawno-podatkowa MTC OS, wzór przedumowy i obsługa wpłaty zaliczek.',
    priceLabel: 'od 5 000 EUR zaliczka',
    marketScope: 'PL / DE / NL / ES',
    status: 'published',
    featured: true,
  },
  {
    id: 'off-work-courier',
    entityId: 'WORK',
    sector: 'MTC Work',
    title: 'Kurier Ekspresowy EV / Operator Zielonej Strefy',
    summary: 'Rekrutacja transgraniczna do obsługi ekspresowych dostaw MK Express i treningowych MK AI Fit. Rozliczenie BLIK Only.',
    priceLabel: '4 400 – 7 200 PLN / mc',
    marketScope: 'Polska / UE',
    status: 'published',
    featured: false,
  },
];

export const INITIAL_LEASING_OFFERS: LeasingOffer[] = [
  {
    id: 'ls-ghost-sclass',
    entityId: 'GHOST',
    category: 'ghost_luxury',
    manufacturer: 'Mercedes-Maybach / OEM Direct',
    title: 'Limuzyna Executive 1M+ — Flota Ghost Drive VIP',
    specs: 'Segment 1 mln PLN+, pełny serwis, obsługa szoferów VIP, ubezpieczenie międzynarodowe i cross-sell dla deweloperów.',
    priceValue: 'od 1 250 000 PLN',
    monthlyRate: 'od 16 900 PLN / mc',
    status: 'approved',
  },
  {
    id: 'ls-ghost-heli',
    entityId: 'GHOST',
    category: 'aviation',
    manufacturer: 'Airbus Corporate Helicopters',
    title: 'Pośrednictwo Leasingowe — Helikopter VIP & Transfer Lotniczy',
    specs: 'Kabina VIP 6–8 miejsc, zasięg regionalny, pełna obsługa operatora i umowy leasingowe przez MTC OS.',
    priceValue: 'od 4 800 000 EUR',
    monthlyRate: 'Wycena indywidualna OEM',
    status: 'approved',
  },
  {
    id: 'ls-ghost-jet',
    entityId: 'GHOST',
    category: 'aviation',
    manufacturer: 'Bombardier / Gulfstream Partner',
    title: 'Odrzutowiec Biznesowy — Leasing Operacyjny Global',
    specs: 'Transfery międzykontynentalne dla zarządów, inwestorów i delegacji deweloperskich na 192 rynkach.',
    priceValue: 'od 14 500 000 EUR',
    monthlyRate: 'Wycena indywidualna OEM',
    status: 'approved',
  },
  {
    id: 'ls-mmt-fleet',
    entityId: 'MMT',
    category: 'mmt_clinic',
    manufacturer: 'Volkswagen Commercial / OEM',
    title: 'Pojazd Medyczny & Obsługowy dla Aptek i Lokali MMT',
    specs: 'Zabudowa chłodnicza S2, monitoring strefy bezpieczeństwa, finansowanie dla franczyzobiorców Micro Med Therapeutics.',
    priceValue: '245 000 PLN netto',
    monthlyRate: 'od 3 200 PLN / mc',
    status: 'approved',
  },
  {
    id: 'ls-mkexp-ev',
    entityId: 'MK-EXP',
    category: 'mk_ev_courier',
    manufacturer: 'Renault / Rivian Urban EV',
    title: 'Elektryczny Pojazd Kurierski do Zielonych Stref MK Express',
    specs: 'Zasięg miejski 240 km, moduł izotermiczny na śniadania, wodę i proteiny treningowe MK AI Fit.',
    priceValue: '168 000 PLN netto',
    monthlyRate: 'od 2 150 PLN / mc',
    status: 'approved',
  },
  {
    id: 'ls-rec-factory',
    entityId: 'REC',
    category: 'rec_mobile_factory',
    manufacturer: 'Rec Global Eco Heavy Systems',
    title: 'Mobilna Fabryka Produkcyjno-Przetwórcza na Podwoziu Ciężarowym',
    specs: 'Autonomiczne przetwarzanie odpadów budowlanych, tekstylnych i papierowych bezpośrednio u klienta — najem lub leasing z odbiorem gotowego produktu.',
    priceValue: '1 850 000 PLN netto',
    monthlyRate: 'od 24 500 PLN / mc',
    status: 'approved',
  },
];

export const INITIAL_AGREEMENTS: PartnerAgreement[] = [
  {
    id: 'agr-rec-01',
    entityId: 'REC',
    agreementType: 'partnerstwo_producenta',
    companyName: 'NordPrefab Tools GmbH',
    subject: 'Dystrybucja narzędzi montażowo-budowlanych w Marketplace Rec Eco',
    amountLabel: 'Model prowizyjny 12%',
    notes: 'Gotowa integracja katalogu pod kategorie narzędzi i akcesoriów budowlanych.',
    status: 'approved',
  },
  {
    id: 'agr-mmt-02',
    entityId: 'MMT',
    agreementType: 'przedumowa',
    companyName: 'Helvetia Wellness Group',
    subject: 'Przedumowa otwarcia apteki konopnej i punktu Zero-Data e-Rx',
    amountLabel: '15 000 EUR zaliczka',
    notes: 'Weryfikacja prawna MTC OS w toku przed wydaniem licencji F3.',
    status: 'pending',
  },
];

export const INITIAL_LICENSES: LicenseRecord[] = [
  {
    id: 'lic-f1',
    code: 'F1',
    entityId: 'MMT',
    title: 'Licencja F1 — Telemedycyna & Konsultacje Zero-Data',
    tier: 'Tier F1',
    marketRule: 'Wersja podstawowa Zero-Data e-Rx (bez magazynowania danych pacjenta).',
    termsText: 'Licencja obejmuje dostęp do platformy telemedycznej Micro Med Therapeutics, politykę Zero-Data oraz integrację z centralnym rejestrem MTC OS.',
    monthlyFee: '890 EUR / mc',
    githubPath: 'data/licenses/F1-telemed.json',
    syncStatus: 'synced',
    version: 'v1.4',
  },
  {
    id: 'lic-f2',
    code: 'F2',
    entityId: 'MK-EXP',
    title: 'Licencja F2 — Zielona Strefa & MK Express Fallback',
    tier: 'Tier F2',
    marketRule: '192 rynki fallback — lokal śniadaniowy, EV i dostawy treningowe.',
    termsText: 'Uprawnia do uruchomienia lokalu MK Express wraz z zieloną strefą pojazdów elektrycznych, obsługą abonamentową oraz dostawami dla MK AI Fit.',
    monthlyFee: '1 250 EUR / mc',
    githubPath: 'data/licenses/F2-mk-express.json',
    syncStatus: 'synced',
    version: 'v2.1',
  },
  {
    id: 'lic-f3',
    code: 'F3',
    entityId: 'MMT',
    title: 'Licencja F3 — Apteka Konopna, Lounge & Strefa S2',
    tier: 'Tier F3',
    marketRule: 'Weryfikacja lokalna + sklepik CBD/THC + dostęp NFC Lounge.',
    termsText: 'Rozszerza F1 o gotowy lokal apteki konopnej / sklepiku CBD/THC ze strefą S2 i kontrolą dostępu NFC. Synchronizowana z repozytorium Mmt.',
    monthlyFee: '2 400 EUR / mc',
    githubPath: 'data/licenses/F3-lounge-s2.json',
    syncStatus: 'pending',
    version: 'v1.8',
  },
  {
    id: 'lic-f4',
    code: 'F4',
    entityId: 'DILLO',
    title: 'Licencja F4 — DilloCrocoDillo Edukacja & NFC Merch',
    tier: 'Tier F4',
    marketRule: 'Platforma społecznościowo-edukacyjna + autoryzowany tag NFC.',
    termsText: 'Obejmuje prawa do ekspozycji marki DilloCrocoDillo, kolekcji streetwearu organicznego z tagami NFC oraz programów edukacyjnych dla zoo.',
    monthlyFee: '1 100 EUR / mc',
    githubPath: 'data/licenses/F4-dillo-nfc.json',
    syncStatus: 'synced',
    version: 'v1.2',
  },
  {
    id: 'lic-f5',
    code: 'F5',
    entityId: 'REC',
    title: 'Licencja F5 — Rec Global Eco Mobilne Fabryki & Prefab',
    tier: 'Tier F5',
    marketRule: 'Autonomiczny recykling u klienta + marketplace budowlany.',
    termsText: 'Licencja przemysłowa umożliwiająca eksploatację mobilnych fabryk produkcyjno-przetwórczych Rec Global Eco oraz sprzedaż akcesoriów budowlanych.',
    monthlyFee: '3 600 EUR / mc',
    githubPath: 'data/licenses/F5-rec-prefab.json',
    syncStatus: 'synced',
    version: 'v1.0',
  },
];

export const INITIAL_VENUES: VenueProject[] = [
  {
    id: 'vp-waw-mmt',
    entityId: 'MMT',
    title: 'Micro Med Therapeutics Apteka & Lounge — Śródmieście',
    city: 'Warszawa',
    country: 'Polska',
    areaSqm: 94,
    budgetEur: 68000,
    floorplanRef: 'RZUT-MMT-WAW-01.pdf',
    notes: 'Przeszklenie frontowe, strefa recepcji NFC, magazyn S2 oraz wydzielony gabinet konsultacji telemedycznych Zero-Data.',
    status: 'deployed',
  },
  {
    id: 'vp-ber-mkexp',
    entityId: 'MK-EXP',
    title: 'MK Express Cafe — Zielona Strefa EV Mitte',
    city: 'Berlin',
    country: 'Niemcy',
    areaSqm: 72,
    budgetEur: 54000,
    floorplanRef: 'RZUT-MKEXP-BER-04.pdf',
    notes: 'Ładowarki miejskie EV, punkt kurierów rowerowych i bar śniadaniowy z obsługą abonamentową oraz dostawami wody/protein.',
    status: 'approved',
  },
  {
    id: 'vp-gda-dillo',
    entityId: 'DILLO',
    title: 'DilloCrocoDillo Conservatory Showroom',
    city: 'Gdańsk',
    country: 'Polska',
    areaSqm: 140,
    budgetEur: 92000,
    floorplanRef: 'RZUT-DILLO-GDA-02.pdf',
    notes: 'Przeszklony pawilon edukacyjno-informacyjny przy strefie nadmorskiej połączony ze sklepem eco streetwear NFC.',
    status: 'approved',
  },
  {
    id: 'vp-ams-rec',
    entityId: 'REC',
    title: 'Rec Global Eco Mobilna Stacja Przetwórstwa',
    city: 'Rotterdam',
    country: 'Holandia',
    areaSqm: 210,
    budgetEur: 145000,
    floorplanRef: 'RZUT-REC-RTM-07.pdf',
    notes: 'Baza dla mobilnych fabryk recyklingu odpadów budowlanych, tekstylnych i papierowych z magazynem akcesoriów.',
    status: 'pending',
  },
];
