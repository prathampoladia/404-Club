import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Binary,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  Cpu,
  Database,
  Network,
  Play,
  Terminal,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { useAuth } from '../context/AuthContext';
import { fetchCategories, fetchLevels } from '../services/firestoreService';

const ICON_MAP = {
  Cpu,
  Coffee,
  Terminal,
  Network,
  Binary,
  Database,
};

function getCartridgeStyle(accentColor) {
  if (accentColor === '#A855F7') {
    return {
      stripe: 'bg-[#A855F7]',
      border: 'border-[#A855F7]/45 hover:border-[#A855F7]',
      badge: 'border-[#A855F7]/55 bg-[#A855F7]/15 text-[#C084FC]',
      icon: 'text-[#A855F7]',
      button: 'bg-[#A855F7] text-[#080B08] border-[#581C87] hover:bg-[#B975F9]',
    };
  }
  return {
    stripe: 'bg-[#39FF14]',
    border: 'border-[#39FF14]/45 hover:border-[#39FF14]',
    badge: 'border-[#39FF14]/55 bg-[#39FF14]/15 text-[#39FF14]',
    icon: 'text-[#39FF14]',
    button: 'bg-[#39FF14] text-[#080B08] border-[#1A7A0A] hover:bg-[#5EFF42]',
  };
}

function TetrisBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="tetris-float-left absolute -left-4 top-24 h-[520px] w-44"
        viewBox="0 0 160 480"
        fill="none"
      >
        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.85))' }}
        >
          <rect x="20" y="20" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="44" y="20" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="68" y="20" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="44" y="44" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
        </g>
        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.85))' }}
        >
          <rect x="16" y="140" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="16" y="164" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="16" y="188" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="40" y="188" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
        </g>
        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.8))' }}
        >
          <rect x="48" y="280" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="72" y="280" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="72" y="304" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="96" y="304" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
        </g>
        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.85))' }}
        >
          <rect x="12" y="408" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="36" y="408" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="12" y="432" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="36" y="432" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
        </g>
      </svg>

      <svg
        className="tetris-float-right absolute -right-4 top-32 h-[520px] w-44"
        viewBox="0 0 160 480"
        fill="none"
      >
        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.85))' }}
        >
          <rect x="96" y="16" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="96" y="40" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="96" y="64" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="96" y="88" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
        </g>
        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.85))' }}
        >
          <rect x="52" y="176" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="76" y="176" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="52" y="200" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
          <rect x="76" y="200" width="24" height="24" fill="rgba(57, 255, 20, 0.08)" />
        </g>
        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.85))' }}
        >
          <rect x="88" y="300" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="88" y="324" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="88" y="348" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
          <rect x="64" y="348" width="24" height="24" fill="rgba(168, 85, 247, 0.08)" />
        </g>
        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.8))' }}
        >
          <rect x="40" y="420" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="64" y="420" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="16" y="444" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
          <rect x="40" y="444" width="24" height="24" fill="rgba(57, 255, 20, 0.07)" />
        </g>
      </svg>
    </div>
  );
}

