import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  Database,
  Edit3,
  FolderKanban,
  Layers,
  Lock,
  LogIn,
  LogOut,
  PlusCircle,
  Search,
  ShieldAlert,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { useAuth } from '../context/AuthContext';
import {
  banUser,
  deleteCategory,
  deleteLevel,
  deleteUserRecord,
  fetchAllUsers,
  fetchCategories,
  fetchLevels,
  saveCategory,
  saveLevel,
  seedAllCategoriesAndLevels,
  seedCategoryBatch,
  unbanUser,
} from '../services/firestoreService';

const EMPTY_CATEGORY = {
  id: '',
  name: '',
  description: '',
  accentColor: '#39FF14',
  order: 1,
  iconName: 'Cpu',
};

const EMPTY_LEVEL = {
  id: '',
  categoryId: '',
  title: '',
  ticketId: 'INC-1001',
  difficulty: 'Easy',
  xp: 100,
  language: 'c',
  order: 1,
  brief: '',
  starterCode: '',
  expectedFix: '',
  hint: '',
};

const SEED_BUTTONS = [
  { id: 'c-rescue', label: 'Seed C (50)' },
  { id: 'java-rescue', label: 'Seed Java (50)' },
  { id: 'scripting-rescue', label: 'Seed Scripting (50)' },
  { id: 'networks-rescue', label: 'Seed Networks (50)' },
  { id: 'dsa-rescue', label: 'Seed DSA (50)' },
  { id: 'dbms-rescue', label: 'Seed DBMS & SQL (50)' },
];

