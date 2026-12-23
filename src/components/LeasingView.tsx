import React from 'react';
import {
  CarFront,
  Plane,
  Truck,
  Factory,
  HeartPulse,
  Building2,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import type { FleetEntity, LeasingCategory, LeasingOffer, PageRoute } from '../types';
import { getEntityLogo } from '../data/seedData';
import { useI18n } from '../i18n';

interface LeasingViewProps {
  fleet: FleetEntity[];
  leasingOffers: LeasingOffer[];
  isSignedIn: boolean;
  onSignIn: () => Promise<void>;
  onSubmitLeasingOffer: (
    data: Omit<LeasingOffer, 'id' | 'status' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => Promise<void>;
  onOpenAi: (entityId?: string, topic?: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const CATEGORY_META: {
  id: 'all' | LeasingCategory;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'all', label: 'Wszystkie oferty', icon: <CarFront className="w-4 h-4" /> },
  { id: 'ghost_luxury', label: 'Ghost Drive 1M+', icon: <CarFront className="w-4 h-4" /> },
  { id: 'aviation', label: 'Helikoptery & Odrzutowce', icon: <Plane className="w-4 h-4" /> },
  { id: 'mmt_clinic', label: 'Micro Med Therapeutics', icon: <HeartPulse className="w-4 h-4" /> },
  { id: 'mk_ev_courier', label: 'MK Express Kurierzy EV', icon: <Truck className="w-4 h-4" /> },
  { id: 'rec_mobile_factory', label: 'Rec Eco Mobilne Fabryki', icon: <Factory className="w-4 h-4" /> },
  { id: 'developer_fleet', label: 'Projekty Deweloperskie', icon: <Building2 className="w-4 h-4" /> },
];

export const LeasingView: React.FC<LeasingViewProps> = ({
  fleet,
  leasingOffers,
  isSignedIn,
  onSignIn,
  onSubmitLeasingOffer,
  onOpenAi,
  onNavigate,
}) => {
  const { t } = useI18n();
  const [filter, setFilter] = React.useState<'all' | LeasingCategory>('all');
  const [form, setForm] = React.useState({
    entityId: 'GHOST',
    category: 'ghost_luxury' as LeasingCategory,
    manufacturer: '',
    title: '',
    specs: '',
    priceValue: '',
    monthlyRate: '',
  });
  const [sent, setSent] = React.useState(false);

  const visibleOffers = leasingOffers.filter(
    (item) => item.status === 'approved' && (filter === 'all' || item.category === filter),
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.manufacturer.trim()) return;
    await onSubmitLeasingOffer({
      ...form,
      manufacturer: form.manufacturer.trim(),
      title: form.title.trim(),
      specs: form.specs.trim() || 'Specyfikacja producenta do weryfikacji w MTC OS.',
      priceValue: form.priceValue.trim() || 'Wycena OEM',
      monthlyRate: form.monthlyRate.trim() || 'Do ustalenia',
    });
    setForm({
      entityId: 'GHOST',
      category: 'ghost_luxury',
      manufacturer: '',
      title: '',
      specs: '',
      priceValue: '',
      monthlyRate: '',
    });
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-10 space-y-10">
      {/* Header */}
      <section className="text-center space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#08442C]">
          {t.leasingTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#364A41] max-w-3xl mx-auto">
          {t.leasingSubtitle}
        </p>
        <div className="mtc-gold-divider mx-auto mt-3" />
      </section>

      {/* Official Leasing Entities Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { id: 'GHOST', title: 'Auta 1M+, Helikoptery & Odrzutowce' },
          { id: 'REC', title: 'Mobilne Fabryki & Przetwórstwo' },
          { id: 'MMT', title: 'Pojazdy Medyczne & Apteki' },
          { id: 'MK-EXP', title: 'Kurierzy EV & Zielone Strefy' },
        ].map((card) => (
          <div
            key={card.id}
            className="bg-white border border-[#E2E7E4] rounded-2xl p-4 flex flex-col items-center text-center gap-2.5"
          >
            <div className="h-20 w-full flex items-center justify-center">
              <img
                src={getEntityLogo(card.id)}
                alt={card.id}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="text-xs font-bold text-[#083B26]">{card.title}</div>
          </div>
        ))}
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_META.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#08442C] text-[#E2C572]'
                  : 'bg-white border border-[#E2E7E4] text-[#083B26] hover:border-[#C8A246]'
              }`}
            >
              {c.icon}
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Approved Offers Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleOffers.map((item) => (
          <article key={item.id} className="mtc-card rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <div className="text-xs font-mono text-[#4B5F55]">
                {item.entityId} · {item.manufacturer}
              </div>
              <h2 className="font-bold text-base text-[#083B26] leading-snug">{item.title}</h2>
              <p className="text-xs text-[#4B5F55] leading-relaxed">{item.specs}</p>
            </div>
            <div className="space-y-3 pt-3 border-t border-[#EDF2EE]">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-[#4B5F55]">{item.priceValue}</span>
                <span className="font-bold text-[#08442C]">{item.monthlyRate}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onNavigate('home')}
                  className="flex-1 py-2 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold"
                >
                  Zamów / Przedumowa
                </button>
                <button
                  onClick={() => onOpenAi(item.entityId, `Leasing: ${item.title}`)}
                  className="px-3 py-2 rounded-lg border border-[#C8A246] text-[#083B26] text-xs font-semibold hover:bg-[#EDF2EE]"
                >
                  AI
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Manufacturer Listing Intake Form */}
      <section className="bg-white border border-[#E2E7E4] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[#08442C]">
            Wstaw ofertę jako producent pojazdów lub maszyn
          </h2>
          <p className="text-xs text-[#4B5F55] leading-relaxed">
            Producenci i autoryzowani dealerzy mogą zgłaszać pojazdy luksusowe (1M+), statki powietrzne, samochody EV dla kurierów MK Express, zabudowy medyczne MMT oraz mobilne linie Rec Global Eco. Oferty pojawiają się na stronie po akceptacji administratora w B2B Portal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-3.5 text-xs">
          {!isSignedIn && (
            <div className="rounded-lg bg-[#FBF6E9] border border-[#E2C572] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#594414]">
              <span>Zaloguj się przez Google, aby przesłać ofertę producenta do akceptacji.</span>
              <button
                type="button"
                onClick={onSignIn}
                className="px-3 py-1.5 rounded bg-[#08442C] text-[#E2C572] font-semibold shrink-0"
              >
                Zaloguj Google
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Kategoria leasingu</span>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as LeasingCategory })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                <option value="ghost_luxury">Ghost Drive VIP (1M+)</option>
                <option value="aviation">Helikoptery &amp; Odrzutowce</option>
                <option value="mmt_clinic">Micro Med Therapeutics / Lokale</option>
                <option value="mk_ev_courier">MK Express (Kurierzy EV)</option>
                <option value="rec_mobile_factory">Rec Global Eco (Mobilna Fabryka)</option>
                <option value="developer_fleet">Projekty Deweloperskie</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Podmiot powiązany</span>
              <select
                value={form.entityId}
                onChange={(e) => setForm({ ...form, entityId: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                {fleet.map((f) => (
                  <option key={f.id} value={f.id}>{f.id} — {f.name}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Producent / Dealer OEM</span>
              <input
                required
                value={form.manufacturer}
                onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Nazwa modelu / maszyny</span>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Cena katalogowa</span>
              <input
                value={form.priceValue}
                onChange={(e) => setForm({ ...form, priceValue: e.target.value })}
                placeholder="np. 1 400 000 PLN"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Rata leasingu / najmu</span>
              <input
                value={form.monthlyRate}
                onChange={(e) => setForm({ ...form, monthlyRate: e.target.value })}
                placeholder="np. 18 500 PLN / mc"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-[#083B26]">Specyfikacja i warunki serwisu</span>
            <textarea
              rows={2}
              value={form.specs}
              onChange={(e) => setForm({ ...form, specs: e.target.value })}
              className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!isSignedIn}
              className="px-5 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Zgłoś ofertę do akceptacji
            </button>
            {sent && (
              <span className="inline-flex items-center gap-1.5 text-[#08442C] font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Oferta przekazana do B2B Portal.
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};
