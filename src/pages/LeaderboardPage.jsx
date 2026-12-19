import { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { getLeaderboard } from '../services/leaderboardService';

export default function LeaderboardPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getLeaderboard().then(setRows);
  }, []);

  const getRankBadge = (rank) => {
    if (rank === 1) return 'border-amber-400 bg-amber-400/15 text-amber-300';
    if (rank === 2) return 'border-cyan-400 bg-cyan-400/15 text-cyan-300';
    if (rank === 3) return 'border-fuchsia-400 bg-fuchsia-400/15 text-fuchsia-300';
    return 'border-slate-700 bg-slate-800/60 text-slate-400';
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded border border-amber-400/40 bg-amber-400/10 px-3 py-1">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-[var(--font-pixel)] text-[10px] text-amber-300">
              HALL OF FAME
            </span>
          </div>
          <h1 className="mt-3 font-[var(--font-pixel)] text-xl sm:text-2xl text-white">
            HIGH SCORES
          </h1>
        </div>
        <span className="text-xs text-slate-400">
          SEASON 01 // CAMPUS RESCUE LEADERBOARD
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border-2 border-cyan-500/30 bg-[#13131f] shadow-[0_0_24px_rgba(34,211,238,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 bg-[#0d0d14] font-[var(--font-pixel)] text-[10px] text-cyan-300">
                <th className="px-5 py-4">RANK</th>
                <th className="px-5 py-4">PLAYER NAME</th>
                <th className="px-5 py-4">ROLL NO</th>
                <th className="px-5 py-4">STAGES CLEARED</th>
                <th className="px-5 py-4 text-right">TOTAL XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {rows.map((entry, idx) => {
                const rank = idx + 1;
                return (
                  <tr
                    key={entry.id}
                    className="transition-colors hover:bg-cyan-400/5"
                  >
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded border px-2.5 py-1 font-[var(--font-pixel)] text-[10px] ${getRankBadge(
                          rank
                        )}`}
                      >
                        #{rank}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-white">
                      {entry.playerName}
                    </td>
                    <td className="px-5 py-4 text-slate-300">{entry.rollNo}</td>
                    <td className="px-5 py-4 text-slate-300">
                      {entry.stagesCleared} / 4
                    </td>
                    <td className="px-5 py-4 text-right font-[var(--font-pixel)] text-xs text-lime-400">
                      {entry.totalXp} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
