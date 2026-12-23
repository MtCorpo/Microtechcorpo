import React, { useState } from 'react';

interface MicrotechcorpoLoginPageProps {
  onLogin: (identifier: string, password: string) => Promise<void> | void;
  onGuest?: () => void;
  onSocialLogin?: (provider: string) => Promise<void> | void;
  onAdvancedLogin?: () => void;
}

const getAssetUrl = (path: string) => {
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
};

function ProviderIcon({ provider }: { provider: string }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', 'aria-hidden': true as const, focusable: false as const };
  switch (provider) {
    case 'Google':
      return (
        <svg {...common}>
          <path fill="#4285F4" d="M21.6 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.38a4.6 4.6 0 0 1-2 3.02v2.47h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z" />
          <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.41l-3.24-2.47c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.58-4.12H3.08v2.55A10 10 0 0 0 12 22Z" />
          <path fill="#FBBC05" d="M6.42 13.96A6 6 0 0 1 6.1 12c0-.68.12-1.34.32-1.96V7.49H3.08A10 10 0 0 0 2 12c0 1.62.39 3.15 1.08 4.51l3.34-2.55Z" />
          <path fill="#EA4335" d="M12 5.92c1.47 0 2.79.5 3.83 1.52l2.87-2.87C16.96 2.96 14.7 2 12 2a10 10 0 0 0-8.92 5.49l3.34 2.55C7.2 7.68 9.4 5.92 12 5.92Z" />
        </svg>
      );
    case 'Apple':
      return <svg {...common} viewBox="0 0 24 24"><path fill="currentColor" d="M16.37 12.62c.02 2.2 1.93 2.94 1.95 2.95-.02.05-.3 1.04-.99 2.06-.6.89-1.22 1.77-2.2 1.79-.96.02-1.27-.58-2.37-.58-1.1 0-1.45.56-2.35.6-.94.03-1.66-.96-2.26-1.85-1.23-1.78-2.17-5.03-.9-7.22.63-1.09 1.76-1.78 2.98-1.8.93-.02 1.8.63 2.37.63.57 0 1.63-.78 2.75-.67.47.02 1.8.19 2.65 1.43-.07.04-1.58.92-1.63 2.66ZM14.8 6.95c.5-.61.84-1.46.75-2.31-.72.03-1.6.48-2.12 1.09-.47.54-.88 1.4-.77 2.22.8.06 1.64-.4 2.14-1Z"/></svg>;
    case 'Facebook':
      return <svg {...common}><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.45 20v-7.3h2.45l.37-2.85h-2.82V8.03c0-.83.23-1.4 1.42-1.4h1.51V4.08c-.26-.04-1.16-.11-2.2-.11-2.18 0-3.67 1.33-3.67 3.77v2.1H8.05v2.85h2.46V20h2.94Z"/></svg>;
    case 'WhatsApp':
      return <svg {...common}><path fill="#25D366" d="M12 2a9.7 9.7 0 0 0-8.36 14.62L2.4 22l5.5-1.2A9.9 9.9 0 1 0 12 2Z"/><path fill="#fff" d="M16.98 14.62c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.52-.45-.45-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26s.98 2.62 1.12 2.8c.14.18 1.92 2.94 4.65 4.12.65.28 1.16.45 1.56.58.65.21 1.24.18 1.7.11.52-.08 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32Z"/></svg>;
    case 'X':
      return <svg {...common}><path fill="currentColor" d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.45L5.52 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z"/></svg>;
    case 'Instagram':
      return <svg {...common}><defs><linearGradient id="provider-instagram-gradient" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse"><stop stopColor="#FFB347"/><stop offset=".5" stopColor="#E1306C"/><stop offset="1" stopColor="#833AB4"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#provider-instagram-gradient)" strokeWidth="2.5"/><circle cx="12" cy="12" r="4" stroke="url(#provider-instagram-gradient)" strokeWidth="2.2"/><circle cx="17.6" cy="6.7" r="1.2" fill="#E1306C"/></svg>;
    default:
      return <svg {...common}><rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8"/><path d="M3 9h18M7 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
  }
}

