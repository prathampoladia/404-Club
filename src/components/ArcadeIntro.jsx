import { useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import MagneticButton from './MagneticButton';

const INTRO_STORAGE_KEY = '404_club_intro_seen';
const CABINET_LEDS = Array.from({ length: 24 }, (_, idx) => idx);
const REEL_ITEMS = [
  '🍒',
  '4',
  '0',
  '🍋',
  '4',
  '🍇',
  '7',
  '🍒',
  '4',
  '0',
  '🍋',
  '4',
  '🍇',
  '7',
];
const TARGET_DIGITS = ['4', '0', '4'];

function PixelCherry({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-label="Retro Pixel Cherries"
    >
      {/* Neon Green Stem & Leaf */}
      <rect x="16" y="4" width="4" height="4" fill="#39FF14" />
      <rect x="20" y="6" width="4" height="4" fill="#39FF14" />
      <rect x="12" y="8" width="4" height="4" fill="#39FF14" />
      <rect x="18" y="10" width="4" height="4" fill="#39FF14" />
      <rect x="10" y="12" width="4" height="4" fill="#39FF14" />
      <rect x="20" y="14" width="4" height="4" fill="#39FF14" />
      {/* Left Cherry (Electric Purple + Mint highlight) */}
      <rect x="6" y="16" width="10" height="10" fill="#A855F7" />
      <rect x="8" y="18" width="3" height="3" fill="#D9FFD0" />
      {/* Right Cherry */}
      <rect x="17" y="18" width="10" height="10" fill="#A855F7" />
      <rect x="19" y="20" width="3" height="3" fill="#D9FFD0" />
    </svg>
  );
}

function IntroTetrisBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Left edge: I, T, L, Z, O Tetris blocks + Space Invader + Pixel Stars */}
      <svg
        className="tetris-float-left absolute -left-2 top-12 h-[540px] w-48 opacity-75 sm:left-4"
        viewBox="0 0 192 540"
        fill="none"
      >
        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #39FF14) drop-shadow(0 0 12px rgba(57, 255, 20, 0.7))',
          }}
        >
          <rect x="18" y="20" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="38" y="20" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="58" y="20" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="38" y="40" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
        </g>

        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #A855F7) drop-shadow(0 0 12px rgba(168, 85, 247, 0.75))',
          }}
        >
          <rect x="22" y="130" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="22" y="150" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="22" y="170" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="42" y="170" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
        </g>

        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #39FF14) drop-shadow(0 0 12px rgba(57, 255, 20, 0.65))',
          }}
        >
          <rect x="76" y="250" width="20" height="20" fill="rgba(57, 255, 20, 0.12)" />
          <rect x="96" y="250" width="20" height="20" fill="rgba(57, 255, 20, 0.12)" />
          <rect x="96" y="270" width="20" height="20" fill="rgba(57, 255, 20, 0.12)" />
          <rect x="116" y="270" width="20" height="20" fill="rgba(57, 255, 20, 0.12)" />
        </g>

        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #A855F7) drop-shadow(0 0 12px rgba(168, 85, 247, 0.75))',
          }}
        >
          <rect x="20" y="380" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="40" y="380" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="20" y="400" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="40" y="400" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
        </g>

        {/* Mini Space-Invader sprite */}
        <g
          fill="#39FF14"
          opacity="0.7"
          style={{ filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.8))' }}
        >
          <rect x="108" y="96" width="4" height="4" />
          <rect x="128" y="96" width="4" height="4" />
          <rect x="112" y="100" width="4" height="4" />
          <rect x="124" y="100" width="4" height="4" />
          <rect x="108" y="104" width="24" height="4" />
          <rect x="104" y="108" width="8" height="4" />
          <rect x="116" y="108" width="8" height="4" />
          <rect x="128" y="108" width="8" height="4" />
          <rect x="100" y="112" width="40" height="4" />
          <rect x="100" y="116" width="4" height="4" />
          <rect x="108" y="116" width="24" height="4" />
          <rect x="136" y="116" width="4" height="4" />
          <rect x="112" y="120" width="4" height="4" />
          <rect x="124" y="120" width="4" height="4" />
        </g>

        <rect x="148" y="42" width="4" height="4" fill="#39FF14" opacity="0.85" />
        <rect x="92" y="332" width="4" height="4" fill="#A855F7" opacity="0.8" />
        <rect x="142" y="468" width="4" height="4" fill="#39FF14" opacity="0.8" />
      </svg>

      {/* Right edge: I, J, S, T Tetris blocks + Pac pellet trail + Pixel Stars */}
      <svg
        className="tetris-float-right absolute -right-2 top-16 h-[540px] w-48 opacity-75 sm:right-4"
        viewBox="0 0 192 540"
        fill="none"
      >
        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #A855F7) drop-shadow(0 0 12px rgba(168, 85, 247, 0.75))',
          }}
        >
          <rect x="128" y="20" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="128" y="40" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="128" y="60" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
          <rect x="128" y="80" width="20" height="20" fill="rgba(168, 85, 247, 0.14)" />
        </g>

        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #39FF14) drop-shadow(0 0 12px rgba(57, 255, 20, 0.7))',
          }}
        >
          <rect x="120" y="160" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="120" y="180" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="120" y="200" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="100" y="200" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
        </g>

        <g
          stroke="#A855F7"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #A855F7) drop-shadow(0 0 12px rgba(168, 85, 247, 0.75))',
          }}
        >
          <rect x="70" y="290" width="20" height="20" fill="rgba(168, 85, 247, 0.12)" />
          <rect x="90" y="290" width="20" height="20" fill="rgba(168, 85, 247, 0.12)" />
          <rect x="50" y="310" width="20" height="20" fill="rgba(168, 85, 247, 0.12)" />
          <rect x="70" y="310" width="20" height="20" fill="rgba(168, 85, 247, 0.12)" />
        </g>

        <g
          stroke="#39FF14"
          strokeWidth="2"
          style={{
            filter:
              'drop-shadow(0 0 4px #39FF14) drop-shadow(0 0 12px rgba(57, 255, 20, 0.7))',
          }}
        >
          <rect x="98" y="410" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="118" y="410" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="138" y="410" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
          <rect x="118" y="430" width="20" height="20" fill="rgba(57, 255, 20, 0.14)" />
        </g>

        {/* Pac-style dotted pellet trail */}
        <g
          fill="#D9FFD0"
          opacity="0.7"
          style={{ filter: 'drop-shadow(0 0 4px rgba(57, 255, 20, 0.75))' }}
        >
          <rect x="28" y="100" width="6" height="6" />
          <rect x="46" y="100" width="6" height="6" />
          <rect x="64" y="100" width="6" height="6" />
          <rect x="82" y="100" width="6" height="6" />
        </g>

        <rect x="42" y="48" width="4" height="4" fill="#A855F7" opacity="0.85" />
        <rect x="38" y="246" width="4" height="4" fill="#39FF14" opacity="0.85" />
        <rect x="150" y="346" width="4" height="4" fill="#A855F7" opacity="0.85" />
      </svg>
    </div>
  );
}

