import React from 'react';

/** Crisp geometric MTC gold monogram faithfully matching the reference header */
export const MtcLogoMark: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => (
  <svg viewBox="0 0 88 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 27V5H10.5L18.5 18.5L26.5 5H33V27H27.2V14.2L20.4 25.2H16.6L9.8 14.2V27H4Z"
      fill="#C8A246"
    />
    <path d="M38 10.2V5H61V10.2H52.5V27H46.5V10.2H38Z" fill="#E2C572" />
    <path
      d="M78.4 27.5C71.1 27.5 65.5 22.8 65.5 16C65.5 9.2 71.1 4.5 78.4 4.5C82.4 4.5 85.4 5.9 87.3 8.4L83.2 12C81.9 10.5 80.3 9.7 78.3 9.7C74.2 9.7 71.6 12.2 71.6 16C71.6 19.8 74.2 22.3 78.3 22.3C80.5 22.3 82.2 21.4 83.6 19.8L87.6 23.3C85.5 26 82.5 27.5 78.4 27.5Z"
      fill="#C8A246"
    />
  </svg>
);

/** Architectural clinic storefront line-art illustration (MMT card in Screenshot 3) */
export const MmtClinicIllustration: React.FC<{ className?: string }> = ({ className = 'w-full h-44' }) => (
  <svg viewBox="0 0 420 175" fill="none" className={className} role="img" aria-label="Ilustracja kliniki Micro Med Therapeutics">
    <rect x="0" y="156" width="420" height="2" fill="#08442C" fillOpacity="0.25" />
    {/* Left facade with emerald medical cross */}
    <rect x="44" y="34" width="142" height="122" fill="#F4F7F5" stroke="#08442C" strokeWidth="1.6" />
    <rect x="38" y="28" width="154" height="10" fill="#E3EAE5" stroke="#08442C" strokeWidth="1.5" />
    {/* Sign cross */}
    <rect x="96" y="42" width="38" height="26" rx="2" fill="#08442C" />
    <path d="M115 47V63M107 55H123" stroke="#E2C572" strokeWidth="4" strokeLinecap="square" />
    {/* Entrance glass doors */}
    <rect x="64" y="78" width="102" height="78" fill="#FFFFFF" stroke="#08442C" strokeWidth="1.4" />
    <line x1="115" y1="78" x2="115" y2="156" stroke="#08442C" strokeWidth="1.4" />
    <line x1="108" y1="114" x2="108" y2="128" stroke="#08442C" strokeWidth="2.2" />
    <line x1="122" y1="114" x2="122" y2="128" stroke="#08442C" strokeWidth="2.2" />
    {/* NFC wave icon on glass */}
    <rect x="138" y="114" width="18" height="24" rx="3" fill="#08442C" />
    <path d="M144 123c2 2 2 5 0 7M148 120c3.5 3.5 3.5 9 0 12" stroke="#E2C572" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    {/* Right interior pharmacy counter */}
    <rect x="196" y="48" width="180" height="108" fill="#F8FAF9" stroke="#08442C" strokeWidth="1.5" />
    <rect x="210" y="62" width="66" height="50" fill="#FFFFFF" stroke="#08442C" strokeWidth="1.2" />
    <line x1="210" y1="79" x2="276" y2="79" stroke="#08442C" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="210" y1="96" x2="276" y2="96" stroke="#08442C" strokeWidth="1" strokeOpacity="0.45" />
    {/* Tiny bottles */}
    <rect x="218" y="69" width="7" height="10" fill="#08442C" fillOpacity="0.7" />
    <rect x="230" y="71" width="7" height="8" fill="#C8A246" />
    <rect x="242" y="68" width="7" height="11" fill="#08442C" fillOpacity="0.5" />
    <rect x="256" y="70" width="9" height="9" fill="#0D593A" />
    {/* Counter desk */}
    <rect x="228" y="120" width="128" height="36" fill="#E3EAE5" stroke="#08442C" strokeWidth="1.5" />
    <rect x="222" y="114" width="140" height="7" fill="#FFFFFF" stroke="#08442C" strokeWidth="1.4" />
    {/* Terminal monitor */}
    <rect x="308" y="96" width="26" height="18" rx="2" fill="#08442C" />
    <rect x="319" y="114" width="4" height="4" fill="#08442C" />
    {/* Potted plant */}
    <path d="M22 156L26 138H40L44 156H22Z" fill="#DCE5DF" stroke="#08442C" strokeWidth="1.3" />
    <path d="M33 138C25 128 24 114 33 108C42 114 41 128 33 138Z" fill="#0D593A" fillOpacity="0.75" />
  </svg>
);

