import React from 'react';
import {
  LogIn,
  LogOut,
  ShieldCheck,
  Database,
  GitBranch,
  Download,
  Plus,
  Check,
  FileCode2,
  Building2,
  Layers,
  Tag,
  AlertCircle,
  UploadCloud,
  Trash2,
  CarFront,
  FileSignature,
  Images,
  ImagePlus,
  Copy,
} from 'lucide-react';
import type {
  AnalysisRecord,
  FleetEntity,
  GalleryCategory,
  GalleryItem,
  LeasingCategory,
  LeasingOffer,
  LicenseRecord,
  Offer,
  PartnerAgreement,
  SyncLog,
  VenueProject,
} from '../types';
import { ADMIN_EMAIL } from '../firebase';
import { getEntityLogo, MTC_ASSETS } from '../data/seedData';

type AdminTab =
  | 'github'
  | 'gallery'
  | 'licenses'
  | 'leasing'
  | 'agreements'
  | 'venues'
  | 'offers'
  | 'fleet'
  | 'analyses';

interface AdminPortalViewProps {
  user: { uid: string; email?: string | null; displayName?: string | null; emailVerified?: boolean } | null;
  isAdmin: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  fleet: FleetEntity[];
  offers: Offer[];
  leasingOffers: LeasingOffer[];
  agreements: PartnerAgreement[];
  licenses: LicenseRecord[];
  venues: VenueProject[];
  galleryItems: GalleryItem[];
  analyses: AnalysisRecord[];
  syncLogs: SyncLog[];
  dbSeeded: boolean;
  githubStatus: { configured: boolean; owner: string; repo: string; branch: string };
  onSeedDatabase: () => Promise<void>;
  onSaveGalleryItem: (
    item: Omit<GalleryItem, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => Promise<void>;
  onDeleteGalleryItem: (id: string) => Promise<void>;
  onUpdateFleet: (entity: FleetEntity) => Promise<void>;
  onSaveOffer: (offer: Omit<Offer, 'createdAt' | 'updatedAt' | 'authorId'>) => Promise<void>;
  onDeleteOffer: (id: string) => Promise<void>;
  onSaveLeasingOffer: (
    data: Omit<LeasingOffer, 'id' | 'status' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => Promise<void>;
  onUpdateLeasingStatus: (offer: LeasingOffer, status: LeasingOffer['status']) => Promise<void>;
  onUpdateAgreementStatus: (
    agr: PartnerAgreement,
    status: PartnerAgreement['status'],
  ) => Promise<void>;
  onSaveLicense: (lic: LicenseRecord, pushToGitHub: boolean) => Promise<void>;
  onSubmitVenue: (venue: Omit<VenueProject, 'id' | 'createdAt' | 'updatedAt' | 'authorId' | 'status'>) => Promise<void>;
  onUpdateVenueStatus: (venue: VenueProject, status: VenueProject['status']) => Promise<void>;
  onExportFleet: () => void;
  onExportFile: (filename: string, content: string, mime?: string) => void;
  onPushGithubFile: (
    filePath: string,
    content: string,
    commitMessage: string,
    targetType: SyncLog['targetType'],
    targetId: string,
  ) => Promise<void>;
  onOpenAi: (entityId?: string, topic?: string) => void;
  busyMsg?: string | null;
}

const DEPLOY_YML_TEMPLATE = `name: Deploy MicroTechCorpo to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
      - run: npm install --legacy-peer-deps
      - env:
          VITE_BASE_PATH: "./"
        run: npm run build
      - run: touch dist/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
`;

const REPAIR_ORDER_PROMPT = `Napraw wdrożenie GitHub Pages w tym repozytorium:
1. Ustaw w vite.config.ts: base: process.env.VITE_BASE_PATH || './' oraz plugin kopiujący src/assets do dist/src/assets.
2. Zamień wszystkie absolutne ścieżki do obrazków (./assets/..., /src./assets/...) na ścieżki względne (../assets/..., ./src./assets/...) albo importy ES.
3. Dodaj plik .github/workflows/deploy.yml (Node 22, npm install --legacy-peer-deps, VITE_BASE_PATH="./" npm run build, touch dist/.nojekyll, upload-pages-artifact + deploy-pages) i w Settings -> Pages -> Source wybierz GitHub Actions.
4. Jeśli repozytorium ma zły tytuł (np. „Karto…” w MK-Express lub „MTC KROPELKA…” w mk-fit.ai.studio), popraw go w index.html.
5. Uruchom npm run build i sprawdź, że dist/index.html wskazuje na ../assets/*.js (a nie /src/main.tsx) i wszystkie grafiki istnieją w dist/.`;

const REPO_REPAIR_TARGETS = [
  { repo: 'Micro-Med-Therapeutics', issue: 'Biała strona (/src/main.tsx)', fix: 'Dodaj deploy.yml + GitHub Actions' },
  { repo: 'MK-Express', issue: 'Biała strona (/src/main.tsx) + tytuł „Karto…”', fix: 'Dodaj deploy.yml + popraw index.html' },
  { repo: 'mk-fit.ai.studio', issue: 'Biała strona (/src/main.tsx) + tytuł „MTC KROPELKA…”', fix: 'Dodaj deploy.yml + popraw index.html' },
  { repo: 'Mtcos', issue: 'Błąd 404 na 6 grafikach /src./assets/images/...', fix: 'base: "./" + kopiowanie src/assets do dist' },
  { repo: 'MTC-Work', issue: 'Błąd 404 na ./assets/aistudio/...jpeg', fix: 'Ścieżka względna ../assets/... + sprawdź plik' },
];

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  user,
  isAdmin,
  onSignIn,
  onSignOut,
  fleet,
  offers,
  leasingOffers,
  agreements,
  licenses,
  venues,
  galleryItems,
  analyses,
  syncLogs,
  dbSeeded,
  githubStatus,
  onSeedDatabase,
  onSaveGalleryItem,
  onDeleteGalleryItem,
  onUpdateFleet,
  onSaveOffer,
  onDeleteOffer,
  onSaveLeasingOffer,
  onUpdateLeasingStatus,
  onUpdateAgreementStatus,
  onSaveLicense,
  onSubmitVenue,
  onUpdateVenueStatus,
  onExportFleet,
  onExportFile,
  onPushGithubFile,
  onOpenAi,
  busyMsg,
}) => {
  const [tab, setTab] = React.useState<AdminTab>('gallery');
  const [editingLicense, setEditingLicense] = React.useState<LicenseRecord | null>(null);
  const [editingFleet, setEditingFleet] = React.useState<FleetEntity | null>(null);
  const [assetChecks, setAssetChecks] = React.useState<Record<string, boolean>>({});
  const [galleryFilterEntity, setGalleryFilterEntity] = React.useState<string>('ALL');
  const [galleryUploadError, setGalleryUploadError] = React.useState<string | null>(null);
  const [copiedRepair, setCopiedRepair] = React.useState(false);
  const [galleryForm, setGalleryForm] = React.useState({
    entityId: 'MMT',
    category: 'lokal' as GalleryCategory,
    title: '',
    caption: '',
    imageUrl: '',
  });

  const [offerForm, setOfferForm] = React.useState({
    id: '',
    entityId: 'MMT',
    sector: 'Micro Med Therapeutics',
    title: '',
    summary: '',
    priceLabel: '',
    marketScope: '192 kraje',
    status: 'published' as Offer['status'],
    featured: true,
  });

  const [leasingForm, setLeasingForm] = React.useState({
    entityId: 'GHOST',
    category: 'ghost_luxury' as LeasingCategory,
    manufacturer: '',
    title: '',
    specs: '',
    priceValue: '',
    monthlyRate: '',
  });

  const [venueForm, setVenueForm] = React.useState({
    entityId: 'MMT',
    title: '',
    city: '',
    country: 'Polska',
    areaSqm: 85,
    budgetEur: 60000,
    floorplanRef: 'RZUT-LOKALU-01.pdf',
    notes: '',
  });

  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerForm.title.trim()) return;
    const id = offerForm.id || `off-${Date.now()}`;
    await onSaveOffer({
      ...offerForm,
      id,
      title: offerForm.title.trim(),
      summary: offerForm.summary.trim() || 'Oferta wprowadzona przez panel B2B Portal.',
      priceLabel: offerForm.priceLabel.trim() || 'Wycena B2B',
    });
    setOfferForm({
      id: '',
      entityId: 'MMT',
      sector: 'Micro Med Therapeutics',
      title: '',
      summary: '',
      priceLabel: '',
      marketScope: '192 kraje',
      status: 'published',
      featured: true,
    });
  };

  const handleLeasingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leasingForm.title.trim() || !leasingForm.manufacturer.trim()) return;
    await onSaveLeasingOffer({
      ...leasingForm,
      manufacturer: leasingForm.manufacturer.trim(),
      title: leasingForm.title.trim(),
      specs: leasingForm.specs.trim() || 'Specyfikacja producenta OEM.',
      priceValue: leasingForm.priceValue.trim() || 'Wycena OEM',
      monthlyRate: leasingForm.monthlyRate.trim() || 'Do uzgodnienia',
    });
    setLeasingForm({
      entityId: 'GHOST',
      category: 'ghost_luxury',
      manufacturer: '',
      title: '',
      specs: '',
      priceValue: '',
      monthlyRate: '',
    });
  };

  const handleVenueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!venueForm.title.trim() || !venueForm.city.trim()) return;
    await onSubmitVenue({
      ...venueForm,
      areaSqm: Number(venueForm.areaSqm) || 50,
      budgetEur: Number(venueForm.budgetEur) || 0,
    });
    setVenueForm({
      entityId: 'MMT',
      title: '',
      city: '',
      country: 'Polska',
      areaSqm: 85,
      budgetEur: 60000,
      floorplanRef: 'RZUT-LOKALU-01.pdf',
      notes: '',
    });
  };

  const handleGalleryFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGalleryUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setGalleryUploadError('Wybierz plik graficzny (JPG, PNG lub WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1000;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setGalleryUploadError('Nie udało się przetworzyć obrazu.');
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let quality = 0.72;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 420000 && quality > 0.35) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > 445000) {
          setGalleryUploadError('Obraz jest nadal zbyt duży — wybierz mniejsze zdjęcie lub wklej link HTTPS.');
          return;
        }
        setGalleryForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      };
      img.onerror = () => setGalleryUploadError('Nie udało się odczytać wybranego zdjęcia.');
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGalleryUploadError(null);
    if (!galleryForm.title.trim()) {
      setGalleryUploadError('Podaj tytuł zdjęcia.');
      return;
    }
    const trimmedUrl = galleryForm.imageUrl.trim();
    if (
      !trimmedUrl.startsWith('https://') &&
      !trimmedUrl.startsWith('data:image/jpeg;base64,') &&
      !trimmedUrl.startsWith('data:image/png;base64,') &&
      !trimmedUrl.startsWith('data:image/webp;base64,')
    ) {
      setGalleryUploadError('Wgraj plik graficzny z dysku lub wklej poprawny link https://.');
      return;
    }
    await onSaveGalleryItem({
      entityId: galleryForm.entityId,
      category: galleryForm.category,
      title: galleryForm.title.trim(),
      caption: galleryForm.caption.trim(),
      imageUrl: trimmedUrl,
    });
    setGalleryForm((prev) => ({
      ...prev,
      title: '',
      caption: '',
      imageUrl: '',
    }));
  };

  const exportFullBundle = () => {
    const bundle = {
      domain: 'microtechcorpo.pl',
      generatedAt: new Date().toISOString(),
      viteBase: './',
      files: {
        'public/CNAME': 'microtechcorpo.pl\n',
        'public/.nojekyll': '',
        '.github/workflows/deploy.yml': DEPLOY_YML_TEMPLATE,
        'data/mtc-fleet.json': { domain: 'microtechcorpo.pl', fleet },
        'data/licenses.json': licenses,
        'data/offers.json': offers,
        'data/leasing-offers.json': leasingOffers,
        'data/partner-agreements.json': agreements,
        'data/venues.json': venues,
        'data/galleries.json': galleryItems,
      },
    };
    onExportFile('mtc-github-bundle.json', JSON.stringify(bundle, null, 2));
  };

  const assetEntries = [
    { key: 'logoMicroTechCorpo', label: 'Logo główne: MicroTechCorpo (#10)', src: MTC_ASSETS.logoMicroTechCorpo },
    { key: 'logoMkFit', label: 'Logo: MK-FIT.AI.STUDIO (#01)', src: MTC_ASSETS.logoMkFit },
    { key: 'logoMkSport', label: 'Logo: MK-AISPORT.AI.STUDIO (#02)', src: MTC_ASSETS.logoMkSport },
    { key: 'logoMtcWork', label: 'Logo: MTC WORK (#03)', src: MTC_ASSETS.logoMtcWork },
    { key: 'logoGhostDrive', label: 'Logo: GHOST DRIVE (#04)', src: MTC_ASSETS.logoGhostDrive },
    { key: 'logoMmt', label: 'Logo: MMT Micro Med Therapeutics (#05)', src: MTC_ASSETS.logoMmt },
    { key: 'logoMkExpress', label: 'Logo: MK EXPRESS (#06)', src: MTC_ASSETS.logoMkExpress },
    { key: 'logoMtcOs', label: 'Logo: MTC OS (#07)', src: MTC_ASSETS.logoMtcOs },
    { key: 'logoRecGlobalEco', label: 'Logo: REC GLOBAL ECO (#08)', src: MTC_ASSETS.logoRecGlobalEco },
    { key: 'logoDillo', label: 'Logo: Dillocrocodillo (#09)', src: MTC_ASSETS.logoDillo },
  ];

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'gallery', label: `Edytor Galerii (${galleryItems.length})`, icon: <Images className="w-4 h-4" /> },
    { id: 'github', label: 'GitHub & Pakowanie', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'leasing', label: 'Leasingi & Producenci', icon: <CarFront className="w-4 h-4" /> },
    { id: 'agreements', label: 'Partnerstwa & Umowy', icon: <FileSignature className="w-4 h-4" /> },
    { id: 'licenses', label: 'Licencje F1–F5', icon: <FileCode2 className="w-4 h-4" /> },
    { id: 'offers', label: 'Oferty Marketplace', icon: <Tag className="w-4 h-4" /> },
    { id: 'venues', label: 'Projekty lokali', icon: <Building2 className="w-4 h-4" /> },
    { id: 'fleet', label: 'Flota (11)', icon: <Layers className="w-4 h-4" /> },
    { id: 'analyses', label: 'Analizy MTC OS', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-8">
      {/* Top Banner */}
      <section className="bg-[#08442C] text-white rounded-2xl border border-[#C8A246]/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-mono text-[#E2C572]">
            B2B Portal · Panel Administratora MTC OS
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Nadzór Ekosystemu, Leasingów, Partnerstw i GitHub
          </h1>
          <p className="text-xs text-emerald-100/85 max-w-2xl">
            Akceptuj oferty producentów pojazdów i artykułów partnerskich, edytuj licencje F1–F5, zarządzaj przedumowami i zaliczkami oraz pakuj repozytorium GitHub Pages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {user ? (
            <>
              <div className="text-right text-xs pr-2">
                <div className="font-semibold text-white">{user.email}</div>
                <div className="text-[#E2C572]">
                  {isAdmin ? 'Uprawnienia Administratora' : 'Konto Partnera'}
                </div>
              </div>
              {isAdmin && !dbSeeded && (
                <button
                  onClick={onSeedDatabase}
                  className="px-4 py-2 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Database className="w-3.5 h-3.5" />
                  Inicjalizuj bazę
                </button>
              )}
              <button
                onClick={onSignOut}
                className="px-3.5 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Wyloguj
              </button>
            </>
          ) : (
            <button
              onClick={onSignIn}
              className="px-5 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold inline-flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Zaloguj Google ({ADMIN_EMAIL})
            </button>
          )}
        </div>
      </section>

      {busyMsg && (
        <div className="rounded-xl bg-[#EDF2EE] border border-[#08442C]/25 px-4 py-3 text-xs font-medium text-[#08442C] flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{busyMsg}</span>
        </div>
      )}

      {/* Segmented Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2E7E4] pb-3">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#08442C] text-[#E2C572]'
                  : 'bg-white border border-[#E2E7E4] text-[#083B26] hover:border-[#C8A246]'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ---------- TAB: EDYTOR GALERII WSZYSTKICH PODMIOTÓW ---------- */}
      {tab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleGallerySubmit} className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-4 text-xs">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-[#08442C]">
                Edytor Galerii Podmiotów
              </h2>
              <p className="text-[#4B5F55] leading-relaxed">
                Dodawaj własne zdjęcia lokali, pojazdów i ofert biznesowych dla każdego podmiotu. Obrazy wgrywane z dysku są automatycznie optymalizowane przed zapisem w bazie.
              </p>
            </div>

            {!isAdmin && (
              <div className="rounded-lg bg-[#FBF6E9] border border-[#E2C572] p-3 text-[#594414]">
                Aby dodawać lub usuwać zdjęcia w bazie produkcyjnej, zaloguj się jako administrator (<strong>{ADMIN_EMAIL}</strong>).
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-semibold text-[#083B26]">Podmiot</span>
                <select
                  value={galleryForm.entityId}
                  onChange={(e) => setGalleryForm({ ...galleryForm, entityId: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
                >
                  {fleet.map((f) => (
                    <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-semibold text-[#083B26]">Kategoria</span>
                <select
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as GalleryCategory })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
                >
                  <option value="lokal">Lokal / Wnętrze</option>
                  <option value="pojazd">Pojazd / Flota / Maszyna</option>
                  <option value="oferta">Oferta biznesowa</option>
                  <option value="produkt">Produkt / Merch</option>
                  <option value="inne">Inne</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Tytuł zdjęcia</span>
              <input
                required
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                placeholder="Np. Lokal MMT Warszawa — strefa recepcji"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>

            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Opis (opcjonalnie)</span>
              <textarea
                rows={2}
                value={galleryForm.caption}
                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                placeholder="Krótki opis oferty, lokalizacji lub specyfikacji..."
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>

            <div className="space-y-2 rounded-xl border border-dashed border-[#C8A246] bg-[#FBF6E9]/40 p-3.5">
              <label className="block space-y-1.5 cursor-pointer">
                <span className="font-semibold text-[#083B26] inline-flex items-center gap-1.5">
                  <ImagePlus className="w-4 h-4 text-[#08442C]" />
                  Wgraj zdjęcie z komputera lub telefonu
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleGalleryFileChange}
                  className="block w-full text-[11px] text-[#4B5F55] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#08442C] file:text-[#E2C572] hover:file:bg-[#0D593A]"
                />
              </label>

              <div className="text-[10px] text-[#4B5F55] text-center">— lub wklej bezpośredni link HTTPS —</div>

              <input
                type="url"
                value={galleryForm.imageUrl.startsWith('data:') ? '' : galleryForm.imageUrl}
                onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                placeholder="https://twojadomena.pl/zdjecie.jpg"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white font-mono text-[11px]"
              />
            </div>

            {galleryForm.imageUrl && (
              <div className="rounded-xl overflow-hidden border border-[#E2E7E4] bg-[#F8F9F8]">
                <img
                  src={galleryForm.imageUrl}
                  alt="Podgląd wgrywanego zdjęcia"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover"
                />
                <div className="px-3 py-2 flex items-center justify-between text-[11px] text-[#4B5F55] bg-white">
                  <span>Podgląd gotowy do zapisu</span>
                  <button
                    type="button"
                    onClick={() => setGalleryForm((prev) => ({ ...prev, imageUrl: '' }))}
                    className="text-red-700 font-semibold hover:underline"
                  >
                    Wyczyść
                  </button>
                </div>
              </div>
            )}

            {galleryUploadError && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-red-700 text-[11px]">
                {galleryUploadError}
              </div>
            )}

            <button
              type="submit"
              disabled={!isAdmin}
              className="w-full py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold inline-flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Dodaj zdjęcie do galerii podmiotu
            </button>

            <button
              type="button"
              onClick={() => onExportFile('galleries.json', JSON.stringify(galleryItems, null, 2))}
              className="w-full py-2 rounded-lg border border-[#C8A246] text-[#083B26] hover:bg-[#EDF2EE] font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Eksportuj data/galleries.json
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#083B26]">
                Zdjęcia w galerii ({galleryItems.filter((g) => galleryFilterEntity === 'ALL' || g.entityId === galleryFilterEntity).length})
              </div>
              <select
                value={galleryFilterEntity}
                onChange={(e) => setGalleryFilterEntity(e.target.value)}
                className="rounded-lg border border-[#D4DED7] px-3 py-1.5 text-xs bg-white"
              >
                <option value="ALL">Wszystkie podmioty</option>
                {fleet.map((f) => (
                  <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                ))}
              </select>
            </div>

            {galleryItems.filter((g) => galleryFilterEntity === 'ALL' || g.entityId === galleryFilterEntity).length === 0 ? (
              <div className="bg-white border border-dashed border-[#D4DED7] rounded-2xl p-10 text-center text-xs text-[#4B5F55]">
                Brak zdjęć dla wybranego podmiotu. Użyj formularza po lewej stronie, aby dodać pierwsze zdjęcia lokali, pojazdów lub ofert.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {galleryItems
                  .filter((g) => galleryFilterEntity === 'ALL' || g.entityId === galleryFilterEntity)
                  .map((item) => (
                    <div key={item.id} className="bg-white border border-[#E2E7E4] rounded-xl overflow-hidden flex flex-col">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-40 object-cover bg-[#F8F9F8]"
                      />
                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-[10px] font-mono text-[#4B5F55]">
                            <img
                              src={getEntityLogo(item.entityId)}
                              alt={item.entityId}
                              className="w-5 h-5 object-contain rounded border border-[#EDF2EE] bg-white"
                            />
                            <span>{item.entityId} · {item.category}</span>
                          </div>
                          <div className="font-bold text-xs text-[#083B26] mt-1">{item.title}</div>
                          {item.caption && (
                            <p className="text-[11px] text-[#4B5F55] mt-0.5 line-clamp-2">{item.caption}</p>
                          )}
                        </div>
                        {isAdmin && (
                          <button
                            onClick={() => onDeleteGalleryItem(item.id)}
                            className="self-end px-2.5 py-1 rounded border border-red-200 text-red-700 hover:bg-red-50 text-[11px] font-semibold inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Usuń
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------- TAB: GITHUB & PAKOWANIE ---------- */}
      {tab === 'github' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-[#08442C]">
                  Konfiguracja repozytorium GitHub Pages (Zero białych stron)
                </h2>
                <p className="text-xs text-[#4B5F55]">
                  Projekt zawiera względne ścieżki <code>base: './'</code>, wbudowane zdjęcia ES imports, <code>public/.nojekyll</code>, <code>public/CNAME</code> oraz <code>.github/workflows/deploy.yml</code>.
                </p>
              </div>

              <div className="bg-[#052D1D] text-emerald-50 rounded-xl p-4 font-mono text-[11px] leading-relaxed overflow-x-auto">
                <div>{githubStatus.owner}/{githubStatus.repo} ({githubStatus.branch})</div>
                <div className="text-[#E2C572] mt-2">├── .github/workflows/deploy.yml   # Automatyczny deploy Pages</div>
                <div>├── public/CNAME                    # microtechcorpo.pl</div>
                <div>├── public/.nojekyll                # Wyłącza filtrowanie assets</div>
                <div>├── data/mtc-fleet.json             # 9 podmiotów MTC Grupa</div>
                <div>├── data/licenses.json              # Licencje F1–F5</div>
                <div>├── data/offers.json                # Jednolity Marketplace</div>
                <div>├── data/leasing-offers.json        # Ghost Drive 1M+, EV, Lotnictwo, Rec Eco</div>
                <div>└── data/partner-agreements.json    # Przedumowy, zaliczki, partnerstwa</div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={exportFullBundle}
                  className="px-4 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Pobierz pełną paczkę JSON
                </button>
                <button
                  onClick={onExportFleet}
                  className="px-4 py-2.5 rounded-lg border border-[#C8A246] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  mtc-fleet.json
                </button>
                <button
                  onClick={() => onExportFile('deploy.yml', DEPLOY_YML_TEMPLATE, 'text/yaml')}
                  className="px-4 py-2.5 rounded-lg border border-[#D4DED7] text-[#083B26] hover:bg-[#EDF2EE] text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  deploy.yml
                </button>
                <button
                  onClick={() =>
                    onPushGithubFile(
                      'data/mtc-fleet.json',
                      JSON.stringify({ domain: 'microtechcorpo.pl', fleet }, null, 2),
                      'chore(mtc-os): sync fleet registry from Admin Portal',
                      'fleet',
                      'ALL',
                    )
                  }
                  disabled={!isAdmin}
                  className="px-4 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] disabled:opacity-50 text-[#052D1D] text-xs font-bold inline-flex items-center gap-2"
                >
                  <UploadCloud className="w-4 h-4" />
                  Wypchnij fleet.json na GitHub
                </button>
              </div>

              {!githubStatus.configured && (
                <div className="rounded-lg bg-[#FBF6E9] border border-[#E2C572] p-3.5 text-xs text-[#594414] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#9B7A23]" />
                  <div>
                    <strong>Tryb eksportu gotowy:</strong> Aby wysyłać commity bezpośrednio z panelu do <code>{githubStatus.owner}/{githubStatus.repo}</code>, ustaw sekret <code>GITHUB_TOKEN</code> w ustawieniach środowiska.
                  </div>
                </div>
              )}

              {/* Ready-to-dispatch repair pack for the 5 broken sub-repos */}
              <div className="rounded-xl border border-[#D4DED7] bg-[#F8F9F8] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-[#083B26]">
                      Zlecenie naprawy 5 repozytoriów (dla agenta / AI Studio)
                    </div>
                    <p className="text-[11px] text-[#4B5F55]">
                      Skopiuj polecenie i wklej w odpowiednim projekcie lub dołącz pobrany plik <code>deploy.yml</code>.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(REPAIR_ORDER_PROMPT);
                        setCopiedRepair(true);
                        window.setTimeout(() => setCopiedRepair(false), 3000);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-[11px] font-bold inline-flex items-center gap-1.5"
                    >
                      {copiedRepair ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedRepair ? 'Skopiowano' : 'Skopiuj polecenie'}
                    </button>
                    <button
                      onClick={() =>
                        onExportFile(
                          'MTC_OS_REPAIR_ORDER.md',
                          `# Zlecenie naprawy 5 repozytoriów GitHub Pages\n\n${REPO_REPAIR_TARGETS.map((r) => `- **${r.repo}**: ${r.issue} -> ${r.fix}`).join('\n')}\n\n## Polecenie dla agenta\n\n${REPAIR_ORDER_PROMPT}\n\n## deploy.yml\n\n\`\`\`yaml\n${DEPLOY_YML_TEMPLATE}\`\`\`\n`,
                          'text/markdown',
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#C8A246] bg-white text-[#083B26] text-[11px] font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Pobierz zlecenie (.md)
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  {REPO_REPAIR_TARGETS.map((t) => (
                    <div
                      key={t.repo}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-white border border-[#E2E7E4] rounded-lg px-3 py-2"
                    >
                      <span className="font-mono font-bold text-[#08442C]">{t.repo}</span>
                      <span className="text-[#4B5F55]">{t.issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-base text-[#083B26]">
                Weryfikacja grafik i logotypów w paczce
              </h3>
              <div className="space-y-2.5">
                {assetEntries.map((item) => {
                  const ok = assetChecks[item.key];
                  return (
                    <div key={item.key} className="flex items-center justify-between gap-3 p-2 rounded-lg border border-[#EDF2EE]">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.src}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          onLoad={() => setAssetChecks((p) => ({ ...p, [item.key]: true }))}
                          onError={() => setAssetChecks((p) => ({ ...p, [item.key]: false }))}
                          className="w-11 h-11 rounded object-cover shrink-0 bg-[#EDF2EE]"
                        />
                        <div className="text-xs font-medium text-[#083B26] truncate">{item.label}</div>
                      </div>
                      <span className="text-[11px] font-mono shrink-0 text-[#08442C]">
                        {ok === true ? 'OK' : ok === false ? 'BŁĄD' : 'Sprawdzam'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {isAdmin && syncLogs.length > 0 && (
            <div className="bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-3 overflow-x-auto">
              <h3 className="font-bold text-base text-[#083B26]">Dziennik synchronizacji GitHub / MTC OS</h3>
              <table className="w-full text-xs text-left">
                <thead className="border-b border-[#E2E7E4] text-[#4B5F55]">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Typ</th>
                    <th className="py-2 pr-4 font-semibold">Repo</th>
                    <th className="py-2 pr-4 font-semibold">Komunikat commita</th>
                    <th className="py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2EE] font-mono">
                  {syncLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2 pr-4 text-[#083B26]">{log.targetType}</td>
                      <td className="py-2 pr-4 text-[#4B5F55]">{log.repo}</td>
                      <td className="py-2 pr-4 text-[#22382E] font-sans">{log.commitMessage}</td>
                      <td className="py-2 text-[#08442C]">{log.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ---------- TAB: LEASINGI & PRODUCENCI POJAZDÓW ---------- */}
      {tab === 'leasing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleLeasingSubmit} className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-3.5 text-xs">
            <h2 className="font-display text-xl font-bold text-[#08442C]">
              Wstaw ofertę leasingu / najmu OEM
            </h2>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Kategoria</span>
              <select
                value={leasingForm.category}
                onChange={(e) => setLeasingForm({ ...leasingForm, category: e.target.value as LeasingCategory })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                <option value="ghost_luxury">Ghost Drive VIP (1M+)</option>
                <option value="aviation">Helikoptery &amp; Odrzutowce</option>
                <option value="mmt_clinic">Micro Med Therapeutics / Lokale</option>
                <option value="mk_ev_courier">MK Express (Kurierzy EV)</option>
                <option value="rec_mobile_factory">Rec Global Eco (Mobilne Fabryki)</option>
                <option value="developer_fleet">Projekty Deweloperskie</option>
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Podmiot</span>
              <select
                value={leasingForm.entityId}
                onChange={(e) => setLeasingForm({ ...leasingForm, entityId: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                {fleet.map((f) => (
                  <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Producent / Dealer</span>
              <input
                required
                value={leasingForm.manufacturer}
                onChange={(e) => setLeasingForm({ ...leasingForm, manufacturer: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Model / Oferta</span>
              <input
                required
                value={leasingForm.title}
                onChange={(e) => setLeasingForm({ ...leasingForm, title: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Cena</span>
                <input
                  value={leasingForm.priceValue}
                  onChange={(e) => setLeasingForm({ ...leasingForm, priceValue: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Rata</span>
                <input
                  value={leasingForm.monthlyRate}
                  onChange={(e) => setLeasingForm({ ...leasingForm, monthlyRate: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Specyfikacja</span>
              <textarea
                rows={2}
                value={leasingForm.specs}
                onChange={(e) => setLeasingForm({ ...leasingForm, specs: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <button
              type="submit"
              disabled={!isAdmin}
              className="w-full py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold"
            >
              Dodaj i zatwierdź ofertę
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {leasingOffers.map((item) => (
              <div key={item.id} className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-[#4B5F55]">
                      {item.entityId} · {item.category} · {item.manufacturer}
                    </div>
                    <h3 className="font-bold text-sm text-[#083B26] mt-0.5">{item.title}</h3>
                  </div>
                  <span className="text-xs font-semibold text-[#08442C]">{item.status}</span>
                </div>
                <p className="text-xs text-[#4B5F55]">{item.specs}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EDF2EE] text-xs">
                  <span className="font-mono text-[#08442C] font-semibold">
                    {item.priceValue} · {item.monthlyRate}
                  </span>
                  {isAdmin && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateLeasingStatus(item, 'approved')}
                        className="px-2.5 py-1 rounded bg-[#08442C] text-[#E2C572] font-semibold"
                      >
                        Akceptuj
                      </button>
                      <button
                        onClick={() => onUpdateLeasingStatus(item, 'rejected')}
                        className="px-2.5 py-1 rounded border border-red-200 text-red-700 font-semibold"
                      >
                        Odrzuć
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------- TAB: PARTNERSTWA, PRZEDUMOWY & ZALICZKI ---------- */}
      {tab === 'agreements' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#08442C]">
              Przedumowy, Partnerstwa Producentów i Zaliczki
            </h2>
            <button
              onClick={() => onExportFile('partner-agreements.json', JSON.stringify(agreements, null, 2))}
              className="px-3.5 py-2 rounded-lg border border-[#C8A246] text-[#083B26] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Eksportuj rejestr umów
            </button>
          </div>

          {agreements.length === 0 ? (
            <div className="bg-white border border-[#E2E7E4] rounded-xl p-8 text-center text-xs text-[#4B5F55]">
              Brak zgłoszonych umów i wniosków partnerskich.
            </div>
          ) : (
            <div className="space-y-3">
              {agreements.map((agr) => (
                <div key={agr.id} className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono text-[#4B5F55]">
                        {agr.entityId} · {agr.agreementType} · {agr.companyName}
                      </div>
                      <h3 className="font-bold text-base text-[#083B26] mt-0.5">{agr.subject}</h3>
                    </div>
                    <span className="text-xs font-semibold text-[#08442C]">{agr.status}</span>
                  </div>
                  <p className="text-xs text-[#4B5F55]">{agr.notes}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EDF2EE] text-xs">
                    <span className="font-mono font-semibold text-[#08442C]">{agr.amountLabel}</span>
                    {isAdmin && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => onUpdateAgreementStatus(agr, 'approved')}
                          className="px-2.5 py-1 rounded bg-[#EDF2EE] text-[#08442C] font-semibold"
                        >
                          Zatwierdź
                        </button>
                        <button
                          onClick={() => onUpdateAgreementStatus(agr, 'signed')}
                          className="px-2.5 py-1 rounded bg-[#08442C] text-[#E2C572] font-semibold"
                        >
                          Oznacz jako podpisaną
                        </button>
                        <button
                          onClick={() => onUpdateAgreementStatus(agr, 'rejected')}
                          className="px-2.5 py-1 rounded border border-red-200 text-red-700 font-semibold"
                        >
                          Odrzuć
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ---------- TAB: LICENCJE F1-F5 ---------- */}
      {tab === 'licenses' && (
        <div className="space-y-5">
          {!isAdmin && (
            <div className="rounded-xl bg-[#FBF6E9] border border-[#E2C572] p-4 text-xs text-[#594414]">
              Zaloguj się jako administrator (<strong>{ADMIN_EMAIL}</strong>), aby edytować i wypychać zmiany licencji bezpośrednio do GitHuba.
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {licenses.map((lic) => (
              <div key={lic.id} className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-[#4B5F55]">
                      {lic.code} · {lic.version} · {lic.entityId} · {lic.syncStatus}
                    </div>
                    <h3 className="font-bold text-base text-[#083B26] mt-0.5">{lic.title}</h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#08442C] tabular-nums shrink-0">
                    {lic.monthlyFee}
                  </span>
                </div>
                <p className="text-xs text-[#364A41] leading-relaxed">{lic.termsText}</p>
                <div className="text-[11px] font-mono text-[#4B5F55] border-t border-[#EDF2EE] pt-2.5 flex items-center justify-between gap-2">
                  <span className="truncate">{lic.githubPath}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onExportFile(`${lic.code}-license.json`, JSON.stringify(lic, null, 2))}
                      className="text-[#08442C] hover:text-[#C8A246] font-sans font-semibold"
                    >
                      Pobierz JSON
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => setEditingLicense({ ...lic })}
                        className="px-3 py-1 rounded bg-[#08442C] text-[#E2C572] font-sans font-semibold hover:bg-[#0D593A]"
                      >
                        Edytuj
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {editingLicense && (
            <div className="fixed inset-0 z-50 bg-[#052D1D]/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border-2 border-[#C8A246] w-full max-w-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                <h3 className="font-display text-2xl font-bold text-[#08442C]">
                  Edycja licencji {editingLicense.code}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="font-semibold text-[#083B26]">Tytuł</span>
                    <input
                      className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                      value={editingLicense.title}
                      onChange={(e) => setEditingLicense({ ...editingLicense, title: e.target.value })}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-[#083B26]">Wersja / Opłata</span>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        className="rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                        value={editingLicense.version}
                        onChange={(e) => setEditingLicense({ ...editingLicense, version: e.target.value })}
                      />
                      <input
                        className="rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                        value={editingLicense.monthlyFee}
                        onChange={(e) => setEditingLicense({ ...editingLicense, monthlyFee: e.target.value })}
                      />
                    </div>
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-semibold text-[#083B26]">Reguła rynkowa</span>
                    <input
                      className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                      value={editingLicense.marketRule}
                      onChange={(e) => setEditingLicense({ ...editingLicense, marketRule: e.target.value })}
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-semibold text-[#083B26]">Ścieżka pliku w GitHub</span>
                    <input
                      className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                      value={editingLicense.githubPath}
                      onChange={(e) => setEditingLicense({ ...editingLicense, githubPath: e.target.value })}
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-semibold text-[#083B26]">Pełna treść licencji</span>
                    <textarea
                      rows={5}
                      className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                      value={editingLicense.termsText}
                      onChange={(e) => setEditingLicense({ ...editingLicense, termsText: e.target.value })}
                    />
                  </label>
                </div>
                <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => setEditingLicense(null)}
                    className="px-4 py-2 rounded-lg border border-[#D4DED7] text-xs font-semibold"
                  >
                    Anuluj
                  </button>
                  <button
                    onClick={async () => {
                      await onSaveLicense(editingLicense, false);
                      setEditingLicense(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0D593A] text-white text-xs font-semibold"
                  >
                    Zapisz w MTC OS
                  </button>
                  <button
                    onClick={async () => {
                      await onSaveLicense(editingLicense, true);
                      setEditingLicense(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#C8A246] text-[#052D1D] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Zapisz i wyślij na GitHub
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---------- TAB: OFERTY MARKETPLACE ---------- */}
      {tab === 'offers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleOfferSubmit} className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-4 text-xs">
            <h2 className="font-display text-xl font-bold text-[#08442C]">
              Wprowadź ofertę do Marketplace
            </h2>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Podmiot</span>
              <select
                value={offerForm.entityId}
                onChange={(e) => setOfferForm({ ...offerForm, entityId: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                {fleet.map((f) => (
                  <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Kategoria Marketplace</span>
              <select
                value={offerForm.sector}
                onChange={(e) => setOfferForm({ ...offerForm, sector: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                {[
                  'Micro Med Therapeutics',
                  'MK Express',
                  'MK AI Sport',
                  'MK AI Fit',
                  'DilloCrocoDillo',
                  'Narzędzia Budowlane',
                  'Oferty Deweloperskie',
                  'MTC Work',
                ].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Tytuł oferty</span>
              <input
                required
                value={offerForm.title}
                onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Cena / model</span>
                <input
                  value={offerForm.priceLabel}
                  onChange={(e) => setOfferForm({ ...offerForm, priceLabel: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Rynek</span>
                <input
                  value={offerForm.marketScope}
                  onChange={(e) => setOfferForm({ ...offerForm, marketScope: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Opis oferty</span>
              <textarea
                rows={3}
                value={offerForm.summary}
                onChange={(e) => setOfferForm({ ...offerForm, summary: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <button
              type="submit"
              disabled={!isAdmin}
              className="w-full py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold"
            >
              Opublikuj w Marketplace
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {offers.map((o) => (
              <div key={o.id} className="bg-white border border-[#E2E7E4] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#4B5F55]">
                    {o.entityId} · {o.sector} · {o.marketScope}
                  </div>
                  <div className="font-bold text-sm text-[#083B26]">{o.title}</div>
                  <div className="text-xs text-[#4B5F55]">{o.summary}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-bold text-[#08442C] tabular-nums">{o.priceLabel}</span>
                  {isAdmin && (
                    <button
                      onClick={() => onDeleteOffer(o.id)}
                      className="p-2 rounded text-red-700 hover:bg-red-50"
                      title="Usuń ofertę"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------- TAB: PROJEKTY LOKALI ---------- */}
      {tab === 'venues' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleVenueSubmit} className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-2xl p-6 space-y-4 text-xs">
            <h2 className="font-display text-xl font-bold text-[#08442C]">
              Prześlij projekt gotowego lokalu
            </h2>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Podmiot</span>
              <select
                value={venueForm.entityId}
                onChange={(e) => setVenueForm({ ...venueForm, entityId: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                {fleet.map((f) => (
                  <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Nazwa projektu</span>
              <input
                required
                value={venueForm.title}
                onChange={(e) => setVenueForm({ ...venueForm, title: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Miasto</span>
                <input
                  required
                  value={venueForm.city}
                  onChange={(e) => setVenueForm({ ...venueForm, city: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Kraj</span>
                <input
                  required
                  value={venueForm.country}
                  onChange={(e) => setVenueForm({ ...venueForm, country: e.target.value })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Powierzchnia (m²)</span>
                <input
                  type="number"
                  min={10}
                  value={venueForm.areaSqm}
                  onChange={(e) => setVenueForm({ ...venueForm, areaSqm: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-[#083B26]">Budżet (EUR)</span>
                <input
                  type="number"
                  min={0}
                  value={venueForm.budgetEur}
                  onChange={(e) => setVenueForm({ ...venueForm, budgetEur: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Referencja rzutu</span>
              <input
                value={venueForm.floorplanRef}
                onChange={(e) => setVenueForm({ ...venueForm, floorplanRef: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#083B26]">Uwagi techniczne</span>
              <textarea
                rows={3}
                value={venueForm.notes}
                onChange={(e) => setVenueForm({ ...venueForm, notes: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <button
              type="submit"
              disabled={!user}
              className="w-full py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Prześlij projekt do MTC OS
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {venues.map((v) => (
              <div key={v.id} className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-[#4B5F55]">
                      {v.entityId} · {v.city}, {v.country} · {v.areaSqm} m² · {v.budgetEur.toLocaleString('pl-PL')} EUR
                    </div>
                    <h3 className="font-bold text-base text-[#083B26] mt-0.5">{v.title}</h3>
                  </div>
                  <span className="text-xs font-semibold text-[#08442C]">{v.status}</span>
                </div>
                <p className="text-xs text-[#4B5F55]">{v.notes}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EDF2EE] text-xs">
                  <span className="font-mono text-[#4B5F55]">{v.floorplanRef}</span>
                  {isAdmin && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateVenueStatus(v, 'approved')}
                        className="px-2.5 py-1 rounded bg-[#EDF2EE] text-[#08442C] font-semibold"
                      >
                        Zatwierdź
                      </button>
                      <button
                        onClick={() => onUpdateVenueStatus(v, 'deployed')}
                        className="px-2.5 py-1 rounded bg-[#08442C] text-[#E2C572] font-semibold"
                      >
                        Wdróż
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------- TAB: FLOTA (11) ---------- */}
      {tab === 'fleet' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E2E7E4] rounded-2xl overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#EDF2EE] text-[#083B26] border-b border-[#E2E7E4]">
                <tr>
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Podmiot</th>
                  <th className="py-3 px-4 font-semibold">Host</th>
                  <th className="py-3 px-4 font-semibold">Repozytorium</th>
                  <th className="py-3 px-4 font-semibold">Zgodność</th>
                  <th className="py-3 px-4 font-semibold text-right">Akcja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2EE]">
                {fleet.map((f) => (
                  <tr key={f.id} className="hover:bg-[#F8F9F8]">
                    <td className="py-3 px-4 font-mono font-semibold text-[#08442C]">
                      <div className="flex items-center gap-2">
                        <img
                          src={getEntityLogo(f.id)}
                          alt={f.name}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded border border-[#EDF2EE] bg-white object-contain p-0.5 shrink-0"
                        />
                        <span>{f.id}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#083B26]">{f.name}</td>
                    <td className="py-3 px-4 text-[#4B5F55]">{f.hostType}</td>
                    <td className="py-3 px-4 font-mono text-[#4B5F55]">{f.repo}</td>
                    <td className="py-3 px-4 text-[#08442C]">{f.compliance}</td>
                    <td className="py-3 px-4 text-right">
                      {isAdmin && (
                        <button
                          onClick={() => setEditingFleet({ ...f })}
                          className="text-xs font-semibold text-[#08442C] hover:text-[#C8A246]"
                        >
                          Edytuj
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingFleet && (
            <div className="fixed inset-0 z-50 bg-[#052D1D]/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border-2 border-[#C8A246] w-full max-w-lg p-6 space-y-4 text-xs">
                <h3 className="font-display text-xl font-bold text-[#08442C]">
                  Edycja podmiotu: {editingFleet.id}
                </h3>
                <label className="block space-y-1">
                  <span className="font-semibold">Nazwa</span>
                  <input
                    className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                    value={editingFleet.name}
                    onChange={(e) => setEditingFleet({ ...editingFleet, name: e.target.value })}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold">URL Hosta</span>
                  <input
                    className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 font-mono"
                    value={editingFleet.url}
                    onChange={(e) => setEditingFleet({ ...editingFleet, url: e.target.value })}
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold">Opis</span>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
                    value={editingFleet.desc}
                    onChange={(e) => setEditingFleet({ ...editingFleet, desc: e.target.value })}
                  />
                </label>
                <div className="flex justify-end gap-2">
                  <button onClick={() => setEditingFleet(null)} className="px-4 py-2 rounded-lg border border-[#D4DED7] font-semibold">
                    Anuluj
                  </button>
                  <button
                    onClick={async () => {
                      await onUpdateFleet(editingFleet);
                      setEditingFleet(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#08442C] text-[#E2C572] font-bold"
                  >
                    Zapisz zmiany
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---------- TAB: ANALIZY MTC OS ---------- */}
      {tab === 'analyses' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#08442C]">
              Historia analiz rozwiązań MTC OS
            </h2>
            <button
              onClick={() => onOpenAi('MTC-OS', 'Nowa analiza strategiczna')}
              className="px-4 py-2 rounded-lg bg-[#08442C] text-[#E2C572] text-xs font-bold"
            >
              Nowa analiza AI
            </button>
          </div>
          {analyses.length === 0 ? (
            <div className="bg-white border border-[#E2E7E4] rounded-xl p-8 text-center text-xs text-[#4B5F55]">
              Brak zapisanych analiz. Użyj przycisku <strong>AI Live</strong> w prawym dolnym rogu, aby uruchomić analizę w MTC OS.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analyses.map((a) => (
                <article key={a.id} className="bg-white border border-[#E2E7E4] rounded-xl p-5 space-y-2 text-xs">
                  <div className="font-mono text-[#4B5F55]">{a.entityId} · {a.topic}</div>
                  <p className="text-[#083B26] font-medium leading-relaxed">{a.resultSummary}</p>
                  <p className="text-[#4B5F55] leading-relaxed">{a.complianceNote}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
