import {
  Award,
  Binary,
  Bug,
  Coffee,
  Cpu,
  Crown,
  Flame,
  Network,
  Shield,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_SEED_LEVELS } from './seed';

export const BADGE_TIER_ORDER = {
  CRIMSON: 5,
  PLATINUM: 4,
  GOLD: 3,
  SILVER: 2,
  BRONZE: 1,
};

export const BADGE_ICON_MAP = {
  Flame,
  Bug,
  Zap,
  Cpu,
  Coffee,
  Terminal,
  Network,
  Binary,
  Shield,
  Award,
  Trophy,
  Crown,
};

// Map level ID -> categoryId from the 300-level seed catalog (plus prefix fallback)
const LEVEL_CATEGORY_MAP = new Map(
  ALL_SEED_LEVELS.map((l) => [l.id, l.categoryId])
);

function inferCategory(levelId) {
  if (LEVEL_CATEGORY_MAP.has(levelId)) return LEVEL_CATEGORY_MAP.get(levelId);
  if (levelId.startsWith('c-')) return 'c-rescue';
  if (levelId.startsWith('java-')) return 'java-rescue';
  if (levelId.startsWith('script-')) return 'scripting-rescue';
  if (levelId.startsWith('net-')) return 'networks-rescue';
  if (levelId.startsWith('dsa-')) return 'dsa-rescue';
  if (levelId.startsWith('dbms-')) return 'dbms-rescue';
  return null;
}

export const BADGES = [
  {
    id: 'first-blood',
    name: 'First Blood',
    tier: 'BRONZE',
    color: '#CD7F32',
    description: 'Clear your very first production rescue level.',
    icon: 'Flame',
    progress: (s) => ({
      current: Math.min(s.totalCleared, 1),
      target: 1,
      unlocked: s.totalCleared >= 1,
    }),
  },
  {
    id: 'bug-squasher',
    name: 'Bug Squasher',
    tier: 'BRONZE',
    color: '#CD7F32',
    description: 'Clear 10 total rescue levels across any worlds.',
    icon: 'Bug',
    progress: (s) => ({
      current: Math.min(s.totalCleared, 10),
      target: 10,
      unlocked: s.totalCleared >= 10,
    }),
  },
  {
    id: 'xp-spark',
    name: 'XP Spark',
    tier: 'BRONZE',
    color: '#CD7F32',
    description: 'Reach 500 total XP.',
    icon: 'Zap',
    progress: (s) => ({
      current: Math.min(s.xp, 500),
      target: 500,
      unlocked: s.xp >= 500,
    }),
  },
  {
    id: 'c-surgeon',
    name: 'C Surgeon',
    tier: 'SILVER',
    color: '#C0C8D4',
    description: 'Clear 10 levels in C.',
    icon: 'Cpu',
    progress: (s) => {
      const c = s.byCategory['c-rescue'] || 0;
      return { current: Math.min(c, 10), target: 10, unlocked: c >= 10 };
    },
  },
  {
    id: 'java-juggler',
    name: 'Java Juggler',
    tier: 'SILVER',
    color: '#C0C8D4',
    description: 'Clear 10 levels in Java.',
    icon: 'Coffee',
    progress: (s) => {
      const c = s.byCategory['java-rescue'] || 0;
      return { current: Math.min(c, 10), target: 10, unlocked: c >= 10 };
    },
  },
  {
    id: 'script-wizard',
    name: 'Script Wizard',
    tier: 'SILVER',
    color: '#C0C8D4',
    description: 'Clear 10 levels in Scripting.',
    icon: 'Terminal',
    progress: (s) => {
      const c = s.byCategory['scripting-rescue'] || 0;
      return { current: Math.min(c, 10), target: 10, unlocked: c >= 10 };
    },
  },
  {
    id: 'packet-whisperer',
    name: 'Packet Whisperer',
    tier: 'SILVER',
    color: '#C0C8D4',
    description: 'Clear 10 levels in Basic Computer Networks.',
    icon: 'Network',
    progress: (s) => {
      const c = s.byCategory['networks-rescue'] || 0;
      return { current: Math.min(c, 10), target: 10, unlocked: c >= 10 };
    },
  },
  {
    id: 'algo-sql-architect',
    name: 'Algo & SQL Architect',
    tier: 'GOLD',
    color: '#F5B800',
    description: 'Clear 10 levels in DSA or 10 levels in DBMS & SQL.',
    icon: 'Binary',
    progress: (s) => {
      const best = Math.max(
        s.byCategory['dsa-rescue'] || 0,
        s.byCategory['dbms-rescue'] || 0
      );
      return { current: Math.min(best, 10), target: 10, unlocked: best >= 10 };
    },
  },
  {
    id: 'debug-veteran',
    name: 'Debug Veteran',
    tier: 'GOLD',
    color: '#F5B800',
    description: 'Clear 50 total rescue levels.',
    icon: 'Shield',
    progress: (s) => ({
      current: Math.min(s.totalCleared, 50),
      target: 50,
      unlocked: s.totalCleared >= 50,
    }),
  },
  {
    id: 'high-voltage',
    name: 'High Voltage',
    tier: 'GOLD',
    color: '#F5B800',
    description: 'Reach 3,000 total XP.',
    icon: 'Award',
    progress: (s) => ({
      current: Math.min(s.xp, 3000),
      target: 3000,
      unlocked: s.xp >= 3000,
    }),
  },
  {
    id: 'arcade-legend',
    name: 'Arcade Legend',
    tier: 'PLATINUM',
    color: '#38BDF8',
    description: 'Clear 100 total rescue levels.',
    icon: 'Trophy',
    progress: (s) => ({
      current: Math.min(s.totalCleared, 100),
      target: 100,
      unlocked: s.totalCleared >= 100,
    }),
  },
  {
    id: '404-master',
    name: '404 Master',
    tier: 'CRIMSON',
    color: '#F43F5E',
    description: 'Clear 200 levels across any category.',
    icon: 'Crown',
    progress: (s) => ({
      current: Math.min(s.totalCleared, 200),
      target: 200,
      unlocked: s.totalCleared >= 200,
    }),
  },
];

