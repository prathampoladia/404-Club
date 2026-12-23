import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchCategories, fetchLevels } from '../services/firestoreService';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { progress } = useAuth();

  const [category, setCategory] = useState(null);
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [diffFilter, setDiffFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchCategories(), fetchLevels()]).then(([catRes, lvlRes]) => {
      if (!active) return;
      const foundCat = catRes.categories.find((c) => c.id === categoryId) || null;
      const catLevels = lvlRes.levels
        .filter((l) => (l.categoryId || l.worldId) === categoryId)
        .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
      console.log(`Levels loaded for ${categoryId}:`, catLevels.length);
      setCategory(foundCat);
      setLevels(catLevels);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [categoryId]);

  const filteredLevels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/^#/, '');
    return levels.filter((lvl) => {
      const isCleared = progress.completedLevels.includes(lvl.id);

      if (diffFilter !== 'ALL' && (lvl.difficulty || '').toUpperCase() !== diffFilter) {
        return false;
      }
      if (statusFilter === 'CLEARED' && !isCleared) return false;
      if (statusFilter === 'UNSOLVED' && isCleared) return false;

      if (q) {
        const orderStr = String(lvl.order || '');
        const paddedOrder = orderStr.padStart(2, '0');
        const matchesTitle = (lvl.title || '').toLowerCase().includes(q);
        const matchesNum = orderStr === q || paddedOrder.includes(q);
        if (!matchesTitle && !matchesNum) return false;
      }
      return true;
    });
  }, [levels, progress.completedLevels, diffFilter, statusFilter, searchQuery]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center">
        <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-8 font-pixel text-xs text-[#39FF14]">
          LOADING STAGES...
        </div>
      </main>
    );
  }

  if (!category) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow-lg border-2 border-[#A855F7] bg-[#0F150F] p-8">
          <h1 className="font-pixel text-xl text-[#A855F7]">404 // WORLD NOT FOUND</h1>
          <Link
            to="/"
            className="arcade-btn mt-6 inline-flex items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO WORLDS
          </Link>
        </div>
      </main>
    );
  }

  const clearedCount = levels.filter((l) =>
    progress.completedLevels.includes(l.id)
  ).length;
  const pct = levels.length > 0 ? Math.round((clearedCount / levels.length) * 100) : 0;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Top Back Link */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border-2 border-[#233323] bg-[#0F150F] px-3 py-1.5 text-xs text-[#D9FFD0] shadow-[2px_2px_0px_#000000] hover:border-[#39FF14] hover:text-[#39FF14]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          ALL WORLDS
        </Link>
        <span className="font-pixel text-[10px] text-[#39FF14]">
          ALL {levels.length} STAGES UNLOCKED
        </span>
      </div>

      {/* Category Header */}
      <section className="pixel-shadow-lg mb-6 border-2 border-[#233323] bg-[#0F150F] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span
              className={`inline-block border px-2.5 py-0.5 font-pixel text-[9px] ${
                category.accentColor === '#A855F7'
                  ? 'border-[#A855F7]/60 bg-[#A855F7]/15 text-[#C084FC]'
                  : 'border-[#39FF14]/60 bg-[#39FF14]/15 text-[#39FF14]'
              }`}
            >
              {category.name}
            </span>
            <h1 className="mt-2 font-pixel text-xl sm:text-2xl text-[#D9FFD0]">
              {category.name} <span className="text-[#39FF14]">STAGES</span>
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#D9FFD0]/75">
              {category.description}
            </p>
          </div>

          <div className="shrink-0 border-2 border-[#233323] bg-[#080B08] px-4 py-3 text-left sm:text-right">
            <div className="font-pixel text-[9px] text-[#D9FFD0]/60">CLEARED</div>
            <div className="mt-1 font-pixel text-base text-[#39FF14]">
              {clearedCount} / {levels.length}
            </div>
          </div>
        </div>

        <div className="mt-4 h-3.5 w-full border-2 border-[#233323] bg-[#080B08] p-0.5">
          <div
            className="h-full bg-[#39FF14] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </section>

      {/* Lightweight Filter Controls */}
      <section className="pixel-shadow mb-6 flex flex-wrap items-center justify-between gap-3 border-2 border-[#233323] bg-[#0F150F] p-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Difficulty Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-pixel text-[9px] text-[#D9FFD0]/55">DIFF:</span>
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiffFilter(d)}
                className={`cursor-pointer border px-2.5 py-1 font-pixel text-[9px] transition-colors ${
                  diffFilter === d
                    ? 'border-[#39FF14] bg-[#39FF14] text-[#080B08]'
                    : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/75 hover:border-[#A855F7]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Status Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-pixel text-[9px] text-[#D9FFD0]/55">STATUS:</span>
            {['ALL', 'UNSOLVED', 'CLEARED'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`cursor-pointer border px-2.5 py-1 font-pixel text-[9px] transition-colors ${
                  statusFilter === s
                    ? 'border-[#A855F7] bg-[#A855F7] text-[#080B08]'
                    : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/75 hover:border-[#39FF14]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#D9FFD0]/50" />
          <input
            type="text"
            placeholder="Search title or #number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-2 border-[#233323] bg-[#080B08] py-1.5 pr-3 pl-9 text-xs text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none"
          />
        </div>
      </section>

      {/* Scrollable 50-Question Retro Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLevels.map((lvl) => {
          const isCleared = progress.completedLevels.includes(lvl.id);
          const numLabel = `#${String(lvl.order || 0).padStart(2, '0')}`;
          const xpVal = lvl.xp ?? lvl.xpReward ?? 100;

          return (
            <Link
              key={lvl.id}
              to={`/level/${lvl.id}`}
              className={`pixel-shadow group flex flex-col justify-between border-2 bg-[#0F150F] p-4 transition-transform duration-150 hover:-translate-y-0.5 ${
                isCleared
                  ? 'border-[#39FF14]/70 hover:border-[#39FF14]'
                  : 'border-[#233323] hover:border-[#A855F7]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-xs text-[#39FF14]">{numLabel}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="border border-[#A855F7]/50 bg-[#A855F7]/15 px-2 py-0.5 font-pixel text-[8px] text-[#C084FC]">
                      {(lvl.difficulty || 'Easy').toUpperCase()}
                    </span>
                    <span className="font-pixel text-[9px] text-[#39FF14]">
                      +{xpVal} XP
                    </span>
                  </div>
                </div>

                <h2 className="mt-2.5 text-sm font-semibold text-[#D9FFD0] group-hover:text-[#39FF14]">
                  {lvl.title}
                </h2>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#1C281C] pt-3">
                <span className="text-[11px] uppercase text-[#D9FFD0]/50">
                  {lvl.language}
                </span>

                {isCleared ? (
                  <span className="inline-flex items-center gap-1 font-pixel text-[9px] text-[#39FF14]">
                    CLEARED ✓
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-pixel text-[9px] text-[#D9FFD0]/80 group-hover:text-[#A855F7]">
                    <Play className="h-3 w-3 fill-current" />
                    PLAY
                  </span>
                )}
              </div>
            </Link>
          );
        })}

        {filteredLevels.length === 0 && (
          <div className="col-span-full border-2 border-[#233323] bg-[#0F150F] p-8 text-center text-xs text-[#D9FFD0]/60">
            No stages match the selected filters.
          </div>
        )}
      </section>
    </main>
  );
}
