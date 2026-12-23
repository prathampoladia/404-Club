import { useEffect, useState } from 'react';
import { LogIn, UserPlus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import MagneticButton from './MagneticButton';

export default function AuthModal({ isOpen, initialMode = 'login', onClose }) {
  const { signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg('');
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');

    try {
      if (mode === 'signup') {
        await signUpWithEmail(displayName, email, password);
      } else {
        await signInWithEmail(email, password);
      }
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    setErrorMsg('');
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    'w-full border-2 border-[#233323] bg-[#080B08] px-3 py-2 text-sm text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'signup' ? 'Player Sign Up' : 'Player Login'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-xs"
    >
      <div className="retro-pop-in pixel-shadow-lg relative w-full max-w-md border-2 border-[#39FF14] bg-[#0F150F] p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 cursor-pointer border border-[#233323] bg-[#080B08] p-1.5 text-[#D9FFD0]/75 hover:border-[#A855F7] hover:text-[#A855F7]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Mode Switcher Tabs */}
        <div className="mb-5 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`arcade-btn flex-1 cursor-pointer border-2 py-2 font-pixel text-[10px] ${
              mode === 'login'
                ? 'border-[#1A7A0A] bg-[#39FF14] text-[#080B08]'
                : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/75 hover:border-[#A855F7]'
            }`}
          >
            LOGIN
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
            }}
            className={`arcade-btn flex-1 cursor-pointer border-2 py-2 font-pixel text-[10px] ${
              mode === 'signup'
                ? 'border-[#581C87] bg-[#A855F7] text-[#080B08]'
                : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/75 hover:border-[#39FF14]'
            }`}
          >
            SIGN UP
          </button>
        </div>

        <h2 className="font-pixel text-sm text-[#D9FFD0]">
          {mode === 'signup' ? 'CREATE PLAYER PROFILE' : 'PLAYER TERMINAL LOGIN'}
        </h2>
        <p className="mt-1 text-xs text-[#D9FFD0]/65">
          {mode === 'signup'
            ? 'Register to save XP, clear stages, and climb the leaderboard.'
            : 'Sign in to sync your XP and rescued incidents.'}
        </p>

        {errorMsg && (
          <div className="mt-4 border-2 border-[#A855F7] bg-[#A855F7]/15 p-3 text-xs text-[#D9FFD0]">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/80">Display Name</label>
              <input
                type="text"
                required
                placeholder="PlayerOne"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs text-[#D9FFD0]/80">Email</label>
            <input
              type="email"
              required
              placeholder="student@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-[#D9FFD0]/80">Password</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          <MagneticButton className="w-full" disabled={busy}>
            <button
              type="submit"
              disabled={busy}
              className={`arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 px-4 py-2.5 font-pixel text-xs text-[#080B08] disabled:opacity-60 ${
                mode === 'signup'
                  ? 'border-[#581C87] bg-[#A855F7] hover:bg-[#B975F9]'
                  : 'border-[#1A7A0A] bg-[#39FF14] hover:bg-[#5EFF42]'
              }`}
            >
              {mode === 'signup' ? (
                <UserPlus className="h-4 w-4" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {busy
                ? 'CONNECTING...'
                : mode === 'signup'
                  ? 'CREATE ACCOUNT'
                  : 'LOGIN'}
            </button>
          </MagneticButton>
        </form>

        <div className="my-4 flex items-center gap-3 text-[10px] text-[#D9FFD0]/45">
          <span className="h-px flex-1 bg-[#233323]" />
          OR
          <span className="h-px flex-1 bg-[#233323]" />
        </div>

        <MagneticButton className="w-full" disabled={busy}>
          <button
            type="button"
            onClick={handleGoogle}
            disabled={busy}
            className="arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#233323] bg-[#080B08] px-4 py-2.5 font-pixel text-[10px] text-[#D9FFD0] hover:border-[#39FF14] hover:text-[#39FF14] disabled:opacity-60"
          >
            {mode === 'signup' ? 'SIGN UP WITH GOOGLE' : 'CONTINUE WITH GOOGLE'}
          </button>
        </MagneticButton>
      </div>
    </div>
  );
}
