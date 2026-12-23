import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  arrayUnion,
  doc,
  getDoc,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../services/firebase';
import { evaluateBadges } from '../data/badges';
import { sendWelcomeEmail } from '../services/emailService';
import { getProgress, markLevelComplete, resetProgress } from '../services/progressService';

const AuthContext = createContext(null);

export function computeLevel(xp = 0) {
  return Math.floor((Number(xp) || 0) / 200) + 1;
}

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateStr() {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  return getLocalDateStr(dt);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userDoc, setUserDoc] = useState(null);
  const [isBanned, setIsBanned] = useState(false);
  const [guestProgress, setGuestProgress] = useState(() => getProgress());
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const inFlightEnsureRef = useRef(new Map());
  const pendingDisplayNameRef = useRef(new Map());

  const checkEmailBanned = async (email) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!db || !cleanEmail) return false;
    try {
      const banSnap = await getDoc(doc(db, 'bannedUsers', cleanEmail));
      return banSnap.exists();
    } catch {
      return false;
    }
  };

  const ensureUserDocument = async (firebaseUser, fallbackDisplayName) => {
    if (!db || !firebaseUser) return { banned: false };

    if (fallbackDisplayName) {
      pendingDisplayNameRef.current.set(firebaseUser.uid, fallbackDisplayName);
    }

    if (inFlightEnsureRef.current.has(firebaseUser.uid)) {
      return inFlightEnsureRef.current.get(firebaseUser.uid);
    }

    const run = (async () => {
      const emailBanned = await checkEmailBanned(firebaseUser.email);
      if (emailBanned) {
        setIsBanned(true);
        return { banned: true };
      }

      const userRef = doc(db, 'users', firebaseUser.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        const resolvedName =
          fallbackDisplayName ||
          pendingDisplayNameRef.current.get(firebaseUser.uid) ||
          firebaseUser.displayName ||
          firebaseUser.email?.split('@')[0] ||
          'Player';

        await setDoc(userRef, {
          displayName: resolvedName,
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || '',
          hobbies: [],
          xp: 0,
          level: 1,
          streak: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastClearedDate: '',
          completedLevels: [],
          unlockedBadges: [],
          featuredBadges: [],
          banned: false,
          welcomeEmailSent: true,
          createdAt: serverTimestamp(),
        });

        try {
          await sendWelcomeEmail({
            email: firebaseUser.email || '',
            displayName: resolvedName,
          });
        } catch (emailErr) {
          console.warn('Welcome email failed (non-blocking):', emailErr);
        }

        return { banned: false };
      }

      if (snap.data()?.banned) {
        setIsBanned(true);
        return { banned: true };
      }

      return { banned: false };
    })().finally(() => {
      inFlightEnsureRef.current.delete(firebaseUser.uid);
      pendingDisplayNameRef.current.delete(firebaseUser.uid);
    });

    inFlightEnsureRef.current.set(firebaseUser.uid, run);
    return run;
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setLoading(false);
      return;
    }

    let unsubSnapshot = null;

    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubSnapshot) {
        unsubSnapshot();
        unsubSnapshot = null;
      }

      setUser(firebaseUser);

      if (!firebaseUser) {
        setUserDoc(null);
        setIsBanned(false);
        setLoading(false);
        return;
      }

      try {
        const { banned } = await ensureUserDocument(firebaseUser);
        if (banned) {
          setIsBanned(true);
          setUserDoc(null);
          setLoading(false);
          return;
        }

        setIsBanned(false);
        const userRef = doc(db, 'users', firebaseUser.uid);

        unsubSnapshot = onSnapshot(
          userRef,
          async (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();
              setUserDoc(data);
              if (data.banned) {
                setIsBanned(true);
              } else {
                const emailBanned = await checkEmailBanned(firebaseUser.email);
                setIsBanned(emailBanned);
              }
            } else {
              // User document was deleted by admin — wipe cached progress
              setUserDoc(null);
              setGuestProgress(resetProgress());
              const emailBanned = await checkEmailBanned(firebaseUser.email);
              setIsBanned(emailBanned);
            }
            setLoading(false);
          },
          () => {
            setLoading(false);
          }
        );
      } catch {
        setLoading(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubSnapshot) unsubSnapshot();
    };
  }, []);

  const signInWithGoogle = async () => {
    if (!auth || !googleProvider) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.');
    }
    const cred = await signInWithPopup(auth, googleProvider);
    await ensureUserDocument(cred.user);
    return cred.user;
  };

  const signInWithEmail = async (email, password) => {
    if (!auth) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.');
    }
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await ensureUserDocument(cred.user);
    return cred.user;
  };

  const signUpWithEmail = async (displayName, email, password) => {
    if (!auth) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.');
    }
    const cleanName = displayName.trim() || email.split('@')[0] || 'Player';
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: cleanName });
    await ensureUserDocument(cred.user, cleanName);
    return cred.user;
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
    setUserDoc(null);
    setIsBanned(false);
  };

  const updateUserProfile = async ({ displayName, photoURL, hobbies }) => {
    if (isBanned) {
      throw new Error('Account is banned.');
    }
    const currentUser = auth?.currentUser || user;
    if (!currentUser || !db) {
      throw new Error('You must be signed in to update your profile.');
    }

    const cleanName = (displayName || '').trim();
    if (!cleanName) {
      throw new Error('Display Name cannot be empty.');
    }

    const cleanHobbies = Array.isArray(hobbies)
      ? hobbies.map((h) => h.trim()).filter(Boolean)
      : [];

    const userRef = doc(db, 'users', currentUser.uid);
    await updateDoc(userRef, {
      displayName: cleanName,
      photoURL: photoURL || '',
      hobbies: cleanHobbies,
    });

    await updateProfile(currentUser, {
      displayName: cleanName,
      ...(photoURL && !photoURL.startsWith('data:') ? { photoURL } : {}),
    });

    setUserDoc((prev) => ({
      ...(prev || {}),
      displayName: cleanName,
      photoURL: photoURL || '',
      hobbies: cleanHobbies,
    }));
    setUser({ ...currentUser, displayName: cleanName });
  };

  const updateFeaturedBadges = async (badgeIds) => {
    if (isBanned) throw new Error('Account is banned.');
    const currentUser = auth?.currentUser || user;
    if (!currentUser || !db) {
      throw new Error('You must be signed in to pin badges.');
    }

    const clean = Array.from(new Set(Array.isArray(badgeIds) ? badgeIds : [])).slice(0, 3);
    await updateDoc(doc(db, 'users', currentUser.uid), {
      featuredBadges: clean,
    });
    setUserDoc((prev) => ({ ...(prev || {}), featuredBadges: clean }));
  };

  const recordLevelCompletion = async (levelId, xpReward = 100, submissionMeta = null) => {
    if (isBanned) {
      return { newlyCleared: false, newlyUnlockedBadges: [] };
    }

    if (user && db) {
      const currentCompleted = Array.isArray(userDoc?.completedLevels)
        ? userDoc.completedLevels
        : [];
      const isNewClear = !currentCompleted.includes(levelId);

      // Save private winning code submission under users/{uid}/submissions/{levelId}
      if (submissionMeta && typeof submissionMeta.code === 'string') {
        try {
          await setDoc(doc(db, 'users', user.uid, 'submissions', levelId), {
            levelId,
            title: submissionMeta.title || levelId,
            category: submissionMeta.category || '',
            code: submissionMeta.code,
            xpEarned: isNewClear ? xpReward : Number(submissionMeta.xpEarned) || xpReward,
            solvedAt: serverTimestamp(),
          });
        } catch (subErr) {
          console.warn('Could not save submission history:', subErr);
        }
      }

      // Compute Daily Streak update (local YYYY-MM-DD)
      const today = getLocalDateStr();
      const yesterday = getYesterdayDateStr();
      const prevStreak = Number(userDoc?.currentStreak ?? userDoc?.streak) || 0;
      const prevLongest = Number(userDoc?.longestStreak) || prevStreak;
      const lastDate = userDoc?.lastClearedDate || '';

      let nextStreak = prevStreak;
      let nextLastDate = lastDate;
      if (lastDate !== today) {
        nextStreak = lastDate === yesterday ? prevStreak + 1 : 1;
        nextLastDate = today;
      }
      const nextLongest = Math.max(prevLongest, nextStreak);

      const userRef = doc(db, 'users', user.uid);

      if (!isNewClear) {
        if (lastDate !== today) {
          await updateDoc(userRef, {
            currentStreak: nextStreak,
            streak: nextStreak,
            longestStreak: nextLongest,
            lastClearedDate: nextLastDate,
          });
        }
        return { newlyCleared: false, newlyUnlockedBadges: [] };
      }

      const currentXp = Number(userDoc?.xp) || 0;
      const nextXp = currentXp + xpReward;
      const nextCompleted = [...currentCompleted, levelId];

      const prevPersisted = Array.isArray(userDoc?.unlockedBadges)
        ? userDoc.unlockedBadges
        : [];
      const prevEvaluated = evaluateBadges({
        completedLevels: currentCompleted,
        xp: currentXp,
        unlockedBadges: prevPersisted,
      });
      const prevUnlockedIds = new Set(
        prevPersisted.length > 0
          ? prevPersisted
          : prevEvaluated.filter((b) => b.unlocked).map((b) => b.id)
      );

      const nextEvaluated = evaluateBadges({
        completedLevels: nextCompleted,
        xp: nextXp,
        unlockedBadges: prevPersisted,
      });
      const nextUnlocked = nextEvaluated.filter((b) => b.unlocked);
      const newlyUnlockedBadges = nextUnlocked.filter((b) => !prevUnlockedIds.has(b.id));
      const allUnlockedIds = nextUnlocked.map((b) => b.id);

      await updateDoc(userRef, {
        completedLevels: arrayUnion(levelId),
        xp: increment(xpReward),
        level: computeLevel(nextXp),
        currentStreak: nextStreak,
        streak: nextStreak,
        longestStreak: nextLongest,
        lastClearedDate: nextLastDate,
        ...(allUnlockedIds.length > 0
          ? { unlockedBadges: arrayUnion(...allUnlockedIds) }
          : {}),
      });
      return { newlyCleared: true, newlyUnlockedBadges };
    }

    const prevCompleted = guestProgress.completedLevels || [];
    const prevXp = Number(guestProgress.xp) || 0;
    const prevUnlockedIds = new Set(
      evaluateBadges({ completedLevels: prevCompleted, xp: prevXp })
        .filter((b) => b.unlocked)
        .map((b) => b.id)
    );

    const result = markLevelComplete(levelId, xpReward);
    setGuestProgress(result.progress);

    const newlyUnlockedBadges = result.newlyCleared
      ? evaluateBadges({
          completedLevels: result.progress.completedLevels,
          xp: result.progress.xp,
        }).filter((b) => b.unlocked && !prevUnlockedIds.has(b.id))
      : [];

    return { newlyCleared: result.newlyCleared, newlyUnlockedBadges };
  };

  const progress =
    user && userDoc
      ? {
          xp: Number(userDoc.xp) || 0,
          streak: Number(userDoc.currentStreak ?? userDoc.streak) || 0,
          longestStreak: Number(userDoc.longestStreak) || 0,
          completedLevels: Array.isArray(userDoc.completedLevels)
            ? userDoc.completedLevels
            : [],
        }
      : user && !userDoc
        ? { xp: 0, streak: 0, longestStreak: 0, completedLevels: [] }
        : guestProgress;

  const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin = Boolean(
    !isBanned && user?.email && adminEmail && user.email.toLowerCase() === adminEmail
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        userDoc,
        isBanned,
        progress,
        loading,
        isAdmin,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        logout,
        updateUserProfile,
        updateFeaturedBadges,
        recordLevelCompletion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
