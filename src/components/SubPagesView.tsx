import React from 'react';
import {
  Briefcase,
  Globe2,
  Handshake,
  FileCheck2,
  Truck,
  HeartPulse,
  ShoppingBag,
  Settings,
  Leaf,
  Coffee,
  ShieldCheck,
  Radio,
  Stethoscope,
  Apple,
  Bike,
  Shirt,
  Sprout,
  ArrowLeft,
} from 'lucide-react';
import type { LicenseRecord, Offer, PageRoute } from '../types';
import { getEntityLogo } from '../data/seedData';
import {
  ConservationThumbEmblem,
  MmtClinicIllustration,
  MkExpressCafeIllustration,
  TextilesThumbEmblem,
} from './MtcBrandIcons';
import { useI18n } from '../i18n';

/* ---------------- MTC WORK (Screenshot 2) ---------------- */
export const MtcWorkView: React.FC<{
  offers: Offer[];
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
}> = ({ offers, onNavigate, onOpenAi }) => {
  const { t } = useI18n();
  const workOffers = offers.filter((o) => o.entityId === 'WORK' || o.sector.toLowerCase().includes('praca'));

  const cards = [
    {
      title: 'Praca Globalna',
      icon: <Briefcase className="w-10 h-10 text-[#08442C]" strokeWidth={1.6} />,
      note: 'Oferty międzynarodowe w sieci podmiotów MTC Grupa.',
    },
    {
      title: 'Rekrutacja Transgraniczna',
      icon: <Globe2 className="w-10 h-10 text-[#08442C]" strokeWidth={1.6} />,
      note: 'Zatrudnienie transgraniczne PL / DE / NL / ES z rozliczeniem BLIK.',
    },
    {
      title: 'Obsługa Kadrowa B2B',
      icon: <Handshake className="w-10 h-10 text-[#08442C]" strokeWidth={1.6} />,
      note: 'Zespoły dla hubów MK Express, MTC Logistyka i montażu prefabrykatów.',
    },
    {
      title: 'Weryfikacja i Zgodność',
      icon: <FileCheck2 className="w-10 h-10 text-[#C8A246]" strokeWidth={1.6} />,
      note: 'Weryfikacja dokumentów zgodna z polityką Zero-Data i regułami 192 rynków.',
    },
  ];

  const categories = [
    { title: 'Logistyka i Transport', icon: <Truck className="w-5 h-5 text-white" /> },
    { title: 'Zdrowie i Opieka', icon: <HeartPulse className="w-5 h-5 text-white" /> },
    { title: 'Handel i Gastronomia', icon: <ShoppingBag className="w-5 h-5 text-white" /> },
    { title: 'Eko i Technika', icon: <Settings className="w-5 h-5 text-white" /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-10">
      <button
        onClick={() => onNavigate('marketplace')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t.backMarketplace}
      </button>

      <section className="text-center space-y-3">
        <div className="inline-flex bg-white border border-[#E2E7E4] rounded-2xl p-3 mb-1">
          <img
            src={getEntityLogo('WORK')}
            alt="MTC Work"
            referrerPolicy="no-referrer"
            className="h-20 w-auto object-contain"
          />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#08442C]">
          MTC WORK
        </h1>
        <p className="text-sm sm:text-base text-[#364A41] font-medium">
          Globalny Hub Zatrudnienia i Rekrutacji Transgranicznej
        </p>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* 2x2 Primary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {cards.map((c) => (
          <div key={c.title} className="mtc-card rounded-xl p-8 flex flex-col items-center text-center gap-4">
            <div className="h-12 flex items-center justify-center">{c.icon}</div>
            <h2 className="font-bold text-xl text-[#083B26]">{c.title}</h2>
            <p className="text-xs text-[#4B5F55] max-w-xs">{c.note}</p>
            <button
              onClick={() => onOpenAi('WORK', c.title)}
              className="px-5 py-2 rounded-md border border-[#C8A246] text-xs font-semibold text-[#083B26] hover:bg-[#08442C] hover:text-[#E2C572] hover:border-[#08442C] transition-colors"
            >
              {t.openPositions}
            </button>
          </div>
        ))}
      </div>

      {/* 4 Mini Sector Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.title}
            onClick={() => onOpenAi('WORK', `Sektor rekrutacji: ${cat.title}`)}
            className="mtc-card rounded-xl p-3.5 flex items-center gap-3 text-left"
          >
            <div className="w-11 h-11 rounded-lg bg-[#08442C] flex items-center justify-center shrink-0">
              {cat.icon}
            </div>
            <span className="font-semibold text-sm text-[#083B26] leading-tight">{cat.title}</span>
          </button>
        ))}
      </div>

      {workOffers.length > 0 && (
        <section className="space-y-3 pt-2">
          <h3 className="font-display text-xl font-bold text-[#08442C]">Aktualne oferty rekrutacyjne</h3>
          <div className="space-y-3">
            {workOffers.map((offer) => (
              <div key={offer.id} className="mtc-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-sm text-[#083B26]">{offer.title}</div>
                  <div className="text-xs text-[#4B5F55]">{offer.summary}</div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-xs font-semibold text-[#08442C] tabular-nums">{offer.priceLabel}</span>
                  <button
                    onClick={() => onNavigate('admin')}
                    className="px-3.5 py-2 rounded-lg bg-[#08442C] text-[#E2C572] text-xs font-semibold hover:bg-[#0D593A] whitespace-nowrap"
                  >
                    Zgłoś / Edytuj
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

/* ---------------- MMT • MK EXPRESS (Screenshot 3) ---------------- */
export const MmtMkExpressView: React.FC<{
  licenses: LicenseRecord[];
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
}> = ({ licenses, onNavigate, onOpenAi }) => {
  const { t } = useI18n();
  const mmtLicenses = licenses.filter((l) => l.entityId === 'MMT' || l.entityId === 'MK-EXP');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-10">
      <button
        onClick={() => onNavigate('marketplace')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t.backMarketplace}
      </button>

      <section className="text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#08442C]">
          MMT • MK EXPRESS
        </h1>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* Dual Feature Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Micro Med Therapeutics */}
        <article className="mtc-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-28 h-20 rounded-xl bg-white border border-[#EDF2EE] p-2 flex items-center justify-center">
                <img
                  src={getEntityLogo('MMT')}
                  alt="Micro Med Therapeutics"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h2 className="font-bold text-2xl text-[#083B26]">Micro Med Therapeutics</h2>
              <p className="text-sm text-[#4B5F55]">Telemedycyna i Apteki Konopne CBD/THC</p>
            </div>

            <div className="py-2">
              <MmtClinicIllustration />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#22382E] font-medium pt-2">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#08442C] shrink-0" /> E-recepty Zero-Data</div>
              <div className="flex items-center gap-2"><Radio className="w-4 h-4 text-[#08442C] shrink-0" /> Dostęp NFC Lounge</div>
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#C8A246] shrink-0" /> Strefa S2</div>
              <div className="flex items-center gap-2"><Stethoscope className="w-4 h-4 text-[#08442C] shrink-0" /> Licencjonowana Telemedycyna</div>
            </div>
          </div>

          <a
            href="https://mtcjodgn.github.io/Micro-Med-Therapeutics/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-white text-center text-sm font-semibold transition-colors"
          >
            {t.openPlatform}
          </a>
        </article>

        {/* MK Express */}
        <article className="mtc-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-28 h-20 rounded-xl bg-white border border-[#EDF2EE] p-2 flex items-center justify-center">
                <img
                  src={getEntityLogo('MK-EXP')}
                  alt="MK Express"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h2 className="font-bold text-2xl text-[#083B26]">MK Express</h2>
              <p className="text-sm text-[#4B5F55]">Lokale Śniadaniowe &amp; Zielona Strefa EV</p>
            </div>

            <div className="py-2">
              <MkExpressCafeIllustration />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#22382E] font-medium pt-2">
              <div className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#08442C] shrink-0" /> Model Zielona Strefa</div>
              <div className="flex items-center gap-2"><Coffee className="w-4 h-4 text-[#08442C] shrink-0" /> Zdrowe Śniadania i Kawa</div>
              <div className="flex items-center gap-2"><Apple className="w-4 h-4 text-[#08442C] shrink-0" /> Żywienie i Abonamenty</div>
              <div className="flex items-center gap-2"><Bike className="w-4 h-4 text-[#C8A246] shrink-0" /> Kurierzy EV Ekspres</div>
            </div>
          </div>

          <button
            onClick={() => onOpenAi('MK-EXP', 'Uruchomienie formatu MK Express Green Zone Fallback')}
            className="w-full py-3 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-white text-center text-sm font-semibold transition-colors"
          >
            {t.openPlatform}
          </button>
        </article>
      </div>

      {/* Link to Editable Gallery (no stock photos) */}
      <section className="rounded-2xl border border-[#E2E7E4] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-bold text-sm text-[#083B26]">
            Galeria zdjęć lokali MMT i MK Express
          </div>
          <p className="text-xs text-[#4B5F55]">
            Wszystkie rzeczywiste zdjęcia wnętrz, pojazdów i ofert biznesowych wgrywasz i edytujesz w B2B Portal → Edytor Galerii.
          </p>
        </div>
        <button
          onClick={() => onNavigate('galeria')}
          className="px-4 py-2 rounded-lg bg-[#08442C] text-[#E2C572] text-xs font-bold whitespace-nowrap shrink-0"
        >
          Otwórz galerię
        </button>
      </section>

      {/* Live F1-F3 License overview synced with Admin Panel */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-[#08442C]">
            Licencje F1–F3 i mapowanie GitHub
          </h3>
          <button
            onClick={() => onNavigate('admin')}
            className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
          >
            Edytuj treść licencji →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mmtLicenses.map((lic) => (
            <div key={lic.id} className="mtc-card rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono text-[#4B5F55]">
                {lic.code} · {lic.version} · {lic.entityId}
              </div>
              <div className="font-bold text-sm text-[#083B26]">{lic.title}</div>
              <p className="text-xs text-[#4B5F55] leading-relaxed">{lic.marketRule}</p>
              <div className="pt-2 border-t border-[#EDF2EE] flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-[#08442C] tabular-nums">{lic.monthlyFee}</span>
                <span className="text-[#4B5F55] truncate max-w-[140px]">{lic.githubPath}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ---------------- DILLOCROCODILLO (Screenshot 4) ---------------- */
export const DilloView: React.FC<{
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
}> = ({ onNavigate, onOpenAi }) => {
  const { t } = useI18n();
  const pillars = [
    {
      title: 'Ochrona Przyrody',
      icon: <Sprout className="w-10 h-10 text-[#08442C]" strokeWidth={1.6} />,
      bullets: ['Opieka herpetologiczna', 'Partnerstwa z zoo', 'Badania siedlisk'],
    },
    {
      title: 'Eco Streetwear & NFC',
      icon: <Shirt className="w-10 h-10 text-[#08442C]" strokeWidth={1.6} />,
      bullets: ['Materiały organiczne', 'Autentyczność NFC', 'Odzież cyrkularna'],
    },
    {
      title: 'Inicjatywy Edukacyjne',
      icon: <Leaf className="w-10 h-10 text-[#C8A246]" strokeWidth={1.6} />,
      bullets: ['Wystawy interaktywne', 'Ochrona gatunków', 'Projekty ekologiczne'],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-10">
      <button
        onClick={() => onNavigate('marketplace')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t.backMarketplace}
      </button>

      <section className="text-center space-y-3">
        <div className="inline-flex bg-white border border-[#E2E7E4] rounded-2xl p-3 mb-1">
          <img
            src={getEntityLogo('DILLO')}
            alt="DilloCrocoDillo"
            referrerPolicy="no-referrer"
            className="h-20 w-auto object-contain"
          />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#08442C]">
          DILLOCROCODILLO
        </h1>
        <p className="text-sm sm:text-base text-[#364A41] font-medium">
          Platforma Społecznościowo-Edukacyjna i Odzież Eco NFC
        </p>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pillars.map((p) => (
          <article key={p.title} className="mtc-card rounded-2xl p-7 flex flex-col justify-between text-center gap-5">
            <div className="space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EDF2EE] flex items-center justify-center">
                {p.icon}
              </div>
              <h2 className="font-bold text-lg text-[#083B26]">{p.title}</h2>
              <div className="w-10 h-px bg-[#C8A246] mx-auto" />
              <ul className="space-y-1.5 text-xs text-[#364A41] text-left max-w-[180px] mx-auto">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#08442C] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => onOpenAi('DILLO', p.title)}
              className="w-full py-2.5 rounded-md border border-[#C8A246] text-xs font-semibold text-[#083B26] hover:bg-[#08442C] hover:text-[#E2C572] hover:border-[#08442C] transition-colors"
            >
              {t.openPlatform}
            </button>
          </article>
        ))}
      </div>

      {/* 4 Mini Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => onOpenAi('DILLO', 'Streetwear NFC')}
          className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
        >
          <img
            src={getEntityLogo('DILLO')}
            alt="DilloCrocoDillo"
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-lg object-contain bg-white border border-[#EDF2EE] p-1 shrink-0"
          />
          <span className="font-semibold text-sm text-[#083B26]">Odzież NFC</span>
        </button>

        <button
          onClick={() => onOpenAi('DILLO', 'Zoo Merch')}
          className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
        >
          <img
            src={getEntityLogo('DILLO')}
            alt="DilloCrocoDillo Zoo Merch"
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-lg object-contain bg-white border border-[#EDF2EE] p-1 shrink-0"
          />
          <span className="font-semibold text-sm text-[#083B26]">Produkty dla Zoo</span>
        </button>

        <button
          onClick={() => onOpenAi('DILLO', 'Ochrona gatunków')}
          className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
        >
          <ConservationThumbEmblem />
          <span className="font-semibold text-sm text-[#083B26]">Ochrona gatunków</span>
        </button>

        <button
          onClick={() => onOpenAi('DILLO', 'Eco Textiles')}
          className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
        >
          <TextilesThumbEmblem />
          <span className="font-semibold text-sm text-[#083B26]">Tekstylia Eko</span>
        </button>
      </div>

      {/* Link to Editable Gallery */}
      <section className="rounded-2xl border border-[#E2E7E4] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-bold text-sm text-[#083B26]">
            Galeria zdjęć DilloCrocoDillo
          </div>
          <p className="text-xs text-[#4B5F55]">
            Dodawaj własne zdjęcia showroomów, odzieży NFC i projektów edukacyjnych w B2B Portal → Edytor Galerii.
          </p>
        </div>
        <button
          onClick={() => onNavigate('galeria')}
          className="px-4 py-2 rounded-lg bg-[#08442C] text-[#E2C572] text-xs font-bold whitespace-nowrap shrink-0"
        >
          Otwórz galerię
        </button>
      </section>
    </div>
  );
};
