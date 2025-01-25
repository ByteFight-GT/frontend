'use client';

import { useState } from 'react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
  import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { Leaderboard } from '@/interfaces/interfaces';
import { getLeaderboardPublicAll } from '@/api/api';

const truncateText = (text: string, limit: number) => {
    if (text.length <= limit) return text;
    return `${text.slice(0, limit)}...`;
};

export default function LeaderboardPage() {
    const leaderboard = getLeaderboardPublicAll()
    console.log(leaderboard)
    const [players, setPlayers] = useState<Leaderboard[]>([
        { rank: 1, team: "Alpha Squad", members: ["John, Mike, Alex, Sam"], quote: "Victory awaits!", elo: 1000 },
        { rank: 2, team: "Beta Team", members: ["Chris, James"], quote: "Game on!", elo: 850 },
        { rank: 3, team: "Omega Force", members: ["David, Thomas"], quote: "Never give up", elo: 750 },
        { rank: 4, team: "Delta Group", members: ["Sarah, Emily, Jessica"], quote: "Together we win", elo: 600 },
        { rank: 5, team: "Gamma Unit", members: ["Michael, Robert"], quote: "i lost..", elo: 500 },
    ]);

    return (
        <div className="min-h-screen p-8">
        <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Rank</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead>Members</TableHead>
                        <TableHead>Quote</TableHead>
                        <TableHead className="text-right">ELO</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {players.map((player) => (
                        <TableRow key={player.rank}>
                            <TableCell className="font-medium">{player.rank}</TableCell>
                            <TableCell>{player.team}</TableCell>
                            <TableCell>{player.members.join(', ')}</TableCell>
                            <TableCell>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            {truncateText(player.quote, 20)}
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{player.quote}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </TableCell>
                            <TableCell className="text-right">{player.elo}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    </div>
    );
}