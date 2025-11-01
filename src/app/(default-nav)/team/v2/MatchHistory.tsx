'use client';

import React from 'react';
import useSWR from 'swr';
import { ClockIcon, MoveUpRightIcon, XIcon } from 'lucide-react';

import './MatchHistory.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ArrowNav from '@/components/ui/arrow_nav';
import LinkedTeamName from '@/components/linked-team-name';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SquareLoader } from 'react-spinners';

import { useTeamStore } from '../teamStore';
import { TeamInfoProps, MATCH_TYPES } from '../types';
import { statusColors, timeAgo } from '../../util/util';
import { TeamPageCard } from './Card';

import { paginateGameMatches, searchGameMatches } from '@/api/bytefight';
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
		size: 20,
		teamUuid: teamUuid,
		teamSearchParam: searchParams.toString()
	})
}

export function MatchHistory({ teamUuid, isPublic }: TeamInfoProps) {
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
			} else {
				return paginateGameMatches({
					page: index,
					size: 20,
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

	if (matchError) return (
		<TeamPageCard title="Match History">
			<div className='flex flex-col py-8'>
				<XIcon className='text-4xl mx-auto mb-2 text-destructive' />
				<p className='text-secondary-foreground text-center'>Failed to Load Matches!</p>
				<p className='text-sm text-muted-foreground text-center'>Maybe refresh?</p>
			</div>
		</TeamPageCard>
	);

	return (
		<TeamPageCard title="Match History">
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

			{matchData?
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
				:
				<div className='flex flex-col gap-2 py-4'>
					<SquareLoader className='mx-auto' color='hsl(var(--primary))' />
					<p className='text-muted-foreground text-center'>Loading Matches</p>
				</div>
			}

			<ArrowNav index={index} setIndex={setIndex} pages={totalPages} />
		</TeamPageCard>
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
			ourResult = match.teamOneUuid === thisTeamUuid? 'WON' : 'LOST';
			break;
		case 'TEAM_TWO_WIN':
			ourResult = match.teamTwoUuid === thisTeamUuid? 'WON' : 'LOST';
			break;
		default:
			ourResult = 'UNKNOWN';
	}

	return (
		<tr>
			<td className="text-nowrap text-ellipsis overflow-hidden">
				<LinkedTeamName teamName={opponentTeamName} teamUuid={opponentTeamUuid} />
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
					<ClockIcon className='mx-auto opacity-50' />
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