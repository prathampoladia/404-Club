import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Flame,
  Lock,
  Pin,
  Plus,
  Save,
  Sparkles,
  Upload,
  User,
  X,
  Zap,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { computeLevel, useAuth } from '../context/AuthContext';
import {
  BADGE_ICON_MAP,
  evaluateBadges,
  getDisplayBadges,
} from '../data/badges';
import { db, isFirebaseConfigured } from '../services/firebase';
import { fetchUserSubmissions } from '../services/firestoreService';
import { PLACEHOLDER_LEADERBOARD } from '../services/leaderboardService';

// 6 crisp retro arcade pixel SVG avatars (data URLs)
const PIXEL_AVATARS = [
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="4" y="3" width="8" height="8" fill="#39FF14"/><rect x="5" y="5" width="2" height="2" fill="#080B08"/><rect x="9" y="5" width="2" height="2" fill="#080B08"/><rect x="6" y="8" width="4" height="1" fill="#080B08"/><rect x="3" y="12" width="10" height="4" fill="#A855F7"/></svg>`
    ),
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="3" y="4" width="10" height="7" fill="#A855F7"/><rect x="5" y="6" width="2" height="2" fill="#39FF14"/><rect x="9" y="6" width="2" height="2" fill="#39FF14"/><rect x="4" y="2" width="2" height="2" fill="#39FF14"/><rect x="10" y="2" width="2" height="2" fill="#39FF14"/><rect x="4" y="12" width="8" height="4" fill="#39FF14"/></svg>`
    ),
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="4" y="3" width="8" height="8" fill="#D9FFD0"/><rect x="4" y="2" width="8" height="2" fill="#A855F7"/><rect x="5" y="6" width="2" height="2" fill="#080B08"/><rect x="9" y="6" width="2" height="2" fill="#080B08"/><rect x="3" y="12" width="10" height="4" fill="#39FF14"/></svg>`
    ),
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="3" y="4" width="10" height="8" fill="#39FF14"/><rect x="3" y="4" width="10" height="2" fill="#A855F7"/><rect x="5" y="7" width="6" height="2" fill="#080B08"/><rect x="6" y="7" width="1" height="2" fill="#D9FFD0"/><rect x="9" y="7" width="1" height="2" fill="#D9FFD0"/><rect x="4" y="13" width="8" height="3" fill="#A855F7"/></svg>`
    ),
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="4" y="3" width="8" height="9" fill="#A855F7"/><rect x="5" y="5" width="6" height="3" fill="#080B08"/><rect x="6" y="6" width="1" height="1" fill="#39FF14"/><rect x="9" y="6" width="1" height="1" fill="#39FF14"/><rect x="6" y="10" width="4" height="1" fill="#D9FFD0"/><rect x="3" y="13" width="10" height="3" fill="#39FF14"/></svg>`
    ),
  'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#080B08"/><rect x="5" y="2" width="6" height="2" fill="#39FF14"/><rect x="3" y="4" width="10" height="7" fill="#D9FFD0"/><rect x="5" y="6" width="2" height="2" fill="#A855F7"/><rect x="9" y="6" width="2" height="2" fill="#A855F7"/><rect x="6" y="9" width="4" height="1" fill="#080B08"/><rect x="4" y="12" width="8" height="4" fill="#A855F7"/></svg>`
    ),
];

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.readAsDataURL(file);
  });
}

