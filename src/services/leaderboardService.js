/**
 * Placeholder leaderboard data.
 * Replace `getLeaderboard` with a Firestore query (ordered by totalXp desc)
 * when connecting Firebase Auth + Firestore.
 */
export const PLACEHOLDER_LEADERBOARD = [
  {
    id: 'p1',
    playerName: 'Aarav Sharma',
    rollNo: '23CS041',
    stagesCleared: 4,
    totalXp: 400,
  },
  {
    id: 'p2',
    playerName: 'Diya Nair',
    rollNo: '23CS019',
    stagesCleared: 3,
    totalXp: 300,
  },
  {
    id: 'p3',
    playerName: 'Rohan Verma',
    rollNo: '23IT087',
    stagesCleared: 3,
    totalXp: 300,
  },
  {
    id: 'p4',
    playerName: 'Sneha Kulkarni',
    rollNo: '23CS112',
    stagesCleared: 2,
    totalXp: 200,
  },
  {
    id: 'p5',
    playerName: 'Kabir Mehta',
    rollNo: '23EC054',
    stagesCleared: 1,
    totalXp: 100,
  },
];

export async function getLeaderboard() {
  return [...PLACEHOLDER_LEADERBOARD].sort((a, b) => b.totalXp - a.totalXp);
}
