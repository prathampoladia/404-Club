import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  ALL_SEED_LEVELS,
  SEED_CATEGORIES,
  SEED_LEVELS_BY_CATEGORY,
} from '../data/seed';
import { db, isFirebaseConfigured } from './firebase';

function normalizeLevel(raw, idFallback) {
  const categoryId = raw.categoryId || raw.worldId || 'c-rescue';
  const xp = Number(raw.xp ?? raw.xpReward) || 100;
  const expectedFix = raw.expectedFix || raw.expectedFixLogic || '';
  return {
    ...raw,
    id: raw.id || idFallback,
    categoryId,
    worldId: categoryId,
    worldLabel: raw.worldLabel || categoryId,
    xp,
    xpReward: xp,
    expectedFix,
    expectedFixLogic: expectedFix,
    order: Number(raw.order) || 1,
    ticketId: raw.ticketId || `INC-${String(raw.order || 1).padStart(3, '0')}`,
  };
}

export async function fetchCategories() {
  if (!isFirebaseConfigured || !db) {
    return { categories: SEED_CATEGORIES, fromFirestore: false };
  }

  try {
    const snap = await getDocs(collection(db, 'categories'));
    if (snap.empty) {
      return { categories: SEED_CATEGORIES, fromFirestore: false };
    }
    const categories = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));

    // If Firestore only has old legacy starter docs (pre-300 expansion), use the 6-category seed until re-seeded
    const hasExpandedSeed = categories.some((c) => c.id === 'c-rescue');
    if (!hasExpandedSeed) {
      return { categories: SEED_CATEGORIES, fromFirestore: false };
    }

    return { categories, fromFirestore: true };
  } catch {
    return { categories: SEED_CATEGORIES, fromFirestore: false };
  }
}

export async function fetchLevels() {
  if (!isFirebaseConfigured || !db) {
    return {
      levels: ALL_SEED_LEVELS.map((l) => normalizeLevel(l)),
      fromFirestore: false,
    };
  }

  try {
    const snap = await getDocs(collection(db, 'levels'));
    if (snap.empty) {
      return {
        levels: ALL_SEED_LEVELS.map((l) => normalizeLevel(l)),
        fromFirestore: false,
      };
    }
    const levels = snap.docs
      .map((d) => normalizeLevel(d.data(), d.id))
      .sort((a, b) => a.order - b.order);

    // If Firestore only has old legacy starter levels (pre-300 expansion), use the 300-level seed until re-seeded
    const hasExpandedLevels = levels.some((l) => l.id === 'c-01-sensor-bounds');
    if (!hasExpandedLevels) {
      return {
        levels: ALL_SEED_LEVELS.map((l) => normalizeLevel(l)),
        fromFirestore: false,
      };
    }

    return { levels, fromFirestore: true };
  } catch {
    return {
      levels: ALL_SEED_LEVELS.map((l) => normalizeLevel(l)),
      fromFirestore: false,
    };
  }
}

export async function fetchLevelById(id) {
  if (!id) return null;

  const localFallback = () => {
    const found = ALL_SEED_LEVELS.find((l) => l.id === id);
    return found ? normalizeLevel(found) : null;
  };

  if (!isFirebaseConfigured || !db) {
    return localFallback();
  }

  try {
    const snap = await getDoc(doc(db, 'levels', id));
    if (snap.exists()) {
      return normalizeLevel(snap.data(), snap.id);
    }
    return localFallback();
  } catch {
    return localFallback();
  }
}

export async function saveCategory(category) {
  if (!db) throw new Error('Firestore is not configured.');
  const id = category.id.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
  if (!id) throw new Error('Category slug/ID is required.');

  await setDoc(doc(db, 'categories', id), {
    name: category.name.trim(),
    description: category.description.trim(),
    accentColor: category.accentColor === '#A855F7' ? '#A855F7' : '#39FF14',
    order: Number(category.order) || 1,
    iconName: category.iconName || 'Cpu',
  });
  return id;
}

export async function deleteCategory(categoryId) {
  if (!db) throw new Error('Firestore is not configured.');
  await deleteDoc(doc(db, 'categories', categoryId));
}

export async function saveLevel(level) {
  if (!db) throw new Error('Firestore is not configured.');
  const id = level.id.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
  if (!id) throw new Error('Level ID is required.');

  const categoryId = level.categoryId || level.worldId;
  const xp = Number(level.xp ?? level.xpReward) || 100;
  const expectedFix = (level.expectedFix || level.expectedFixLogic || '').trim();

  await setDoc(doc(db, 'levels', id), {
    id,
    title: level.title.trim(),
    categoryId,
    worldId: categoryId,
    worldLabel: level.worldLabel || categoryId,
    difficulty: level.difficulty || 'Easy',
    xp,
    xpReward: xp,
    language: level.language || 'c',
    brief: level.brief.trim(),
    starterCode: level.starterCode,
    expectedFix,
    expectedFixLogic: expectedFix,
    hint: level.hint.trim(),
    order: Number(level.order) || 1,
    ticketId: level.ticketId?.trim() || `INC-${Math.floor(1000 + Math.random() * 9000)}`,
  });
  return id;
}

