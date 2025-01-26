'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


import { TeamData } from '@/interfaces/interfaces';

export default function TeamPage() {

    const MatchData = [
        {
            "id": 1,
            "teamOne": {
                "id": 1,
                "name": "Teamsss(916, 828)",
                "creationDateTime": "2025-01-20T22:51:20.052263",
                "lastModifiedDate": "2025-01-25T16:39:33.407228",
                "glicko": 1389.2167465578,
                "phi": 87.5457309289976,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 11,
                "numberLosses": 9,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 1,
                    "teamId": 1,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:37.424167"
                }
            },
            "teamTwo": {
                "id": 1,
                "name": "Teamsss(916, 828)",
                "creationDateTime": "2025-01-20T22:51:20.052263",
                "lastModifiedDate": "2025-01-25T16:39:33.407228",
                "glicko": 1389.2167465578,
                "phi": 87.5457309289976,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 11,
                "numberLosses": 9,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 1,
                    "teamId": 1,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:37.424167"
                }
            },
            "submissionOne": {
                "id": 1,
                "teamId": 1,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:37.424167"
            },
            "submissionTwo": {
                "id": 1,
                "teamId": 1,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:37.424167"
            },
            "status": "TEAM_ONE_WIN",
            "reason": "VALIDATION",
            "createdAt": "2025-01-20T22:51:38.764079",
            "processedAt": "2025-01-20T22:51:39.159413",
            "timesQueued": 1
        },
        {
            "id": 71,
            "teamOne": {
                "id": 2,
                "name": "Teamsss(982, 458)",
                "creationDateTime": "2025-01-20T22:51:20.585331",
                "lastModifiedDate": "2025-01-25T16:39:48.163975",
                "glicko": 1357.14222206692,
                "phi": 87.1719945819845,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 12,
                "numberLosses": 8,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 2,
                    "teamId": 2,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:39.333708"
                }
            },
            "teamTwo": {
                "id": 1,
                "name": "Teamsss(916, 828)",
                "creationDateTime": "2025-01-20T22:51:20.052263",
                "lastModifiedDate": "2025-01-25T16:39:33.407228",
                "glicko": 1389.2167465578,
                "phi": 87.5457309289976,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 11,
                "numberLosses": 9,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 1,
                    "teamId": 1,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:37.424167"
                }
            },
            "submissionOne": {
                "id": 2,
                "teamId": 2,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:39.333708"
            },
            "submissionTwo": {
                "id": 1,
                "teamId": 1,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:37.424167"
            },
            "status": "TEAM_TWO_WIN",
            "reason": "LADDER",
            "createdAt": "2025-01-20T22:52:32.621254",
            "processedAt": "2025-01-20T22:52:39.947606",
            "timesQueued": 1
        },
        {
            "id": 73,
            "teamOne": {
                "id": 1,
                "name": "Teamsss(916, 828)",
                "creationDateTime": "2025-01-20T22:51:20.052263",
                "lastModifiedDate": "2025-01-25T16:39:33.407228",
                "glicko": 1389.2167465578,
                "phi": 87.5457309289976,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 11,
                "numberLosses": 9,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 1,
                    "teamId": 1,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:37.424167"
                }
            },
            "teamTwo": {
                "id": 5,
                "name": "Teamsss(253, 680)",
                "creationDateTime": "2025-01-20T22:51:21.719851",
                "lastModifiedDate": "2025-01-25T16:39:04.073938",
                "glicko": 1292.94416544748,
                "phi": 86.2306734177537,
                "sigma": 0.0,
                "matchesPlayed": 20,
                "numberWins": 9,
                "numberLosses": 11,
                "numberDraws": 0,
                "quote": "Welcome to ByteFight!",
                "currentSubmissionDTO": {
                    "id": 5,
                    "teamId": 5,
                    "validity": "VALID",
                    "createdAt": "2025-01-20T22:51:41.404576"
                }
            },
            "submissionOne": {
                "id": 1,
                "teamId": 1,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:37.424167"
            },
            "submissionTwo": {
                "id": 5,
                "teamId": 5,
                "validity": "VALID",
                "createdAt": "2025-01-20T22:51:41.404576"
            },
            "status": "TEAM_ONE_WIN",
            "reason": "LADDER",
            "createdAt": "2025-01-20T22:52:32.946221",
            "processedAt": "2025-01-20T22:52:41.008835",
            "timesQueued": 1
        },
    ]    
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


    const MatchHistoryCard = (props: any) => {

        return(
            <div className="flex flex-wrap mt-5 items-center w-full border-white border-2 rounded-lg p-4">

                            <p className='mr-5 text-xl font-bold '>{MatchData[props.index].teamOne.name}</p>
                            <p className='mr-5 text-xl font-bold'>VS</p>
                            <p className='mr-5 text-xl font-bold'> {MatchData[props.index].teamTwo.name}</p>
                            <p className='mr-5 text-lg'> Match One: {MatchData[props.index].submissionOne.validity}</p>
                            <p className='mr-5 text-lg'>Match Two: {MatchData[props.index].submissionTwo.validity}</p>
                            <p className='mr-5 text-red-600 text-lg'><span className="text-white">Result:</span> Loss</p>
                            <p className='mr-5 text-lg'>Match Type: {MatchData[props.index].reason}</p>
                            <p className='mr-5 text-lg'>Glicko: {Math.floor(MatchData[props.index].teamOne.glicko)}</p>
                            <p className='mr-5 text-lg'> Match played: {MatchData[props.index].processedAt.substring(0,10)}</p>

                            <p className='mr-5 text-lg'>  total matches: {MatchData[props.index].teamOne.matchesPlayed} </p>
                            
                            <Button className="ml-auto">Replay</Button>
                        </div>
        )
    }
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
                        <Button>Edit Team</Button>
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

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Match History</CardTitle>
                    </CardHeader>
                    <div>
                        
                    </div>
                    <CardContent>
                        {MatchData.map((match, index) => (
                            <MatchHistoryCard index={index}/>
                        
                        ))}
                        
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}