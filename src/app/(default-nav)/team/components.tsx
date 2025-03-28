'use client'

import React, { useEffect } from 'react'

import NewTabLink  from '@/components/NewTabLink'
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from 'react';
import { getPlayersByTeamId, getMyLogsPage, getTeam, getPublicTeamById, getPublicLogsPage, getPublicGlickoHistory, getMyGlickoHistory, getSearchedLogsPage, getStatsByTeamAndReason } from '@/api/get';
import {
  MatchReason,
    MatchSubmissionRequest,
    Page
} from "@/interfaces/interfaces"
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import ArrowNav from '@/components/ui/arrow_nav';
import useSWR, { mutate } from 'swr';
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Dialog,
  DialogTrigger
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { postLeaveTeam, postScrimmage, postSetTeamName, postSetTeamQuote } from '@/api/post';
import LinkedTeamName from '@/components/linked-team-name';
import { useRouter } from 'next/navigation';
import { useTeamStore } from './teamStore';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from 'sonner';
import { Swords } from 'lucide-react';


const MATCH_TYPES = ['ALL', 'LADDER', 'TOURNAMENT', 'VALIDATION', "SCRIMMAGE"];

interface TeamInfoProps {
    session?: any | null
    teamId?: string | null
    isPublic: boolean
}

interface Team {
    name: string;
    creationDateTime: string;
    quote: string;
    glicko: number;
    numberWins: number;
    numberLosses: number;
    numberDraws: number;
    matchesPlayed: number;
    currentSubmissionDTO: SubmissionDTOInfo;
    teamCode: string;
    numberOfPlayers: number;
  }

  interface SubmissionDTOInfo {
    validity: string;
    name: string;
  }


export function TeamInfoCard({session: session, teamId: teamId, isPublic: isPublic}: TeamInfoProps) {
  const { data: team, error } = isPublic && teamId ? useSWR('/api/v1/team/team?teamId=' + teamId, () => getPublicTeamById(teamId)) : useSWR ('/api/v1/team/my-team', () => getTeam(session.access_token));  

  if (error) return <div>Error loading team data</div>;
  if (!team) return <div>Loading...</div>;

  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  };
    
  return (
    <Card>
      <CardHeader>
          <CardTitle>Team Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
          <div className='flex flex-row justify-between'>
            <div>
              <p className="text-sm text-muted-foreground">Team Name</p>
              <p className="text-lg font-medium">{team.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Submission</p>
              <p className="text-lg font-medium">{team.currentSubmissionDTO?.name || "No Submission"}</p>
            </div>
          </div>        
          <div className='flex flex-row justify-between'>
          <div>
                <p className="text-sm text-muted-foreground">Created</p>
                <p className="text-lg font-medium">{formatDateTime(team.creationDateTime)}</p>
            </div>
           <div>
                <p className="text-sm text-muted-foreground">Team Code</p>
                <p className="text-lg font-medium">{team.teamCode}</p>
            </div>
          </div>
          <div className='flex flex-row justify-between'>
              <div>
                  <p className="text-sm text-muted-foreground">Team Quote</p>
                  <p className="text-lg font-medium italic">{team.quote}</p>
              </div>
            <div>
                <p className="text-sm text-muted-foreground">Number Players</p>
                <p className="text-lg font-medium">{team.numberOfPlayers}</p>
            </div>
          </div>
          {!isPublic && 
          <div className='flex flex-row justify-between'>
          <EditTeam jwt={session.access_token} currentName={team.name} currentQuote={team.quote} teamId={team.id}/>
          <ViewSubmission/>
          {/* <LeaveTeam jwt={session.access_token}/> */}
          </div>
          }
      </CardContent>
    </Card>
  )
}

export function ViewSubmission() {
  const competition = 'Snake'
  return (
    <Button asChild variant="outline">
      <Link href={`competitions/${competition}`}>
        View Submission
      </Link>
  </Button>
  )
}

interface LeaveTeamProps {
  jwt: string
}

export function LeaveTeam({jwt}: LeaveTeamProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const clearTeam = useTeamStore(state => state.clearTeam);
  
  const onLeaveTeam = async () => {
    setIsLoading(true);
    try {
      await postLeaveTeam(jwt);
      
      // Update the team store before redirecting
      clearTeam();
      
      // Navigate programmatically
      router.push('/');
    } catch (error) {
      console.error("Error leaving team:", error);
      setIsLoading(false);
    }
  }

  return (
    <Button 
      variant={"destructive"} 
      onClick={onLeaveTeam}
      disabled={isLoading}
    >
      {isLoading ? 'Leaving...' : 'Leave Team'}
    </Button>
  )
}
interface EditTeamProps {
  jwt: any
  currentName: string;
  currentQuote: string;
  teamId: number;
}

