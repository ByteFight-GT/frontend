'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


interface TeamData {
    name: string;
    created: string;
    elo: number;
    members: string[];
    quote: string;
    stats: {
        wins: number;
        losses: number;
        winRate: number;
    };
    eloHistory: { date: string; elo: number }[];
}

export default function TeamPage() {
    const [team] = useState<TeamData>({
        name: "ByteBrawlers",
        created: "December 2023",
        elo: 1500,
        members: ["Player1", "Player2", "Player3"],
        quote: "Code with passion, debug with patience",
        stats: {
            wins: 25,
            losses: 10,
            winRate: 71.4,
        },
        eloHistory: [
            { date: "Jan", elo: 1200 },
            { date: "Feb", elo: 1350 },
            { date: "Mar", elo: 1400 },
            { date: "Apr", elo: 1500 },
        ]
    });

    const winLossData = [
        { name: "Wins", value: team.stats.wins },
        { name: "Losses", value: team.stats.losses }
    ];

    const COLORS = ['#22c55e', '#ef4444'];

    return (
        <div className="min-h-screen p-8">
            <h1 className="text-3xl font-bold mb-6">Team Dashboard</h1>
            
            <div className="grid gap-6 md:grid-cols-2">
                {/* Team Info Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Team Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Team Name</p>
                            <p className="text-lg font-medium">{team.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Created</p>
                            <p className="text-lg font-medium">{team.created}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Team Quote</p>
                            <p className="text-lg font-medium italic">"{team.quote}"</p>
                        </div>
                        <Button variant="outline">Edit Team</Button>
                    </CardContent>
                </Card>

                {/* Stats Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Team Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">ELO Rating</p>
                                <p className="text-lg font-medium">{team.elo}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Win Rate</p>
                                <p className="text-lg font-medium">{team.stats.winRate}%</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Wins</p>
                                <p className="text-lg font-medium">{team.stats.wins}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Losses</p>
                                <p className="text-lg font-medium">{team.stats.losses}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Team Members Card */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Team Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {team.members.map((member) => (
                                <Badge key={member} variant="secondary">
                                    {member}
                                </Badge>
                            ))}
                        </div>
                        <div className="mt-4">
                            <Button>Add Member</Button>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Win/Loss Ratio</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={winLossData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {winLossData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>ELO History</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={team.eloHistory}>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Line 
                                    type="monotone" 
                                    dataKey="elo" 
                                    stroke="#3b82f6" 
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}