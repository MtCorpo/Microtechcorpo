import React from 'react';
import { Eye, EyeOff, Lock, LogIn, Mail, ScanFace } from 'lucide-react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import type { FleetEntity } from '../types';
import { auth, facebookProvider, twitterProvider } from '../firebase';

interface LoginGateViewProps {
  fleet: FleetEntity[];
  onSignInGoogle: () => Promise<void>;
  onEnterGuest: () => void;
  busyMsg?: string | null;
  onBackToLoginPage?: () => void;
}

const LOGIN_ARTWORK_URL = `${import.meta.env.BASE_URL}assets/aistudio/1797870478116_9463521b.jpg`;

type FeedbackTone = 'error' | 'success' | 'info';

interface FeedbackState {
  tone: FeedbackTone;
  text: string;
}

function mapAuthError(err: unknown, providerLabel: string): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'Nieprawidłowy format adresu e-mail.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Nieprawidłowy adres e-mail lub hasło.';
    case 'auth/email-already-in-use':
      return 'Konto z tym adresem e-mail już istnieje. Zaloguj się powyżej.';
    case 'auth/weak-password':
      return 'Hasło jest zbyt słabe — użyj co najmniej 6 znaków.';
    case 'auth/too-many-requests':
      return 'Zbyt wiele prób logowania. Spróbuj ponownie za chwilę.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return `Anulowano okno logowania ${providerLabel}.`;
    case 'auth/popup-blocked':
      return `Przeglądarka zablokowała okno logowania ${providerLabel}. Zezwól na wyskakujące okna.`;
    case 'auth/unauthorized-domain':
      return 'Ta domena nie jest jeszcze autoryzowana w Firebase Console → Authentication → Settings.';
    case 'auth/operation-not-allowed':
      return `Metoda ${providerLabel} nie jest jeszcze włączona w Firebase Console → Authentication → Sign-in method.`;
    case 'auth/account-exists-with-different-credential':
      return 'To konto jest już powiązane z inną metodą logowania.';
    default:
      return err instanceof Error && err.message
        ? `Błąd logowania (${providerLabel}): ${err.message}`
        : `Nie udało się zalogować przez ${providerLabel}.`;
  }
}

