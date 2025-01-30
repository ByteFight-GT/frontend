'use client'

import React, { useEffect } from 'react'

import NewTabLink  from '@/components/NewTabLink'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from 'react';
import { getGlickoHistory, getMyLogsPage, getTeam } from '@/api/get';
import {
    Page
} from "@/interfaces/interfaces"
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import ArrowNav from '@/components/ui/arrow_nav';
import { get } from 'http';

interface TeamInfoProps {
    session: any
}

interface Team {
    name: string;
    created: string;
    quote: string;
    glicko: number;
    numberWins: number;
    numberLosses: number;
    numberDraws: number;
    matchesPlayed: number;
  }

export function TeamInfoCard({session: session}: TeamInfoProps) {
    const [team, setTeam] = useState<Team | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        const teamData = await getTeam(session.access_token);
        setTeam(teamData);
      };
  
      fetchData();
    }, [session.access_token]);
  
    if (!team) {
      return <div>Loading...</div>;
    }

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

export function StatsInfoCard({session: session}: TeamInfoProps) {
    const [team, setTeam] = useState<Team | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        const teamData = await getTeam(session.access_token);
        setTeam(teamData);
      };
  
      fetchData();
    }, [session.access_token]);
  
    if (!team) {
      return <div>Loading...</div>;
    }
  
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
                <p className="text-lg font-medium">{team.glicko.toFixed(2)}</p>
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

export function PieChartCard({ session: session }: TeamInfoProps) {
    const [winLossData, setWinLossData] = useState<{ name: string; value: any; }[]>([]);

    useEffect(() => {
      const fetchData = async () => {
        const team = await getTeam(session.access_token);
        const data = [
          { name: "Wins", value: team.numberWins },
          { name: "Losses", value: team.numberLosses },
          { name: "Draws", value: team.numberDraws }
        ];
        setWinLossData(data);
      };
  
      fetchData();
    }, [session.access_token]);
  
    if (!winLossData) {
      return <div>Loading...</div>;
    } 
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

interface EloGraphProps {
    glickoHistory: any
}

export function EloGraph({session: session} : TeamInfoProps) {
    // Format the revisionDate to a more readable format if necessary
    const [glickoHistory, setGlickoHistory] = useState([]);

    useEffect(() => {
      const fetchData = async () => {
        const team = await getTeam(session.access_token);
        const history = await getGlickoHistory(team.id, session.access_token);
        const formattedData = history.map((entry: any) => ({
          ...entry,
          revisionDate: new Date(entry.saveDate).toLocaleDateString(),
        }));
        setGlickoHistory(formattedData);
      };
  
      fetchData();
    }, [session.access_token]);
  
    if (glickoHistory.length === 0) {
      return <div>Loading...</div>;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>ELO History</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={glickoHistory}>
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



interface MatchData {
    id: number;
    teamOneName: String;
    teamTwoName: String;
    submissionOneName: String;
    submissionTwoName: String;
    status: string;
    reason: string;
    createdAt: string;
    processedAt: string;
    timesQueued: number;
}

interface MatchHistoryProps {
    match: MatchData;
    this_team_name: string;
}

export function MatchHistoryCard({ match, this_team_name }: MatchHistoryProps) {
    const processedDate = new Date(match.processedAt);
    const formattedDate = processedDate.toLocaleDateString();
    const formattedTime = processedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const playerOrder = match.submissionOneName === this_team_name ? 'GREEN' : 'BLUE';
    let matchStatus = '';
    if (match.status === 'TEAM_ONE_WIN') {
        if (match.teamOneName === this_team_name) {
            matchStatus = 'Win';
        } else {
            matchStatus = 'Loss';
        }
    } else if (match.status === 'TEAM_TWO_WIN') {
        if (match.teamTwoName === this_team_name) {
            matchStatus = 'Win';
        } else {
            matchStatus = 'Loss';
        }
    } else {
        matchStatus = 'Draw';
    }
    
    return (
        <div className="flex flex-row items-center justify-between space-x-4 p-1">
        
        <div className="flex flex-row items-center space-x-4">
                <p className='text-xl font-bold'>{match.teamOneName}</p>
                <p className='text-xl font-bold'>VS</p>
                <p className='text-xl font-bold'>{match.teamTwoName}</p>
                <p className={`text-lg ${matchStatus === 'Win' ? 'text-green-600' : 'text-red-600'}`}>
                    <span className="text-white">Result:</span> {matchStatus}
                </p>
                <p className='text-lg'>Match Type: {match.reason}</p>
            </div>
            <div className="ml-auto flex items-center space-x-4">
                <p className='text-lg'>Match played: {formattedDate} {formattedTime}</p>
                {match.reason !== 'VALIDATION'?
                <NewTabLink href={`/match/${match.id}?playerOrder=${playerOrder}&matchStatus=${matchStatus}`}>Replay</NewTabLink>:
                <p className='text-lg'>No Replay</p>
                }
            </div>
    </div>
    );
}

export function MatchHistory({ access_token } : { access_token: string }) {

    const [matchData, setMatchData] =  useState<Page<MatchData[]>>();
    const [index, setIndex] = useState(0);
    const [pages, setPages] = useState(0);
    const [team_name, setTeamName] = useState('');
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await getMyLogsPage(access_token, index);
                const team = await getTeam(access_token);
                setMatchData(result);
                setPages(result.totalPages);
                setTeamName(team.name);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [index]);

    if (!matchData) {
        return     <Card className="md:col-span-2">
        <CardHeader>
            <CardTitle>Match History</CardTitle>
        </CardHeader>
        <CardContent>
            <div>Loading...</div>
        </CardContent>
        <ArrowNav index={index} setIndex={setIndex} pages={pages}/>
    </Card>
    }

    return (
        <Card className="md:col-span-2">
        <CardHeader>
            <CardTitle>Match History</CardTitle>
        </CardHeader>
        <CardContent>
        {matchData?.content.map((match:any, index:any) => (
                <MatchHistoryCard key={match.id} match={match} this_team_name={team_name}/>
            ))} 
        </CardContent>
        <ArrowNav index={index} setIndex={setIndex} pages={pages}/>
    </Card>
    )
}
