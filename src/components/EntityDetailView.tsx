import React from 'react';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Users,
  Briefcase,
  ImagePlus,
  Images,
  ArrowRight,
  X,
  Tag,
  CreditCard,
} from 'lucide-react';
import type { FleetEntity, GalleryCategory, GalleryItem, Offer, PageRoute } from '../types';
import { ENTITY_PROFILES, getEntityLogo } from '../data/seedData';
import { useI18n } from '../i18n';

interface EntityDetailViewProps {
  entity: FleetEntity;
  fleet: FleetEntity[];
  offers: Offer[];
  galleryItems: GalleryItem[];
  isAdmin: boolean;
  onSelectEntity: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
}

const SPECIAL_MODULE_ROUTES: Record<string, PageRoute | undefined> = {
  MMT: 'mmt',
  'MK-EXP': 'mmt',
  DILLO: 'dillo',
  WORK: 'work',
  GHOST: 'leasing',
  REC: 'marketplace',
  'MK-SPORT': 'marketplace',
  'MK-FIT': 'marketplace',
};

export const EntityDetailView: React.FC<EntityDetailViewProps> = ({
  entity,
  fleet,
  offers,
  galleryItems,
  isAdmin,
  onSelectEntity,
  onNavigate,
  onOpenAi,
}) => {
  const { t } = useI18n();
  const [catFilter, setCatFilter] = React.useState<'all' | GalleryCategory>('all');
  const [lightbox, setLightbox] = React.useState<GalleryItem | null>(null);

  const categoryLabels: Record<'all' | GalleryCategory, string> = {
    all: t.catAll,
    lokal: t.catVenue,
    pojazd: t.catVehicle,
    oferta: t.catOffer,
    produkt: t.catProduct,
    inne: t.catOther,
  };

  const profile = ENTITY_PROFILES[entity.id] || {
    headline: entity.sector,
    whatWeDo: [entity.desc],
    lookingFor: ['Inwestorów, partnerów B2B i klientów zainteresowanych współpracą.'],
    galleryHint: 'Zdjęcia lokali, pojazdów i ofert biznesowych tego podmiotu.',
  };

  const entityPhotos = galleryItems.filter(
    (item) =>
      item.entityId === entity.id &&
      (catFilter === 'all' || item.category === catFilter),
  );
  const entityOffers = offers.filter((o) => o.entityId === entity.id && o.status === 'published');
  const totalEntityPhotos = galleryItems.filter((item) => item.entityId === entity.id).length;
  const moduleRoute = SPECIAL_MODULE_ROUTES[entity.id];

  const isAiStudioHost = entity.url.includes('ai.studio');
  const externalLabel = isAiStudioHost ? t.openAiStudioApp : t.openApp;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-10">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backHome}
        </button>

        <div className="text-xs font-mono text-[#4B5F55]">
          {entity.id} · {entity.hostType} · {entity.compliance}
        </div>
      </div>

      {/* Hero Header Card with Official Cropped Logo */}
      <section className="bg-white border border-[#E2E7E4] rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 flex items-center justify-center">
          <div className="w-full max-w-[300px] aspect-[4/3] bg-white border border-[#EDF2EE] rounded-2xl p-4 flex items-center justify-center shadow-xs">
            <img
              src={getEntityLogo(entity.id)}
              alt={`Logo ${entity.name}`}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs font-semibold text-[#C8A246] uppercase tracking-wider">
            {entity.sector}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08442C] leading-tight">
            {entity.name}
          </h1>
          <p className="text-sm sm:text-base text-[#22382E] font-medium leading-relaxed">
            {profile.headline}
          </p>
          <p className="text-sm text-[#4B5F55] leading-relaxed">{entity.desc}</p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {moduleRoute && (
              <button
                onClick={() => onNavigate(moduleRoute)}
                className="px-4 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {t.openModule}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {entity.url && (
              <a
                href={entity.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border border-[#C8A246] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {externalLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={() => onNavigate('home')}
              className="px-4 py-2.5 rounded-lg border border-[#D4DED7] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold whitespace-nowrap"
            >
              {t.preAgreement}
            </button>
            <button
              onClick={() => onOpenAi(entity.id, `Analiza biznesowa: ${entity.name}`)}
              className="px-4 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold whitespace-nowrap"
            >
              {t.mtcAnalysis}
            </button>
          </div>
        </div>
      </section>

      {/* In-Page Portfolio Menu */}
      <nav
        aria-label="Menu podmiotu"
        className="flex flex-wrap gap-2 bg-white border border-[#E2E7E4] rounded-2xl p-2.5 text-xs font-semibold"
      >
        <button
          onClick={() => scrollToSection('entity-info')}
          className="px-3.5 py-2 rounded-lg bg-[#EDF2EE] text-[#08442C] hover:bg-[#08442C] hover:text-[#E2C572] transition-colors"
        >
          {t.menuInfo}
        </button>
        <button
          onClick={() => scrollToSection('entity-offers')}
          className="px-3.5 py-2 rounded-lg text-[#083B26] hover:bg-[#EDF2EE] transition-colors"
        >
          {t.menuOffers} ({entityOffers.length})
        </button>
        <button
          onClick={() => scrollToSection('entity-gallery')}
          className="px-3.5 py-2 rounded-lg text-[#083B26] hover:bg-[#EDF2EE] transition-colors"
        >
          {t.menuGallery} ({totalEntityPhotos})
        </button>
        <button
          onClick={() => scrollToSection('entity-payments')}
          className="px-3.5 py-2 rounded-lg text-[#083B26] hover:bg-[#EDF2EE] transition-colors"
        >
          {t.menuPayments}
        </button>
        <button
          onClick={() => onNavigate('marketplace')}
          className="px-3.5 py-2 rounded-lg text-[#083B26] hover:bg-[#EDF2EE] transition-colors ml-auto"
        >
          {t.fullMarketplace}
        </button>
      </nav>

      {/* What we do & Who we are looking for */}
      <section id="entity-info" className="grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
        <article className="bg-white border border-[#E2E7E4] rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-2.5 text-[#08442C]">
            <Briefcase className="w-5 h-5 text-[#C8A246]" />
            <h2 className="font-display text-2xl font-bold">{t.whatWeDo}</h2>
          </div>
          <ul className="space-y-3 text-sm text-[#22382E] leading-relaxed">
            {profile.whatWeDo.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#08442C] shrink-0 mt-1" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-[#EDF2EE] text-xs font-mono text-[#4B5F55]">
            {isAiStudioHost ? 'Host AI Studio' : 'Moduł'}: {entity.repo} · Status: {entity.status}
          </div>
        </article>

        <article className="bg-white border border-[#E2E7E4] rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-2.5 text-[#08442C]">
            <Users className="w-5 h-5 text-[#C8A246]" />
            <h2 className="font-display text-2xl font-bold">{t.lookingFor}</h2>
          </div>
          <ul className="space-y-3 text-sm text-[#22382E] leading-relaxed">
            {profile.lookingFor.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-[#C8A246] shrink-0 mt-1" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-[#EDF2EE] text-xs text-[#4B5F55]">
            {t.contactB2B}: <strong className="text-[#083B26]">mtcgrupa@hotmail.com</strong>
          </div>
        </article>
      </section>

      {/* Entity-Specific Offers */}
      <section id="entity-offers" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E7E4] pb-3">
          <div className="flex items-center gap-2 text-[#08442C]">
            <Tag className="w-5 h-5 text-[#C8A246]" />
            <h2 className="font-display text-2xl font-bold">
              {t.entityOffersTitle} {entity.name}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
          >
            {t.seeAllOffers}
          </button>
        </div>

        {entityOffers.length === 0 ? (
          <div className="bg-white border border-[#E2E7E4] rounded-2xl p-6 text-xs text-[#4B5F55]">
            {t.noEntityOffers}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {entityOffers.map((offer) => (
              <article key={offer.id} className="mtc-card rounded-xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-[#4B5F55]">
                    {offer.sector} · {offer.marketScope}
                  </div>
                  <h3 className="font-bold text-sm text-[#083B26] leading-snug">{offer.title}</h3>
                  <p className="text-xs text-[#4B5F55] leading-relaxed">{offer.summary}</p>
                </div>
                <div className="pt-3 border-t border-[#EDF2EE] flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#08442C]">{offer.priceLabel}</span>
                  <button
                    onClick={() => onNavigate('home')}
                    className="font-semibold text-[#08442C] hover:text-[#C8A246]"
                  >
                    {t.submitPreAgreement} →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Unified Payment Gateway Placeholder Notice */}
      <section
        id="entity-payments"
        className="bg-white border border-[#E2E7E4] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#EDF2EE] text-[#08442C] flex items-center justify-center shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="font-bold text-sm text-[#083B26]">{t.paymentsTitle}</div>
            <p className="text-xs text-[#4B5F55] max-w-2xl leading-relaxed">{t.paymentsDesc}</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="px-4 py-2 rounded-lg border border-[#C8A246] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold whitespace-nowrap shrink-0"
        >
          {t.submitPreAgreement}
        </button>
      </section>

      {/* Entity-Specific Editable Photo Gallery */}
      <section id="entity-gallery" className="space-y-5 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E7E4] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#08442C]">
              <Images className="w-5 h-5 text-[#C8A246]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold">{t.galleryTitle}</h2>
            </div>
            <p className="text-xs text-[#4B5F55]">
              {profile.galleryHint} ({totalEntityPhotos})
            </p>
          </div>

          <button
            onClick={() => onNavigate('admin')}
            className="px-4 py-2 rounded-lg border border-[#C8A246] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <ImagePlus className="w-4 h-4" />
            {isAdmin ? t.editGalleryAdmin : t.openGalleryEditor}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(['all', 'lokal', 'pojazd', 'oferta', 'produkt', 'inne'] as const).map((cat) => {
            const active = catFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#08442C] text-[#E2C572]'
                    : 'bg-white border border-[#E2E7E4] text-[#083B26] hover:border-[#C8A246]'
                }`}
              >
                {categoryLabels[cat]}
              </button>
            );
          })}
        </div>

        {entityPhotos.length === 0 ? (
          <div className="bg-white border border-dashed border-[#D4DED7] rounded-2xl p-10 text-center space-y-3">
            <Images className="w-10 h-10 text-[#C8A246] mx-auto" />
            <div className="font-bold text-base text-[#083B26]">
              {t.galleryEmptyTitle} {entity.name}
            </div>
            <p className="text-xs text-[#4B5F55] max-w-md mx-auto leading-relaxed">
              {t.galleryEmptyDesc}
            </p>
            <button
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ImagePlus className="w-4 h-4" />
              {t.openGalleryEditor}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {entityPhotos.map((item) => (
              <figure
                key={item.id}
                onClick={() => setLightbox(item)}
                className="mtc-card rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="h-56 bg-[#F8F9F8] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                  />
                </div>
                <figcaption className="p-4 space-y-1">
                  <div className="text-[11px] font-mono text-[#4B5F55]">
                    {categoryLabels[item.category]} · {item.entityId}
                  </div>
                  <div className="font-bold text-sm text-[#083B26]">{item.title}</div>
                  {item.caption && (
                    <p className="text-xs text-[#4B5F55] leading-relaxed">{item.caption}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Switch quickly between all entities via official logos */}
      <section className="space-y-4 pt-4 border-t border-[#E2E7E4]">
        <h3 className="font-display text-xl font-bold text-[#08442C]">{t.otherEntities}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {fleet.map((f) => {
            const active = f.id === entity.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  onSelectEntity(f.id);
                  setCatFilter('all');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-xl p-3 border bg-white text-center transition-colors ${
                  active
                    ? 'border-[#08442C] ring-2 ring-[#C8A246]/60'
                    : 'border-[#E2E7E4] hover:border-[#C8A246]'
                }`}
              >
                <div className="h-14 flex items-center justify-center">
                  <img
                    src={getEntityLogo(f.id)}
                    alt={f.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="text-[11px] font-bold text-[#083B26] mt-2 truncate">
                  {f.name}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lightbox preview */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#052D1D]/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-2xl border-2 border-[#C8A246] max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#EDF2EE]">
              <div>
                <div className="text-[11px] font-mono text-[#4B5F55]">
                  {entity.name} · {categoryLabels[lightbox.category]}
                </div>
                <div className="font-bold text-sm text-[#083B26]">{lightbox.title}</div>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg hover:bg-[#EDF2EE] text-[#08442C]"
                aria-label="Zamknij podgląd"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#052D1D]/5 max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightbox.imageUrl}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            {lightbox.caption && (
              <div className="px-5 py-3 text-xs text-[#364A41]">{lightbox.caption}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