export function LoginPage({ onLogin, onGuest, onSocialLogin, onAdvancedLogin }: MicrotechcorpoLoginPageProps) {
  const [lang, setLang] = useState<'pl' | 'en'>('pl');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [imageSrc, setImageSrc] = useState(getAssetUrl('assets/aistudio/1798041962055_6c7a2bc4.jpg'));
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fallbackImageUrl = getAssetUrl('assets/aistudio/1797870478116_9463521b.jpg');
  const handleImageError = () => {
    if (imageSrc !== fallbackImageUrl) {
      setImageSrc(fallbackImageUrl);
      return;
    }
    setImgFailed(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    try {
      await onLogin(identifier, password);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Nie udało się zalogować.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = async (provider: string) => {
    setFeedback(null);
    try {
      await onSocialLogin?.(provider);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : `Nie udało się zalogować przez ${provider}.`);
    }
  };

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4"
      style={{ backgroundColor: '#060c14' }}
    >
      {!imgFailed && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-xl"
        />
      )}

      <div
        className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-[28px] shadow-2xl"
        style={{ backgroundColor: '#060c14' }}
      >
        <div className="flex items-center justify-between px-4 py-3 bg-black/50 text-white">
          <span className="text-xs font-semibold">MICROTECHCORPO</span>
          <button
            type="button"
            onClick={() => setLang(lang === 'pl' ? 'en' : 'pl')}
            className="rounded-lg border border-current/20 px-2.5 py-1 text-xs"
          >
            {lang === 'pl' ? 'PL / EN' : 'EN / PL'}
          </button>
        </div>

        {imgFailed ? (
          <div className="px-6 pb-4 pt-8 text-center text-white">
            <h1 className="text-2xl font-bold tracking-tight">MICROTECHCORPO</h1>
            <p className="mt-1 text-xs tracking-wider opacity-80">INNOVATION & TECHNOLOGY</p>
          </div>
        ) : (
          <div className="relative w-full overflow-hidden" style={{ paddingTop: '56.00%' }}>
            <img
              src={imageSrc}
              alt="MICROTECHCORPO"
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="pointer-events-none absolute left-0 h-auto w-full max-w-none"
              style={{ top: '-17.46%' }}
            />
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="relative z-10 mx-4 -mt-3 mb-5 rounded-[22px] p-5 backdrop-blur-xl"
          style={{
            backgroundColor: 'rgba(11, 20, 32, 0.90)',
            border: '1px solid rgba(56, 189, 248, 0.32)',
          }}
        >
          <h2 className="text-xl font-bold text-white">
            {lang === 'pl' ? 'Logowanie' : 'Sign in'}
          </h2>
          <p className="mb-4 mt-1 text-xs text-slate-300">
            {lang === 'pl' ? 'Zaloguj się do głównego ekosystemu MicroTechCorpo' : 'Sign in to the main MicroTechCorpo ecosystem'}
          </p>

          {feedback && (
            <div role="alert" className="mb-3 rounded-xl border border-red-400/30 bg-red-950/50 px-3 py-2 text-xs text-red-100">
              {feedback}
            </div>
          )}

          <label className="mb-1.5 block text-xs font-semibold text-slate-100">
            {lang === 'pl' ? 'E-mail lub identyfikator MTC' : 'Email or MTC ID'}
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={lang === 'pl' ? 'Wpisz e-mail lub login' : 'Enter email or username'}
            autoComplete="username"
            className="mb-3.5 h-11 w-full rounded-xl px-3.5 text-sm text-white"
            style={{ backgroundColor: 'rgba(18, 30, 46, 0.88)', border: '1px solid rgba(148, 163, 184, 0.24)' }}
            required
          />

          <label className="mb-1.5 block text-xs font-semibold text-slate-100">
            {lang === 'pl' ? 'Hasło' : 'Password'}
          </label>
          <div className="relative mb-4">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="h-11 w-full rounded-xl px-3.5 pr-16 text-sm text-white"
              style={{ backgroundColor: 'rgba(18, 30, 46, 0.88)', border: '1px solid rgba(148, 163, 184, 0.24)' }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs opacity-75"
            >
              {showPassword ? 'Ukryj' : 'Pokaż'}
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-xl text-sm font-bold disabled:opacity-60"
            style={{ backgroundColor: '#0b7dff', color: '#ffffff' }}
          >
            {submitting ? (lang === 'pl' ? 'Logowanie...' : 'Signing in...') : (lang === 'pl' ? 'Zaloguj się' : 'Sign in')}
          </button>

          {onGuest && (
            <button
              type="button"
              onClick={onGuest}
              className="mt-2.5 h-11 w-full rounded-xl border border-white/15 bg-slate-700/70 text-xs font-semibold text-white"
            >
              {lang === 'pl' ? 'Wejdź jako gość / Tryb demonstracyjny' : 'Enter as guest / Demo mode'}
            </button>
          )}

          {onSocialLogin && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Google', 'Apple', 'Facebook', 'WhatsApp', 'X', 'Instagram', 'Wallet'].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  onClick={() => handleSocial(provider)}
                  className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] text-slate-200"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <ProviderIcon provider={provider} />
                    <span>{provider}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {onAdvancedLogin && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onAdvancedLogin}
                className="text-xs font-semibold text-sky-300 hover:text-sky-200"
              >
                {lang === 'pl' ? 'Rejestracja i odzyskiwanie hasła' : 'Registration and password recovery'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
