'use client';

import React from 'react';
import useSWR from 'swr';

import './MatchHistory.css';

import { useTeamStore } from '../teamStore';
import { MatchData, TeamInfoProps } from '../types';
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
import { getCurrentTeam, paginateGameMatches, searchGameMatches } from '@/api/bytefight';
import { GameMatchDTO } from '@/api/model';

function getSearchedLogsPage(page: number, teamUuid: string, otherTeam: string, matchType: string, map: string) {
	const searchParams = new URLSearchParams();
	if (otherTeam) {
		searchParams.append('teamSearchParam', otherTeam);
	}
	if (matchType && matchType !== 'ALL') {
		searchParams.append('reason', matchType);
	}

	if (map) {
		searchParams.append('map', map);
	}

	return searchGameMatches({
		page: page,
		size: 10,
		teamUuid: teamUuid,
		teamSearchParam: searchParams.toString()
	})
}

export function MatchHistory({ teamUuid, isPublic, isMyTeam }: TeamInfoProps) {
	const [index, setIndex] = React.useState(0);
	const [totalPages, setTotalPages] = React.useState(0);
	const [otherTeam, setOtherTeam] = React.useState('');
	const [searchMap, setSearchMap] = React.useState('');
	const [matchType, setMatchType] = React.useState('');
	const [isSearching, setIsSearching] = React.useState(false);
	const [searchKey, setSearchKey] = React.useState(0); // Add a key to control when searches happen
	const teamStore = useTeamStore();

	// Use a stable key that doesn't change with typing
	const fetchKey = isSearching
		? `search-${searchKey}-page-${index}`
		: `regular-${isPublic ? 'public' : 'private'}-page-${index}`;


	const { data: matchData, error: matchError } = useSWR(
		fetchKey,
		() => {
			if (isSearching && (otherTeam || matchType)) {
				return getSearchedLogsPage(index, teamUuid, otherTeam, matchType, searchMap);
			} else if (isMyTeam) {
				return paginateGameMatches({
					page: index,
					size: 10,
					teamUuid: teamUuid
				});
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
	}, [isSearching, teamUuid]);

	if (matchError) return <div>Error loading data</div>;

	if (!matchData) return (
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
						matchData.content.map((match: GameMatchDTO) => (
							<MatchHistoryCard
								key={match.id}
								match={match}
								isPublic={isPublic}
								thisTeamUuid={teamUuid}
								ourTeamUuid={teamStore.team ? teamStore.team.uuid : undefined} />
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
	match: GameMatchDTO;
	thisTeamUuid: string;
	ourTeamUuid?: string;
	isPublic: boolean
}
export function MatchHistoryCard({ match, thisTeamUuid, isPublic, ourTeamUuid }: MatchHistoryProps) {
	const playerOrder = match.teamOneUuid === thisTeamUuid ? 'GREEN' : 'BLUE';

	const opponentTeamName = match.teamOneUuid === thisTeamUuid ? match.teamTwoName : match.teamOneName;
	const opponentTeamUuid = match.teamOneUuid === thisTeamUuid ? match.teamTwoUuid : match.teamOneUuid;
	let ourResult;
	switch (match.status) {
		case 'DRAW':
			ourResult = 'DRAW';
			break;
		case 'WAITING':
			ourResult = 'loading';
			break;
		case 'TEAM_ONE_WIN':
			ourResult = match.teamOneUuid === ourTeamUuid ? 'WON' : 'LOST';
			break;
		case 'TEAM_TWO_WIN':
			ourResult = match.teamTwoUuid === ourTeamUuid ? 'WON' : 'LOST';
			break;
		default:
			ourResult = 'UNKNOWN';
	}

	return (
		<tr>
			<td className="text-nowrap text-ellipsis overflow-hidden">
				<LinkedTeamName teamName={opponentTeamName} teamUuid={opponentTeamUuid} myTeamUuid={ourTeamUuid} />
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
				title={match.status !== "WAITING" ? new Date(match.processedAt).toLocaleString() : "Processing..."}
				className='match-history-card-info'>
				{match.status !== "WAITING" ?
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