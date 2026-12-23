import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Trophy, User } from 'lucide-react';
import { BADGE_ICON_MAP } from '../data/badges';
import { getLeaderboard } from '../services/leaderboardService';

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard().then((res) => {
      setRows(res.rows);
      setIsLive(res.isLive);
      setLoading(false);
    });
  }, []);

  const getRankBadge = (rank) => {
    if (rank === 1) return 'border-[#39FF14] bg-[#39FF14]/20 text-[#39FF14]';
    if (rank === 2) return 'border-[#A855F7] bg-[#A855F7]/20 text-[#C084FC]';
    if (rank === 3) return 'border-[#D9FFD0]/60 bg-[#D9FFD0]/10 text-[#D9FFD0]';
    return 'border-[#233323] bg-[#080B08] text-[#D9FFD0]/65';
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 border-2 border-[#A855F7]/65 bg-[#A855F7]/15 px-3 py-1">
            <Trophy className="h-3.5 w-3.5 text-[#39FF14]" />
            <span className="font-pixel text-[10px] text-[#D9FFD0]">
              HALL OF FAME
            </span>
          </div>
          <h1 className="mt-3 font-pixel text-xl sm:text-2xl text-[#D9FFD0]">
            HIGH <span className="text-[#39FF14]">SCORES</span>
          </h1>
          <p className="mt-1 text-xs text-[#D9FFD0]/60">
            Click any player row to inspect their arcade profile.
          </p>
        </div>
        <span className="border border-[#233323] bg-[#0F150F] px-3 py-1 text-xs text-[#D9FFD0]/70">
          {isLive
            ? `LIVE FIRESTORE // ${rows.length} PLAYERS`
            : 'DEMO LEADERBOARD // SIGN IN TO COMPETE'}
        </span>
      </div>

      <div className="pixel-shadow-lg overflow-hidden border-2 border-[#233323] bg-[#0F150F]">
        {loading ? (
          <div className="p-8 text-center font-pixel text-xs text-[#39FF14]">
            LOADING LEADERBOARD...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#1C281C] bg-[#0B100B] font-pixel text-[10px] text-[#39FF14]">
                  <th className="w-24 px-5 py-4 text-left">RANK</th>
                  <th className="px-5 py-4 text-left">PLAYER</th>
                  <th className="w-44 px-5 py-4 text-left">BADGES</th>
                  <th className="w-28 px-5 py-4 text-center">LEVEL</th>
                  <th className="w-40 px-5 py-4 text-center">STAGES CLEARED</th>
                  <th className="w-32 px-5 py-4 text-right">TOTAL XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C281C] text-sm">
                {rows.map((entry, idx) => {
                  const rank = idx + 1;
                  return (
                    <tr
                      key={entry.id}
                      onClick={() => navigate(`/profile/${entry.id}`)}
                      className="cursor-pointer transition-colors hover:bg-[#39FF14]/10"
                    >
                      {/* 1. RANK */}
                      <td className="px-5 py-4 text-left">
                        <span
                          className={`inline-block border px-2.5 py-1 font-pixel text-[10px] ${getRankBadge(
                            rank
                          )}`}
                        >
                          #{rank}
                        </span>
                      </td>

                      {/* 2. PLAYER */}
                      <td className="px-5 py-4 text-left">
                        <div className="flex items-center gap-3 min-w-0">
                          {entry.photoURL ? (
                            <img
                              src={entry.photoURL}
                              alt={entry.playerName}
                              className="h-8 w-8 shrink-0 border-2 border-[#39FF14]/70 object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#233323] bg-[#080B08] text-[#39FF14]">
                              <User className="h-4 w-4" />
                            </div>
                          )}
                          <span className="truncate font-semibold text-[#D9FFD0]">
                            {entry.playerName}
                          </span>
                        </div>
                      </td>

                      {/* 3. BADGES */}
                      <td className="px-5 py-4 text-left">
                        <div className="flex items-center gap-1.5">
                          {entry.displayBadges?.shown?.length > 0 ? (
                            <>
                              {entry.displayBadges.shown.map((badge) => {
                                const BIcon = BADGE_ICON_MAP[badge.icon] || Award;
                                return (
                                  <span
                                    key={badge.id}
                                    title={`${badge.name} (${badge.tier})`}
                                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center border bg-[#080B08]"
                                    style={{
                                      borderColor: badge.color,
                                      color: badge.color,
                                      boxShadow: `0 0 8px ${badge.color}33`,
                                    }}
                                  >
                                    <BIcon className="h-3.5 w-3.5" />
                                  </span>
                                );
                              })}
                              {entry.displayBadges.extraCount > 0 && (
                                <span
                                  title={`${entry.displayBadges.totalUnlocked} / ${entry.displayBadges.totalBadges} badges unlocked`}
                                  className="border border-[#233323] bg-[#080B08] px-1.5 py-0.5 font-pixel text-[8px] text-[#D9FFD0]/70"
                                >
                                  +{entry.displayBadges.extraCount}
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="text-xs text-[#D9FFD0]/35">-</span>
                          )}
                        </div>
                      </td>

                      {/* 4. LEVEL */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-block border border-[#A855F7]/60 bg-[#A855F7]/15 px-2 py-0.5 font-pixel text-[9px] text-[#C084FC]">
                          LVL {entry.level}
                        </span>
                      </td>

                      {/* 5. STAGES CLEARED */}
                      <td className="px-5 py-4 text-center font-mono text-[#D9FFD0]/85">
                        {entry.stagesCleared}
                      </td>

                      {/* 6. TOTAL XP */}
                      <td className="px-5 py-4 text-right font-pixel text-xs text-[#39FF14]">
                        {entry.totalXp} XP
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
