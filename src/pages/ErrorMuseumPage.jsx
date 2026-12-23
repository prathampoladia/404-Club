import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { ERROR_MUSEUM } from '../data/errorMuseum';

const CATEGORY_PILLS = ['ALL', 'C', 'JAVA', 'DBMS', 'DSA', 'SCRIPTING', 'NETWORKS'];

const SEVERITY_STYLES = {
  CRITICAL: {
    border: '#F43F5E',
    text: '#F43F5E',
    bg: 'rgba(244, 63, 94, 0.14)',
  },
  WARNING: {
    border: '#F5B800',
    text: '#F5B800',
    bg: 'rgba(245, 184, 0, 0.14)',
  },
  TRICKY: {
    border: '#A855F7',
    text: '#C084FC',
    bg: 'rgba(168, 85, 247, 0.16)',
  },
};

export default function ErrorMuseumPage() {
  const [selectedCat, setSelectedCat] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(ERROR_MUSEUM[0]?.id || null);

  const filteredErrors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ERROR_MUSEUM.filter((entry) => {
      if (selectedCat !== 'ALL' && entry.category.toUpperCase() !== selectedCat) {
        return false;
      }
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.plainEnglish.toLowerCase().includes(q) ||
        entry.quickFixTip.toLowerCase().includes(q)
      );
    });
  }, [selectedCat, searchQuery]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Retro CRT Header */}
      <section className="pixel-shadow-lg mb-8 border-2 border-[#233323] bg-[#0F150F] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-[#A855F7]/65 bg-[#A855F7]/15 px-3 py-1">
              <BookOpen className="h-3.5 w-3.5 text-[#39FF14]" />
              <span className="font-pixel text-[10px] text-[#D9FFD0]">
                EXAM &amp; LAB CHEAT SHEET
              </span>
            </div>
            <h1 className="mt-3 font-pixel text-xl sm:text-3xl text-[#D9FFD0]">
              ERROR MUSEUM <span className="text-[#39FF14]">// CODEX</span>
            </h1>
            <p className="mt-2 text-sm text-[#D9FFD0]/75">
              Common lab &amp; exam traps decoded. Bookmark before your practicals.
            </p>
          </div>

          <div className="border-2 border-[#233323] bg-[#080B08] px-4 py-3 text-left sm:text-right">
            <div className="font-pixel text-[9px] text-[#D9FFD0]/55">SPECIMENS</div>
            <div className="mt-1 font-pixel text-lg text-[#39FF14]">
              {filteredErrors.length} / {ERROR_MUSEUM.length}
            </div>
          </div>
        </div>
      </section>

      {/* Live Search & Category Filter Pills */}
      <section className="pixel-shadow mb-6 flex flex-col gap-4 border-2 border-[#233323] bg-[#0F150F] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_PILLS.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setSelectedCat(pill)}
              className={`cursor-pointer border px-2.5 py-1.5 font-pixel text-[9px] transition-colors ${
                selectedCat === pill
                  ? 'border-[#39FF14] bg-[#39FF14] text-[#080B08]'
                  : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/75 hover:border-[#A855F7]'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#D9FFD0]/50" />
          <input
            type="text"
            placeholder="Search error, keyword, SQL..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-2 border-[#233323] bg-[#080B08] py-1.5 pr-3 pl-9 text-xs text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none"
          />
        </div>
      </section>

      {/* Error Cards */}
      <section className="space-y-4">
        {filteredErrors.map((entry) => {
          const isOpen = expandedId === entry.id;
          const sev = SEVERITY_STYLES[entry.severity] || SEVERITY_STYLES.WARNING;

          return (
            <article
              key={entry.id}
              className={`pixel-shadow border-2 bg-[#0F150F] transition-colors ${
                isOpen ? 'border-[#39FF14]/75' : 'border-[#233323] hover:border-[#A855F7]'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : entry.id)}
                className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-[#39FF14]/55 bg-[#39FF14]/15 px-2 py-0.5 font-pixel text-[8px] text-[#39FF14]">
                      {entry.category.toUpperCase()}
                    </span>
                    <span
                      className="border px-2 py-0.5 font-pixel text-[8px]"
                      style={{
                        borderColor: sev.border,
                        color: sev.text,
                        backgroundColor: sev.bg,
                      }}
                    >
                      {entry.severity}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-pixel text-xs sm:text-sm text-[#D9FFD0]">
                    {entry.title}
                  </h2>
                  <p className="mt-1.5 font-mono text-xs sm:text-sm text-[#D9FFD0]/75">
                    {entry.plainEnglish}
                  </p>
                </div>

                <span className="mt-1 shrink-0 border border-[#233323] bg-[#080B08] p-1.5 text-[#39FF14]">
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="retro-pop-in border-t-2 border-[#1C281C] bg-[#0B100B] p-5">
                  {/* Side-by-side BROKEN vs FIXED */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="border-2 border-[#F43F5E]/60 bg-[#080B08]">
                      <div className="border-b border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-1.5 font-pixel text-[9px] text-[#F43F5E]">
                        BROKEN
                      </div>
                      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#D9FFD0]">
                        <code>{entry.brokenCode}</code>
                      </pre>
                    </div>

                    <div className="border-2 border-[#39FF14]/60 bg-[#080B08]">
                      <div className="border-b border-[#39FF14]/40 bg-[#39FF14]/10 px-3 py-1.5 font-pixel text-[9px] text-[#39FF14]">
                        FIXED
                      </div>
                      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-[#D9FFD0]">
                        <code>{entry.fixedCode}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Quick Fix Tip + Practice CTA */}
                  <div className="mt-4 flex flex-col gap-4 border-2 border-[#A855F7]/45 bg-[#0F150F] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2.5 text-xs text-[#D9FFD0]/90">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B800]" />
                      <div>
                        <span className="font-pixel text-[9px] text-[#F5B800]">
                          VIVA TIP:{' '}
                        </span>
                        <span className="font-mono">{entry.quickFixTip}</span>
                      </div>
                    </div>

                    <MagneticButton className="shrink-0">
                      <Link
                        to={`/category/${entry.relatedCategory}`}
                        className="arcade-btn inline-flex items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2 font-pixel text-[10px] text-[#080B08] hover:bg-[#5EFF42]"
                      >
                        PRACTICE THIS CATEGORY
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {filteredErrors.length === 0 && (
          <div className="border-2 border-[#233323] bg-[#0F150F] p-8 text-center text-xs text-[#D9FFD0]/60">
            No error specimens match your search.
          </div>
        )}
      </section>
    </main>
  );
}
