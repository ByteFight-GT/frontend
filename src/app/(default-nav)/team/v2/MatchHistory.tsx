'use client';

import React from 'react';
import { ClockIcon, MoveUpRightIcon, XIcon } from 'lucide-react';

import './MatchHistory.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ArrowNav from '@/components/ui/arrow_nav';
import LinkedTeamName from '@/components/linked-team-name';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SquareLoader } from 'react-spinners';

import { TeamInfoProps, MATCH_TYPES, MAPS, MatchType_t, Map_t } from '../types';
import { statusColors, timeAgo } from '../../util/util';
import { TeamPageCard } from './Card';

import useSWR from 'swr';
import { paginateGameMatches, searchGameMatches } from '@/api/bytefight';
import { GameMatchDTO } from '@/api/model';

const PAGE_SIZE = 20;
function getSearchedLogsPage(
	page: number, 
	teamUuid: string, 
	filterOtherTeam: string, 
	filterMatchType: MatchType_t, 
	filterMap: Map_t | ''
) {
	const searchParams = new URLSearchParams();
	if (filterOtherTeam) {
		searchParams.append('teamSearchParam', filterOtherTeam);
	}
	if (filterMatchType && filterMatchType !== 'ALL') {
		searchParams.append('reason', filterMatchType);
	}
	if (filterMap) {
		searchParams.append('map', filterMap);
	}
	
	console.log(`making request with filters team=${filterOtherTeam} type=${filterMatchType} map=${filterMap}`);
	
	// test
	return paginateGameMatches({
		page: page,
		size: PAGE_SIZE,
		teamUuid: teamUuid,
	})
	
	return searchGameMatches({
		page: page,
		size: PAGE_SIZE,
		teamUuid: teamUuid,
		teamSearchParam: searchParams.toString()
	})
}

export function MatchHistory({ teamUuid, isPublic }: TeamInfoProps) {

	const [pageIndex, setPageIndex] = React.useState<number>(0);
	const [totalPages, setTotalPages] = React.useState<number>(0);

	const [filterOtherTeam, setFilterOtherTeam] = React.useState<string>('');
	const [filterMatchType, setFilterMatchType] = React.useState<MatchType_t>('ALL');
	const [filterMap, setFilterMap] = React.useState<Map_t | ''>('');
	
	const computeSwrKey = React.useCallback(() => {
		return `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}`;
	}, [teamUuid, filterOtherTeam, filterMap, filterMatchType]);

	// update key whenever map/matchtype changes. we dont do this for filterOtherTeam since thats a text input
	React.useEffect(() => setSwrKey(computeSwrKey()), [filterMatchType, filterMap, teamUuid, computeSwrKey]);
	
	const [swrKey, setSwrKey] = React.useState<string>(computeSwrKey());
	const {data: matchData, isLoading, error} = useSWR(
		swrKey,
		() => getSearchedLogsPage(pageIndex, teamUuid, filterOtherTeam, filterMatchType, filterMap)
	);
	React.useEffect(() => {
		setTotalPages(matchData?.page?.totalPages ?? 0);
	}, [matchData]);

	function handleClearFilters(): void {
		if (!filterOtherTeam && !filterMatchType && !filterMap) {
			// alr cleared
			return;
		}

		setFilterOtherTeam('');
		setFilterMatchType('ALL');
		setFilterMap('');
		setPageIndex(0);
		setTotalPages(0);
		sessionStorage.setItem('matchDataPages', '0');
	}

	return (
		<TeamPageCard title="Match History">
			<div className='match-history-filters'>
				<Input
				id="otherTeam"
				value={filterOtherTeam}
				onChange={(e) => setFilterOtherTeam(e.target.value)}
				placeholder="Opponent..." />

				<Select onValueChange={(value: Map_t) => setFilterMap(value)}>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder={filterMap || "Map"} />
					</SelectTrigger>
					<SelectContent>
						{MAPS.map(m => (
							<SelectItem key={m} value={m}>
								{m}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Select onValueChange={(value: MatchType_t) => setFilterMatchType(value)}>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder={filterMatchType || "Type"} />
					</SelectTrigger>
					<SelectContent>
						{Object.entries(MATCH_TYPES).map(([key, value]) => (
							<SelectItem key={key} value={key}>
								{value}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Button variant="outline" onClick={handleClearFilters}>
					Clear
				</Button>
			</div>

			{isLoading? (
				<div className='flex flex-col gap-2 py-4'>
					<SquareLoader className='mx-auto' color='hsl(var(--primary))' />
					<p className='text-muted-foreground text-center'>Loading Matches</p>
				</div>
			) : error? (
				<TeamPageCard title="Match History">
					<div className='flex flex-col py-8'>
						<XIcon className='text-4xl mx-auto mb-2 text-destructive' />
						<p className='text-secondary-foreground text-center'>Failed to Load Matches!</p>
						<p className='text-sm text-muted-foreground text-center'>Maybe refresh?</p>
					</div>
				</TeamPageCard>
			) : /* else */ (
				<table className='match-history-content'>
					<tbody>
						{matchData?.content && matchData.content.length > 0? (
							matchData.content.map((match: GameMatchDTO) => (
								<MatchHistoryCard
									key={match.id}
									match={match}
									isPublic={isPublic}
									thisTeamUuid={teamUuid} />
							))
						) : (
							<tr className="text-center py-8 text-gray-500"><td>No matches found</td></tr>
						)}
					</tbody>
				</table>			
			)}

			<ArrowNav 
			disableLeft={isLoading}
			disableRight={isLoading}
			index={pageIndex} 
			setIndex={setPageIndex} 
			pages={totalPages} />
		</TeamPageCard>
	);
}

export interface MatchHistoryProps {
	match: GameMatchDTO;
	thisTeamUuid: string;
	ourTeamUuid?: string;
	isPublic: boolean
}
export function MatchHistoryCard({ match, thisTeamUuid, isPublic }: MatchHistoryProps) {
	const playerOrder = match.teamOneUuid === thisTeamUuid ? 'GREEN' : 'BLUE';

	const opponentTeamName = match.teamOneUuid === thisTeamUuid ? match.teamTwoName : match.teamOneName;
	const opponentTeamUuid = match.teamOneUuid === thisTeamUuid ? match.teamTwoUuid : match.teamOneUuid;
	let thisTeamResult;
	switch (match.status) {
		case 'DRAW':
			thisTeamResult = 'DRAW';
			break;
		case 'WAITING':
			thisTeamResult = 'WAITING';
			break;

		// using doubleeq for these two cuz for some reason thisTeamUuid is `object`??
		// ^ it originates from page.tsx for /team/[...uuid] but im too scared to cast in case it stringifies `undefined` lol.
		case 'TEAM_ONE_WIN':
			thisTeamResult = match.teamOneUuid == thisTeamUuid? 'WON' : 'LOST';
			break;
		case 'TEAM_TWO_WIN':
			thisTeamResult = match.teamTwoUuid == thisTeamUuid? 'WON' : 'LOST';
			break;
			
		default:
			thisTeamResult = 'UNKNOWN';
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
						'--color': statusColors.get(thisTeamResult) || 'var(--muted-foreground)'
					} as React.CSSProperties}>
					{thisTeamResult}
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
								href={`/match/${match.id}?playerOrder=${playerOrder}&matchStatus=${thisTeamResult}&teamOne=${match.teamOneName}&teamTwo=${match.teamTwoName}`}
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