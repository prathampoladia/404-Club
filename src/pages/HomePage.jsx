import { Link } from 'react-router-dom';
import { Coffee, Cpu, Network, Play, CheckCircle2, Terminal } from 'lucide-react';
import { LEVELS, WORLDS } from '../data/levels';

const ICON_MAP = {
  Cpu,
  Coffee,
  Terminal,
  Network,
};

const ACCENT_STYLES = {
  cyan: {
    border: 'border-cyan-500/35 hover:border-cyan-400',
    glow: 'hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]',
    badge: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300',
    icon: 'text-cyan-400',
    button:
      'bg-cyan-400 text-[#0d0d14] border-b-4 border-cyan-700 hover:bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.3)]',
  },
  amber: {
    border: 'border-amber-500/35 hover:border-amber-400',
    glow: 'hover:shadow-[0_0_24px_rgba(251,191,36,0.22)]',
    badge: 'border-amber-400/40 bg-amber-400/10 text-amber-300',
    icon: 'text-amber-400',
    button:
      'bg-amber-400 text-[#0d0d14] border-b-4 border-amber-700 hover:bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.3)]',
  },
  lime: {
    border: 'border-lime-500/35 hover:border-lime-400',
    glow: 'hover:shadow-[0_0_24px_rgba(163,230,53,0.22)]',
    badge: 'border-lime-400/40 bg-lime-400/10 text-lime-300',
    icon: 'text-lime-400',
    button:
      'bg-lime-400 text-[#0d0d14] border-b-4 border-lime-700 hover:bg-lime-300 shadow-[0_0_16px_rgba(163,230,53,0.3)]',
  },
  fuchsia: {
    border: 'border-fuchsia-500/35 hover:border-fuchsia-400',
    glow: 'hover:shadow-[0_0_24px_rgba(232,121,249,0.22)]',
    badge: 'border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-300',
    icon: 'text-fuchsia-400',
    button:
      'bg-fuchsia-400 text-[#0d0d14] border-b-4 border-fuchsia-700 hover:bg-fuchsia-300 shadow-[0_0_16px_rgba(232,121,249,0.3)]',
  },
};

export default function HomePage({ progress }) {
  const totalStages = LEVELS.length;
  const totalCleared = progress.completedLevels.length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero Banner */}
      <section className="relative mb-10 overflow-hidden rounded-xl border-2 border-cyan-500/30 bg-[#13131f] p-6 sm:p-10 shadow-[0_0_32px_rgba(34,211,238,0.1)]">
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-fuchsia-400" />
              <span className="font-[var(--font-pixel)] text-[10px] text-fuchsia-300">
                INSERT COIN // PRODUCTION RESCUE SIMULATOR
              </span>
            </div>
            <h1 className="font-[var(--font-pixel)] text-2xl sm:text-4xl tracking-tight text-white">
              404 Club
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-cyan-200/90">
              Where getting errors is part of learning.
            </p>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-400">
              Pick an arcade cartridge below, inspect the live production incident, and patch the
              broken code or network config to clear the stage.
            </p>
          </div>

          <div className="shrink-0 rounded-lg border border-slate-700/80 bg-[#0d0d14]/90 p-4 text-left sm:text-right">
            <div className="font-[var(--font-pixel)] text-[10px] text-slate-400">
              CAMPAIGN PROGRESS
            </div>
            <div className="mt-2 font-[var(--font-pixel)] text-lg text-lime-400">
              {totalCleared}/{totalStages} CLEARED
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {totalCleared === totalStages ? 'ALL SYSTEMS OPERATIONAL' : 'INCIDENTS ACTIVE'}
            </div>
          </div>
        </div>
      </section>

      {/* 2x2 Arcade Cartridge Grid */}
      <section aria-label="Arcade Worlds">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-[var(--font-pixel)] text-xs sm:text-sm text-slate-300">
            SELECT CARTRIDGE
          </h2>
          <span className="text-xs text-slate-500">4 WORLDS AVAILABLE</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {WORLDS.map((world) => {
            const style = ACCENT_STYLES[world.accentColor];
            const Icon = ICON_MAP[world.iconName] || Cpu;
            const level = LEVELS.find((l) => l.id === world.levelId);
            const isCleared = progress.completedLevels.includes(world.levelId);
            const clearedCount = isCleared ? 1 : 0;

            return (
              <article
                key={world.id}
                className={`group relative flex flex-col justify-between rounded-xl border-2 bg-[#13131f] p-6 transition-all duration-200 ${style.border} ${style.glow}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-[#0d0d14]">
                        <Icon className={`h-6 w-6 ${style.icon}`} />
                      </div>
                      <div>
                        <span
                          className={`inline-block rounded border px-2 py-0.5 font-[var(--font-pixel)] text-[10px] ${style.badge}`}
                        >
                          {world.worldLabel}
                        </span>
                        <h3 className="mt-1.5 text-base font-semibold text-white">
                          {world.subtitle}
                        </h3>
                      </div>
                    </div>

                    {isCleared && (
                      <span className="inline-flex items-center gap-1 rounded border border-lime-400/50 bg-lime-400/15 px-2.5 py-1 font-[var(--font-pixel)] text-[9px] text-lime-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        CLEARED
                      </span>
                    )}
                  </div>

                  {level && (
                    <div className="mt-4 rounded-lg border border-slate-800 bg-[#0d0d14]/80 px-3.5 py-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">{level.ticketId}</span>
                        <span className="text-amber-300">+{level.xpReward} XP</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-200">{level.title}</p>
                    </div>
                  )}
                </div>

                {/* Progress bar + PLAY button */}
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-[var(--font-pixel)] text-[9px] text-slate-400">
                      STAGE PROGRESS
                    </span>
                    <span
                      className={`font-[var(--font-pixel)] text-[10px] ${
                        isCleared ? 'text-lime-400' : 'text-slate-300'
                      }`}
                    >
                      {clearedCount}/1 CLEARED
                    </span>
                  </div>

                  <div className="h-3 w-full overflow-hidden rounded border border-slate-700 bg-[#0d0d14] p-0.5">
                    <div
                      className={`h-full rounded-sm transition-all duration-300 ${
                        isCleared
                          ? 'w-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.6)]'
                          : 'w-0'
                      }`}
                    />
                  </div>

                  <div className="mt-5 flex justify-end">
                    <Link
                      to={`/level/${world.levelId}`}
                      className={`arcade-btn inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-[var(--font-pixel)] text-xs ${style.button}`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {isCleared ? 'REPLAY' : 'PLAY'}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