export function EditTeam({jwt, currentName, currentQuote, teamId}: EditTeamProps) {
  const maxLength = 100;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState<string>(currentName);
  const [quote, setQuote] = useState<string>(currentQuote);
  const [isSaving, setIsSaving] = useState(false);

  const handleCancel = () => {
      setName(currentName);
      setQuote(currentQuote);
      setError(null); 
      setIsDialogOpen(false);
  };

  const handleSave = async () => {
      if (!name || !quote) return;


      setIsSaving(true);
      setError(null);

      try {
          let nameResult;
          let quoteResult
          let status = true;
          if (name != currentName) {
            nameResult = await postSetTeamName(jwt, teamId, name);
            if (nameResult.setName == "Succesfully updated!") {
                status = true
            } else {
                status = false
            } 
          }
          if (quote != currentQuote) {
            quoteResult = await postSetTeamQuote(jwt, teamId, quote);
          }
          if (status) {
            setIsDialogOpen(false);
          } else {
            setError(nameResult.setName)
          } 
      } catch (error) {
        console.log(error)
          setError("Failed to update. Please try again.");
      } finally {
          if (error) {
              toast.error(error);
          } else {
              toast.success('Team updated successfully');
          }          
          setIsSaving(false);
          mutate('/api/v1/team/my-team');
      }
  }

  return (
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
              <Button onClick={() => {
                  setError(null);
                  setName(currentName);
                  setQuote(currentQuote);
                  setIsDialogOpen(true);
              }}>
               Edit Team
              </Button>
          </DialogTrigger>
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>
                    Edit Team
                  </DialogTitle>
                  <DialogDescription>
                      Make changes to fields. Click save when done.
                  </DialogDescription>
              </DialogHeader>
              <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="name">
                      Name
                  </Label>
                  <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                  />
                  <Label htmlFor="quote">
                      Quote
                  </Label>
                  <Input
                      id="quote"
                      value={quote}
                      onChange={(e) => setQuote(e.target.value.slice(0, maxLength))}
                      placeholder="Enter your quote"
                  />
                  <div className="flex justify-end text-sm text-gray-500">
                  {quote.length}/{maxLength} characters
                </div>
                  {error && <p className="text-sm text-red-600">{error}</p>}
              </div>
              <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                  <Button variant={"outline"} onClick={handleCancel}>
                      Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isSaving || !quote.trim() || !name.trim()}>
                      {isSaving ? "Saving..." : "Save"}
                  </Button>
              </div>
              </DialogFooter>
          </DialogContent>
      </Dialog>
  )
}

