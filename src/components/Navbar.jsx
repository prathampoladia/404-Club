import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Flame,
  Gamepad2,
  LogIn,
  LogOut,
  Shield,
  Trophy,
  User,
  UserPlus,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import MagneticButton from './MagneticButton';

const MARQUEE_LEDS = Array.from({ length: 24 }, (_, idx) => idx);

export default function Navbar() {
  const { user, userDoc, progress, isAdmin, logout } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const navLinkClass = ({ isActive }) =>
    `font-pixel text-[10px] sm:text-xs px-3 py-2 border-2 transition-all ${
      isActive
        ? 'border-[#39FF14] bg-[#39FF14]/15 text-[#39FF14] shadow-[3px_3px_0px_#000000]'
        : 'border-[#1F2D1F] bg-[#0F150F] text-[#D9FFD0]/80 hover:border-[#A855F7] hover:text-[#A855F7]'
    }`;

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const displayName = userDoc?.displayName || user?.displayName || 'Player';
  const avatarUrl = userDoc?.photoURL || user?.photoURL || '';

  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-[#1F2D1F] bg-[#080B08]/95 backdrop-blur-sm">
        {/* Cabinet Marquee LED Light Strip */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-2 overflow-hidden border-b border-[#182218] bg-[#050705] px-3 py-1"
        >
          {MARQUEE_LEDS.map((idx) => (
            <span
              key={idx}
              className={`h-1.5 w-1.5 shrink-0 ${
                idx % 2 === 0
                  ? 'led-blink-odd bg-[#39FF14] shadow-[0_0_5px_#39FF14]'
                  : 'led-blink-even bg-[#A855F7] shadow-[0_0_5px_#A855F7]'
              }`}
            />
          ))}
        </div>

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center border-2 border-[#39FF14] bg-[#0F150F] text-[#39FF14] shadow-[3px_3px_0px_#000000] transition-colors group-hover:border-[#A855F7] group-hover:text-[#A855F7]">
                <Gamepad2 className="h-5 w-5" />
              </div>
              <div>
                <span className="font-pixel text-sm sm:text-base tracking-wider text-[#D9FFD0]">
                  404<span className="text-[#39FF14]">_</span>CLUB
                </span>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-2">
              <MagneticButton maxOffset={6}>
                <NavLink to="/" end className={navLinkClass}>
                  STAGES
                </NavLink>
              </MagneticButton>
              <MagneticButton maxOffset={6}>
                <NavLink to="/leaderboard" className={navLinkClass}>
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-[#A855F7]" />
                    HIGH SCORES
                  </span>
                </NavLink>
              </MagneticButton>
              <MagneticButton maxOffset={6}>
                <NavLink to="/errors" className={navLinkClass}>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#39FF14]" />
                    ERROR MUSEUM
                  </span>
                </NavLink>
              </MagneticButton>
              {user && (
                <MagneticButton maxOffset={6}>
                  <NavLink to="/profile" className={navLinkClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#39FF14]" />
                      PROFILE
                    </span>
                  </NavLink>
                </MagneticButton>
              )}
              {isAdmin && (
                <MagneticButton maxOffset={6}>
                  <NavLink to="/admin" className={navLinkClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <Shield className="h-3.5 w-3.5 text-[#39FF14]" />
                      ADMIN
                    </span>
                  </NavLink>
                </MagneticButton>
              )}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 border-2 border-[#39FF14]/65 bg-[#0F150F] px-3 py-1.5 shadow-[3px_3px_0px_#000000]">
              <Zap className="h-3.5 w-3.5 text-[#39FF14]" />
              <span className="font-pixel text-[10px] text-[#39FF14]">
                PLAYER XP: {progress.xp}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-1.5 border-2 border-[#A855F7]/65 bg-[#0F150F] px-3 py-1.5 shadow-[3px_3px_0px_#000000]">
              <Flame className="h-3.5 w-3.5 text-[#A855F7]" />
              <span className="font-pixel text-[10px] text-[#D9FFD0]">
                {progress.streak}D STREAK
              </span>
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 border-2 border-[#233323] bg-[#0F150F] px-2.5 py-1 shadow-[3px_3px_0px_#000000] hover:border-[#39FF14]"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-6 w-6 border border-[#39FF14] object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <User className="h-4 w-4 text-[#39FF14]" />
                  )}
                  <span className="max-w-[110px] truncate text-xs font-medium text-[#D9FFD0]">
                    {displayName}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#581C87] bg-[#181224] px-3 py-1.5 font-pixel text-[9px] text-[#D9FFD0] hover:border-[#A855F7]"
                >
                  <LogOut className="h-3.5 w-3.5 text-[#A855F7]" />
                  LOGOUT
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <MagneticButton maxOffset={7}>
                  <button
                    type="button"
                    onClick={() => openAuth('login')}
                    className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#1A7A0A] bg-[#39FF14] px-3.5 py-1.5 font-pixel text-[10px] text-[#080B08] hover:bg-[#5EFF42]"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    LOGIN
                  </button>
                </MagneticButton>

                <MagneticButton maxOffset={7}>
                  <button
                    type="button"
                    onClick={() => openAuth('signup')}
                    className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#581C87] bg-[#A855F7] px-3.5 py-1.5 font-pixel text-[10px] text-[#080B08] hover:bg-[#B975F9]"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    SIGN UP
                  </button>
                </MagneticButton>
              </div>
            )}
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
}
