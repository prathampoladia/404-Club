const STORAGE_KEY = '404_club_progress_v1';

const DEFAULT_PROGRESS = {
  xp: 0,
  streak: 1,
  completedLevels: [],
};

/**
 * Reads player progress from localStorage.
 * Swap this implementation with Firebase Auth + Firestore reads later.
 */
export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streak: Number.isFinite(parsed.streak) ? parsed.streak : 1,
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

/**
 * Marks a level complete and awards XP once per level.
 * Swap this with a Firestore transaction/updateDoc call later.
 */
export function markLevelComplete(levelId, xpReward = 100) {
  const current = getProgress();
  if (current.completedLevels.includes(levelId)) {
    return { progress: current, newlyCleared: false };
  }

  const updated = {
    xp: current.xp + xpReward,
    streak: current.streak,
    completedLevels: [...current.completedLevels, levelId],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return { progress: updated, newlyCleared: true };
}

/**
 * Resets local progress (useful for testing or demo resets).
 */
export function resetProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESS));
  return { ...DEFAULT_PROGRESS };
}