export function StatsInfoCard({ session, teamId, isPublic }: TeamInfoProps) {
  const { data: team, error } = isPublic && teamId ? useSWR('/api/v1/team/team?teamId=' + teamId, () => getPublicTeamById(teamId)) : useSWR ('/api/v1/team/my-team', () => getTeam(session.access_token));

  if (error) return <div>Error loading team data</div>;
  if (!team) return <div>Loading...</div>;

  const winRate = team.matchesPlayed?  (team.numberWins / team.matchesPlayed) * 100: 0;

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

export function PieChartCard({ session, teamId, isPublic }: TeamInfoProps) {
  const { data: team, error } = isPublic && teamId 
    ? useSWR('/api/v1/team/team?teamId=' + teamId, () => getPublicTeamById(teamId)) 
    : useSWR('/api/v1/team/my-team', () => getTeam(session.access_token));
  
  const [matchType, setMatchType] = useState('ALL');
  const [winLossData, setWinLossData] = useState<{ name: string; value: number }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const thisTeamId = teamId || team?.id;

  // Fetch stats when match type changes or team data loads
  useEffect(() => {
    const fetchStats = async () => {
      if (!thisTeamId || !matchType) return;
      
      setIsLoading(true);
      try {
        const stats = await getStatsByTeamAndReason(thisTeamId, matchType);
        setWinLossData([
          { name: "Wins", value: stats.numWins || 0 },
          { name: "Losses", value: stats.numLosses || 0 },
          { name: "Draws", value: stats.numDraws || 0 }
        ]);
      } catch (error) {
        console.error("Error fetching stats:", error);
        // Fall back to default team stats if API call fails
        if (team) {
          setWinLossData([
            { name: "Wins", value: team.numberWins },
            { name: "Losses", value: team.numberLosses },
            { name: "Draws", value: team.numberDraws }
          ]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (team && thisTeamId) {
      if (matchType === 'ALL') {
        // For "ALL", use the default team stats
        setWinLossData([
          { name: "Wins", value: team.numberWins },
          { name: "Losses", value: team.numberLosses },
          { name: "Draws", value: team.numberDraws }
        ]);
      } else {
        fetchStats();
      }
    }
  }, [matchType, team, thisTeamId]);

  // Initial data setup when team loads and no specific match type is selected
  useEffect(() => {
    if (team && !winLossData.length) {
      setWinLossData([
        { name: "Wins", value: team.numberWins },
        { name: "Losses", value: team.numberLosses },
        { name: "Draws", value: team.numberDraws }
      ]);
    }
  }, [team, winLossData.length]);

  if (error) return <div>Error loading team data</div>;
  if (!team) return <div>Loading...</div>;

  const COLORS = ['#22c55e', '#ef4444', '#fbbf24']; // green, red, yellow

  return (
    <Card>
      <CardHeader>
        <CardTitle>Win/Loss Ratio</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <Select onValueChange={(value) => setMatchType(value)} defaultValue="ALL">
          <SelectTrigger className="w-[180px] mb-4">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {MATCH_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <p>Loading stats...</p>
          </div>
        ) : winLossData.every(item => item.value === 0) ? (
          <div className="flex h-full items-center justify-center">
            <p>No match data available for this type</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="90%">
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
        )}
      </CardContent>
    </Card>
  );
}

export function EloGraph({ session, teamId, isPublic }: TeamInfoProps) {
    const { data: glickoHistory, error: historyError } = isPublic && teamId ? 
      useSWR('/api/v1/team/public/glicko-history?teamId=' + teamId, () => getPublicGlickoHistory(teamId)) : 
      useSWR('/api/v1/team/glicko-history', () => getMyGlickoHistory(session.access_token));

    if (!glickoHistory) return <div>Loading...</div>;    
    const formattedData = glickoHistory.map((entry: any) => ({
      ...entry,
      revisionDate: new Date(entry.saveDate).toLocaleDateString(),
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
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    );
  }



interface MatchData {
    id: number;
    teamOneName: string;
    teamTwoName: string;
    teamOneId: string;
    teamTwoId: string;
    submissionOneName: string;
    submissionTwoName: string;
    status: string;
    reason: string;
    createdAt: string;
    processedAt: string;
    timesQueued: number;
    map: string;        
}

interface MatchHistoryProps {
    match: MatchData;
    thisTeamName: string;
    isPublic: boolean
    myTeamId?: string | null;
}

export function MatchHistoryCard({ match, thisTeamName, isPublic, myTeamId }: MatchHistoryProps) {
    const processedDate = new Date(match.processedAt);    
    const formattedDate = processedDate.toLocaleDateString();
    const formattedTime = processedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDateTime = `${formattedDate} ${formattedTime}`;
    const playerOrder = match.teamOneName === thisTeamName ? 'GREEN' : 'BLUE';

    let matchStatus = '';
    if (match.status === 'TEAM_ONE_WIN') {
        if (match.teamOneName === thisTeamName) {
            matchStatus = 'Win';
        } else {
            matchStatus = 'Loss';
        }
    } else if (match.status === 'TEAM_TWO_WIN') {
        if (match.teamTwoName === thisTeamName) {
            matchStatus = 'Win';
        } else {
            matchStatus = 'Loss';
        }
    } else if (match.status === 'DRAW') {
        matchStatus = 'Draw';
    } else if (match.status === 'WAITING') {
        matchStatus = 'In Progress';
    } else {
        matchStatus = 'Unknown';
    }

    const statusColors = new Map([
      ['Win', 'text-green-600'],
      ['Loss', 'text-red-600'],
      ['Draw', 'text-yellow-500'],
      ['In Progress', 'text-blue-500'],
      ['Unknown', 'text-gray-500'], // Fallback for unknown statuses
    ]);
    
    return (
        <div className="flex flex-row items-center justify-between space-x-4 p-1">
        
        <div className="flex flex-row items-center space-x-4">
            <LinkedTeamName teamName={match.teamOneName} teamId={match.teamOneId} myTeamId={myTeamId}/>
                <p className='text-xl font-bold'>VS</p>                
                <LinkedTeamName teamName={match.teamTwoName} teamId={match.teamTwoId} myTeamId={myTeamId}/>
                <p className={`text-lg ${statusColors.get(matchStatus) || 'text-gray-500'}`}>
                    <span className="text-white">Result:</span> {matchStatus}
                </p>
                <p className='text-lg'>Match Type: {match.reason}</p>
                <p className='text-lg'>Map: {match.map}</p>
            </div>
            <div className="ml-auto flex items-center space-x-4">
                {match.status !== "WAITING" && <p className='text-lg'>Match played: {formattedDateTime}</p>}
                {isPublic ? null : (
          match.reason !== 'VALIDATION' && match.status !== "WAITING" ? (
            <NewTabLink href={`/match/${match.id}?playerOrder=${playerOrder}&matchStatus=${matchStatus}&teamOne=${match.teamOneName}&teamTwo=${match.teamTwoName}`}>Replay</NewTabLink>
          ) : (
            <p className='text-lg'>No Replay</p>
          )
        )}
            </div>
    </div>
    );
}

export function MatchHistory({ session, teamId, isPublic }: TeamInfoProps) {
  const [index, setIndex] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [otherTeam, setOtherTeam] = useState('');
  const [searchMap, setSearchMap] = useState('');
  const [matchType, setMatchType] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchKey, setSearchKey] = useState(0); // Add a key to control when searches happen
  const { hasTeam } = useTeamStore();
  
  // Build the URL for regular data fetching
  const getRegularUrl = () => {
    return isPublic && teamId
      ? `/api/v1/game-match/public/logs/paginated?page=${index}&size=10&teamId=${teamId}`
      : `/api/v1/game-match/my-logs/paginated?page=${index}&size=10`;
  };
  const { data: team, error: teamError } = isPublic && teamId 
    ? useSWR('/api/v1/team/team?teamId=' + teamId, () => getPublicTeamById(teamId)) 
    : useSWR('/api/v1/team/my-team', () => getTeam(session.access_token));

  const { data: myTeam, error: myTeamError } = useSWR(
    session?.access_token ? '/api/v1/team/my-team' : null,
    () => getTeam(session.access_token)
  );

  // Use a stable key that doesn't change with typing
  const fetchKey = isSearching 
    ? `search-${searchKey}-page-${index}` 
    : `regular-${isPublic ? 'public' : 'private'}-page-${index}`;
  
  const { data: matchData, error: matchError } = useSWR(
    fetchKey,
    () => {
      if (isSearching && (otherTeam || matchType)) {           
        return getSearchedLogsPage(index, teamId || team.id, otherTeam, matchType, searchMap);
      } else if (isPublic && teamId) {
        return getPublicLogsPage(index, teamId);
      } else {
        return getMyLogsPage(session.access_token, index);
      }
    }
  );
      
  
  // Handle search button click
  const handleSearch = () => {
    if (otherTeam || matchType) {
      setIndex(0);
      setTotalPages(0);
      sessionStorage.setItem('matchDataPages', '0');
      setIsSearching(true);
      setSearchKey(prev => prev + 1); // Increment to trigger a new search
    }
  };
  
  // Handle clearing search
  const handleClearSearch = () => {
    setOtherTeam('');
    setMatchType('');
    setSearchMap('');
    setIsSearching(false);
    setIndex(0);
    setTotalPages(0);
    sessionStorage.setItem('matchDataPages', '0');
    setSearchKey(prev => prev + 1); // Increment to trigger a new fetch
  };
  
  // Handle Enter key in search field
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  
  useEffect(() => {
    if (matchData?.page?.totalPages && matchData.page.totalPages !== 0) {
      setTotalPages(matchData.page.totalPages);
      sessionStorage.setItem('matchDataPages', matchData.page.totalPages.toString());
    }
  }, [matchData]);
  
  // Reset search when teamId changes
  useEffect(() => {
    if (isSearching) {
      handleClearSearch();
    }
  }, [teamId]);
  
  if (matchError || teamError) return <div>Error loading data</div>;
  
  if (!matchData || !team) return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Match History</CardTitle>
      </CardHeader>
      <CardContent>
        <div>Loading...</div>
      </CardContent>
    </Card>
  );
  
  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>
          <div className="flex flex-row justify-between">
            <p>Match History</p>
            <div className="flex flex-row space-x-4">
              <Input
                id="otherTeam"
                value={otherTeam}
                onChange={(e) => setOtherTeam(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter Opponent Team Name"
              />
              <Input
                id="map"
                value={searchMap}
                onChange={(e) => setSearchMap(e.target.value)}
                placeholder='Enter Map'
              />
              
              <Select onValueChange={(value) => setMatchType(value)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={matchType || "Type"} />
                </SelectTrigger>
                <SelectContent>
                  {MATCH_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={handleSearch}>Search</Button>
              {isSearching && (
                <Button variant="outline" onClick={handleClearSearch}>
                  Clear
                </Button>
              )}
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {matchData.content && matchData.content.length > 0 ? (
          matchData.content.map((match: MatchData) => (
            <MatchHistoryCard 
              key={match.id} 
              match={match} 
              thisTeamName={team.name} 
              isPublic={isPublic} 
              myTeamId={myTeam? myTeam.id : null}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">No matches found</div>
        )}
      </CardContent>
      <ArrowNav index={index} setIndex={setIndex} pages={totalPages} />
    </Card>
  );
}

  function formatDateTime(dateTimeString: string) {
    const options: Intl.DateTimeFormatOptions = {
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    };
    const date = new Date(dateTimeString);
    return date.toLocaleString(undefined, options);
  }

  interface ScrimmageButtonProps {
    session: any;
    teamId: string | null;
    leaderboard?: boolean;
  }

  export function ScrimmageButton({ session, teamId, leaderboard=false }: ScrimmageButtonProps) {
    const [error, setError] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [selectedMap, setSelectedMap] = useState<string | null>(null);
    const [numScrimmages, setNumScrimmages] = useState<number>(1)
    
    const maps = ["pillars", "great_divide", "cage", "empty", "empty_large", "ssspline", "combustible_lemons", "arena", "ladder", "compasss", "recurve", "ssspiral", "diamonds", "attrition"];

    const { data: myTeam, error: myTeamError } = useSWR(
      session?.access_token ? '/api/v1/team/my-team' : null,
      () => getTeam(session.access_token)
    );
    const isSelf = !teamId;
    if (!teamId) {
      teamId = myTeam?.id;
    }

    const handleCancel = () => {
      setError(null);
      setIsDialogOpen(false);
      setSelectedMap(null);
    };
  
    const handleSubmit = async () => {
      if (!selectedMap || !myTeam) {
        setError("Please select a map and ensure you have a team.");
        return;
      }

  
      setIsUploading(true);
      setError(null);

      const result = await postScrimmage(session.access_token, Number(teamId), numScrimmages, selectedMap);
      console.log(result)
  
      if (!result.title) {
        setIsDialogOpen(false);
        toast.success("Successfully submitted scrimmages");
      } else {
        setIsDialogOpen(false);
        toast.error("Submissions failed: " + result.detail);
      }

      setIsUploading(false);
    };
  
    return (
      <>
        {myTeam && !myTeam.error &&
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setError(null);
                setIsDialogOpen(true);
              }}>
                {leaderboard ?
                  <Swords/>
                  :
                  isSelf ? "Self Scrimmage": "Scrimmage"
                }
              </Button>
            </DialogTrigger>   
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Scrimmage</DialogTitle>
                <DialogDescription>Submit a scrimmage against {isSelf? "yourself": "an opponent"}</DialogDescription>
              </DialogHeader>
              <Label>
                Map
              </Label>
              <Select onValueChange={setSelectedMap}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a map" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {maps.map((mapName) => (
                      <SelectItem key={mapName} value={mapName}>
                        {mapName.replace("_", " ")}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Label>
                Number of Scrimmages
              </Label>
              <Input
                type="number"
                value={numScrimmages}
                onChange={(e) => setNumScrimmages(Math.max(1, Number(e.target.value) || 1))}
                min={1}
                max={10}
                className="w-[180px]"
              />
              {error && <p className="text-red-500">{error}</p>}
              <DialogFooter>
                <div className="flex flex-row gap-4 justify-end">
                  <Button variant={"outline"} onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button disabled={isUploading} onClick={handleSubmit}>
                    {isUploading ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      </>
    );
  }