export function computeBadgeStats({ completedLevels = [], xp = 0 }) {
  const uniqueCompleted = Array.from(new Set(completedLevels));
  const byCategory = {};
  uniqueCompleted.forEach((lvlId) => {
    const cat = inferCategory(lvlId);
    if (cat) {
      byCategory[cat] = (byCategory[cat] || 0) + 1;
    }
  });

  return {
    totalCleared: uniqueCompleted.length,
    xp: Number(xp) || 0,
    byCategory,
  };
}

export function evaluateBadges({
  completedLevels = [],
  xp = 0,
  unlockedBadges = [],
}) {
  const stats = computeBadgeStats({ completedLevels, xp });
  const persisted = new Set(Array.isArray(unlockedBadges) ? unlockedBadges : []);
  return BADGES.map((badge) => {
    const prog = badge.progress(stats);
    const permanentlyUnlocked = prog.unlocked || persisted.has(badge.id);
    return {
      ...badge,
      current: permanentlyUnlocked ? prog.target : prog.current,
      target: prog.target,
      unlocked: permanentlyUnlocked,
    };
  });
}

export function getDisplayBadges({
  completedLevels = [],
  xp = 0,
  featuredBadges = [],
  unlockedBadges = [],
}) {
  const evaluated = evaluateBadges({ completedLevels, xp, unlockedBadges });
  const unlockedList = evaluated.filter((b) => b.unlocked);
  const unlockedById = new Map(unlockedList.map((b) => [b.id, b]));

  const validFeatured = (Array.isArray(featuredBadges) ? featuredBadges : [])
    .map((id) => unlockedById.get(id))
    .filter(Boolean)
    .slice(0, 3);

  const sortedByTier = [...unlockedList].sort(
    (a, b) => (BADGE_TIER_ORDER[b.tier] || 0) - (BADGE_TIER_ORDER[a.tier] || 0)
  );

  const shown =
    validFeatured.length > 0 ? validFeatured : sortedByTier.slice(0, 3);

  return {
    shown,
    totalUnlocked: unlockedList.length,
    totalBadges: BADGES.length,
    extraCount: Math.max(0, unlockedList.length - shown.length),
  };
}