export const LoginGateView: React.FC<LoginGateViewProps> = ({
  onEnterGuest,
  busyMsg,
  onBackToLoginPage,
}) => {
  const [mode, setMode] = React.useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState<FeedbackState | null>(null);

  const activeFeedback: FeedbackState | null =
    feedback || (busyMsg ? { tone: 'info', text: busyMsg } : null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = identifier.trim();
    if (!email) {
      setFeedback({ tone: 'error', text: 'Wpisz adres e-mail.' });
      return;
    }
    if (!email.includes('@')) {
      setFeedback({
        tone: 'info',
        text: 'Logowanie wymaga pełnego adresu e-mail (np. nazwa@domena.pl).',
      });
      return;
    }
    if (!password) {
      setFeedback({ tone: 'error', text: 'Wpisz hasło.' });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // Ignore verification email failure after account creation.
        }
        setFeedback({
          tone: 'success',
          text: 'Konto MTC zostało utworzone. Sprawdź pocztę, aby potwierdzić adres e-mail.',
        });
      }
    } catch (err) {
      setFeedback({
        tone: 'error',
        text: mapAuthError(err, mode === 'login' ? 'E-mail/Hasło' : 'Rejestracja'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const email = identifier.trim();
    if (!email || !email.includes('@')) {
      setFeedback({
        tone: 'info',
        text: 'Wpisz najpierw swój adres e-mail powyżej, aby wysłać link do resetu hasła.',
      });
      return;
    }
    setLoading(true);
    setFeedback(null);
    try {
      await sendPasswordResetEmail(auth, email);
      setFeedback({
        tone: 'success',
        text: 'Link do zresetowania hasła został wysłany na podany adres e-mail.',
      });
    } catch (err) {
      setFeedback({
        tone: 'error',
        text: mapAuthError(err, 'Reset hasła'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFacebook = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      await signInWithPopup(auth, facebookProvider);
    } catch (err) {
      setFeedback({ tone: 'error', text: mapAuthError(err, 'Facebook') });
    } finally {
      setLoading(false);
    }
  };

  const handleX = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      await signInWithPopup(auth, twitterProvider);
    } catch (err) {
      setFeedback({ tone: 'error', text: mapAuthError(err, 'X') });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    setFeedback({
      tone: 'info',
      text: 'Logowanie przez WhatsApp wymaga konfiguracji bramki OTP (WhatsApp Business API) na serwerze MTC OS.',
    });
  };

  const toggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
    setFeedback(null);
  };

  const feedbackClasses =
    activeFeedback?.tone === 'error'
      ? 'bg-red-950/60 border-red-400/40 text-red-200'
      : activeFeedback?.tone === 'success'
        ? 'bg-emerald-950/60 border-emerald-400/40 text-emerald-200'
        : 'bg-sky-950/60 border-sky-400/40 text-sky-100';

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-center bg-[#060E18] font-sans text-white">
      {/* Ambient full-bleed dark server-room backdrop (bottom masked so no baked-in card bleeds through) */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={LOGIN_ARTWORK_URL}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top scale-105 blur-[18px] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040C16]/45 via-[#06101B]/82 to-[#040A12]" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#050E18]/35 to-[#040911]/90" />
      </div>

      {/* Exact portrait stage matching the graphic */}
      <div className="relative z-10 w-full max-w-[490px] flex flex-col items-center pb-8 sm:pb-10">
        {/* Untouched top hero artwork band from attached image (hex logo, circuits, MICROTECHCORPO, badge) */}
        <div className="relative w-full aspect-[2984/1668] overflow-hidden select-none pointer-events-none">
          <img
            src={LOGIN_ARTWORK_URL}
            alt="MicroTechCorpo — Innovation & Technology · Powered by MTC AI OS Central Hub"
            className="w-full h-auto block"
          />
          {/* Soft side & bottom feathering for seamless integration on wide displays */}
          <div className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#060E18]/85 to-transparent" />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#060E18]/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#060E18] to-transparent" />
        </div>

        {/* Interactive dark glassmorphic login card strictly matching the graphic */}
        <div className="relative -mt-1 w-[calc(100%-2.25rem)] max-w-[392px] rounded-[20px] bg-[#0F1A27]/90 backdrop-blur-xl border border-[#3E5874]/55 shadow-[0_0_48px_-14px_rgba(34,158,255,0.38),0_24px_54px_-18px_rgba(0,0,0,0.85)] px-5 sm:px-6 pt-6 pb-5">
          {/* Subtle glowing cyan top accent hairline */}
          <div className="pointer-events-none absolute -top-px left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#58C8FF] to-transparent opacity-90" />

          {/* Header row */}
          <div className="flex items-center gap-3.5 mb-5">
            <div className="w-11 h-11 rounded-xl bg-[#1A2A3C]/90 border border-[#3B6184]/60 shadow-[inset_0_1px_0_rgba(120,200,255,0.2)] flex items-center justify-center shrink-0">
              <ScanFace className="w-6 h-6 text-[#78C7FF]" strokeWidth={1.7} />
            </div>
            <div className="min-w-0">
              <h1 className="font-sans text-[22px] sm:text-[24px] leading-tight font-bold text-white tracking-tight">
                {mode === 'login' ? 'Logowanie' : 'Rejestracja MTC'}
              </h1>
              <p className="text-[12px] sm:text-[12.5px] leading-snug text-[#A7BACD] mt-0.5">
                Zaloguj się do głównego ekosystemu MicroTechCorpo
              </p>
            </div>
          </div>

          {activeFeedback && (
            <div
              role="status"
              className={`mb-4 rounded-xl border px-3.5 py-2.5 text-[12px] leading-snug ${feedbackClasses}`}
            >
              {activeFeedback.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* E-mail lub identyfikator MTC */}
            <div>
              <label
                htmlFor="mtc-identifier"
                className="block text-[13px] font-semibold text-[#EAF1F8] mb-1.5"
              >
                E-mail lub identyfikator MTC
              </label>
              <div className="relative flex items-center rounded-xl bg-[#1B2634]/90 border border-[#47586B]/70 focus-within:border-[#39A0FF] focus-within:ring-2 focus-within:ring-[#39A0FF]/25 transition-colors">
                <Mail className="w-[18px] h-[18px] text-[#9EB0C2] ml-3.5 shrink-0" strokeWidth={1.7} />
                <input
                  id="mtc-identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Wpisz e-mail lub login"
                  className="w-full h-11 bg-transparent px-3 text-[14px] text-white placeholder:text-[#98AAB9] focus:outline-none"
                />
              </div>
            </div>

            {/* Hasło */}
            <div>
              <label
                htmlFor="mtc-password"
                className="block text-[13px] font-semibold text-[#EAF1F8] mb-1.5"
              >
                Hasło
              </label>
              <div className="relative flex items-center rounded-xl bg-[#1B2634]/90 border border-[#47586B]/70 focus-within:border-[#39A0FF] focus-within:ring-2 focus-within:ring-[#39A0FF]/25 transition-colors">
                <Lock className="w-[18px] h-[18px] text-[#9EB0C2] ml-3.5 shrink-0" strokeWidth={1.7} />
                <input
                  id="mtc-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 bg-transparent px-3 text-[14px] text-white placeholder:text-[#98AAB9] tracking-widest placeholder:tracking-[0.22em] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                  className="pr-3.5 pl-1 h-11 text-[#B7C7D7] hover:text-white transition-colors flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.7} />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" strokeWidth={1.7} />
                  )}
                </button>
              </div>

              {mode === 'login' && (
                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={loading}
                    className="text-[12.5px] font-semibold text-[#2BA6FF] hover:text-[#66C2FF] disabled:opacity-60 transition-colors"
                  >
                    Zapomniałeś hasła?
                  </button>
                </div>
              )}
            </div>

            {/* Primary CTA: Zaloguj się */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-gradient-to-b from-[#138EFF] to-[#006BF0] hover:from-[#2698FF] hover:to-[#0B77FA] disabled:opacity-60 border border-[#3EA8FF]/75 shadow-[0_0_24px_-4px_rgba(0,132,255,0.7)] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <LogIn className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
              <span>
                {loading
                  ? 'Łączenie...'
                  : mode === 'login'
                    ? 'Zaloguj się'
                    : 'Załóż konto MTC'}
              </span>
            </button>

            {/* Secondary CTA: Wejdź jako gość / Tryb demonstracyjny */}
            <button
              type="button"
              onClick={onEnterGuest}
              disabled={loading}
              className="w-full h-11 rounded-xl bg-[#202C3A]/85 hover:bg-[#283749] disabled:opacity-60 border border-[#4A5C70]/65 text-white text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {/* Double-loop / guest icon matching graphic */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[19px] h-[19px] text-[#55C2FF] shrink-0"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="14" r="3.2" />
                <circle cx="16" cy="14" r="3.2" />
                <path d="M9.8 11.2 11.2 7.2a1.5 1.5 0 0 1 2.8 0l1.4 4" />
                <path d="M11.2 14h1.6" />
              </svg>
              <span>Wejdź jako gość / Tryb demonstracyjny</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#384A5D]/70" />
            <span className="text-[12.5px] text-[#B4C4D4] whitespace-nowrap">
              lub połącz przez
            </span>
            <div className="flex-1 h-px bg-[#384A5D]/70" />
          </div>

          {/* 3 Social tiles strictly matching graphic: Facebook, WhatsApp, X */}
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleFacebook}
              disabled={loading}
              aria-label="Połącz przez Facebook"
              className="h-10 rounded-xl bg-[#1B2634]/85 hover:bg-[#243345] disabled:opacity-60 border border-[#47586B]/65 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
                <path
                  d="M13.3 18.8v-5.7h1.9l.3-2.2h-2.2V9.5c0-.64.18-1.08 1.1-1.08h1.18V6.45c-.2-.03-.9-.09-1.72-.09-1.7 0-2.86 1.04-2.86 2.94v1.6H9.08v2.2H11v5.7h2.3z"
                  fill="#FFFFFF"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              disabled={loading}
              aria-label="Połącz przez WhatsApp"
              className="h-10 rounded-xl bg-[#1B2634]/85 hover:bg-[#243345] disabled:opacity-60 border border-[#47586B]/65 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                <path
                  d="M12 2.8a9 9 0 0 0-7.73 13.61L3 21.2l4.9-1.28A9 9 0 1 0 12 2.8Z"
                  stroke="#25D366"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.1 8.5c-.22 0-.52.08-.77.36-.25.28-.96.94-.96 2.28 0 1.35.98 2.65 1.12 2.83.14.18 1.9 3.04 4.7 4.14 2.33.92 2.8.74 3.3.69.5-.05 1.62-.66 1.85-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32-.27-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.18.28-.71.89-.87 1.07-.16.18-.32.21-.59.07-.27-.14-1.15-.42-2.2-1.35-.81-.72-1.36-1.62-1.52-1.89-.16-.28-.02-.43.12-.57.12-.12.27-.32.41-.48.14-.16.18-.28.27-.46.09-.18.05-.34-.02-.48-.07-.14-.6-1.48-.84-2.02-.21-.49-.43-.43-.62-.44h-.52Z"
                  fill="#25D366"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleX}
              disabled={loading}
              aria-label="Połącz przez X"
              className="h-10 rounded-xl bg-[#1B2634]/85 hover:bg-[#243345] disabled:opacity-60 border border-[#47586B]/65 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="#FFFFFF" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
          </div>

          {/* Bottom account link strictly matching graphic */}
          <div className="mt-4 text-center text-[13px] text-[#C1D0DF]">
            {mode === 'login' ? (
              <>
                Nie masz konta?{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="font-semibold text-[#2BA6FF] hover:text-[#66C2FF] transition-colors cursor-pointer"
                >
                  Załóż konto MTC
                </button>
              </>
            ) : (
              <>
                Masz już konto?{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="font-semibold text-[#2BA6FF] hover:text-[#66C2FF] transition-colors cursor-pointer"
                >
                  Zaloguj się
                </button>
              </>
            )}
          </div>
          {onBackToLoginPage && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onBackToLoginPage}
                className="text-[12px] font-semibold text-[#2BA6FF] hover:text-[#66C2FF] transition-colors"
              >
                Powrót do podstawowego panelu logowania
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
