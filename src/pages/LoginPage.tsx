import React, { useState } from 'react';

interface MicrotechcorpoLoginPageProps {
  onLogin: (identifier: string, password: string) => Promise<void> | void;
  onGuest?: () => void;
  onSocialLogin?: (provider: string) => Promise<void> | void;
  onAdvancedLogin?: () => void;
}

const getAssetUrl = (path: string) => {
  const clean = path.replace(/^\\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
};

export function LoginPage({ onLogin, onGuest, onSocialLogin, onAdvancedLogin }: MicrotechcorpoLoginPageProps) {
  const [lang, setLang] = useState<'pl' | 'en'>('pl');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const imageUrl = getAssetUrl('assets/aistudio/1798041962055_6c7a2bc4.jpg');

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
          src={imageUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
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
              src={imageUrl}
              alt="MICROTECHCORPO"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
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
                  {provider}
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
