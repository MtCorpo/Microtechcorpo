import React from 'react';
import { Building2, ShieldCheck, Globe2, ArrowRight, ImagePlus, Images, X } from 'lucide-react';
import type { FleetEntity, GalleryCategory, GalleryItem, PageRoute, VenueProject } from '../types';
import { getEntityLogo } from '../data/seedData';
import { useI18n } from '../i18n';

const STATUS_LABELS: Record<VenueProject['status'], string> = {
  pending: 'Oczekuje na weryfikację',
  approved: 'Zatwierdzony',
  rejected: 'Odrzucony',
  deployed: 'Wdrożony',
};

const GALLERY_CAT_LABELS: Record<GalleryCategory, string> = {
  lokal: 'Lokal',
  pojazd: 'Pojazd',
  oferta: 'Oferta biznesowa',
  produkt: 'Produkt',
  inne: 'Inne',
};

export const GalleryView: React.FC<{
  fleet: FleetEntity[];
  galleryItems: GalleryItem[];
  venues: VenueProject[];
  onNavigate: (route: PageRoute) => void;
  onOpenEntityPage: (id: string) => void;
}> = ({ fleet, galleryItems, venues, onNavigate, onOpenEntityPage }) => {
  const { t } = useI18n();
  const [selectedEntity, setSelectedEntity] = React.useState<string>('ALL');
  const [lightbox, setLightbox] = React.useState<GalleryItem | null>(null);

  const publicVenues = venues.filter(
    (v) =>
      (v.status === 'approved' || v.status === 'deployed') &&
      (selectedEntity === 'ALL' || v.entityId === selectedEntity),
  );

  const visiblePhotos = galleryItems.filter(
    (item) => selectedEntity === 'ALL' || item.entityId === selectedEntity,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-10">
      <section className="text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#08442C]">
          {t.globalGalleryTitle}
        </h1>
        <p className="text-sm text-[#4B5F55] max-w-2xl mx-auto">
          {t.globalGallerySubtitle}
        </p>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* Official Entity Logo Filters */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[#083B26]">{t.filterByLogo}</div>
          <button
            onClick={() => setSelectedEntity('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedEntity === 'ALL'
                ? 'bg-[#08442C] text-[#E2C572]'
                : 'bg-white border border-[#E2E7E4] text-[#083B26] hover:border-[#C8A246]'
            }`}
          >
            {t.all} ({galleryItems.length})
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {fleet.map((f) => {
            const count = galleryItems.filter((g) => g.entityId === f.id).length;
            const active = selectedEntity === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setSelectedEntity(active ? 'ALL' : f.id)}
                className={`rounded-xl p-3 bg-white border transition-all text-center ${
                  active
                    ? 'border-[#08442C] ring-2 ring-[#C8A246]/60'
                    : 'border-[#E2E7E4] hover:border-[#C8A246]'
                }`}
              >
                <div className="h-14 flex items-center justify-center">
                  <img
                    src={getEntityLogo(f.id)}
                    alt={`Logo ${f.name}`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="text-[11px] font-bold text-[#083B26] mt-2 truncate">{f.name}</div>
                <div className="text-[10px] font-mono text-[#4B5F55]">{count} zdjęć</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Developer-Uploaded Gallery Photos ONLY (No stock / generated graphics) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E7E4] pb-3">
          <div className="flex items-center gap-2 text-[#08442C]">
            <Images className="w-5 h-5 text-[#C8A246]" />
            <h2 className="font-display text-2xl font-bold">
              Zdjęcia lokali, pojazdów i ofert biznesowych
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedEntity !== 'ALL' && (
              <button
                onClick={() => onOpenEntityPage(selectedEntity)}
                className="px-3.5 py-2 rounded-lg border border-[#D4DED7] text-xs font-semibold text-[#083B26] hover:bg-[#EDF2EE]"
              >
                Otwórz profil podmiotu →
              </button>
            )}
            <button
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ImagePlus className="w-4 h-4" />
              Edytuj galerię w B2B Portal
            </button>
          </div>
        </div>

        {visiblePhotos.length === 0 ? (
          <div className="bg-white border border-dashed border-[#D4DED7] rounded-2xl p-10 text-center space-y-3">
            <Images className="w-10 h-10 text-[#C8A246] mx-auto" />
            <div className="font-bold text-base text-[#083B26]">
              Galeria czeka na Twoje zdjęcia
            </div>
            <p className="text-xs text-[#4B5F55] max-w-md mx-auto leading-relaxed">
              Zgodnie z Twoją wytyczną nie używamy żadnych obcych ani wygenerowanych grafik w galerii. Dodawaj własne zdjęcia lokali, pojazdów i ofert dla każdego podmiotu przez <strong>B2B Portal → Edytor Galerii</strong>.
            </p>
            <button
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ImagePlus className="w-4 h-4" />
              Dodaj zdjęcia
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePhotos.map((item) => (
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
                    {item.entityId} · {GALLERY_CAT_LABELS[item.category]}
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

      {/* Submitted approved venues list */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2E7E4] pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#08442C]">
              {t.approvedVenuesTitle}
            </h2>
            <p className="text-xs text-[#4B5F55] mt-1">
              Gotowe rzuty i lokalizacje z bazy MTC OS gotowe do uruchomienia przez inwestorów
            </p>
          </div>
          <button
            onClick={() => onNavigate('admin')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
          >
            Prześlij projekt lokalu
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {publicVenues.map((v) => (
            <article key={v.id} className="mtc-card rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={getEntityLogo(v.entityId)}
                  alt={v.entityId}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain rounded border border-[#EDF2EE] bg-white p-0.5 shrink-0"
                />
                <div className="text-xs font-medium text-[#4B5F55]">
                  <span>{v.entityId}</span>
                  <span className="mx-1.5">·</span>
                  <span>{STATUS_LABELS[v.status]}</span>
                </div>
              </div>
              <h3 className="font-bold text-base text-[#083B26]">{v.title}</h3>
              <p className="text-xs text-[#4B5F55] leading-relaxed">{v.notes}</p>
              <div className="pt-3 border-t border-[#EDF2EE] flex items-center justify-between text-xs font-mono tabular-nums text-[#08442C]">
                <span>{v.city}, {v.country}</span>
                <span>{v.areaSqm} m² · {v.budgetEur.toLocaleString('pl-PL')} EUR</span>
              </div>
            </article>
          ))}
        </div>
      </section>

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
                  {lightbox.entityId} · {GALLERY_CAT_LABELS[lightbox.category]}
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

export const InfoView: React.FC<{
  onNavigate: (route: PageRoute) => void;
}> = ({ onNavigate }) => {
  const { t } = useI18n();
  return (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-10 space-y-10">
    <section className="text-center space-y-3">
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#08442C]">
        {t.infoTitle}
      </h1>
      <p className="text-sm text-[#4B5F55] max-w-2xl mx-auto">
        {t.infoSubtitle}
      </p>
      <div className="mtc-gold-divider mx-auto mt-3" />
    </section>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div className="mtc-card rounded-xl p-6 space-y-3">
        <ShieldCheck className="w-8 h-8 text-[#08442C]" />
        <h2 className="font-bold text-base text-[#083B26]">Zero-Data &amp; Bezpieczeństwo</h2>
        <p className="text-xs text-[#4B5F55] leading-relaxed">
          System ogranicza zbieranie danych osobowych do niezbędnego minimum (Zero-Data e-Rx dla Micro Med Therapeutics). Panel administracyjny wymaga zweryfikowanego logowania administratora (`rec.global2@gmail.com`).
        </p>
      </div>

      <div className="mtc-card rounded-xl p-6 space-y-3">
        <Globe2 className="w-8 h-8 text-[#C8A246]" />
        <h2 className="font-bold text-base text-[#083B26]">192 Rynki &amp; Zielona Strefa</h2>
        <p className="text-xs text-[#4B5F55] leading-relaxed">
          Tam, gdzie lokalne przepisy ograniczają wybrane formaty medyczne, ekosystem przełącza się automatycznie na bezpieczny model „Zielona Strefa” — lokale śniadaniowe, ładowarki EV i dostawy MK Express.
        </p>
      </div>

      <div className="mtc-card rounded-xl p-6 space-y-3">
        <Building2 className="w-8 h-8 text-[#08442C]" />
        <h2 className="font-bold text-base text-[#083B26]">Synchronizacja GitHub Pages</h2>
        <p className="text-xs text-[#4B5F55] leading-relaxed">
          Wszystkie obrazy i logotypy są pakowane względnymi ścieżkami (`base: './'`) wraz z `.nojekyll`, `CNAME` (`microtechcorpo.pl`) i GitHub Actions — spójny wygląd w jednej aplikacji inwestorów.
        </p>
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <article className="bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-3 text-xs text-[#364A41] leading-relaxed">
        <h2 className="font-display text-xl font-bold text-[#08442C]">
          Polityka Prywatności (Zero-Data)
        </h2>
        <p>
          1. MicroTechCorpo stosuje zasadę minimalizacji danych. Dane konsultacyjne oraz wrażliwe dane zdrowotne w ramach Micro Med Therapeutics nie są przechowywane w publicznym rejestrze strony głównej.
        </p>
        <p>
          2. Logowanie Google służy wyłącznie do uwierzytelniania przesyłanych wniosków, przedumów, ofert producentów pojazdów oraz uprawnień administracyjnych w panelu B2B Portal.
        </p>
        <p>
          3. Dane handlowe i projektowe są rozliczane i weryfikowane wyłącznie przez autoryzowanych administratorów MTC OS (`rec.global2@gmail.com`).
        </p>
      </article>

      <article className="bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-3 text-xs text-[#364A41] leading-relaxed">
        <h2 className="font-display text-xl font-bold text-[#08442C]">
          Regulaminy, Przedumowy &amp; Zaliczki
        </h2>
        <p>
          1. Oferty w jednolitym Marketplace oraz zakładce Leasingi &amp; Najem mają charakter informacyjno-ofertowy i podlegają weryfikacji prawno-podatkowej przez MTC OS przed podpisaniem umowy końcowej.
        </p>
        <p>
          2. Wpłaty zaliczek deweloperskich, rezerwacje licencji F1–F5 oraz umowy partnerskie z producentami są ewidencjonowane w księgach rachunkowych systemu po obustronnej akceptacji przedumowy.
        </p>
        <p>
          3. Producenci pojazdów i towarów partnerskich akceptują jednolite standardy edycji ofert (synchronizacja między aplikacjami podmiotów a panelem B2B Portal).
        </p>
      </article>
    </section>

    <section className="bg-[#08442C] text-emerald-50 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="space-y-1.5 text-sm">
        <div className="text-[#E2C572] font-bold">Kontakt B2B, Inwestycje i Administracja</div>
        <p className="text-emerald-100/90 text-xs">
          Autor: <strong>Danoel lesniak</strong> · Admin: <strong>rec.global2@gmail.com</strong> · Kontakt B2B: <strong>mtcgrupa@hotmail.com</strong>
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <button
          onClick={() => onNavigate('home')}
          className="px-4 py-2.5 rounded-lg border border-white/30 text-white hover:bg-white/10 text-xs font-semibold whitespace-nowrap"
        >
          Przedumowy &amp; Zaliczki
        </button>
        <button
          onClick={() => onNavigate('admin')}
          className="px-5 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold whitespace-nowrap"
        >
          Otwórz B2B Portal
        </button>
      </div>
    </section>
  </div>
  );
};
