import { collection, getDocs } from 'firebase/firestore';
import { getDisplayBadges } from '../data/badges';
import { db, isFirebaseConfigured } from './firebase';

/**
 * Fallback placeholder leaderboard when Firestore has no users or isn't configured.
 */
export const PLACEHOLDER_LEADERBOARD = [
  {
    id: 'p1',
    playerName: 'Aarav Sharma',
    photoURL: '',
    stagesCleared: 4,
    totalXp: 400,
    level: 3,
    displayBadges: getDisplayBadges({
      completedLevels: ['c-01-sensor-bounds', 'java-01-string-equals', 'script-01-case-log-filter', 'net-01-subnet-mask-mismatch'],
      xp: 400,
    }),
  },
  {
    id: 'p2',
    playerName: 'Diya Nair',
    photoURL: '',
    stagesCleared: 3,
    totalXp: 300,
    level: 2,
    displayBadges: getDisplayBadges({
      completedLevels: ['c-01-sensor-bounds', 'java-01-string-equals', 'script-01-case-log-filter'],
      xp: 300,
    }),
  },
  {
    id: 'p3',
    playerName: 'Rohan Verma',
    photoURL: '',
    stagesCleared: 3,
    totalXp: 300,
    level: 2,
    displayBadges: getDisplayBadges({
      completedLevels: ['c-01-sensor-bounds', 'java-01-string-equals', 'net-01-subnet-mask-mismatch'],
      xp: 300,
    }),
  },
  {
    id: 'p4',
    playerName: 'Sneha Kulkarni',
    photoURL: '',
    stagesCleared: 2,
    totalXp: 200,
    level: 2,
    displayBadges: getDisplayBadges({
      completedLevels: ['c-01-sensor-bounds', 'java-01-string-equals'],
      xp: 200,
    }),
  },
  {
    id: 'p5',
    playerName: 'Kabir Mehta',
    photoURL: '',
    stagesCleared: 1,
    totalXp: 100,
    level: 1,
    displayBadges: getDisplayBadges({
      completedLevels: ['c-01-sensor-bounds'],
      xp: 100,
    }),
  },
];

export async function getLeaderboard() {
  if (!isFirebaseConfigured || !db) {
    return { rows: [...PLACEHOLDER_LEADERBOARD], isLive: false };
  }

  try {
    // Fetch every user document (no cutoff, includes 0 XP users)
    const snap = await getDocs(collection(db, 'users'));
    if (snap.empty) {
      return { rows: [...PLACEHOLDER_LEADERBOARD], isLive: false };
    }

    const adminEmailLower = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();

    const rows = snap.docs
      .filter((d) => {
        const data = d.data() || {};
        if (data.banned === true || data.isBanned === true) return false;
        if (data.isAdmin === true || data.role === 'admin') return false;
        const emailLower = (data.email || '').trim().toLowerCase();
        if (adminEmailLower && emailLower && emailLower === adminEmailLower) return false;
        return true;
      })
      .map((d) => {
        const data = d.data();
        const totalXp = Number(data.xp) || 0;
        const completedLevels = Array.isArray(data.completedLevels)
          ? data.completedLevels
          : [];
        const featuredBadges = Array.isArray(data.featuredBadges)
          ? data.featuredBadges
          : [];
        const unlockedBadges = Array.isArray(data.unlockedBadges)
          ? data.unlockedBadges
          : [];
        const stagesCleared = completedLevels.length;
        const playerName = data.displayName || data.email?.split('@')[0] || 'Player';
        return {
          id: d.id,
          playerName,
          photoURL: data.photoURL || '',
          stagesCleared,
          totalXp,
          level: Math.floor(totalXp / 200) + 1,
          displayBadges: getDisplayBadges({
            completedLevels,
            xp: totalXp,
            featuredBadges,
            unlockedBadges,
          }),
        };
      });

    rows.sort((a, b) => {
      if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
      if (b.stagesCleared !== a.stagesCleared) return b.stagesCleared - a.stagesCleared;
      return a.playerName.localeCompare(b.playerName, undefined, { sensitivity: 'base' });
    });

    return { rows, isLive: true };
  } catch {
    return { rows: [...PLACEHOLDER_LEADERBOARD], isLive: false };
  }
}
