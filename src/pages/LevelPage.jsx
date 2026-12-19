import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  HelpCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { getLevelById } from '../data/levels';
import { evaluateFix } from '../services/geminiEvaluator';

export default function LevelPage({ progress, onLevelComplete }) {
  const { id } = useParams();
  const level = getLevelById(id);

  const [code, setCode] = useState(level ? level.starterCode : '');
  const [showHint, setShowHint] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [justAwardedXp, setJustAwardedXp] = useState(false);

  useEffect(() => {
    if (level) {
      setCode(level.starterCode);
      setShowHint(false);
      setResult(null);
      setErrorMsg('');
      setJustAwardedXp(false);
    }
  }, [id, level]);

  if (!level) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-xl border-2 border-fuchsia-500/40 bg-[#13131f] p-8">
          <h1 className="font-[var(--font-pixel)] text-xl text-fuchsia-400">
            404 // STAGE NOT FOUND
          </h1>
          <p className="mt-4 text-sm text-slate-300">
            That cartridge slot is empty. Return to the arcade select screen.
          </p>
          <Link
            to="/"
            className="arcade-btn mt-6 inline-flex items-center gap-2 rounded-md border-b-4 border-cyan-700 bg-cyan-400 px-5 py-2.5 font-[var(--font-pixel)] text-xs text-[#0d0d14]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO STAGES
          </Link>
        </div>
      </main>
    );
  }

  const isAlreadyCleared = progress.completedLevels.includes(level.id);

  const handleReset = () => {
    setCode(level.starterCode);
    setResult(null);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMsg('');
    setResult(null);

    try {
      const evaluation = await evaluateFix({
        level,
        submittedCode: code,
      });
      setResult(evaluation);

      if (evaluation.passed) {
        const { newlyCleared } = onLevelComplete(level.id, level.xpReward);
        setJustAwardedXp(newlyCleared);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to contact AI Mentor. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top Breadcrumb & Stage Clear Banner */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded border border-slate-700 bg-[#13131f] px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          STAGES
        </Link>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{level.ticketId}</span>
          <span>•</span>
          <span className="text-lime-400">+{level.xpReward} XP</span>
        </div>
      </div>

      {(result?.passed || isAlreadyCleared) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-lime-400 bg-lime-400/15 px-5 py-3.5 shadow-[0_0_24px_rgba(163,230,53,0.25)]">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-lime-400" />
            <div>
              <div className="font-[var(--font-pixel)] text-xs sm:text-sm text-lime-300">
                STAGE CLEAR! {justAwardedXp ? `+${level.xpReward} XP` : '(COMPLETED)'}
              </div>
              <p className="mt-0.5 text-xs text-lime-100/85">
                Production incident resolved. Select another world or replay to experiment.
              </p>
            </div>
          </div>
          <Link
            to="/"
            className="arcade-btn rounded border-b-4 border-lime-700 bg-lime-400 px-4 py-2 font-[var(--font-pixel)] text-[10px] text-[#0d0d14]"
          >
            NEXT STAGE
          </Link>
        </div>
      )}

      {/* Split-Screen Arcade Terminal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Panel: Mission Brief + Hint + AI Mentor */}
        <section className="flex flex-col gap-5 lg:col-span-5">
          <div className="rounded-xl border-2 border-cyan-500/30 bg-[#13131f] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-[var(--font-pixel)] text-[11px] text-cyan-300">
                MISSION BRIEF
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded border border-fuchsia-400/40 bg-fuchsia-400/10 px-2 py-0.5 font-[var(--font-pixel)] text-[9px] text-fuchsia-300">
                  {level.worldLabel}
                </span>
                <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-[var(--font-pixel)] text-[9px] text-amber-300">
                  {level.difficulty}
                </span>
              </div>
            </div>

            <h1 className="mt-3 text-lg font-bold text-white">{level.title}</h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{level.brief}</p>

            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="arcade-btn inline-flex items-center gap-2 rounded border border-amber-400/50 bg-amber-400/10 px-3.5 py-2 font-[var(--font-pixel)] text-[10px] text-amber-300 hover:bg-amber-400/20 cursor-pointer"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {showHint ? 'HIDE HINT' : 'HINT?'}
              </button>
              <span className="text-xs text-slate-500">LANG: {level.language.toUpperCase()}</span>
            </div>

            {showHint && (
              <div className="mt-3 rounded-lg border border-amber-400/40 bg-[#0d0d14] p-3.5 text-xs leading-relaxed text-amber-200">
                <span className="font-[var(--font-pixel)] text-[9px] text-amber-400">
                  [HINT]:{' '}
                </span>
                {level.hint}
              </div>
            )}
          </div>

          {/* AI Mentor Feedback Terminal */}
          <div className="flex flex-1 flex-col rounded-xl border-2 border-slate-700/80 bg-[#0a0a10] p-5">
            <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-cyan-400" />
                <span className="font-[var(--font-pixel)] text-[10px] text-cyan-300">
                  AI MENTOR TERMINAL
                </span>
              </div>
              <span className="text-[11px] text-slate-500">gemini-3.5-flash-lite</span>
            </div>

            <div className="flex-1 text-sm leading-relaxed">
              {isSubmitting && (
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="font-[var(--font-pixel)] text-[10px]">
                    ANALYZING PATCH...
                  </span>
                </div>
              )}

              {!isSubmitting && errorMsg && (
                <div className="rounded-lg border border-fuchsia-500/50 bg-fuchsia-500/10 p-3.5 text-xs text-fuchsia-200">
                  <div className="mb-1 flex items-center gap-1.5 font-[var(--font-pixel)] text-[10px] text-fuchsia-400">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    SYSTEM ERROR
                  </div>
                  {errorMsg}
                </div>
              )}

              {!isSubmitting && !errorMsg && !result && (
                <p className="text-xs text-slate-400">
                  &gt; Patch the bug in the editor and press{' '}
                  <span className="text-lime-300">SUBMIT FIX</span> to run diagnostics.
                </p>
              )}

              {!isSubmitting && result && (
                <div className="space-y-3">
                  <div
                    className={`inline-flex items-center gap-2 rounded border px-2.5 py-1 font-[var(--font-pixel)] text-[10px] ${
                      result.passed
                        ? 'border-lime-400/50 bg-lime-400/15 text-lime-300'
                        : 'border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-300'
                    }`}
                  >
                    {result.passed ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        STAGE CLEAR! +{level.xpReward} XP
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" />
                        GAME OVER / RETRY
                      </>
                    )}
                  </div>

                  <p className="text-sm text-slate-200">{result.feedback}</p>

                  {!result.passed && result.hint && (
                    <div className="rounded border border-amber-400/30 bg-amber-400/5 p-3 text-xs text-amber-200">
                      <span className="font-semibold text-amber-300">Mentor Nudge: </span>
                      {result.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Right Panel: Monaco Code/Config Editor */}
        <section className="flex flex-col overflow-hidden rounded-xl border-2 border-slate-700/80 bg-[#13131f] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0d0d14] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
              <span className="ml-2 text-xs text-slate-400">
                patch.{level.language === 'python' ? 'py' : level.language}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                disabled={isSubmitting}
                className="arcade-btn inline-flex items-center gap-1.5 rounded border border-slate-600 bg-slate-800/70 px-3 py-2 font-[var(--font-pixel)] text-[10px] text-slate-200 hover:border-slate-400 disabled:opacity-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                RESET
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="arcade-btn inline-flex items-center gap-2 rounded border-b-4 border-lime-700 bg-lime-400 px-4 py-2 font-[var(--font-pixel)] text-[10px] text-[#0d0d14] shadow-[0_0_18px_rgba(163,230,53,0.4)] hover:bg-lime-300 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                {isSubmitting ? 'CHECKING...' : 'SUBMIT FIX'}
              </button>
            </div>
          </div>

          <div className="h-[460px] w-full">
            <Editor
              height="100%"
              language={level.language}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val ?? '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: '"JetBrains Mono", monospace',
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                padding: { top: 14, bottom: 14 },
              }}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