export default function HomePage() {
  const { progress } = useAuth();
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCatId, setExpandedCatId] = useState(null);
  const [diffFilter, setDiffFilter] = useState('ALL');

  useEffect(() => {
    let active = true;
    Promise.all([fetchCategories(), fetchLevels()]).then(([catRes, lvlRes]) => {
      if (!active) return;
      console.log('Categories loaded:', catRes.categories.length, catRes.categories.map((c) => c.id));
      catRes.categories.forEach((c) => {
        const count = lvlRes.levels.filter((l) => (l.categoryId || l.worldId) === c.id).length;
        console.log(`Levels loaded for ${c.id}:`, count);
      });
      setCategories(catRes.categories);
      setLevels(lvlRes.levels);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const totalStages = levels.length;
  const totalCleared = levels.filter((l) =>
    progress.completedLevels.includes(l.id)
  ).length;

  return (
    <div className="relative">
      <TetrisBackdrop />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Hero Banner */}
        <section className="pixel-shadow-lg relative mb-10 overflow-hidden border-2 border-[#233323] bg-[#0F150F] p-6 sm:p-10">
          <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-45" />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-3 hidden h-20 w-28 opacity-20 sm:block"
            viewBox="0 0 112 80"
            fill="none"
          >
            <g stroke="#39FF14" strokeWidth="2">
              <rect x="40" y="12" width="18" height="18" />
              <rect x="58" y="12" width="18" height="18" />
              <rect x="76" y="12" width="18" height="18" />
              <rect x="58" y="30" width="18" height="18" />
            </g>
            <g stroke="#A855F7" strokeWidth="2">
              <rect x="16" y="54" width="18" height="18" />
              <rect x="34" y="54" width="18" height="18" />
            </g>
          </svg>

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 border-2 border-[#A855F7]/65 bg-[#A855F7]/15 px-3 py-1">
                <span className="h-2 w-2 animate-pulse bg-[#39FF14]" />
                <span className="font-pixel text-[9px] sm:text-[10px] text-[#D9FFD0]">
                  INSERT COIN // PRODUCTION RESCUE SIMULATOR
                </span>
              </div>
              <h1 className="font-pixel text-2xl sm:text-4xl tracking-tight text-[#D9FFD0]">
                404 <span className="text-[#39FF14]">Club</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm sm:text-base font-medium text-[#39FF14]">
                Where getting errors is part of learning.
              </p>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#D9FFD0]/75">
                Pick an arcade cartridge below, inspect the live production incident, and patch the
                broken code, SQL query, or network config to clear all 300 stages.
              </p>
            </div>

            <div className="pixel-shadow shrink-0 border-2 border-[#233323] bg-[#080B08] p-4 text-left sm:text-right">
              <div className="font-pixel text-[9px] text-[#D9FFD0]/60">
                CAMPAIGN PROGRESS
              </div>
              <div className="mt-2 font-pixel text-lg text-[#39FF14]">
                {totalCleared}/{totalStages} CLEARED
              </div>
              <div className="mt-1.5 text-xs text-[#A855F7]">
                {totalStages > 0 && totalCleared === totalStages
                  ? 'ALL SYSTEMS OPERATIONAL'
                  : 'INCIDENTS ACTIVE'}
              </div>
            </div>
          </div>
        </section>

        {/* 6 Physical Arcade Cartridges */}
        <section aria-label="Arcade Worlds">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-pixel text-xs sm:text-sm text-[#39FF14]">
              SELECT CARTRIDGE
            </h2>
            <span className="text-xs text-[#D9FFD0]/60">
              {categories.length} WORLDS • {totalStages} STAGES
            </span>
          </div>

          {loading ? (
            <div className="border-2 border-[#233323] bg-[#0F150F] p-8 text-center font-pixel text-xs text-[#39FF14]">
              LOADING CARTRIDGES...
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {categories.map((cat) => {
                const style = getCartridgeStyle(cat.accentColor);
                const Icon = ICON_MAP[cat.iconName] || Cpu;
                const worldLevels = levels
                  .filter((l) => (l.categoryId || l.worldId) === cat.id)
                  .sort((a, b) => (a.order || 0) - (b.order || 0));
                const clearedInWorld = worldLevels.filter((l) =>
                  progress.completedLevels.includes(l.id)
                ).length;
                const totalInWorld = worldLevels.length;
                const isWorldCleared = totalInWorld > 0 && clearedInWorld === totalInWorld;
                const nextLevel =
                  worldLevels.find((l) => !progress.completedLevels.includes(l.id)) ||
                  worldLevels[0];
                const pct =
                  totalInWorld > 0 ? Math.round((clearedInWorld / totalInWorld) * 100) : 0;

                const isExpanded = expandedCatId === cat.id;
                const filteredWorldLevels = worldLevels.filter(
                  (l) => diffFilter === 'ALL' || l.difficulty === diffFilter
                );

                return (
                  <article
                    key={cat.id}
                    className={`pixel-shadow group relative flex flex-col justify-between overflow-hidden border-2 bg-[#0F150F] transition-transform duration-150 ${style.border}`}
                  >
                    {/* Physical Cartridge Top Label Stripe + Grip Notches */}
                    <div className="border-b-2 border-[#080B08] bg-[#121812]">
                      <div className={`h-2.5 w-full ${style.stripe}`} />
                      <div className="flex items-center justify-between px-4 py-1.5">
                        <div className="flex items-center gap-1">
                          <span className="h-1 w-4 bg-[#233323]" />
                          <span className="h-1 w-4 bg-[#233323]" />
                          <span className="h-1 w-4 bg-[#233323]" />
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`h-2.5 w-2.5 border border-black ${
                              isWorldCleared
                                ? 'bg-[#39FF14] shadow-[0_0_8px_#39FF14]'
                                : 'bg-[#1D281D]'
                            }`}
                          />
                          <span
                            className={`font-pixel text-[8px] ${
                              isWorldCleared ? 'text-[#39FF14]' : 'text-[#D9FFD0]/45'
                            }`}
                          >
                            CLEAR
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cartridge Body */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[#233323] bg-[#080B08]">
                              <Icon className={`h-6 w-6 ${style.icon}`} />
                            </div>
                            <div>
                              <span
                                className={`inline-block border px-2 py-0.5 font-pixel text-[9px] ${style.badge}`}
                              >
                                {cat.name}
                              </span>
                              <p className="mt-1.5 text-xs sm:text-sm text-[#D9FFD0]/85">
                                {cat.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {nextLevel && (
                          <div className="mt-4 border-2 border-[#1C281C] bg-[#080B08] px-3.5 py-2.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#D9FFD0]/60">
                                NEXT: #{nextLevel.order} • {nextLevel.difficulty}
                              </span>
                              <span className="font-semibold text-[#39FF14]">
                                +{nextLevel.xp ?? nextLevel.xpReward} XP
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-medium text-[#D9FFD0]">
                              {nextLevel.title}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Progress bar + Actions */}
                      <div className="mt-5">
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="font-pixel text-[9px] text-[#D9FFD0]/55">
                            STAGE PROGRESS
                          </span>
                          <span
                            className={`font-pixel text-[9px] ${
                              isWorldCleared ? 'text-[#39FF14]' : 'text-[#D9FFD0]/80'
                            }`}
                          >
                            {clearedInWorld}/{totalInWorld} CLEARED
                          </span>
                        </div>

                        <div className="h-3.5 w-full border-2 border-[#233323] bg-[#080B08] p-0.5">
                          <div
                            className="h-full bg-[#39FF14] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <Link
                            to={`/category/${cat.id}`}
                            className="inline-flex items-center gap-1.5 border-2 border-[#233323] bg-[#080B08] px-3 py-2 font-pixel text-[9px] text-[#D9FFD0]/85 hover:border-[#39FF14] hover:text-[#39FF14]"
                          >
                            ALL {totalInWorld} STAGES
                          </Link>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedCatId(isExpanded ? null : cat.id)
                              }
                              className="inline-flex cursor-pointer items-center gap-1 border-2 border-[#233323] bg-[#080B08] px-2.5 py-2 font-pixel text-[9px] text-[#D9FFD0]/75 hover:border-[#A855F7] hover:text-[#A855F7]"
                              title="Quick Stage Drawer"
                            >
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {nextLevel && (
                              <MagneticButton>
                                <Link
                                  to={`/level/${nextLevel.id}`}
                                  className={`arcade-btn inline-flex items-center gap-2 border-2 px-5 py-2.5 font-pixel text-xs ${style.button}`}
                                >
                                  <Play className="h-3.5 w-3.5 fill-current" />
                                  {isWorldCleared ? 'REPLAY' : 'PLAY'}
                                </Link>
                              </MagneticButton>
                            )}
                          </div>
                        </div>

                        {/* Expandable Scrollable Stage List with Difficulty Filter */}
                        {isExpanded && (
                          <div className="retro-pop-in mt-4 border-2 border-[#233323] bg-[#080B08] p-3">
                            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                              <span className="font-pixel text-[8px] text-[#A855F7]">
                                SELECT STAGE
                              </span>
                              <div className="flex gap-1">
                                {['ALL', 'Easy', 'Medium', 'Hard'].map((d) => (
                                  <button
                                    key={d}
                                    type="button"
                                    onClick={() => setDiffFilter(d)}
                                    className={`cursor-pointer border px-2 py-0.5 font-pixel text-[8px] ${
                                      diffFilter === d
                                        ? 'border-[#39FF14] bg-[#39FF14]/20 text-[#39FF14]'
                                        : 'border-[#233323] text-[#D9FFD0]/60 hover:border-[#A855F7]'
                                    }`}
                                  >
                                    {d.toUpperCase()}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                              {filteredWorldLevels.map((lvl) => {
                                const cleared = progress.completedLevels.includes(lvl.id);
                                return (
                                  <Link
                                    key={lvl.id}
                                    to={`/level/${lvl.id}`}
                                    className="flex items-center justify-between gap-2 border border-[#1C281C] bg-[#0F150F] px-2.5 py-2 text-xs transition-colors hover:border-[#39FF14]"
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="font-pixel text-[9px] text-[#39FF14] shrink-0">
                                        #{String(lvl.order).padStart(2, '0')}
                                      </span>
                                      <span className="truncate text-[#D9FFD0]">
                                        {lvl.title}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className="text-[10px] text-[#C084FC]">
                                        {lvl.difficulty}
                                      </span>
                                      <span className="text-[10px] text-[#39FF14]">
                                        +{lvl.xp ?? lvl.xpReward}
                                      </span>
                                      {cleared && (
                                        <CheckCircle2 className="h-3.5 w-3.5 text-[#39FF14]" />
                                      )}
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
