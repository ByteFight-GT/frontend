'use client'

import React from 'react'


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface TeamInfoProps {
    team: any
}

export function TeamInfoCard({team}: TeamInfoProps) {
  return (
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
  )
}

export function StatsInfoCard({team}: TeamInfoProps) {

const winRate = (team.numberWins / team.matchesPlayed) * 100;
  return (
    <Card>
    <CardHeader>
        <CardTitle>Team Statistics</CardTitle>
    </CardHeader>
    <CardContent>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <p className="text-sm text-muted-foreground">ELO Rating</p>
                <p className="text-lg font-medium">{team.glicko}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Win Rate</p>
                <p className="text-lg font-medium">{winRate.toFixed(2)}%</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Wins</p>
                <p className="text-lg font-medium">{team.numberWins}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Losses</p>
                <p className="text-lg font-medium">{team.numberLosses}</p>
            </div>
        </div>
    </CardContent>
</Card>
  )
}

interface WinLossData {
    name: string;
    value: number;
}

interface PieChartCardProps {
    winLossData: WinLossData[];
}

export function PieChartCard({ winLossData }: PieChartCardProps) {
    const COLORS = ['#22c55e', '#ef4444', '#fbbf24']; // Added color for Draws

    return (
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
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

// export function MembersInfoCard({team}: TeamInfoProps) {
//   return (
//  <Card className="md:col-span-2">
//    <CardHeader>
//        <CardTitle>Team Members</CardTitle>
//    </CardHeader>
//    <CardContent>
//        <div className="flex flex-wrap gap-2">
//            {team.members.map((member) => (
//                <Badge key={member} variant="secondary">
//                    {member}
//                </Badge>
//            ))}
//        </div>
//        <div className="mt-4">
//            <Button>Add Member</Button>
//        </div>
//    </CardContent>
// </Card>
//   )
// }

interface EloGraphProps {
    glickoHistory: any
}

export function EloGraph({ glickoHistory }: EloGraphProps) {
    // Format the revisionDate to a more readable format if necessary
    const formattedData = glickoHistory.map(entry => ({
        ...entry,
        revisionDate: new Date(entry.revisionDate).toLocaleDateString()
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle>ELO History</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={formattedData}>
                        <XAxis dataKey="revisionDate" />
                        <YAxis />
                        <Tooltip />
                        <Line 
                            type="monotone" 
                            dataKey="glicko" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

interface MatchHistoryProps {
    index: MatchData
}

interface MatchData {
    data: any
}

export function MatchHistoryCard(props: MatchHistoryProps) {
    return(
        <div>
                        <p className='mr-5 text-xl font-bold '>{props.index.data.teamOne.name}</p>
                        <p className='mr-5 text-xl font-bold'>VS</p>
                        <p className='mr-5 text-xl font-bold'> {props.index.data.teamTwo.name}</p>
                        <p className='mr-5 text-lg'> Match One: {props.index.data.submissionOne.validity}</p>
                        <p className='mr-5 text-lg'>Match Two: {props.index.data.submissionTwo.validity}</p>
                        <p className='mr-5 text-red-600 text-lg'><span className="text-white">Result:</span> Loss</p>
                        <p className='mr-5 text-lg'>Match Type: {props.index.data.reason}</p>
                        <p className='mr-5 cotext-lg'>Glicko: {Math.floor(props.index.data.teamOne.glicko)}</p>
                        <p className='mr-5 text-lg'> Match played: {props.index.data.processedAt.substring(0,10)}</p>
                        <p className='mr-5 text-lg'>  total matches: {props.index.data.teamOne.matchesPlayed} </p>
                        <Button className="ml-auto">Replay</Button>
                    </div>  )
}