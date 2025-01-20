'use client';

import { useState } from 'react';

interface Player {
    rank: number;
    username: string;
    score: number;
}

export default function LeaderboardPage() {
    const [players, setPlayers] = useState<Player[]>([
        { rank: 1, username: "Player1", score: 1000 },
        { rank: 2, username: "Player2", score: 850 },
        { rank: 3, username: "Player3", score: 750 },
        { rank: 4, username: "Player4", score: 600 },
        { rank: 5, username: "Player5", score: 500 },
    ]);

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>
            <div className="bg-background border rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-muted">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Rank</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Username</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Score</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {players.map((player) => (
                            <tr key={player.rank} className="bg-background hover:bg-muted/50">
                                <td className="px-6 py-4 whitespace-nowrap">{player.rank}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{player.username}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{player.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}