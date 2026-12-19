import { Link, NavLink } from 'react-router-dom';
import { Flame, Gamepad2, Trophy, Zap } from 'lucide-react';

export default function Navbar({ progress }) {
  const navLinkClass = ({ isActive }) =>
    `font-[var(--font-pixel)] text-[10px] sm:text-xs px-3 py-2 rounded border transition-all ${
      isActive
        ? 'border-cyan-400 bg-cyan-400/15 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
        : 'border-slate-700/80 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-cyan-500/20 bg-[#0d0d14]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <Link to="/" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded border-2 border-cyan-400 bg-cyan-500/10 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)] group-hover:border-fuchsia-400 group-hover:text-fuchsia-300 transition-colors">
              <Gamepad2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-[var(--font-pixel)] text-sm sm:text-base tracking-wider text-white">
                404<span className="text-cyan-400">_</span>CLUB
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              STAGES
            </NavLink>
            <NavLink to="/leaderboard" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                HIGH SCORES
              </span>
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 rounded border border-lime-400/40 bg-lime-400/10 px-3 py-1.5 shadow-[0_0_10px_rgba(163,230,53,0.12)]">
            <Zap className="h-3.5 w-3.5 text-lime-400" />
            <span className="font-[var(--font-pixel)] text-[10px] text-lime-300">
              PLAYER XP: {progress.xp}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded border border-amber-400/40 bg-amber-400/10 px-3 py-1.5">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-[var(--font-pixel)] text-[10px] text-amber-300">
              {progress.streak}D STREAK
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