export default function AdminPage() {
  const { user, isAdmin, loading, signInWithEmail, signInWithGoogle, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('categories');
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [confirmAction, setConfirmAction] = useState(null); // { type: 'ban' | 'unban' | 'delete', target: userObj }
  const [statusMsg, setStatusMsg] = useState('');
  const [seedProgress, setSeedProgress] = useState('');
  const [levelFilterCat, setLevelFilterCat] = useState('ALL');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [catForm, setCatForm] = useState(EMPTY_CATEGORY);
  const [lvlForm, setLvlForm] = useState(EMPTY_LEVEL);

  const reloadAll = async () => {
    const [catRes, lvlRes, allUsers] = await Promise.all([
      fetchCategories(),
      fetchLevels(),
      fetchAllUsers().catch(() => []),
    ]);
    setCategories(catRes.categories);
    setLevels(lvlRes.levels);
    setUsersList(allUsers);
    if (!lvlForm.categoryId && catRes.categories.length > 0) {
      setLvlForm((prev) => ({ ...prev, categoryId: catRes.categories[0].id }));
    }
  };

  useEffect(() => {
    if (isAdmin) {
      reloadAll();
    }
  }, [isAdmin]);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-8 font-pixel text-xs text-[#39FF14]">
          VERIFYING CLEARANCE...
        </div>
      </main>
    );
  }

  if (!user) {
    const handleAdminEmailLogin = async (e) => {
      e.preventDefault();
      setLoginBusy(true);
      setLoginError('');
      try {
        await signInWithEmail(loginEmail, loginPassword);
      } catch (err) {
        setLoginError(err?.message || 'Admin login failed.');
      } finally {
        setLoginBusy(false);
      }
    };

    const handleAdminGoogleLogin = async () => {
      setLoginBusy(true);
      setLoginError('');
      try {
        await signInWithGoogle();
      } catch (err) {
        setLoginError(err?.message || 'Google login failed.');
      } finally {
        setLoginBusy(false);
      }
    };

    return (
      <main className="mx-auto max-w-md px-4 py-14">
        <div className="pixel-shadow-lg border-2 border-[#39FF14] bg-[#0F150F] p-6 sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-[#39FF14] bg-[#080B08] text-[#39FF14]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <span className="font-pixel text-[9px] text-[#A855F7]">RESTRICTED</span>
              <h1 className="font-pixel text-sm text-[#D9FFD0]">
                ADMIN TERMINAL LOGIN
              </h1>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#D9FFD0]/75">
            Sign in with your authorized operator credentials to manage Worlds, Levels, and
            Firestore seeding.
          </p>

          {loginError && (
            <div className="mt-4 border-2 border-[#A855F7] bg-[#A855F7]/15 p-3 text-xs text-[#D9FFD0]">
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminEmailLogin} className="mt-5 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/80">Admin Email</label>
              <input
                type="email"
                required
                placeholder="admin@404club.dev"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full border-2 border-[#233323] bg-[#080B08] px-3 py-2 text-sm text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/80">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full border-2 border-[#233323] bg-[#080B08] px-3 py-2 text-sm text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none"
              />
            </div>

            <MagneticButton className="w-full" disabled={loginBusy}>
              <button
                type="submit"
                disabled={loginBusy}
                className="arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2.5 font-pixel text-xs text-[#080B08] hover:bg-[#5EFF42] disabled:opacity-60"
              >
                <LogIn className="h-4 w-4" />
                {loginBusy ? 'AUTHENTICATING...' : 'OPERATOR LOGIN'}
              </button>
            </MagneticButton>
          </form>

          <div className="my-4 flex items-center gap-3 text-[10px] text-[#D9FFD0]/45">
            <span className="h-px flex-1 bg-[#233323]" />
            OR
            <span className="h-px flex-1 bg-[#233323]" />
          </div>

          <MagneticButton className="w-full" disabled={loginBusy}>
            <button
              type="button"
              onClick={handleAdminGoogleLogin}
              disabled={loginBusy}
              className="arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#581C87] bg-[#181224] px-4 py-2.5 font-pixel text-[10px] text-[#D9FFD0] hover:border-[#A855F7] disabled:opacity-60"
            >
              SIGN IN WITH GOOGLE
            </button>
          </MagneticButton>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="pixel-shadow-lg border-2 border-[#A855F7] bg-[#0F150F] p-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-2 border-[#A855F7] bg-[#080B08] text-[#A855F7]">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h1 className="font-pixel text-xl sm:text-2xl text-[#A855F7]">
            403 ACCESS DENIED
          </h1>
          <p className="mt-4 text-sm text-[#D9FFD0]/80">
            Signed in as <span className="text-[#39FF14]">{user.email}</span>, which does not
            have admin clearance.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton>
              <button
                type="button"
                onClick={logout}
                className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#581C87] bg-[#A855F7] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
              >
                <LogOut className="h-4 w-4" />
                SIGN OUT &amp; SWITCH ACCOUNT
              </button>
            </MagneticButton>
            <MagneticButton>
              <Link
                to="/"
                className="arcade-btn inline-flex items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
              >
                <ArrowLeft className="h-4 w-4" />
                BACK TO HOME
              </Link>
            </MagneticButton>
          </div>
        </div>
      </main>
    );
  }

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      await saveCategory(catForm);
      setStatusMsg(`Saved category "${catForm.name}".`);
      setCatForm(EMPTY_CATEGORY);
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save category.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      await deleteCategory(id);
      setStatusMsg(`Deleted category "${id}".`);
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to delete category.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveLevel = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const selectedCat = categories.find((c) => c.id === lvlForm.categoryId);
      await saveLevel({
        ...lvlForm,
        worldId: lvlForm.categoryId,
        worldLabel: selectedCat?.name || lvlForm.categoryId,
        subtitle: selectedCat?.description || '',
      });
      setStatusMsg(`Saved level "${lvlForm.title}".`);
      setLvlForm({
        ...EMPTY_LEVEL,
        categoryId: categories[0]?.id || '',
      });
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save level.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteLevel = async (id) => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      await deleteLevel(id);
      setStatusMsg(`Deleted level "${id}".`);
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to delete level.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedAll = async () => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    setSeedProgress('Starting batched seed (6 categories / 300 levels)...');
    try {
      const { categoriesCount, levelsCount } = await seedAllCategoriesAndLevels((msg) =>
        setSeedProgress(msg)
      );
      setStatusMsg(`Seeded ${categoriesCount} categories, ${levelsCount} levels`);
      setSeedProgress('');
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to seed Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedSingleCategory = async (catId, label) => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    setSeedProgress(`Running ${label}...`);
    try {
      const count = await seedCategoryBatch(catId);
      setStatusMsg(`Seeded ${count} levels for "${catId}".`);
      setSeedProgress('');
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || `Failed to seed ${catId}.`);
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmUserAction = async () => {
    if (!confirmAction) return;
    const { type, target } = confirmAction;
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      if (type === 'ban') {
        await banUser(target);
        setStatusMsg(`Banned user "${target.displayName}" (${target.email}).`);
      } else if (type === 'unban') {
        await unbanUser(target);
        setStatusMsg(`Unbanned user "${target.displayName}" (${target.email}).`);
      } else if (type === 'delete') {
        await deleteUserRecord(target);
        setStatusMsg(
          `Deleted Firestore record and all progress for "${target.displayName}".`
        );
      }
      setConfirmAction(null);
      await reloadAll();
    } catch (err) {
      setErrorMsg(err?.message || `Failed to ${type} user.`);
    } finally {
      setBusy(false);
    }
  };

  const adminEmailLower = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
  const filteredUsers = usersList.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.displayName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  });

  const tabBtnClass = (tab) =>
    `arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 px-4 py-2 font-pixel text-[10px] ${
      activeTab === tab
        ? 'border-[#1A7A0A] bg-[#39FF14] text-[#080B08]'
        : 'border-[#233323] bg-[#0F150F] text-[#D9FFD0]/80 hover:border-[#A855F7]'
    }`;

  const inputClass =
    'w-full border-2 border-[#233323] bg-[#080B08] px-3 py-2 text-sm text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none';

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block border border-[#39FF14]/60 bg-[#39FF14]/15 px-2.5 py-0.5 font-pixel text-[9px] text-[#39FF14]">
            OPERATOR CONSOLE
          </span>
          <h1 className="mt-2 font-pixel text-xl sm:text-2xl text-[#D9FFD0]">
            404 CLUB <span className="text-[#39FF14]">ADMIN</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={tabBtnClass('categories')}
          >
            <FolderKanban className="h-3.5 w-3.5" />
            CATEGORIES
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('levels')}
            className={tabBtnClass('levels')}
          >
            <Layers className="h-3.5 w-3.5" />
            QUESTIONS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={tabBtnClass('users')}
          >
            <Users className="h-3.5 w-3.5" />
            USERS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('seed')}
            className={tabBtnClass('seed')}
          >
            <Database className="h-3.5 w-3.5" />
            SEED DATA
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="retro-pop-in mb-5 border-2 border-[#39FF14] bg-[#0F1D0F] px-4 py-3 text-xs text-[#39FF14]">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="retro-pop-in mb-5 border-2 border-[#A855F7] bg-[#A855F7]/15 px-4 py-3 text-xs text-[#D9FFD0]">
          {errorMsg}
        </div>
      )}

      {/* TAB 1: CATEGORIES MANAGER */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveCategory}
            className="pixel-shadow space-y-4 border-2 border-[#233323] bg-[#0F150F] p-5 lg:col-span-5"
          >
            <h2 className="font-pixel text-xs text-[#39FF14]">
              ADD / EDIT CATEGORY
            </h2>

            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/75">Slug / ID</label>
              <input
                type="text"
                required
                placeholder="world-1-c"
                value={catForm.id}
                onChange={(e) => setCatForm({ ...catForm, id: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/75">Display Name</label>
              <input
                type="text"
                required
                placeholder="WORLD 1: C"
                value={catForm.name}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#D9FFD0]/75">Short Description</label>
              <input
                type="text"
                required
                placeholder="Memory & Edge Cases"
                value={catForm.description}
                onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">Accent Color</label>
                <select
                  value={catForm.accentColor}
                  onChange={(e) => setCatForm({ ...catForm, accentColor: e.target.value })}
                  className={inputClass}
                >
                  <option value="#39FF14">Neon Green (#39FF14)</option>
                  <option value="#A855F7">Electric Purple (#A855F7)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">Order</label>
                <input
                  type="number"
                  min={1}
                  value={catForm.order}
                  onChange={(e) => setCatForm({ ...catForm, order: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2.5 font-pixel text-xs text-[#080B08]"
            >
              <PlusCircle className="h-4 w-4" />
              SAVE CATEGORY
            </button>
          </form>

          <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-5 lg:col-span-7">
            <h2 className="mb-4 font-pixel text-xs text-[#A855F7]">
              EXISTING CATEGORIES ({categories.length})
            </h2>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#1C281C] bg-[#080B08] p-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 border border-black"
                        style={{ backgroundColor: cat.accentColor || '#39FF14' }}
                      />
                      <span className="font-pixel text-[10px] text-[#D9FFD0]">
                        {cat.name}
                      </span>
                      <span className="text-xs text-[#D9FFD0]/50">#{cat.order}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#D9FFD0]/70">
                      {cat.id} — {cat.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCatForm({ ...EMPTY_CATEGORY, ...cat })}
                      className="border border-[#39FF14]/50 bg-[#0F150F] p-2 text-[#39FF14] hover:bg-[#39FF14]/15 cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="border border-[#A855F7]/50 bg-[#0F150F] p-2 text-[#A855F7] hover:bg-[#A855F7]/15 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUESTIONS (LEVELS) MANAGER */}
      {activeTab === 'levels' && (
        <div className="space-y-6">
          {/* Batched Firestore Seeder Panel */}
          <div className="pixel-shadow border-2 border-[#39FF14]/60 bg-[#0F150F] p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-pixel text-xs text-[#39FF14]">
                  BATCHED FIRESTORE SEEDER (6 CATEGORIES / 300 QUESTIONS)
                </h2>
                <p className="mt-1 text-xs text-[#D9FFD0]/70">
                  Uses Firestore <code>writeBatch</code> (50 docs per category) with deterministic IDs.
                </p>
              </div>
              <MagneticButton disabled={busy}>
                <button
                  type="button"
                  onClick={handleSeedAll}
                  disabled={busy}
                  className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2.5 font-pixel text-[10px] text-[#080B08] disabled:opacity-60"
                >
                  <Database className="h-4 w-4" />
                  SEED ALL 6 CATEGORIES (300 QUESTIONS)
                </button>
              </MagneticButton>
            </div>

            {seedProgress && (
              <div className="mt-3 border-2 border-[#A855F7] bg-[#080B08] px-3.5 py-2 font-pixel text-[10px] text-[#39FF14]">
                &gt; {seedProgress}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {SEED_BUTTONS.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  disabled={busy}
                  onClick={() => handleSeedSingleCategory(btn.id, btn.label)}
                  className="arcade-btn cursor-pointer border-2 border-[#581C87] bg-[#181224] px-3 py-1.5 font-pixel text-[9px] text-[#D9FFD0] hover:border-[#A855F7] disabled:opacity-50"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveLevel}
              className="pixel-shadow space-y-3.5 border-2 border-[#233323] bg-[#0F150F] p-5 lg:col-span-6"
            >
              <h2 className="font-pixel text-xs text-[#39FF14]">
                ADD / EDIT LEVEL
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">Level ID</label>
                  <input
                    type="text"
                    required
                    placeholder="c-01-sensor-bounds"
                    value={lvlForm.id}
                    onChange={(e) => setLvlForm({ ...lvlForm, id: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">Category</label>
                  <select
                    required
                    value={lvlForm.categoryId}
                    onChange={(e) => setLvlForm({ ...lvlForm, categoryId: e.target.value })}
                    className={inputClass}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">Title</label>
                <input
                  type="text"
                  required
                  placeholder="Dangling Pointer Crash"
                  value={lvlForm.title}
                  onChange={(e) => setLvlForm({ ...lvlForm, title: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">Difficulty</label>
                  <select
                    value={lvlForm.difficulty}
                    onChange={(e) => setLvlForm({ ...lvlForm, difficulty: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">Language</label>
                  <select
                    value={lvlForm.language}
                    onChange={(e) => setLvlForm({ ...lvlForm, language: e.target.value })}
                    className={inputClass}
                  >
                    <option value="c">c</option>
                    <option value="java">java</option>
                    <option value="python">python</option>
                    <option value="bash">bash</option>
                    <option value="json">json</option>
                    <option value="sql">sql</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">XP</label>
                  <input
                    type="number"
                    min={10}
                    step={10}
                    value={lvlForm.xp}
                    onChange={(e) => setLvlForm({ ...lvlForm, xp: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#D9FFD0]/75">Order</label>
                  <input
                    type="number"
                    min={1}
                    value={lvlForm.order}
                    onChange={(e) => setLvlForm({ ...lvlForm, order: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">
                  Mission Brief (Incident Ticket)
                </label>
                <textarea
                  rows={3}
                  required
                  value={lvlForm.brief}
                  onChange={(e) => setLvlForm({ ...lvlForm, brief: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">
                  Starter Broken Code / Config / SQL
                </label>
                <textarea
                  rows={5}
                  required
                  value={lvlForm.starterCode}
                  onChange={(e) => setLvlForm({ ...lvlForm, starterCode: e.target.value })}
                  className={`${inputClass} font-mono text-xs`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">
                  Hidden Expected Fix Logic (for Gemini)
                </label>
                <textarea
                  rows={2}
                  required
                  value={lvlForm.expectedFix}
                  onChange={(e) => setLvlForm({ ...lvlForm, expectedFix: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#D9FFD0]/75">Beginner Hint</label>
                <input
                  type="text"
                  required
                  value={lvlForm.hint}
                  onChange={(e) => setLvlForm({ ...lvlForm, hint: e.target.value })}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="arcade-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-4 py-2.5 font-pixel text-xs text-[#080B08]"
              >
                <PlusCircle className="h-4 w-4" />
                SAVE LEVEL
              </button>
            </form>

            <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-5 lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-pixel text-xs text-[#A855F7]">
                  EXISTING LEVELS ({levels.filter((l) => levelFilterCat === 'ALL' || (l.categoryId || l.worldId) === levelFilterCat).length})
                </h2>
                <select
                  value={levelFilterCat}
                  onChange={(e) => setLevelFilterCat(e.target.value)}
                  className="border-2 border-[#233323] bg-[#080B08] px-2.5 py-1 text-xs text-[#D9FFD0]"
                >
                  <option value="ALL">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="max-h-[640px] space-y-2.5 overflow-y-auto pr-1">
                {levels
                  .filter(
                    (l) =>
                      levelFilterCat === 'ALL' ||
                      (l.categoryId || l.worldId) === levelFilterCat
                  )
                  .map((lvl) => (
                    <div
                      key={lvl.id}
                      className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#1C281C] bg-[#080B08] p-3"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-pixel text-[9px] text-[#39FF14]">
                            #{lvl.order} {lvl.id}
                          </span>
                          <span className="border border-[#A855F7]/50 bg-[#A855F7]/15 px-1.5 py-0.5 text-[10px] text-[#C084FC]">
                            {lvl.language} • {lvl.difficulty}
                          </span>
                          <span className="text-xs text-[#D9FFD0]/60">
                            +{lvl.xp ?? lvl.xpReward} XP
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#D9FFD0]">{lvl.title}</p>
                        <p className="text-xs text-[#D9FFD0]/55">
                          {lvl.categoryId || lvl.worldId}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setLvlForm({
                              ...EMPTY_LEVEL,
                              ...lvl,
                              categoryId: lvl.categoryId || lvl.worldId || '',
                              xp: lvl.xp ?? lvl.xpReward ?? 100,
                              expectedFix: lvl.expectedFix || lvl.expectedFixLogic || '',
                            })
                          }
                          className="border border-[#39FF14]/50 bg-[#0F150F] p-2 text-[#39FF14] hover:bg-[#39FF14]/15 cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLevel(lvl.id)}
                          className="border border-[#A855F7]/50 bg-[#0F150F] p-2 text-[#A855F7] hover:bg-[#A855F7]/15 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="pixel-shadow border-2 border-[#233323] bg-[#0F150F] p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-pixel text-xs text-[#39FF14]">
              REGISTERED PLAYERS ({filteredUsers.length})
            </h2>
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#D9FFD0]/50" />
              <input
                type="text"
                placeholder="Search name or email..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full border-2 border-[#233323] bg-[#080B08] py-1.5 pr-3 pl-9 text-xs text-[#D9FFD0] focus:border-[#39FF14] focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto border-2 border-[#1C281C] bg-[#080B08]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#1C281C] bg-[#0B100B] font-pixel text-[9px] text-[#39FF14]">
                  <th className="px-4 py-3">PLAYER</th>
                  <th className="px-4 py-3">EMAIL</th>
                  <th className="px-4 py-3">LVL</th>
                  <th className="px-4 py-3">XP</th>
                  <th className="px-4 py-3">CLEARED</th>
                  <th className="px-4 py-3">STATUS</th>
                  <th className="px-4 py-3 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C281C] text-xs">
                {filteredUsers.map((entry) => {
                  const isSelfAdmin =
                    Boolean(adminEmailLower) &&
                    entry.email.toLowerCase() === adminEmailLower;

                  return (
                    <tr key={entry.id} className="hover:bg-[#39FF14]/5">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          {entry.photoURL ? (
                            <img
                              src={entry.photoURL}
                              alt={entry.displayName}
                              className="h-7 w-7 shrink-0 border border-[#39FF14] object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#233323] bg-[#0F150F] text-[#39FF14]">
                              <User className="h-3.5 w-3.5" />
                            </div>
                          )}
                          <span className="font-semibold text-[#D9FFD0]">
                            {entry.displayName}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#D9FFD0]/75">{entry.email}</td>
                      <td className="px-4 py-3 font-pixel text-[9px] text-[#C084FC]">
                        LVL {entry.level}
                      </td>
                      <td className="px-4 py-3 font-pixel text-[10px] text-[#39FF14]">
                        {entry.xp}
                      </td>
                      <td className="px-4 py-3 text-[#D9FFD0]/80">
                        {entry.completedLevels.length}
                      </td>
                      <td className="px-4 py-3">
                        {entry.banned ? (
                          <span className="border border-[#FF3B30] bg-[#FF3B30]/15 px-2 py-0.5 font-pixel text-[8px] text-[#FF3B30]">
                            BANNED
                          </span>
                        ) : (
                          <span className="border border-[#39FF14]/60 bg-[#39FF14]/15 px-2 py-0.5 font-pixel text-[8px] text-[#39FF14]">
                            ACTIVE
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {isSelfAdmin ? (
                          <span className="border border-[#39FF14]/40 bg-[#0F150F] px-2.5 py-1 font-pixel text-[8px] text-[#39FF14]">
                            ADMIN PROTECTED
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmAction({
                                  type: entry.banned ? 'unban' : 'ban',
                                  target: entry,
                                })
                              }
                              className="arcade-btn inline-flex cursor-pointer items-center gap-1 border-2 border-[#581C87] bg-[#A855F7] px-2.5 py-1 font-pixel text-[8px] text-[#080B08] hover:bg-[#B975F9]"
                            >
                              {entry.banned ? (
                                <>
                                  <CheckCircle2 className="h-3 w-3" />
                                  UNBAN
                                </>
                              ) : (
                                <>
                                  <Ban className="h-3 w-3" />
                                  BAN
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setConfirmAction({ type: 'delete', target: entry })
                              }
                              className="arcade-btn inline-flex cursor-pointer items-center gap-1 border-2 border-[#991B1B] bg-[#FF3B30] px-2.5 py-1 font-pixel text-[8px] text-[#080B08] hover:bg-[#FF5E54]"
                            >
                              <Trash2 className="h-3 w-3" />
                              DELETE
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-xs text-[#D9FFD0]/55"
                    >
                      No users match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: SEED STARTER DATA */}
      {activeTab === 'seed' && (
        <div className="pixel-shadow max-w-2xl border-2 border-[#233323] bg-[#0F150F] p-6">
          <h2 className="font-pixel text-xs text-[#39FF14]">
            SEED 6 CATEGORIES &amp; 300 LEVELS TO FIRESTORE
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D9FFD0]/80">
            Upload all 6 worlds (C, Java, Scripting, Networks, DSA, DBMS &amp; SQL) with 50
            unique rescue levels each (300 levels total) using Firestore batched writes.
          </p>

          {seedProgress && (
            <div className="mt-4 border-2 border-[#A855F7] bg-[#080B08] px-3.5 py-2 font-pixel text-[10px] text-[#39FF14]">
              &gt; {seedProgress}
            </div>
          )}

          <MagneticButton className="mt-5" disabled={busy}>
            <button
              type="button"
              onClick={handleSeedAll}
              disabled={busy}
              className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#1A7A0A] bg-[#39FF14] px-5 py-3 font-pixel text-xs text-[#080B08] disabled:opacity-60"
            >
              <Database className="h-4 w-4" />
              {busy ? 'SEEDING...' : 'SEED ALL 6 CATEGORIES (300 QUESTIONS)'}
            </button>
          </MagneticButton>
        </div>
      )}

      {/* Confirmation Modal for BAN / UNBAN / DELETE */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-xs"
        >
          <div
            className={`retro-pop-in pixel-shadow-lg w-full max-w-md border-2 bg-[#0F150F] p-6 ${
              confirmAction.type === 'delete'
                ? 'border-[#FF3B30]'
                : 'border-[#A855F7]'
            }`}
          >
            <h3
              className={`font-pixel text-sm ${
                confirmAction.type === 'delete' ? 'text-[#FF3B30]' : 'text-[#A855F7]'
              }`}
            >
              {confirmAction.type === 'delete'
                ? 'CONFIRM PERMANENT DELETE'
                : confirmAction.type === 'ban'
                  ? 'CONFIRM PLAYER BAN'
                  : 'CONFIRM PLAYER UNBAN'}
            </h3>

            <p className="mt-3 text-sm text-[#D9FFD0]">
              Target:{' '}
              <span className="font-semibold text-[#39FF14]">
                {confirmAction.target.displayName}
              </span>{' '}
              ({confirmAction.target.email})
            </p>

            {confirmAction.type === 'delete' && (
              <p className="mt-2.5 border-2 border-[#FF3B30]/50 bg-[#FF3B30]/10 p-3 text-xs text-[#D9FFD0]">
                Deleting removes all app data and progress (XP, level, hobbies, and profile)
                from Firestore permanently.
              </p>
            )}

            {confirmAction.type === 'ban' && (
              <p className="mt-2.5 border-2 border-[#A855F7]/50 bg-[#A855F7]/10 p-3 text-xs text-[#D9FFD0]">
                Banning blocks this account from playing levels, earning XP, or appearing on the
                public leaderboard.
              </p>
            )}

            {confirmAction.type === 'unban' && (
              <p className="mt-2.5 border-2 border-[#39FF14]/40 bg-[#39FF14]/10 p-3 text-xs text-[#D9FFD0]">
                Unbanning restores this player&apos;s access and leaderboard visibility.
              </p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmAction(null)}
                className="arcade-btn cursor-pointer border-2 border-[#233323] bg-[#080B08] px-4 py-2 font-pixel text-[10px] text-[#D9FFD0]"
              >
                CANCEL
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleConfirmUserAction}
                className={`arcade-btn cursor-pointer border-2 px-4 py-2 font-pixel text-[10px] text-[#080B08] disabled:opacity-60 ${
                  confirmAction.type === 'delete'
                    ? 'border-[#991B1B] bg-[#FF3B30]'
                    : confirmAction.type === 'ban'
                      ? 'border-[#581C87] bg-[#A855F7]'
                      : 'border-[#1A7A0A] bg-[#39FF14]'
                }`}
              >
                {busy
                  ? 'PROCESSING...'
                  : confirmAction.type === 'delete'
                    ? 'DELETE DATA'
                    : confirmAction.type === 'ban'
                      ? 'BAN USER'
                      : 'UNBAN USER'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
