import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Ban, LogOut } from 'lucide-react';
import ArcadeIntro from './components/ArcadeIntro';
import MagneticButton from './components/MagneticButton';
import Navbar from './components/Navbar';
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminPage from './pages/AdminPage';
import CategoryPage from './pages/CategoryPage';
import ErrorMuseumPage from './pages/ErrorMuseumPage';
import HomePage from './pages/HomePage';
import LeaderboardPage from './pages/LeaderboardPage';
import LevelPage from './pages/LevelPage';
import ProfilePage from './pages/ProfilePage';

function AppShell() {
  const { isBanned, user, logout } = useAuth();

  if (isBanned && user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080B08] px-4 text-[#D9FFD0]">
        <div className="pixel-shadow-lg max-w-md border-2 border-[#FF3B30] bg-[#0F150F] p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border-2 border-[#FF3B30] bg-[#080B08] text-[#FF3B30]">
            <Ban className="h-8 w-8" />
          </div>
          <h1 className="font-pixel text-xl text-[#FF3B30]">ACCOUNT BANNED</h1>
          <p className="mt-3 text-sm text-[#D9FFD0]/80">
            Access for <span className="text-[#A855F7]">{user.email}</span> has been suspended
            by an administrator. You cannot play stages, earn XP, or update your profile.
          </p>
          <MagneticButton className="mt-6">
            <button
              type="button"
              onClick={logout}
              className="arcade-btn inline-flex cursor-pointer items-center gap-2 border-2 border-[#581C87] bg-[#A855F7] px-5 py-2.5 font-pixel text-xs text-[#080B08]"
            >
              <LogOut className="h-4 w-4" />
              SIGN OUT
            </button>
          </MagneticButton>
        </div>
      </div>
    );
  }

  return (
    <>
      <ArcadeIntro />
      <div className="min-h-screen bg-[#080B08] text-[#D9FFD0]">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/level/:id" element={<LevelPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/errors" element={<ErrorMuseumPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/:uid" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