export default function ProfilePage() {
  const { uid } = useParams();
  const { user, userDoc, updateUserProfile, updateFeaturedBadges } = useAuth();
  const [pinBusy, setPinBusy] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [expandedSubId, setExpandedSubId] = useState(null);

  const targetUid = uid || user?.uid || null;
  const isOwnProfile = Boolean(user && targetUid === user.uid);

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Edit form states (own profile only)
  const [editName, setEditName] = useState('');
  const [editPhoto, setEditPhoto] = useState('');
  const [editHobbies, setEditHobbies] = useState([]);
  const [hobbyInput, setHobbyInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [saveErr, setSaveErr] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setSaveMsg('');
      setSaveErr('');

      if (!targetUid) {
        setProfileData(null);
        setLoading(false);
        return;
      }

      // If viewing own profile and userDoc is already synced
      if (isOwnProfile && userDoc) {
        setProfileData(userDoc);
        setEditName(userDoc.displayName || '');
        setEditPhoto(userDoc.photoURL || '');
        setEditHobbies(Array.isArray(userDoc.hobbies) ? userDoc.hobbies : []);
        setLoading(false);
        return;
      }

      // Check placeholder demo rows
      const demo = PLACEHOLDER_LEADERBOARD.find((p) => p.id === targetUid);
      if (demo) {
        setProfileData({
          displayName: demo.playerName,
          photoURL: demo.photoURL || '',
          xp: demo.totalXp,
          completedLevels: Array.from({ length: demo.stagesCleared }, (_, i) => `demo-${i}`),
          hobbies: ['C', 'Networking', 'Arcade'],
        });
        setLoading(false);
        return;
      }

      if (!isFirebaseConfigured || !db) {
        setProfileData(null);
        setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'users', targetUid));
        if (!active) return;
        if (snap.exists()) {
          const data = snap.data();
          setProfileData(data);
          if (isOwnProfile) {
            setEditName(data.displayName || '');
            setEditPhoto(data.photoURL || '');
            setEditHobbies(Array.isArray(data.hobbies) ? data.hobbies : []);
          }
        } else {
          setProfileData(null);
        }
      } catch {
        if (active) setProfileData(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [targetUid, isOwnProfile, userDoc]);

  useEffect(() => {
    let active = true;
    if (!isOwnProfile || !user?.uid) {
      setSubmissions([]);
      return;
    }
    fetchUserSubmissions(user.uid).then((list) => {
      if (active) setSubmissions(list);
    });
    return () => {
      active = false;
    };
  }, [isOwnProfile, user?.uid]);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-8 font-pixel text-xs text-[#39FF14]">
          LOADING PLAYER PROFILE...
        </div>
      </main>
    );
  }

  if (!targetUid) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow-lg border-2 border-[#A855F7] bg-[#0F150F] p-8">
          <h1 className="font-pixel text-lg text-[#A855F7]">PLAYER NOT SIGNED IN</h1>
          <p className="mt-3 text-sm text-[#D9FFD0]/80">
            Use the LOGIN or SIGN UP button in the top bar to create and customize your arcade
            profile.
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

  if (!profileData) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow-lg border-2 border-[#A855F7] bg-[#0F150F] p-8">
          <h1 className="font-pixel text-lg text-[#A855F7]">404 // PLAYER NOT FOUND</h1>
          <p className="mt-3 text-sm text-[#D9FFD0]/80">
            No player record exists for this profile ID.
          </p>
          <Link
            to="/leaderboard"
            className="arcade-btn mt-6 inline-flex items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO HIGH SCORES
          </Link>
        </div>
      </main>
    );
  }

  const totalXp = Number(profileData.xp) || 0;
  const level = computeLevel(totalXp);
  const xpIntoLevel = totalXp % 200;
  const xpPct = Math.round((xpIntoLevel / 200) * 100);
  const stagesCleared = Array.isArray(profileData.completedLevels)
    ? profileData.completedLevels.length
    : 0;
  const completedList = Array.isArray(profileData.completedLevels)
    ? profileData.completedLevels
    : [];
  const persistedUnlocked = Array.isArray(profileData.unlockedBadges)
    ? profileData.unlockedBadges
    : [];
  const hobbies = Array.isArray(profileData.hobbies) ? profileData.hobbies : [];
  const evaluatedBadges = evaluateBadges({
    completedLevels: completedList,
    xp: totalXp,
    unlockedBadges: persistedUnlocked,
  });
  const savedFeatured = Array.isArray(profileData.featuredBadges)
    ? profileData.featuredBadges
    : [];
  const displayBadgesInfo = getDisplayBadges({
    completedLevels: completedList,
    xp: totalXp,
    featuredBadges: savedFeatured,
    unlockedBadges: persistedUnlocked,
  });
  const activePinnedIds =
    savedFeatured.length > 0
      ? savedFeatured
      : displayBadgesInfo.shown.map((b) => b.id);

  const handleTogglePinBadge = async (badgeId) => {
    if (!isOwnProfile || pinBusy) return;
    setPinBusy(true);
    setSaveErr('');
    try {
      const current = Array.isArray(profileData.featuredBadges)
        ? profileData.featuredBadges
        : [];
      let next;
      if (current.includes(badgeId)) {
        next = current.filter((id) => id !== badgeId);
      } else {
        if (current.length >= 3) {
          next = [...current.slice(1), badgeId];
        } else {
          next = [...current, badgeId];
        }
      }
      await updateFeaturedBadges(next);
      setProfileData((prev) => ({ ...(prev || {}), featuredBadges: next }));
    } catch (err) {
      setSaveErr(err?.message || 'Failed to update pinned badges.');
    } finally {
      setPinBusy(false);
    }
  };

  const handleAddHobby = () => {
    const parts = hobbyInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const next = Array.from(new Set([...editHobbies, ...parts]));
    setEditHobbies(next);
    setHobbyInput('');
  };

  const handleRemoveHobby = (tag) => {
    setEditHobbies((prev) => prev.filter((h) => h !== tag));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setEditPhoto(dataUrl);
      setSaveErr('');
    } catch (err) {
      setSaveErr(err?.message || 'Failed to process image.');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveMsg('');
    setSaveErr('');

    const trimmedName = editName.trim();
    if (!trimmedName) {
      setSaveErr('Display Name cannot be empty.');
      return;
    }

    setSaving(true);

    try {
      // Include any pending hobby text typed without clicking +
      const pendingParts = hobbyInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const mergedHobbies = Array.from(new Set([...editHobbies, ...pendingParts]));

      await updateUserProfile({
        displayName: trimmedName,
        photoURL: editPhoto,
        hobbies: mergedHobbies,
      });
      setEditName(trimmedName);
      setEditHobbies(mergedHobbies);
      setHobbyInput('');
      setSaveMsg('Profile saved! Updated on Leaderboard & Navbar.');
    } catch (err) {
      setSaveErr(err?.message || 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full border-2 border-[#233323] bg-[#080B08] px-3 py-2 text-sm text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none';

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/leaderboard"
          className="inline-flex items-center gap-2 border-2 border-[#233323] bg-[#0F150F] px-3 py-1.5 text-xs text-[#D9FFD0] shadow-[2px_2px_0px_#000000] hover:border-[#39FF14] hover:text-[#39FF14]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          HIGH SCORES
        </Link>
        <span className="font-pixel text-[9px] text-[#A855F7]">
          {isOwnProfile ? 'YOUR PLAYER CARD' : 'PUBLIC PLAYER CARD'}
        </span>
      </div>

      {/* Public Profile Card */}
      <section className="pixel-shadow-lg border-2 border-[#39FF14]/60 bg-[#0F150F] p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {profileData.photoURL ? (
              <img
                src={profileData.photoURL}
                alt={profileData.displayName}
                className="h-20 w-20 shrink-0 border-2 border-[#39FF14] bg-[#080B08] object-cover shadow-[4px_4px_0px_#000000]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center border-2 border-[#39FF14] bg-[#080B08] text-[#39FF14] shadow-[4px_4px_0px_#000000]">
                <User className="h-10 w-10" />
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block border border-[#A855F7] bg-[#A855F7]/20 px-2.5 py-0.5 font-pixel text-[10px] text-[#C084FC]">
                  LVL {level}
                </span>
                <span className="inline-flex items-center gap-1 border border-[#F5B800]/65 bg-[#F5B800]/15 px-2.5 py-0.5 font-pixel text-[10px] text-[#F5B800]">
                  <Flame className="h-3 w-3 text-[#F5B800]" />
                  STREAK: {Number(profileData.currentStreak ?? profileData.streak) || 0}D
                </span>
              </div>
              <h1 className="mt-2 font-pixel text-xl sm:text-2xl text-[#D9FFD0]">
                {profileData.displayName || 'Player'}
              </h1>
              <p className="mt-1 text-xs text-[#D9FFD0]/60">
                STAGES CLEARED: <span className="text-[#39FF14]">{stagesCleared}</span>
                {Number(profileData.longestStreak) > 0 && (
                  <span className="ml-3 text-[#D9FFD0]/50">
                    BEST STREAK: {profileData.longestStreak}D
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="pixel-shadow border-2 border-[#233323] bg-[#080B08] px-5 py-3 text-left sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end">
              <Zap className="h-4 w-4 text-[#39FF14]" />
              <span className="font-pixel text-sm text-[#39FF14]">{totalXp} XP</span>
            </div>
            <div className="mt-1 text-[11px] text-[#D9FFD0]/60">
              {200 - xpIntoLevel} XP to LVL {level + 1}
            </div>
          </div>
        </div>

        {/* Retro XP Progress Bar */}
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-pixel text-[9px] text-[#D9FFD0]/65">LEVEL PROGRESS</span>
            <span className="font-pixel text-[9px] text-[#39FF14]">{xpIntoLevel} / 200 XP</span>
          </div>
          <div className="h-4 w-full border-2 border-[#233323] bg-[#080B08] p-0.5">
            <div
              className="h-full bg-[#39FF14] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>

        {/* Hobbies / Interests Tags */}
        <div className="mt-6 border-t-2 border-[#1C281C] pt-5">
          <div className="mb-2.5 flex items-center gap-2 font-pixel text-[10px] text-[#A855F7]">
            <Sparkles className="h-3.5 w-3.5" />
            HOBBIES &amp; INTERESTS
          </div>
          {hobbies.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {hobbies.map((tag, idx) => (
                <span
                  key={tag}
                  className={`border px-2.5 py-1 font-pixel text-[9px] ${
                    idx % 2 === 0
                      ? 'border-[#39FF14]/60 bg-[#39FF14]/15 text-[#39FF14]'
                      : 'border-[#A855F7]/60 bg-[#A855F7]/15 text-[#C084FC]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#D9FFD0]/50">No hobbies listed yet.</p>
          )}
        </div>
      </section>

      {/* BADGES & ACHIEVEMENTS Grid */}
      <section className="pixel-shadow-lg mt-8 border-2 border-[#233323] bg-[#0F150F] p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-pixel text-sm text-[#D9FFD0]">
              <Award className="h-4 w-4 text-[#F5B800]" />
              BADGES &amp; ACHIEVEMENTS
            </div>
            <p className="mt-1 text-xs text-[#D9FFD0]/65">
              {displayBadgesInfo.totalUnlocked} / {displayBadgesInfo.totalBadges} UNLOCKED
              {isOwnProfile && ' • Pin up to 3 unlocked badges to show on the Leaderboard.'}
            </p>
          </div>
          {isOwnProfile && (
            <span className="border border-[#38BDF8]/50 bg-[#080B08] px-3 py-1 font-pixel text-[9px] text-[#38BDF8]">
              PINNED: {activePinnedIds.length} / 3
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {evaluatedBadges.map((badge) => {
            const Icon = BADGE_ICON_MAP[badge.icon] || Award;
            const isPinned = activePinnedIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                style={
                  badge.unlocked
                    ? {
                        borderColor: badge.color,
                        boxShadow: `4px 4px 0px #000000, 0 0 14px ${badge.color}33`,
                      }
                    : undefined
                }
                className={`flex flex-col justify-between border-2 p-4 transition-all ${
                  badge.unlocked
                    ? 'bg-[#0B100B]'
                    : 'border-[#1C281C] bg-[#080B08]/75 opacity-55'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center border-2 bg-[#080B08]"
                      style={{
                        borderColor: badge.unlocked ? badge.color : '#233323',
                        color: badge.unlocked ? badge.color : '#64748b',
                      }}
                    >
                      {badge.unlocked ? (
                        <Icon className="h-5 w-5" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className="border px-2 py-0.5 font-pixel text-[8px]"
                        style={{
                          borderColor: badge.unlocked ? badge.color : '#233323',
                          color: badge.unlocked ? badge.color : '#94a3b8',
                          backgroundColor: badge.unlocked ? `${badge.color}18` : 'transparent',
                        }}
                      >
                        {badge.tier}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-pixel text-xs text-[#D9FFD0]">
                    {badge.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#D9FFD0]/70">
                    {badge.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1C281C] pt-2.5">
                  <span
                    className="font-pixel text-[9px]"
                    style={{ color: badge.unlocked ? badge.color : '#94a3b8' }}
                  >
                    {badge.unlocked
                      ? 'UNLOCKED'
                      : `${badge.current} / ${badge.target}`}
                  </span>

                  {isOwnProfile && badge.unlocked && (
                    <button
                      type="button"
                      disabled={pinBusy}
                      onClick={() => handleTogglePinBadge(badge.id)}
                      className={`inline-flex cursor-pointer items-center gap-1 border px-2 py-1 font-pixel text-[8px] transition-colors ${
                        isPinned
                          ? 'border-[#39FF14] bg-[#39FF14]/20 text-[#39FF14]'
                          : 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/70 hover:border-[#A855F7]'
                      }`}
                    >
                      <Pin className="h-2.5 w-2.5" />
                      {isPinned ? 'PINNED' : 'PIN'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Private SUBMISSION HISTORY (Own Profile Only) */}
      {isOwnProfile && (
        <section className="pixel-shadow-lg mt-8 border-2 border-[#39FF14]/50 bg-[#0F150F] p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 font-pixel text-sm text-[#39FF14]">
                <Code2 className="h-4 w-4" />
                SUBMISSION HISTORY
              </div>
              <p className="mt-1 text-xs text-[#D9FFD0]/65">
                Private read-only archive of your passing fixes ({submissions.length} saved).
              </p>
            </div>
            <span className="border border-[#233323] bg-[#080B08] px-2.5 py-1 font-pixel text-[8px] text-[#A855F7]">
              PRIVATE TO YOU
            </span>
          </div>

          {submissions.length === 0 ? (
            <div className="border-2 border-[#1C281C] bg-[#080B08] p-5 text-center text-xs text-[#D9FFD0]/55">
              Solve a level to archive your passing code here for exam revision.
            </div>
          ) : (
            <div className="space-y-3">
              {submissions.map((sub) => {
                const isOpen = expandedSubId === sub.id;
                const solvedDate = sub.solvedAt?.toDate
                  ? sub.solvedAt.toDate().toLocaleDateString()
                  : 'Recent';

                return (
                  <div
                    key={sub.id}
                    className={`border-2 bg-[#080B08] transition-colors ${
                      isOpen ? 'border-[#39FF14]' : 'border-[#1C281C] hover:border-[#A855F7]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedSubId(isOpen ? null : sub.id)}
                      className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 p-4 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="border border-[#A855F7]/60 bg-[#A855F7]/15 px-2 py-0.5 font-pixel text-[8px] text-[#C084FC]">
                          {sub.category || 'STAGE'}
                        </span>
                        <span className="text-sm font-semibold text-[#D9FFD0]">
                          {sub.title || sub.levelId}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-[#D9FFD0]/55">{solvedDate}</span>
                        <span className="font-pixel text-[9px] text-[#39FF14]">
                          +{sub.xpEarned || 0} XP
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-[#39FF14]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#D9FFD0]/60" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="retro-pop-in border-t-2 border-[#1C281C] bg-[#0B100B] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-pixel text-[9px] text-[#39FF14]">
                            PASSING SOLUTION (READ-ONLY)
                          </span>
                          <Link
                            to={`/level/${sub.levelId}`}
                            className="font-pixel text-[9px] text-[#A855F7] hover:text-[#39FF14]"
                          >
                            OPEN STAGE →
                          </Link>
                        </div>
                        <pre className="max-h-72 overflow-auto border border-[#233323] bg-[#080B08] p-3.5 font-mono text-xs leading-relaxed text-[#D9FFD0]">
                          <code>{sub.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Edit Mode (Own Profile Only) */}
      {isOwnProfile && (
        <section className="pixel-shadow-lg mt-8 border-2 border-[#A855F7]/65 bg-[#0F150F] p-6 sm:p-8">
          <h2 className="font-pixel text-sm text-[#39FF14]">EDIT PROFILE</h2>
          <p className="mt-1 text-xs text-[#D9FFD0]/65">
            Customize your display name, arcade avatar, and hobbies.
          </p>

          {saveMsg && (
            <div className="retro-pop-in mt-4 flex items-center gap-2 border-2 border-[#39FF14] bg-[#0F1D0F] px-4 py-2.5 text-xs text-[#39FF14]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {saveMsg}
            </div>
          )}
          {saveErr && (
            <div className="retro-pop-in mt-4 border-2 border-[#A855F7] bg-[#A855F7]/15 px-4 py-2.5 text-xs text-[#D9FFD0]">
              {saveErr}
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs text-[#D9FFD0]/80">Display Name</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Profile Picture: Quick-Pick Pixel Avatars + URL + File Upload */}
            <div>
              <label className="mb-2 block text-xs text-[#D9FFD0]/80">
                Profile Picture (Pick Pixel Avatar, Paste URL, or Upload)
              </label>

              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                {PIXEL_AVATARS.map((avatarUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setEditPhoto(avatarUrl)}
                    className={`cursor-pointer border-2 p-0.5 transition-transform hover:-translate-y-0.5 ${
                      editPhoto === avatarUrl
                        ? 'border-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.6)]'
                        : 'border-[#233323]'
                    }`}
                  >
                    <img src={avatarUrl} alt={`Pixel Avatar ${idx + 1}`} className="h-11 w-11" />
                  </button>
                ))}

                <label className="arcade-btn inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#581C87] bg-[#181224] px-3 py-2 font-pixel text-[9px] text-[#D9FFD0] hover:border-[#A855F7]">
                  <Upload className="h-3.5 w-3.5 text-[#A855F7]" />
                  UPLOAD IMAGE
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <input
                type="text"
                placeholder="Or paste image URL (https://...)"
                value={editPhoto}
                onChange={(e) => setEditPhoto(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Hobbies Tag Editor */}
            <div>
              <label className="mb-1.5 block text-xs text-[#D9FFD0]/80">
                Hobbies / Interests (comma-separated or click +)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Gaming, C, Networking, EDM"
                  value={hobbyInput}
                  onChange={(e) => setHobbyInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddHobby();
                    }
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={handleAddHobby}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-1 border-2 border-[#581C87] bg-[#A855F7] px-3.5 py-2 font-pixel text-[10px] text-[#080B08]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  ADD
                </button>
              </div>

              {editHobbies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {editHobbies.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 border border-[#39FF14]/60 bg-[#39FF14]/15 px-2.5 py-1 font-pixel text-[9px] text-[#39FF14]"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveHobby(tag)}
                        className="cursor-pointer text-[#D9FFD0] hover:text-[#A855F7]"
                        aria-label={`Remove ${tag}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <MagneticButton disabled={saving}>
              <button
                type="submit"
                disabled={saving}
                className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-6 py-3 font-pixel text-xs text-[#080B08] hover:bg-[#5EFF42] disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {saving ? 'SAVING...' : 'SAVE PROFILE'}
              </button>
            </MagneticButton>
          </form>
        </section>
      )}
    </main>
  );
}
