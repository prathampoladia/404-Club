import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LevelPage from './pages/LevelPage';
import LeaderboardPage from './pages/LeaderboardPage';
import { getProgress, markLevelComplete } from './services/progressService';

export default function App() {
  const [progress, setProgress] = useState(() => getProgress());

  const handleLevelComplete = (levelId, xpReward) => {
    const result = markLevelComplete(levelId, xpReward);
    setProgress(result.progress);
    return result;
  };

  return (
    <BrowserRouter>
      <div className="arcade-grid-bg min-h-screen bg-[#0d0d14] text-slate-100">
        <Navbar progress={progress} />
        <Routes>
          <Route path="/" element={<HomePage progress={progress} />} />
          <Route
            path="/level/:id"
            element={
              <LevelPage progress={progress} onLevelComplete={handleLevelComplete} />
            }
          />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
