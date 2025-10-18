'use client';

import React from 'react';
import useSWR from 'swr';

import './MatchHistory.css';

import { useTeamStore } from '../teamStore';
import { MatchData, TeamInfoProps } from '../types';
import { getMyLogsPage, getPublicLogsPage, getPublicTeamById, getSearchedLogsPage, getTeam } from '@/api/get';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import ArrowNav from '@/components/ui/arrow_nav';
import LinkedTeamName from '@/components/linked-team-name';
import { MATCH_TYPES } from '../types';
import { TESTDATA_matchHistory } from '../testdata';
import { statusColors, timeAgo } from '../../util/util';
import { ClockIcon, MoveUpRightIcon } from 'lucide-react';

export function MatchHistory({ session, teamId, isPublic }: TeamInfoProps) {
  const [index, setIndex] = React.useState(0);
  const [totalPages, setTotalPages] = React.useState(0);
  const [otherTeam, setOtherTeam] = React.useState('');
  const [searchMap, setSearchMap] = React.useState('');
  const [matchType, setMatchType] = React.useState('');
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchKey, setSearchKey] = React.useState(0); // Add a key to control when searches happen
  const teamStore = useTeamStore();

  const { data: team, error: teamError } = 
		isPublic && teamId? 
			useSWR('/api/v1/team/team?teamId=' + teamId, () => getPublicTeamById(teamId)) :
		session?.access_token?
			useSWR('/api/v1/team/my-team', () => getTeam(session?.access_token)) :
		// else:
			{ data: null, error: 'Unauthorized!' };

  // Use a stable key that doesn't change with typing
  const fetchKey = isSearching 
    ? `search-${searchKey}-page-${index}` 
    : `regular-${isPublic ? 'public' : 'private'}-page-${index}`;
  
	/*
  const { data: matchData, error: matchError } = useSWR(
    fetchKey,
    () => {
      if (isSearching && (otherTeam || matchType)) {           
        return getSearchedLogsPage(index, teamId || team.id, otherTeam, matchType, searchMap);
      } else if (isPublic && teamId) {
        return getPublicLogsPage(index, teamId);
      } else if (session?.access_token) {
        return getMyLogsPage(session.access_token, index);
      }
    }
  );
	*/
	const matchData = TESTDATA_matchHistory;
	const matchError = null;
      
  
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
  
  React.useEffect(() => {
    if (matchData?.page?.totalPages && matchData.page.totalPages !== 0) {
      setTotalPages(matchData.page.totalPages);
      sessionStorage.setItem('matchDataPages', matchData.page.totalPages.toString());
    }
  }, [matchData]);
  
  // Reset search when teamId changes
  React.useEffect(() => {
    if (isSearching) {
      handleClearSearch();
    }
  }, [isSearching, teamId]);
  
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
    <div className='match-history-container'>
			<h2 className='text-xl mb-2'>Match History</h2>
			
			<div className='match-history-filters'>
				<Input
				id="otherTeam"
				value={otherTeam}
				onChange={(e) => setOtherTeam(e.target.value)}
				onKeyDown={handleKeyPress}
				placeholder="Opponent..." />
				
				<Input
				id="map"
				value={searchMap}
				onChange={(e) => setSearchMap(e.target.value)}
				placeholder='Map...' />
              
				<Select onValueChange={(value) => setMatchType(value)}>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder={matchType || "Type"} />
					</SelectTrigger>
					<SelectContent>
						{Object.values(MATCH_TYPES).map((type) => (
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

				<table className='match-history-content'>
					<tbody>
						{matchData.content && matchData.content.length > 0 ? (
							matchData.content.map((match: MatchData) => (
								<MatchHistoryCard 
								key={match.id} 
								match={match} 
								isPublic={isPublic} 
								thisTeamId={team.id} 
								ourTeamId={teamStore.team? teamStore.team.id : undefined} />
							))
						) : (
							<tr className="text-center py-8 text-gray-500"><td>No matches found</td></tr>
						)}
					</tbody>
				</table>

      <ArrowNav index={index} setIndex={setIndex} pages={totalPages} />
    </div>
  );
}

export interface MatchHistoryProps {
  match: MatchData;
  thisTeamId: number;
  ourTeamId?: number;
  isPublic: boolean
}
export function MatchHistoryCard({ match, thisTeamId, isPublic, ourTeamId }: MatchHistoryProps) {
	const playerOrder = match.teamOneId === thisTeamId ? 'GREEN' : 'BLUE';

	const opponentTeamName = match.teamOneId === thisTeamId? match.teamTwoName : match.teamOneName;
	const opponentTeamId = match.teamOneId === thisTeamId? match.teamTwoId : match.teamOneId;
	let ourResult;
	switch (match.status) {
		case 'DRAW':
			ourResult = 'DRAW';
			break;
		case 'WAITING':
			ourResult = 'loading';
			break;
		case 'TEAM_ONE_WIN':
			ourResult = match.teamOneId === ourTeamId? 'WON' : 'LOST';
			break;
		case 'TEAM_TWO_WIN':
			ourResult = match.teamTwoId === ourTeamId? 'WON' : 'LOST';
			break;
		default:
			ourResult = 'UNKNOWN';
	}

	return (
		<tr>
			<td className="text-nowrap text-ellipsis overflow-hidden">
				<LinkedTeamName teamName={opponentTeamName} teamId={opponentTeamId} myTeamId={ourTeamId}/>
			</td>

			<td>
				<div 
				className="match-history-card-statustext"
				style={{
					'--color': statusColors.get(ourResult) || 'var(--muted-foreground)'
				} as React.CSSProperties}>
					{ourResult}
				</div>
			</td>

			<td className='match-history-card-info'>
				{match.reason}
			</td>
			<td className='match-history-card-info'>
				{match.map}
			</td>

			<td 
			title={match.status !== "WAITING"? new Date(match.processedAt).toLocaleString()  : "Processing..."}
			className='match-history-card-info'>
				{match.status !== "WAITING"?
					timeAgo(new Date(match.processedAt))
					:
					<ClockIcon />
				}
			</td>

			<td>
				<div className='flex justify-end'>
					{!isPublic && match.reason !== 'VALIDATION' && match.status !== "WAITING" &&
						<Button variant="ghost" size="iconsm">
							<a 
							href={`/match/${match.id}?playerOrder=${playerOrder}&matchStatus=${ourResult}&teamOne=${match.teamOneName}&teamTwo=${match.teamTwoName}`}
							target="_blank" 
							rel="noopener noreferrer">
								<MoveUpRightIcon color="hsl(var(--muted-foreground))" />
							</a>
						</Button>
					}
				</div>
			</td>
		</tr>
	);
}