import React from 'react';
import {
  ArrowRight,
  ExternalLink,
  FileSignature,
  CheckCircle2,
  ShieldCheck,
  CarFront,
  ShoppingBag,
} from 'lucide-react';
import type { AgreementType, FleetEntity, PageRoute, PartnerAgreement } from '../types';
import { MAIN_LOGO, getEntityLogo } from '../data/seedData';
import { useI18n } from '../i18n';

interface HomeViewProps {
  fleet: FleetEntity[];
  activeEntityId: string;
  onSelectEntity: (id: string) => void;
  onOpenEntityPage: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
  isSignedIn: boolean;
  onSignIn: () => Promise<void>;
  onSubmitAgreement: (
    data: Omit<PartnerAgreement, 'id' | 'status' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => Promise<void>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  fleet,
  activeEntityId,
  onSelectEntity,
  onOpenEntityPage,
  onNavigate,
  isSignedIn,
  onSignIn,
  onSubmitAgreement,
}) => {
  const { t } = useI18n();
  const [form, setForm] = React.useState({
    entityId: 'MTC-OS',
    agreementType: 'przedumowa' as AgreementType,
    companyName: '',
    subject: '',
    amountLabel: '',
    notes: '',
  });
  const [submitted, setSubmitted] = React.useState(false);

  const handleAgreementSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName.trim() || !form.subject.trim()) return;
    await onSubmitAgreement({
      ...form,
      companyName: form.companyName.trim(),
      subject: form.subject.trim(),
      amountLabel: form.amountLabel.trim() || 'Do uzgodnienia w MTC OS',
      notes: form.notes.trim(),
    });
    setForm({
      entityId: 'MTC-OS',
      agreementType: 'przedumowa',
      companyName: '',
      subject: '',
      amountLabel: '',
      notes: '',
    });
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 space-y-12">
      {/* Main Brand Header + Official Clickable Logo Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-2.5 pt-2">
          <div className="inline-flex items-center justify-center bg-white border border-[#E2E7E4] rounded-2xl p-3 shadow-xs mb-1">
            <img
              src={MAIN_LOGO}
              alt="MicroTechCorpo"
              referrerPolicy="no-referrer"
              className="h-20 w-auto object-contain"
            />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#08442C] text-balance">
            MicroTechCorpo
          </h1>
          <p className="text-sm sm:text-base text-[#364A41] max-w-3xl mx-auto">
            {t.homeSubtitle}
          </p>
          <div className="mtc-gold-divider mx-auto mt-2" />
        </div>

        {/* All Entity Logo Tiles — Clicking logo opens EntityDetailView; button below opens the app */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {fleet.map((entity) => {
            const active = activeEntityId === entity.id;
            const internalRoute: PageRoute | undefined =
              entity.id === 'WORK'
                ? 'work'
                : entity.id === 'MK-EXP'
                  ? 'mmt'
                  : entity.id === 'GHOST'
                    ? 'leasing'
                    : entity.id === 'MK-SPORT' || entity.id === 'MK-FIT'
                      ? 'marketplace'
                      : undefined;

            return (
              <div key={entity.id} className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    onSelectEntity(entity.id);
                    onOpenEntityPage(entity.id);
                  }}
                  className={`group flex-1 text-center rounded-2xl p-4 bg-white border transition-all flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:shadow-md ${
                    active
                      ? 'border-[#C8A246] ring-1 ring-[#C8A246]/50'
                      : 'border-[#E2E7E4] hover:border-[#C8A246]'
                  }`}
                >
                  <div className="h-28 w-full flex items-center justify-center rounded-xl bg-white p-2 border border-[#F2F5F3]">
                    <img
                      src={getEntityLogo(entity.id)}
                      alt={`Logo ${entity.name}`}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain group-hover:scale-[1.03] transition-transform"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-[#083B26] leading-snug">
                      {entity.name}
                    </div>
                    <div className="text-[11px] text-[#4B5F55] line-clamp-1">{entity.sector}</div>
                    <div className="text-[11px] font-semibold text-[#08442C] group-hover:text-[#C8A246] inline-flex items-center justify-center gap-1 pt-0.5">
                      <span>{t.portfolioAndGallery}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </button>

                {entity.url ? (
                  <a
                    href={entity.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>{t.visitApp}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      onSelectEntity(entity.id);
                      if (internalRoute) {
                        onNavigate(internalRoute);
                      } else {
                        onOpenEntityPage(entity.id);
                      }
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#EDF2EE] hover:bg-[#08442C] text-[#08442C] hover:text-[#E2C572] border border-[#D4DED7] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>{t.visitApp}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Branded Ecosystem Overview Banner + 3 Core Pillars */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 rounded-2xl bg-[#08442C] border border-[#C8A246]/60 p-8 sm:p-10 flex flex-col justify-between gap-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3 max-w-lg">
              <div className="text-xs font-semibold text-[#E2C572] uppercase tracking-wider">
                {t.homeBannerTag}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                {t.homeBannerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                {t.homeBannerDesc}
              </p>
            </div>
            <div className="hidden sm:flex bg-white rounded-2xl p-2.5 w-24 h-24 items-center justify-center shrink-0">
              <img
                src={MAIN_LOGO}
                alt="MicroTechCorpo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-4 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold inline-flex items-center gap-1.5"
            >
              {t.allEntitiesRegistry}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('galeria')}
              className="px-4 py-2.5 rounded-lg border border-white/30 text-white hover:bg-white/10 text-xs font-semibold"
            >
              {t.openGallery}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <button
            onClick={() => onNavigate('marketplace')}
            className="mtc-card rounded-xl p-5 flex items-start gap-4 text-left"
          >
            <div className="w-11 h-11 rounded-lg bg-[#08442C] text-[#E2C572] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#083B26]">{t.pillarMarketplaceTitle}</div>
              <p className="text-xs text-[#4B5F55] mt-1">{t.pillarMarketplaceDesc}</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('leasing')}
            className="mtc-card rounded-xl p-5 flex items-start gap-4 text-left"
          >
            <div className="w-11 h-11 rounded-lg bg-[#08442C] text-[#E2C572] flex items-center justify-center shrink-0">
              <CarFront className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#083B26]">{t.pillarLeasingTitle}</div>
              <p className="text-xs text-[#4B5F55] mt-1">{t.pillarLeasingDesc}</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('info')}
            className="mtc-card rounded-xl p-5 flex items-start gap-4 text-left"
          >
            <div className="w-11 h-11 rounded-lg bg-[#C8A246] text-[#052D1D] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#083B26]">{t.pillarInfoTitle}</div>
              <p className="text-xs text-[#4B5F55] mt-1">{t.pillarInfoDesc}</p>
            </div>
          </button>
        </div>
      </section>

      {/* Pre-Agreements / Partnerships / Investor Deposit Intake */}
      <section className="bg-white border border-[#E2E7E4] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#08442C]">
            <FileSignature className="w-4 h-4 text-[#C8A246]" />
            <span>{t.agreementTag}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08442C]">
            {t.agreementTitle}
          </h2>
          <p className="text-sm text-[#4B5F55] leading-relaxed">{t.agreementDesc}</p>
          <div className="space-y-1.5 text-xs text-[#364A41] pt-2 border-t border-[#EDF2EE]">
            <div>{t.contactB2B}: <strong>mtcgrupa@hotmail.com</strong></div>
            <div>Admin: <strong>rec.global2@gmail.com</strong></div>
          </div>
        </div>

        <form onSubmit={handleAgreementSubmit} className="lg:col-span-7 space-y-4 text-xs">
          {!isSignedIn && (
            <div className="rounded-lg bg-[#FBF6E9] border border-[#E2C572] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#594414]">
              <span>{t.agreementSignInPrompt}</span>
              <button
                type="button"
                onClick={onSignIn}
                className="px-3.5 py-1.5 rounded bg-[#08442C] text-[#E2C572] font-semibold whitespace-nowrap shrink-0"
              >
                {t.signInGoogle}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Rodzaj wniosku</span>
              <select
                value={form.agreementType}
                onChange={(e) => setForm({ ...form, agreementType: e.target.value as AgreementType })}
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 bg-white"
              >
                <option value="przedumowa">Przedumowa inwestycyjna / licencyjna</option>
                <option value="partnerstwo_producenta">Partnerstwo producenta / dostawcy</option>
                <option value="zaliczka_inwestycyjna">Deklaracja wpłaty zaliczki / deweloper</option>
                <option value="umowa_sprzedazy">Umowa sprzedaży w Marketplace</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Dotyczy podmiotu</span>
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
              <span className="font-semibold text-[#083B26]">Firma / Inwestor</span>
              <input
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Nazwa firmy lub inwestora"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#083B26]">Kwota / zaliczka / model prowizyjny</span>
              <input
                value={form.amountLabel}
                onChange={(e) => setForm({ ...form, amountLabel: e.target.value })}
                placeholder="Np. 10 000 EUR zaliczka"
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-[#083B26]">Przedmiot umowy / projektu</span>
            <input
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Np. Lokal apteki konopnej MMT / dystrybucja narzędzi Rec Eco"
              className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#083B26]">Szczegóły i harmonogram</span>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-lg border border-[#D4DED7] px-3 py-2"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!isSignedIn}
              className="px-6 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-50 text-[#E2C572] font-bold"
            >
              {t.agreementSubmit}
            </button>
            {submitted && (
              <span className="inline-flex items-center gap-1.5 text-[#08442C] font-semibold">
                <CheckCircle2 className="w-4 h-4" /> {t.agreementSaved}
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};
