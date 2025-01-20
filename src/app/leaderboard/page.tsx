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

interface Leaderboard {
    rank: number,
    team: string,
    members: string[],
    elo: number
    quote: string
}
const truncateText = (text: string, limit: number) => {
    if (text.length <= limit) return text;
    return `${text.slice(0, limit)}...`;
};

export default function LeaderboardPage() {
    const [players, setPlayers] = useState<Leaderboard[]>([
        { rank: 1, team: "Team1", members: ["big, ball, al pacino, eins"], quote:"balls", elo: 1000,  },
        { rank: 2, team: "Team2", members: ["joe eoj, jimmy fallon"], quote:"haha im retarded", elo: 850, },
        { rank: 3, team: "bestbadteam", members: ["Retarded Joe, Obama"], quote:"unga bunga", elo: 750, },
        { rank: 4, team: "orggie", members: ["Trump, Kamala, Hilary"], quote:"ayo", elo: 600, },
        { rank: 5, team: "retardedteam", members: ["4.0GPA dude, 2.0GPA dude"], quote:"bruah", elo: 500, },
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