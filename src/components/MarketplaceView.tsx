import React from 'react';
import {
  Shirt,
  Building2,
  CarFront,
  Crown,
  Recycle,
  HeartPulse,
  Briefcase,
  Leaf,
  ArrowRight,
  Search,
} from 'lucide-react';
import type { Offer, PageRoute } from '../types';
import { getEntityLogo, MAIN_LOGO } from '../data/seedData';
import { PrefabThumbEmblem, RecyclingThumbEmblem } from './MtcBrandIcons';
import { useI18n } from '../i18n';

interface MarketplaceViewProps {
  offers: Offer[];
  onNavigate: (route: PageRoute) => void;
  onSelectEntity: (entityId: string) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
}

const SECTOR_CARDS: {
  id: string;
  title: string;
  entityId: string;
  targetRoute: PageRoute;
  icon: React.ReactNode;
}[] = [
  {
    id: 'apparel',
    title: 'DilloCrocoDillo · Edukacja & NFC',
    entityId: 'DILLO',
    targetRoute: 'dillo',
    icon: <Shirt className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'cbd',
    title: 'Micro Med Therapeutics · CBD/THC',
    entityId: 'MMT',
    targetRoute: 'mmt',
    icon: <Leaf className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'prefab',
    title: 'Rec Global Eco · Prefab & Narzędzia',
    entityId: 'REC',
    targetRoute: 'home',
    icon: <Building2 className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'vehicles',
    title: 'Leasingi · Pojazdy 1M+ & EV',
    entityId: 'GHOST',
    targetRoute: 'leasing',
    icon: <CarFront className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'vip',
    title: 'Ghost Drive VIP · Lotnictwo',
    entityId: 'GHOST',
    targetRoute: 'leasing',
    icon: <Crown className="w-8 h-8 text-[#C8A246]" strokeWidth={1.7} />,
  },
  {
    id: 'eco',
    title: 'Mobilne Fabryki & Recykling',
    entityId: 'REC',
    targetRoute: 'leasing',
    icon: <Recycle className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'health',
    title: 'MK AI Sport & MK AI Fit (192 kraje)',
    entityId: 'MK-FIT',
    targetRoute: 'mmt',
    icon: <HeartPulse className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
  {
    id: 'work',
    title: 'MTC Work · Rynek Pracy',
    entityId: 'WORK',
    targetRoute: 'work',
    icon: <Briefcase className="w-8 h-8 text-[#08442C]" strokeWidth={1.7} />,
  },
];

const MARKETPLACE_FILTERS = [
  'Wszystkie',
  'Micro Med Therapeutics',
  'MK Express',
  'MK AI Sport',
  'MK AI Fit',
  'DilloCrocoDillo',
  'Narzędzia Budowlane',
  'Oferty Deweloperskie',
  'MTC Work',
];

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  offers,
  onNavigate,
  onSelectEntity,
  onOpenAi,
}) => {
  const { t } = useI18n();
  const [selectedSector, setSelectedSector] = React.useState('Wszystkie');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredOffers = offers.filter((o) => {
    if (o.status !== 'published') return false;
    const matchSector =
      selectedSector === 'Wszystkie' ||
      o.sector.toLowerCase().includes(selectedSector.toLowerCase());
    const matchQuery =
      !searchQuery.trim() ||
      o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.entityId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSector && matchQuery;
  });

  const handleOpenSector = (card: (typeof SECTOR_CARDS)[number]) => {
    onSelectEntity(card.entityId);
    onNavigate(card.targetRoute);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8 space-y-10">
      {/* Centered Serif Hero Header */}
      <section className="text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#08442C] text-balance">
          {t.marketplaceTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#364A41] font-medium">
          {t.marketplaceSubtitle}
        </p>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* 4x2 Core Platform Sector Grid */}
      <section aria-label="Sektory ekosystemu MicroTechCorpo">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SECTOR_CARDS.map((card) => (
            <button
              key={card.id}
              onClick={() => handleOpenSector(card)}
              className="mtc-card rounded-xl px-5 py-7 flex flex-col items-center justify-between text-center gap-3 min-h-[168px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A246]"
            >
              <div className="h-11 flex items-center justify-center">{card.icon}</div>
              <div className="font-bold text-[15px] text-[#083B26] leading-snug">
                {card.title}
              </div>
              <div className="w-10 h-px bg-[#C8A246]/70" />
              <span className="text-xs font-medium text-[#364A41]">{t.openPlatform}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 4 Compact Category Thumbnail Cards */}
      <section aria-label="Kategorie produktów i usług">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setSelectedSector('DilloCrocoDillo')}
            className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
          >
            <img
              src={getEntityLogo('DILLO')}
              alt="DilloCrocoDillo"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-lg object-contain shrink-0 bg-white border border-[#EDF2EE] p-1"
            />
            <div className="font-semibold text-sm text-[#083B26] leading-tight">
              Odzież &amp; Produkty NFC
            </div>
          </button>

          <button
            onClick={() => setSelectedSector('Micro Med Therapeutics')}
            className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
          >
            <img
              src={getEntityLogo('MMT')}
              alt="Micro Med Therapeutics"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-lg object-contain shrink-0 bg-white border border-[#EDF2EE] p-1"
            />
            <div className="font-semibold text-sm text-[#083B26] leading-tight">
              CBD/THC &amp; Zdrowie
            </div>
          </button>

          <button
            onClick={() => setSelectedSector('Narzędzia Budowlane')}
            className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
          >
            <PrefabThumbEmblem />
            <div className="font-semibold text-sm text-[#083B26] leading-tight">
              Narzędzia &amp; Prefab
            </div>
          </button>

          <button
            onClick={() => onNavigate('leasing')}
            className="mtc-card rounded-xl p-3 flex items-center gap-3.5 text-left"
          >
            <RecyclingThumbEmblem />
            <div className="font-semibold text-sm text-[#083B26] leading-tight">
              Mobilne Fabryki &amp; EV
            </div>
          </button>
        </div>
      </section>

      {/* Unified Marketplace Live Filter & Search */}
      <section className="space-y-5 pt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E2E7E4] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#08442C]">
              Wszystkie oferty w jednym systemie
            </h2>
            <p className="text-xs text-[#4B5F55] mt-1">
              Synchronizowane między aplikacjami podmiotów a panelem B2B Portal ({filteredOffers.length} pozycji)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative">
              <Search className="w-4 h-4 text-[#4B5F55] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchOfferPlaceholder}
                className="pl-9 pr-3 py-2 rounded-lg border border-[#D4DED7] bg-white text-xs text-[#083B26] focus:outline-none focus:border-[#08442C] w-56"
              />
            </label>
            <button
              onClick={() => onNavigate('admin')}
              className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              Dodaj ofertę / partnerstwo
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {MARKETPLACE_FILTERS.map((filter) => {
            const active = selectedSector === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedSector(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#08442C] text-[#E2C572]'
                    : 'bg-white border border-[#E2E7E4] text-[#083B26] hover:border-[#C8A246]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {filteredOffers.length === 0 ? (
          <div className="bg-white border border-[#E2E7E4] rounded-xl p-8 text-center text-xs text-[#4B5F55]">
            Brak ofert spełniających wybrane kryteria. Wybierz kategorię „Wszystkie” lub dodaj nową ofertę w B2B Portal.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOffers.map((offer) => (
              <article key={offer.id} className="mtc-card rounded-xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#4B5F55]">
                    <span>{offer.entityId}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{offer.sector}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{offer.marketScope}</span>
                  </div>
                  <h3 className="font-bold text-[15px] text-[#083B26] leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-[#4B5F55] leading-relaxed">{offer.summary}</p>
                </div>
                <div className="pt-3 border-t border-[#EDF2EE] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#08442C] tabular-nums">
                    {offer.priceLabel}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onNavigate('home')}
                      className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246] whitespace-nowrap"
                    >
                      Umowa
                    </button>
                    <button
                      onClick={() => onOpenAi(offer.entityId, `Analiza oferty: ${offer.title}`)}
                      className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246] whitespace-nowrap"
                    >
                      MTC OS →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Clean Branded Partnership Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#C8A246]/60 bg-[#08442C]">
        <div className="h-1 bg-gradient-to-r from-[#C8A246] via-[#E2C572] to-[#C8A246]" />
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-white">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex bg-white rounded-xl p-2 w-16 h-16 items-center justify-center shrink-0">
              <img
                src={MAIN_LOGO}
                alt="MicroTechCorpo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-1 max-w-xl">
              <div className="text-xs font-medium text-[#E2C572]">
                Chcesz podpiąć swoje produkty lub pojazdy do Marketplace?
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                Partnerstwo z producentami na 192 rynkach
              </h2>
            </div>
          </div>
          <button
            onClick={() => onNavigate('leasing')}
            className="px-4 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Przejdź do Leasingów &amp; Najmu
          </button>
        </div>
      </section>
    </div>
  );
};
