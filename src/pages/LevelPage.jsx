import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  Eye,
  HelpCircle,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { useAuth } from '../context/AuthContext';
import { BADGE_ICON_MAP } from '../data/badges';
import {
  fetchLevelById,
  fetchLevels,
  fetchUserSubmissionForLevel,
} from '../services/firestoreService';
import { evaluateFix } from '../services/geminiEvaluator';

export default function LevelPage() {
  const { id } = useParams();
  const { user, progress, recordLevelCompletion } = useAuth();

  const [level, setLevel] = useState(null);
  const [categoryLevels, setCategoryLevels] = useState([]);
  const [loadingLevel, setLoadingLevel] = useState(true);
  const [code, setCode] = useState('');
  const [lastPassingCode, setLastPassingCode] = useState('');
  const [showLastFix, setShowLastFix] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [justAwardedXp, setJustAwardedXp] = useState(false);
  const [unlockedToastBadges, setUnlockedToastBadges] = useState([]);
  const [pasteWarning, setPasteWarning] = useState(false);
  const pasteTimerRef = useRef(null);
  const editorCleanupRef = useRef(null);

  const triggerPasteWarning = useCallback(() => {
    setPasteWarning(true);
    if (pasteTimerRef.current) clearTimeout(pasteTimerRef.current);
    pasteTimerRef.current = setTimeout(() => {
      setPasteWarning(false);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (pasteTimerRef.current) clearTimeout(pasteTimerRef.current);
      if (editorCleanupRef.current) editorCleanupRef.current();
    };
  }, []);

  const handleEditorMount = useCallback(
    (editor, monaco) => {
      if (editorCleanupRef.current) {
        editorCleanupRef.current();
      }

      // Override Ctrl+V / Cmd+V and Shift+Insert in Monaco
      editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyV, () => {
        triggerPasteWarning();
      });
      editor.addCommand(monaco.KeyMod.Shift | monaco.KeyCode.Insert, () => {
        triggerPasteWarning();
      });

      const domNode = editor.getDomNode();
      if (!domNode) return;

      const onPaste = (e) => {
        e.preventDefault();
        e.stopPropagation();
        triggerPasteWarning();
      };

      const onDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
      };

      const onDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        triggerPasteWarning();
      };

      const onContextMenu = (e) => {
        e.preventDefault();
        e.stopPropagation();
      };

      domNode.addEventListener('paste', onPaste, true);
      domNode.addEventListener('dragover', onDragOver, true);
      domNode.addEventListener('drop', onDrop, true);
      domNode.addEventListener('contextmenu', onContextMenu, true);

      editorCleanupRef.current = () => {
        domNode.removeEventListener('paste', onPaste, true);
        domNode.removeEventListener('dragover', onDragOver, true);
        domNode.removeEventListener('drop', onDrop, true);
        domNode.removeEventListener('contextmenu', onContextMenu, true);
      };
    },
    [triggerPasteWarning]
  );

  useEffect(() => {
    let active = true;
    setLoadingLevel(true);
    Promise.all([fetchLevelById(id), fetchLevels()]).then(([loaded, allRes]) => {
      if (!active) return;
      setLevel(loaded);
      if (loaded) {
        const catId = loaded.categoryId || loaded.worldId;
        const siblings = allRes.levels
          .filter((l) => (l.categoryId || l.worldId) === catId)
          .sort((a, b) => (a.order || 0) - (b.order || 0));
        setCategoryLevels(siblings);
      } else {
        setCategoryLevels([]);
      }
      setCode(loaded ? loaded.starterCode : '');
      setLastPassingCode('');
      setShowLastFix(false);
      setShowHint(false);
      setResult(null);
      setErrorMsg('');
      setJustAwardedXp(false);
      setLoadingLevel(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;
    if (!user?.uid || !id) {
      setLastPassingCode('');
      return;
    }
    fetchUserSubmissionForLevel(user.uid, id).then((sub) => {
      if (active && sub?.code) {
        setLastPassingCode(sub.code);
      }
    });
    return () => {
      active = false;
    };
  }, [user?.uid, id]);

  if (loadingLevel) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-8 font-pixel text-xs text-[#39FF14]">
          LOADING STAGE DATA...
        </div>
      </main>
    );
  }

  if (!level) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow-lg border-2 border-[#A855F7]/70 bg-[#0F150F] p-8">
          <h1 className="font-pixel text-xl text-[#A855F7]">
            404 // STAGE NOT FOUND
          </h1>
          <p className="mt-4 text-sm text-[#D9FFD0]/80">
            That cartridge slot is empty. Return to the arcade select screen.
          </p>
          <Link
            to="/"
            className="arcade-btn mt-6 inline-flex items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO STAGES
          </Link>
        </div>
      </main>
    );
  }

  const isAlreadyCleared = progress.completedLevels.includes(level.id);
  const xpValue = level.xp ?? level.xpReward ?? 100;
  const activeCatId = level.categoryId || level.worldId;
  const currentIdx = categoryLevels.findIndex((l) => l.id === level.id);
  const prevLevel = currentIdx > 0 ? categoryLevels[currentIdx - 1] : null;
  const nextLevel =
    currentIdx >= 0 && currentIdx < categoryLevels.length - 1
      ? categoryLevels[currentIdx + 1]
      : null;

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
        const { newlyCleared, newlyUnlockedBadges } = await recordLevelCompletion(
          level.id,
          xpValue,
          {
            title: level.title,
            category: level.worldLabel || level.categoryId || '',
            code,
            xpEarned: xpValue,
          }
        );
        setLastPassingCode(code);
        setJustAwardedXp(newlyCleared);
        if (newlyUnlockedBadges?.length > 0) {
          setUnlockedToastBadges(newlyUnlockedBadges);
        }
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to contact AI Mentor. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top Breadcrumb + Prev/Next Stage Navigation */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border-2 border-[#233323] bg-[#0F150F] px-3 py-1.5 text-xs text-[#D9FFD0] shadow-[2px_2px_0px_#000000] transition-colors hover:border-[#39FF14] hover:text-[#39FF14]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            WORLDS
          </Link>

          {activeCatId && (
            <Link
              to={`/category/${activeCatId}`}
              className="inline-flex items-center gap-1.5 border-2 border-[#233323] bg-[#0F150F] px-3 py-1.5 font-pixel text-[9px] text-[#39FF14] shadow-[2px_2px_0px_#000000] transition-colors hover:border-[#39FF14]"
            >
              ALL {categoryLevels.length} STAGES
            </Link>
          )}

          {prevLevel && (
            <Link
              to={`/level/${prevLevel.id}`}
              className="inline-flex items-center gap-1 border-2 border-[#233323] bg-[#0F150F] px-2.5 py-1.5 font-pixel text-[9px] text-[#D9FFD0]/80 hover:border-[#A855F7] hover:text-[#A855F7]"
            >
              <ArrowLeft className="h-3 w-3" />
              PREV
            </Link>
          )}

          {nextLevel && (
            <Link
              to={`/level/${nextLevel.id}`}
              className="inline-flex items-center gap-1 border-2 border-[#233323] bg-[#0F150F] px-2.5 py-1.5 font-pixel text-[9px] text-[#D9FFD0]/80 hover:border-[#39FF14] hover:text-[#39FF14]"
            >
              NEXT
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#D9FFD0]/65">
          <span>
            STAGE {currentIdx >= 0 ? `${currentIdx + 1}/${categoryLevels.length}` : level.ticketId}
          </span>
          <span>•</span>
          <span className="font-semibold text-[#39FF14]">+{xpValue} XP</span>
        </div>
      </div>

      {/* Stage Clear Banner with snappy pop-in */}
      {(result?.passed || isAlreadyCleared) && (
        <div className="retro-pop-in pixel-shadow mb-5 flex flex-wrap items-center justify-between gap-3 border-2 border-[#39FF14] bg-[#0F1D0F] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-[#39FF14]" />
            <div>
              <div className="font-pixel text-xs sm:text-sm text-[#39FF14]">
                STAGE CLEAR! {justAwardedXp ? `+${xpValue} XP` : '(COMPLETED)'}
              </div>
              <p className="mt-0.5 text-xs text-[#D9FFD0]/85">
                Production incident resolved. Advance to the next stage or replay to experiment.
              </p>
            </div>
          </div>
          <MagneticButton>
            <Link
              to={nextLevel ? `/level/${nextLevel.id}` : '/'}
              className="arcade-btn inline-block border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2 font-pixel text-[10px] text-[#080B08]"
            >
              {nextLevel ? 'NEXT STAGE' : 'ALL STAGES'}
            </Link>
          </MagneticButton>
        </div>
      )}

      {/* Badge Unlocked Toast(s) */}
      {unlockedToastBadges.length > 0 && (
        <div className="fixed right-5 bottom-5 z-40 flex max-w-sm flex-col gap-2.5">
          {unlockedToastBadges.map((badge) => {
            const BIcon = BADGE_ICON_MAP[badge.icon] || Award;
            return (
              <div
                key={badge.id}
                className="retro-pop-in flex items-center justify-between gap-3 border-2 bg-[#0F150F] p-4"
                style={{
                  borderColor: badge.color,
                  boxShadow: `4px 4px 0px #000000, 0 0 18px ${badge.color}55`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center border-2 bg-[#080B08]"
                    style={{ borderColor: badge.color, color: badge.color }}
                  >
                    <BIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div
                      className="font-pixel text-[9px]"
                      style={{ color: badge.color }}
                    >
                      BADGE UNLOCKED! ({badge.tier})
                    </div>
                    <div className="mt-1 font-pixel text-xs text-[#D9FFD0]">
                      {badge.name}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUnlockedToastBadges((prev) =>
                      prev.filter((b) => b.id !== badge.id)
                    )
                  }
                  className="cursor-pointer p-1 text-[#D9FFD0]/60 hover:text-[#D9FFD0]"
                  aria-label="Dismiss badge notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Split-Screen Arcade Terminal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Panel: Mission Brief + Hint + AI Mentor */}
        <section className="flex flex-col gap-5 lg:col-span-5">
          <div
            onCopy={(e) => e.preventDefault()}
            className="pixel-shadow select-none border-2 border-[#233323] bg-[#0F150F] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-pixel text-[11px] text-[#39FF14]">
                MISSION BRIEF
              </span>
              <div className="flex items-center gap-2">
                <span className="border border-[#A855F7]/60 bg-[#A855F7]/15 px-2 py-0.5 font-pixel text-[9px] text-[#C084FC]">
                  {level.worldLabel}
                </span>
                <span className="border border-[#39FF14]/55 bg-[#39FF14]/15 px-2 py-0.5 font-pixel text-[9px] text-[#39FF14]">
                  {level.difficulty}
                </span>
              </div>
            </div>

            <h1 className="mt-3 text-lg font-bold text-[#D9FFD0]">{level.title}</h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D9FFD0]/85">{level.brief}</p>

            <div className="mt-4 flex items-center justify-between border-t-2 border-[#1C281C] pt-4">
              <MagneticButton maxOffset={8}>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#581C87] bg-[#A855F7]/20 px-3.5 py-2 font-pixel text-[10px] text-[#D9FFD0] hover:bg-[#A855F7]/30"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#A855F7]" />
                  {showHint ? 'HIDE HINT' : 'HINT?'}
                </button>
              </MagneticButton>
              <span className="text-xs text-[#D9FFD0]/55">
                LANG: {level.language.toUpperCase()}
              </span>
            </div>

            {showHint && (
              <div className="retro-pop-in mt-3 border-2 border-[#A855F7]/60 bg-[#080B08] p-3.5 text-xs leading-relaxed text-[#D9FFD0]">
                <span className="font-pixel text-[9px] text-[#A855F7]">
                  [HINT]:{' '}
                </span>
                {level.hint}
              </div>
            )}
          </div>

          {/* AI Mentor Feedback Terminal */}
          <div className="pixel-shadow flex flex-1 flex-col border-2 border-[#233323] bg-[#0B100B] p-5">
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#1C281C] pb-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-[#39FF14]" />
                <span className="font-pixel text-[10px] text-[#39FF14]">
                  AI MENTOR TERMINAL
                </span>
              </div>
              <span className="text-[11px] text-[#D9FFD0]/45">gemini-3.5-flash-lite</span>
            </div>

            <div className="flex-1 text-sm leading-relaxed">
              {isSubmitting && (
                <div className="flex items-center gap-2.5 text-[#39FF14]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="font-pixel text-[10px]">
                    ANALYZING PATCH...
                  </span>
                </div>
              )}

              {!isSubmitting && errorMsg && (
                <div className="retro-pop-in border-2 border-[#A855F7]/75 bg-[#A855F7]/10 p-3.5 text-xs text-[#D9FFD0]">
                  <div className="mb-1 flex items-center gap-1.5 font-pixel text-[10px] text-[#C084FC]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    SYSTEM ERROR
                  </div>
                  {errorMsg}
                </div>
              )}

              {!isSubmitting && !errorMsg && !result && (
                <p className="text-xs text-[#D9FFD0]/65">
                  &gt; Patch the bug in the editor and press{' '}
                  <span className="font-semibold text-[#39FF14]">SUBMIT FIX</span> to run
                  diagnostics.
                </p>
              )}

              {!isSubmitting && result && (
                <div className="retro-pop-in space-y-3">
                  <div
                    className={`inline-flex items-center gap-2 border px-2.5 py-1 font-pixel text-[10px] ${
                      result.passed
                        ? 'border-[#39FF14]/75 bg-[#39FF14]/15 text-[#39FF14]'
                        : 'border-[#A855F7]/75 bg-[#A855F7]/15 text-[#C084FC]'
                    }`}
                  >
                    {result.passed ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        STAGE CLEAR! +{xpValue} XP
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" />
                        GAME OVER / RETRY
                      </>
                    )}
                  </div>

                  <p className="text-sm text-[#D9FFD0]">{result.feedback}</p>

                  {!result.passed && result.hint && (
                    <div className="border-2 border-[#A855F7]/50 bg-[#0F150F] p-3 text-xs text-[#D9FFD0]/90">
                      <span className="font-semibold text-[#C084FC]">Mentor Nudge: </span>
                      {result.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Right Panel: Monaco Code/Config Editor */}
        <section className="pixel-shadow relative flex flex-col overflow-hidden border-2 border-[#233323] bg-[#0F150F] lg:col-span-7">
          {pasteWarning && (
            <div
              role="alert"
              className="retro-pop-in absolute top-14 right-4 z-30 border-2 border-[#F43F5E] bg-[#0F150F] px-3.5 py-2 font-mono text-xs text-[#F43F5E] shadow-[4px_4px_0px_#000000,0_0_14px_rgba(244,63,94,0.35)]"
            >
              &gt; PASTE DISABLED: Type the fix manually to earn XP.
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1C281C] bg-[#0B100B] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 border border-black bg-[#A855F7]" />
              <span className="h-2.5 w-2.5 border border-black bg-[#D9FFD0]" />
              <span className="h-2.5 w-2.5 border border-black bg-[#39FF14]" />
              <span className="ml-2 text-xs text-[#D9FFD0]/70">
                patch.{level.language === 'python' ? 'py' : level.language}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {lastPassingCode && (
                <button
                  type="button"
                  onClick={() => setShowLastFix((prev) => !prev)}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#39FF14]/60 bg-[#080B08] px-3 py-2 font-pixel text-[9px] text-[#39FF14] hover:bg-[#39FF14]/15"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {showLastFix ? 'HIDE LAST FIX' : 'VIEW LAST PASSING FIX'}
                </button>
              )}

              <MagneticButton maxOffset={8} disabled={isSubmitting}>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isSubmitting}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#581C87] bg-[#181224] px-3 py-2 font-pixel text-[10px] text-[#D9FFD0] hover:border-[#A855F7] disabled:opacity-50"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#A855F7]" />
                  RESET
                </button>
              </MagneticButton>

              <MagneticButton maxOffset={9} disabled={isSubmitting}>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2 font-pixel text-[10px] text-[#080B08] hover:bg-[#5EFF42] disabled:opacity-80 ${
                    isSubmitting ? 'arcade-btn-evaluating' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  {isSubmitting ? 'CHECKING...' : 'SUBMIT FIX'}
                </button>
              </MagneticButton>
            </div>
          </div>

          {showLastFix && lastPassingCode && (
            <div className="retro-pop-in border-b-2 border-[#39FF14]/40 bg-[#080B08] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-pixel text-[9px] text-[#39FF14]">
                  YOUR LAST PASSING FIX (READ-ONLY)
                </span>
                <button
                  type="button"
                  onClick={() => setShowLastFix(false)}
                  className="cursor-pointer font-pixel text-[9px] text-[#D9FFD0]/60 hover:text-[#D9FFD0]"
                >
                  CLOSE
                </button>
              </div>
              <pre className="max-h-48 overflow-auto border border-[#233323] bg-[#0F150F] p-3 font-mono text-xs leading-relaxed text-[#D9FFD0]">
                <code>{lastPassingCode}</code>
              </pre>
            </div>
          )}

          <div
            className="h-[460px] w-full bg-[#1e1e1e]"
            onPasteCapture={(e) => {
              e.preventDefault();
              e.stopPropagation();
              triggerPasteWarning();
            }}
            onDropCapture={(e) => {
              e.preventDefault();
              e.stopPropagation();
              triggerPasteWarning();
            }}
            onDragOverCapture={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onContextMenu={(e) => e.preventDefault()}
          >
            <Editor
              height="100%"
              language={level.language}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val ?? '')}
              onMount={handleEditorMount}
              options={{
                minimap: { enabled: false },
                contextmenu: false,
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
