import React from 'react';
import { ExternalLink, Download, ArrowRight } from 'lucide-react';
import type { FleetEntity, PageRoute } from '../types';
import { getEntityLogo } from '../data/seedData';
import { useI18n } from '../i18n';

interface PortfolioViewProps {
  fleet: FleetEntity[];
  activeId: string;
  onSelectEntity: (id: string) => void;
  onOpenEntityPage: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenAi: (entityId?: string, topic?: string) => void;
  onExportFleet: () => void;
}

const INTERNAL_PAGE_MAP: Record<string, PageRoute | undefined> = {
  DILLO: 'dillo',
  MMT: 'mmt',
  'MK-EXP': 'mmt',
  WORK: 'work',
};

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  fleet,
  activeId,
  onSelectEntity,
  onOpenEntityPage,
  onNavigate,
  onOpenAi,
  onExportFleet,
}) => {
  const { t } = useI18n();
  const active = fleet.find((f) => f.id === activeId) || fleet[0];
  const internalPage = active ? INTERNAL_PAGE_MAP[active.id] : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-8">
      {/* Header row */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08442C]">
            {t.portfolioTitle}
          </h1>
          <p className="text-sm text-[#4B5F55] max-w-2xl">{t.portfolioSubtitle}</p>
        </div>
        <div className="text-xs text-[#364A41] bg-white border border-[#E2E7E4] rounded-xl px-4 py-2.5 shrink-0">
          {t.contactB2B}: <strong>mtcgrupa@hotmail.com</strong> · Zero-Data
        </div>
      </section>

      {/* Quick access strip */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        {['DILLO', 'MK-FIT', 'REC', 'GHOST', 'MMT'].map((id) => {
          const item = fleet.find((x) => x.id === id);
          if (!item) return null;
          return (
            <button
              key={id}
              onClick={() => onSelectEntity(item.id)}
              className={`px-3 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${
                active?.id === id
                  ? 'bg-[#08442C] text-[#E2C572] border-[#08442C]'
                  : 'bg-white text-[#083B26] border-[#E2E7E4] hover:border-[#C8A246]'
              }`}
            >
              {item.name.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Entity Logo Tiles Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {fleet.map((item) => {
          const selected = item.id === active?.id;
          const targetRoute = INTERNAL_PAGE_MAP[item.id];
          return (
            <div key={item.id} className="flex flex-col gap-1.5">
              <button
                onClick={() => onSelectEntity(item.id)}
                className={`flex-1 text-center rounded-xl p-3 bg-white border transition-all ${
                  selected
                    ? 'border-[#08442C] ring-2 ring-[#C8A246]/60'
                    : 'border-[#E2E7E4] hover:border-[#C8A246]'
                }`}
              >
                <div className="h-16 flex items-center justify-center rounded-lg bg-white p-1 border border-[#F2F5F3]">
                  <img
                    src={getEntityLogo(item.id)}
                    alt={`Logo ${item.name}`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="font-bold text-xs text-[#083B26] mt-2 leading-snug">{item.name}</div>
                <div className="text-[11px] text-[#4B5F55] mt-0.5">{item.tag}</div>
              </button>

              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-1.5 px-2 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-[11px] font-bold inline-flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <span>{t.visitApp}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ) : (
                <button
                  onClick={() => {
                    onSelectEntity(item.id);
                    if (targetRoute) {
                      onNavigate(targetRoute);
                    } else {
                      onOpenEntityPage(item.id);
                    }
                  }}
                  className="w-full py-1.5 px-2 rounded-lg bg-[#EDF2EE] hover:bg-[#08442C] text-[#08442C] hover:text-[#E2C572] border border-[#D4DED7] text-[11px] font-bold inline-flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <span>{t.visitApp}</span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </button>
              )}
            </div>
          );
        })}
      </section>

      {/* Active Portfolio Drawer */}
      {active && (
        <section className="bg-white border border-[#E2E7E4] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#EDF2EE] pb-5">
            <div className="flex items-start gap-4">
              <div className="w-20 h-16 rounded-xl border border-[#EDF2EE] bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={getEntityLogo(active.id)}
                  alt={`Logo ${active.name}`}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-medium text-[#4B5F55]">
                  {active.id} · {active.tag} · {active.sector}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08442C]">
                  {active.name}
                </h2>
                <p className="text-xs font-mono text-[#4B5F55] break-all">
                  Host: {active.url || 'Wewnętrzne portfolio'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                onClick={() => onOpenEntityPage(active.id)}
                className="px-4 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {t.openFullPortfolio}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {internalPage && (
                <button
                  onClick={() => onNavigate(internalPage)}
                  className="px-4 py-2.5 rounded-lg bg-[#0D593A] hover:bg-[#08442C] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  {t.openModule}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {active.url && (
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  {active.url.includes('ai.studio') ? t.openAiStudioApp : t.openApp}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                onClick={onExportFleet}
                className="px-4 py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] text-[#E2C572] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                {t.exportFleet}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm text-[#22382E] leading-relaxed">{active.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#EDF2EE] pt-4 text-xs">
                <div>
                  <div className="text-[#4B5F55]">Typ hosta</div>
                  <div className="font-bold text-[#083B26] mt-0.5">{active.hostType}</div>
                </div>
                <div>
                  <div className="text-[#4B5F55]">Repozytorium / Moduł</div>
                  <div className="font-mono font-semibold text-[#083B26] mt-0.5 truncate" title={active.repo}>
                    {active.repo}
                  </div>
                </div>
                <div>
                  <div className="text-[#4B5F55]">Zasada prawna</div>
                  <div className="font-bold text-[#08442C] mt-0.5">{active.compliance}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#08442C] text-emerald-50 rounded-xl p-5 space-y-3 text-xs">
              <div className="text-[#E2C572] font-bold">
                Integracja MTC OS (7x GitHub + AI Studio)
              </div>
              <p className="text-emerald-100/90 leading-relaxed">
                Po wypchnięciu głównego repozytorium na GitHub i podpięciu domeny <strong>microtechcorpo.pl</strong>, konfiguracja z <code>base: './'</code>, plikiem <code>.nojekyll</code> i <code>CNAME</code> spina wszystkie aplikacje pod jedną stroną inwestorów bez białych ekranów i brakujących grafik.
              </p>
              <button
                onClick={() => onOpenAi(active.id, `Analiza wdrożenia i zgodności: ${active.name}`)}
                className="w-full py-2 rounded-lg bg-[#C8A246] hover:bg-[#E2C572] text-[#052D1D] font-bold transition-colors"
              >
                Uruchom analizę w MTC OS
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