/** Architectural cafe storefront line-art illustration (MK Express card in Screenshot 3) */
export const MkExpressCafeIllustration: React.FC<{ className?: string }> = ({ className = 'w-full h-44' }) => (
  <svg viewBox="0 0 420 175" fill="none" className={className} role="img" aria-label="Ilustracja kawiarni MK Express">
    <rect x="0" y="156" width="420" height="2" fill="#08442C" fillOpacity="0.25" />
    {/* Warm cafe shell */}
    <rect x="44" y="34" width="320" height="122" fill="#F8F5EE" stroke="#08442C" strokeWidth="1.6" />
    <rect x="36" y="24" width="336" height="12" fill="#EDE6D6" stroke="#08442C" strokeWidth="1.5" />
    {/* Emerald striped awnings */}
    <path d="M52 46H188L198 68H42L52 46Z" fill="#08442C" stroke="#08442C" strokeWidth="1.2" />
    <path d="M214 46H356L366 68H204L214 46Z" fill="#08442C" stroke="#08442C" strokeWidth="1.2" />
    <line x1="86" y1="46" x2="80" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="120" y1="46" x2="120" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="154" y1="46" x2="160" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="252" y1="46" x2="246" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="286" y1="46" x2="286" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="320" y1="46" x2="326" y2="68" stroke="#E2C572" strokeWidth="1" strokeOpacity="0.45" />
    {/* Left seating window */}
    <rect x="64" y="80" width="106" height="58" fill="#FFFFFF" stroke="#08442C" strokeWidth="1.3" />
    {/* Espresso bar window */}
    <rect x="220" y="80" width="124" height="58" fill="#FFFFFF" stroke="#08442C" strokeWidth="1.3" />
    <rect x="234" y="106" width="96" height="32" fill="#EDE6D6" stroke="#08442C" strokeWidth="1.2" />
    {/* Espresso machine */}
    <rect x="248" y="90" width="28" height="16" fill="#08442C" />
    <rect x="288" y="94" width="18" height="12" fill="#C8A246" />
    {/* Door */}
    <rect x="180" y="80" width="32" height="76" fill="#E3EAE5" stroke="#08442C" strokeWidth="1.4" />
    <circle cx="205" cy="120" r="2.2" fill="#C8A246" />
    {/* Cafe bistro table */}
    <line x1="108" y1="126" x2="108" y2="156" stroke="#08442C" strokeWidth="2" />
    <line x1="90" y1="126" x2="126" y2="126" stroke="#08442C" strokeWidth="2.4" />
    {/* Express courier bicycle */}
    <circle cx="332" cy="144" r="11" stroke="#08442C" strokeWidth="1.8" />
    <circle cx="372" cy="144" r="11" stroke="#08442C" strokeWidth="1.8" />
    <path d="M332 144L348 126H364L372 144M348 126L354 144H332" stroke="#08442C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="318" y="114" width="20" height="16" rx="2" fill="#C8A246" stroke="#08442C" strokeWidth="1.4" />
  </svg>
);

/** Decorative thumbnail tile emblems for secondary slots (zero broken images) */
export const PrefabThumbEmblem: React.FC = () => (
  <div className="w-12 h-12 rounded-lg bg-[#EDF2EE] border border-[#D4DED7] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <path d="M8 22L18 27L28 22V14L18 19L8 14V22Z" fill="#08442C" />
      <path d="M8 14L18 9L28 14L18 19L8 14Z" fill="#C8A246" />
      <path d="M18 19V27" stroke="#F8F9F8" strokeWidth="1.4" />
    </svg>
  </div>
);

export const RecyclingThumbEmblem: React.FC = () => (
  <div className="w-12 h-12 rounded-lg bg-[#0B4D32] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7">
      <path d="M18 8L23 16H13L18 8Z" fill="#E2C572" />
      <path d="M27 25L19 25L23 17L27 25Z" fill="#FFFFFF" />
      <path d="M9 25L13 17L17 25H9Z" fill="#C8A246" />
    </svg>
  </div>
);

export const ConservationThumbEmblem: React.FC = () => (
  <div className="w-12 h-12 rounded-lg bg-[#08442C] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <circle cx="18" cy="18" r="11" stroke="#E2C572" strokeWidth="1.6" />
      <path d="M11 21C14 14 20 12 25 14C23 18 19 22 14 23" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="22" cy="15.5" r="1.2" fill="#E2C572" />
    </svg>
  </div>
);

export const TextilesThumbEmblem: React.FC = () => (
  <div className="w-12 h-12 rounded-lg bg-[#ECEAE2] border border-[#D8D3C4] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7">
      <path d="M8 12C14 8 22 16 28 12V24C22 28 14 20 8 24V12Z" fill="#0D593A" fillOpacity="0.82" />
      <path d="M8 16C14 12 22 20 28 16" stroke="#C8A246" strokeWidth="1.5" />
    </svg>
  </div>
);