export async function deleteLevel(levelId) {
  if (!db) throw new Error('Firestore is not configured.');
  await deleteDoc(doc(db, 'levels', levelId));
}

/**
 * Seeds a single category doc + its 50 level docs in a Firestore writeBatch.
 */
export async function seedCategoryBatch(categoryId) {
  if (!db) throw new Error('Firestore is not configured.');
  const cat = SEED_CATEGORIES.find((c) => c.id === categoryId);
  const catLevels = SEED_LEVELS_BY_CATEGORY[categoryId] || [];
  if (!cat) throw new Error(`Unknown category: ${categoryId}`);

  const batch = writeBatch(db);
  batch.set(doc(db, 'categories', cat.id), {
    name: cat.name,
    description: cat.description,
    accentColor: cat.accentColor,
    order: cat.order,
    iconName: cat.iconName,
  });

  catLevels.forEach((lvl) => {
    const normalized = normalizeLevel(lvl);
    batch.set(doc(db, 'levels', normalized.id), {
      ...normalized,
      worldLabel: cat.name,
    });
  });

  await batch.commit();
  return catLevels.length;
}

/**
 * Seeds all 6 categories (300 levels) using one writeBatch per category of 50 docs,
 * reporting progress via onProgress(message).
 */
export async function seedAllCategoriesAndLevels(onProgress) {
  if (!db) throw new Error('Firestore is not configured.');

  // Clean up any legacy 4-world starter docs so only the 6 expanded categories remain
  const legacyCatIds = ['world-1-c', 'world-2-java', 'world-3-scripting', 'world-4-networks'];
  const legacyLevelIds = ['c-1', 'java-1', 'scripting-1', 'networks-1'];
  const cleanupBatch = writeBatch(db);
  legacyCatIds.forEach((id) => cleanupBatch.delete(doc(db, 'categories', id)));
  legacyLevelIds.forEach((id) => cleanupBatch.delete(doc(db, 'levels', id)));
  await cleanupBatch.commit().catch(() => {});

  let totalSeeded = 0;
  for (let i = 0; i < SEED_CATEGORIES.length; i++) {
    const cat = SEED_CATEGORIES[i];
    if (onProgress) {
      onProgress(`Seeding ${cat.name}... (0/50)`);
    }
    const count = await seedCategoryBatch(cat.id);
    totalSeeded += count;
    if (onProgress) {
      onProgress(`Seeding ${cat.name}... ${count}/${count} (${totalSeeded}/300 total)`);
    }
  }
  return { categoriesCount: SEED_CATEGORIES.length, levelsCount: totalSeeded };
}

export async function seedStarterData(onProgress) {
  return seedAllCategoriesAndLevels(onProgress);
}

export async function fetchAllUsers() {
  if (!db) throw new Error('Firestore is not configured.');
  const snap = await getDocs(collection(db, 'users'));
  const users = snap.docs.map((d) => {
    const data = d.data();
    const xp = Number(data.xp) || 0;
    return {
      id: d.id,
      displayName: data.displayName || data.email?.split('@')[0] || 'Player',
      email: data.email || '',
      photoURL: data.photoURL || '',
      xp,
      level: Math.floor(xp / 200) + 1,
      completedLevels: Array.isArray(data.completedLevels) ? data.completedLevels : [],
      banned: Boolean(data.banned),
    };
  });

  users.sort((a, b) => b.xp - a.xp);
  return users;
}

export async function banUser(targetUser) {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, 'users', targetUser.id), { banned: true });
  const emailLower = (targetUser.email || '').trim().toLowerCase();
  if (emailLower) {
    await setDoc(doc(db, 'bannedUsers', emailLower), {
      email: emailLower,
      uid: targetUser.id,
      bannedAt: serverTimestamp(),
    });
  }
}

export async function unbanUser(targetUser) {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, 'users', targetUser.id), { banned: false });
  const emailLower = (targetUser.email || '').trim().toLowerCase();
  if (emailLower) {
    await deleteDoc(doc(db, 'bannedUsers', emailLower)).catch(() => {});
  }
}

export async function deleteUserRecord(targetUser) {
  if (!db) throw new Error('Firestore is not configured.');
  await deleteDoc(doc(db, 'users', targetUser.id));
  const emailLower = (targetUser.email || '').trim().toLowerCase();
  if (emailLower) {
    await deleteDoc(doc(db, 'bannedUsers', emailLower)).catch(() => {});
  }
}

export async function fetchUserSubmissions(uid) {
  if (!db || !uid) return [];
  try {
    const snap = await getDocs(collection(db, 'users', uid, 'submissions'));
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    list.sort((a, b) => {
      const ta = a.solvedAt?.toMillis ? a.solvedAt.toMillis() : 0;
      const tb = b.solvedAt?.toMillis ? b.solvedAt.toMillis() : 0;
      return tb - ta;
    });
    return list;
  } catch {
    return [];
  }
}

export async function fetchUserSubmissionForLevel(uid, levelId) {
  if (!db || !uid || !levelId) return null;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'submissions', levelId));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch {
    return null;
  }
}
