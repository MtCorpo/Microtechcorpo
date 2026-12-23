import React from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';
import { MAIN_LOGO } from '../data/seedData';
import { LanguageSwitcher, useI18n } from '../i18n';

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  userEmail?: string | null;
  onReturnToLogin?: () => void;
}

export const MtcHeader: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  userEmail,
  onReturnToLogin,
}) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { t } = useI18n();

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'marketplace', label: t.navMarketplace },
    { id: 'leasing', label: t.navLeasing },
    { id: 'galeria', label: t.navGallery },
    { id: 'info', label: t.navInfo },
  ];

  const handleNav = (id: PageRoute) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const isMarketplaceSection =
    route === 'marketplace' || route === 'work' || route === 'mmt' || route === 'dillo';
  const isHomeSection = route === 'home' || route === 'portfolio' || route === 'entity';

  return (
    <header className="sticky top-0 z-40 bg-[#08442C] text-white border-b-2 border-[#C8A246]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Official MicroTechCorpo logo mark */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C572] rounded"
          aria-label={`MicroTechCorpo — ${t.navHome}`}
        >
          <span className="bg-white rounded-md p-0.5 h-9 w-9 flex items-center justify-center shrink-0">
            <img
              src={MAIN_LOGO}
              alt="MicroTechCorpo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-white">
            MicroTechCorpo
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {navItems.map((item) => {
            const active =
              item.id === 'marketplace'
                ? isMarketplaceSection
                : item.id === 'home'
                  ? isHomeSection
                  : route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  active
                    ? 'text-[#E2C572] border-[#C8A246]'
                    : 'text-white/90 border-transparent hover:text-[#E2C572]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + B2B Portal + Login/Logout toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex">
            <LanguageSwitcher variant="dark" />
          </div>

          <button
            onClick={() => handleNav('admin')}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              route === 'admin'
                ? 'bg-[#C8A246] text-[#052D1D] border-[#C8A246]'
                : 'border-[#C8A246]/90 text-[#E2C572] hover:bg-[#C8A246] hover:text-[#052D1D]'
            }`}
          >
            {t.b2bPortal}
          </button>

          {onReturnToLogin && (
            <button
              onClick={onReturnToLogin}
              title={userEmail ? `${userEmail} — ${t.logoutTooltip}` : t.logoutTooltip}
              className="hidden sm:inline-flex items-center justify-center p-2 rounded-md border border-white/20 text-white/80 hover:text-[#E2C572] hover:border-[#C8A246]/60 transition-colors"
              aria-label={t.logoutTooltip}
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded text-white/90 hover:text-[#E2C572]"
            aria-label={mobileOpen ? 'Zamknij menu' : 'Otwórz menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#052D1D] border-t border-[#C8A246]/30 px-4 py-3 space-y-1.5">
          <div className="pb-2 sm:hidden">
            <LanguageSwitcher variant="dark" />
          </div>
          {navItems.map((item) => {
            const active =
              item.id === 'marketplace'
                ? isMarketplaceSection
                : item.id === 'home'
                  ? isHomeSection
                  : route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded text-sm font-medium ${
                  active ? 'bg-[#08442C] text-[#E2C572]' : 'text-white/90 hover:bg-[#08442C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav('portfolio')}
            className="block w-full text-left px-3 py-2 rounded text-xs text-emerald-100/80 hover:bg-[#08442C]"
          >
            {t.allEntitiesRegistry}
          </button>
          <button
            onClick={() => handleNav('mmt')}
            className="block w-full text-left px-3 py-2 rounded text-xs text-emerald-100/80 hover:bg-[#08442C]"
          >
            Micro Med Therapeutics • MK Express
          </button>
          <button
            onClick={() => handleNav('dillo')}
            className="block w-full text-left px-3 py-2 rounded text-xs text-emerald-100/80 hover:bg-[#08442C]"
          >
            DilloCrocoDillo
          </button>
          <button
            onClick={() => handleNav('work')}
            className="block w-full text-left px-3 py-2 rounded text-xs text-emerald-100/80 hover:bg-[#08442C]"
          >
            MTC Work
          </button>
        </div>
      )}
    </header>
  );
};

export const MtcFooter: React.FC<{ onNavigate: (route: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const { t } = useI18n();
  return (
    <footer className="bg-[#08442C] text-emerald-100 border-t-2 border-[#C8A246] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="bg-white rounded p-0.5 h-7 w-7 flex items-center justify-center shrink-0">
              <img
                src={MAIN_LOGO}
                alt="MicroTechCorpo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-semibold text-white text-sm">MicroTechCorpo (MTC Grupa)</span>
          </div>
          <p className="text-emerald-100/80">
            Autor: Danoel lesniak · Domena: microtechcorpo.pl · {t.supportedMarketsNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-emerald-100/90">
          <button onClick={() => onNavigate('home')} className="hover:text-[#E2C572] whitespace-nowrap">
            {t.footerHome}
          </button>
          <button onClick={() => onNavigate('marketplace')} className="hover:text-[#E2C572] whitespace-nowrap">
            {t.navMarketplace}
          </button>
          <button onClick={() => onNavigate('leasing')} className="hover:text-[#E2C572] whitespace-nowrap">
            {t.footerLeasing}
          </button>
          <button onClick={() => onNavigate('info')} className="hover:text-[#E2C572] whitespace-nowrap">
            {t.footerPolicy}
          </button>
          <button onClick={() => onNavigate('admin')} className="hover:text-[#E2C572] whitespace-nowrap">
            {t.b2bPortal}
          </button>
        </div>

        <div className="text-emerald-100/80 sm:text-right space-y-1">
          <div>Admin: rec.global2@gmail.com</div>
          <div>{t.contactB2B}: mtcgrupa@hotmail.com</div>
        </div>
      </div>
    </footer>
  );
};