export default function ArcadeIntro() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [coinBurst, setCoinBurst] = useState(false);
  const [coinAccepted, setCoinAccepted] = useState(false);
  const [ready, setReady] = useState(false);

  // Slot machine states: 'idle' | 'spinning' | 'jackpot'
  const [slotPhase, setSlotPhase] = useState('idle');
  const [lockedReels, setLockedReels] = useState([false, false, false]);
  const [exiting, setExiting] = useState(false);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const skipImmediately = useCallback(() => {
    if (exiting) return;
    clearAllTimers();
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
    }, 360);
  }, [exiting]);

  const triggerSlotAndEnter = useCallback(() => {
    if (slotPhase !== 'idle' || exiting) return;
    setSlotPhase('spinning');

    // Staggered left-to-right reel locks: 4 -> 0 -> 4
    timersRef.current.push(
      setTimeout(() => setLockedReels([true, false, false]), 450)
    );
    timersRef.current.push(
      setTimeout(() => setLockedReels([true, true, false]), 800)
    );
    timersRef.current.push(
      setTimeout(() => {
        setLockedReels([true, true, true]);
        setSlotPhase('jackpot');
      }, 1150)
    );

    // Hold ~550ms on 4 | 0 | 4 jackpot, then CRT zoom-out
    timersRef.current.push(
      setTimeout(() => {
        try {
          sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
        } catch {
          // ignore storage errors
        }
        setExiting(true);
        setTimeout(() => {
          setVisible(false);
        }, 380);
      }, 1720)
    );
  }, [slotPhase, exiting]);

  useEffect(() => {
    if (!visible) return;

    const t1 = setTimeout(() => setCoinBurst(true), 600);
    const t2 = setTimeout(() => setCoinAccepted(true), 740);
    const t3 = setTimeout(() => setReady(true), 900);
    timersRef.current.push(t1, t2, t3);

    return () => clearAllTimers();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skipImmediately();
      } else if (ready && slotPhase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        triggerSlotAndEnter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, ready, slotPhase, skipImmediately, triggerSlotAndEnter]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="404 Club Arcade Title Screen"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#080B08] transition-all duration-350 ${
        exiting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle CRT scanlines */}
      <div className="crt-scanlines pointer-events-none absolute inset-0 z-10 opacity-60" />

      {/* Faint diagonal CRT glare sweep */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className="crt-diagonal-glare h-full w-40 bg-gradient-to-r from-transparent via-[#D9FFD0]/[0.03] to-transparent" />
      </div>

      {/* Soft curved CRT vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(0, 0, 0, 0.86) 100%)',
        }}
      />

      {/* Multicolored CRT/TV power-on flicker + static noise burst */}
      <div className="crt-multicolor-flash pointer-events-none absolute inset-0 z-20" />
      <div className="crt-static-noise pointer-events-none absolute inset-0 z-20" />

      {/* Drifting glowing Tetris blocks & retro sprites */}
      <IntroTetrisBackdrop />

      {/* Miniature glowing arcade cabinet header strip */}
      <div className="relative z-20 border-b-2 border-[#1F2D1F] bg-[#0F150F]">
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-2 overflow-hidden px-3 py-1.5"
        >
          {CABINET_LEDS.map((idx) => (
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
      </div>

      {/* Subtle SKIP [ESC] button */}
      <button
        type="button"
        onClick={skipImmediately}
        className="arcade-btn absolute top-8 right-4 z-30 cursor-pointer border-2 border-[#581C87] bg-[#0F150F] px-2.5 py-1.5 font-pixel text-[9px] text-[#D9FFD0]/80 hover:border-[#39FF14] hover:text-[#39FF14] sm:right-6"
      >
        SKIP [ESC]
      </button>

      {/* Center Interactive Title Cabinet */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-2xl flex-col items-center px-4 text-center">
        {/* Stylized Arcade Coin Slot + Large Front-Facing Circular Token */}
        <div className="relative mb-5 flex flex-col items-center">
          <div className="relative flex h-12 w-28 items-center justify-center border-2 border-[#233323] bg-[#0F150F] shadow-[4px_4px_0px_#000000]">
            {/* Horizontal coin slot */}
            <div className="h-2.5 w-16 border border-[#39FF14]/60 bg-[#050705]" />

            {/* Large front-facing circular arcade token (68px) */}
            <div
              className="coin-drop-anim pointer-events-none absolute -top-7 flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-[#D9FFD0] shadow-[0_0_22px_rgba(57,255,20,0.85)]"
              style={{
                background:
                  'linear-gradient(135deg, #D9FFD0 0%, #39FF14 50%, #15803D 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full border-2 border-[#080B08]/60"
              />
              <span className="relative font-pixel text-[11px] text-[#080B08]">
                404
              </span>
            </div>

            {coinBurst && (
              <div className="coin-burst-ring pointer-events-none absolute h-16 w-16 rounded-full border-2 border-[#39FF14] shadow-[0_0_16px_#39FF14]" />
            )}
          </div>

          <div className="mt-2 h-4">
            {coinAccepted ? (
              <span className="retro-pop-in inline-block font-pixel text-[9px] text-[#39FF14] drop-shadow-[0_0_6px_rgba(57,255,20,0.8)]">
                COIN ACCEPTED
              </span>
            ) : (
              <span className="font-pixel text-[9px] text-[#A855F7]">
                INSERT COIN...
              </span>
            )}
          </div>
        </div>

        {/* Bigger, Commanding 3-Reel Arcade Slot Machine */}
        <div
          className={`mb-6 w-full max-w-md border-2 bg-[#0F150F] p-4 sm:p-5 transition-colors duration-200 ${
            slotPhase === 'jackpot'
              ? 'slot-jackpot-glow border-[#39FF14]'
              : 'border-[#A855F7] shadow-[6px_6px_0px_#000000]'
          }`}
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="font-pixel text-[9px] sm:text-[10px] text-[#39FF14]">
              {slotPhase === 'jackpot'
                ? 'JACKPOT // 404'
                : slotPhase === 'spinning'
                  ? 'SPINNING REELS...'
                  : 'ARCADE SLOT // READY'}
            </span>
            <span
              className={`h-2.5 w-2.5 border border-black ${
                slotPhase === 'jackpot'
                  ? 'bg-[#39FF14] shadow-[0_0_10px_#39FF14]'
                  : slotPhase === 'spinning'
                    ? 'animate-ping bg-[#A855F7]'
                    : 'bg-[#A855F7] shadow-[0_0_6px_#A855F7]'
              }`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 border-2 border-[#233323] bg-[#080B08] p-2.5 sm:gap-3 sm:p-3">
            {[0, 1, 2].map((reelIdx) => {
              const isSpinning = slotPhase === 'spinning' && !lockedReels[reelIdx];
              const isLocked = lockedReels[reelIdx];

              return (
                <div
                  key={reelIdx}
                  className={`relative flex h-24 items-center justify-center overflow-hidden border-2 sm:h-28 ${
                    isLocked
                      ? 'border-[#39FF14] bg-[#0F1F0F]'
                      : 'border-[#233323] bg-[#121812]'
                  }`}
                >
                  {isSpinning ? (
                    <div className="slot-reel-spin flex flex-col items-center">
                      {REEL_ITEMS.map((sym, sIdx) => (
                        <span
                          key={sIdx}
                          className="flex h-24 w-full items-center justify-center font-pixel text-3xl text-[#A855F7] sm:h-28 sm:text-4xl"
                        >
                          {sym}
                        </span>
                      ))}
                    </div>
                  ) : isLocked ? (
                    <span className="slot-lock-snap font-pixel text-4xl text-[#39FF14] drop-shadow-[0_0_12px_rgba(57,255,20,0.9)] sm:text-5xl">
                      {TARGET_DIGITS[reelIdx]}
                    </span>
                  ) : (
                    <PixelCherry className="slot-fruit-bob h-12 w-12 sm:h-14 sm:w-14" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Title + Tagline + PRESS TO START */}
        <div
          className={`flex flex-col items-center transition-opacity duration-200 ${
            ready ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <h1
            className={`font-pixel text-3xl sm:text-5xl tracking-wider text-[#D9FFD0] ${
              ready ? 'arcade-logo-glitch' : ''
            }`}
          >
            404 <span className="text-[#39FF14]">CLUB</span>
          </h1>

          <p className="mt-3 text-sm sm:text-base font-medium text-[#D9FFD0]/85">
            Where getting errors is part of learning.
          </p>

          <div className="mt-6">
            <MagneticButton maxOffset={9} disabled={slotPhase !== 'idle'}>
              <button
                type="button"
                onClick={triggerSlotAndEnter}
                disabled={slotPhase !== 'idle'}
                className="arcade-btn press-start-pulse inline-flex cursor-pointer items-center gap-3 border-2 border-[#1A7A0A] bg-[#39FF14] px-7 py-3.5 font-pixel text-xs sm:text-sm text-[#080B08] hover:bg-[#5EFF42] disabled:cursor-default disabled:opacity-90"
              >
                <Play className="h-4 w-4 fill-current" />
                {slotPhase === 'idle' ? 'PRESS TO START' : 'LOCKING 404...'}
              </button>
            </MagneticButton>
          </div>

          <p className="mt-3 text-[11px] text-[#D9FFD0]/55">
            Click button or press [ENTER] / [SPACE]
          </p>
        </div>
      </div>

      {/* Clean bottom spacer */}
      <div className="h-4" />
    </div>
  );
}
