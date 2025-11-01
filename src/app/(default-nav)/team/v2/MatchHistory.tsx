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
import { searchGameMatches } from '@/api/bytefight';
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
	
	return searchGameMatches({
		page: page,
		size: PAGE_SIZE,
		teamUuid: teamUuid,
		teamSearchParam: filterOtherTeam || undefined,
		reason: filterMatchType === 'ALL'? undefined : filterMatchType,
		map: filterMap || undefined,
	})
}

export function MatchHistory({ teamUuid, isPublic }: TeamInfoProps) {

	const tableRef = React.useRef<HTMLTableElement>(null);
	// to keep height of the left card consistent during loading/error states
	const [tablePreviousHeight, setTablePreviousHeight] = React.useState<number>(0);

	const [pageIndex, setPageIndex] = React.useState<number>(0);
	const [totalPages, setTotalPages] = React.useState<number>(0);

	const [filterOtherTeam, setFilterOtherTeam] = React.useState<string>('');
	const [filterMatchType, setFilterMatchType] = React.useState<MatchType_t>('ALL');
	const [filterMap, setFilterMap] = React.useState<Map_t | ''>('');
	
	const computeSwrKey = React.useCallback(() => {
		return `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}-p${pageIndex}`;
	}, [teamUuid, filterOtherTeam, filterMap, filterMatchType, pageIndex]);

	// update key whenever map/matchtype changes. we dont do this for filterOtherTeam since thats a text input
	React.useEffect(() => setSwrKey(computeSwrKey()), [filterMatchType, filterMap, teamUuid, computeSwrKey]);
	
	const [swrKey, setSwrKey] = React.useState<string>(computeSwrKey());
	const {data: matchData, isLoading, error} = useSWR(
		swrKey,
		() => getSearchedLogsPage(pageIndex, teamUuid, filterOtherTeam, filterMatchType, filterMap)
	);
	React.useEffect(() => {
		setTotalPages(prev => matchData?.page?.totalPages ?? prev);
		if (tableRef.current) {
			setTablePreviousHeight(tableRef.current.clientHeight);
		}
	}, [matchData]);

	function handleClearFilters(): void {
		if (!filterOtherTeam && (!filterMatchType || filterMatchType === 'ALL') && !filterMap) {
			// alr cleared
			return;
		}

		setFilterOtherTeam('');
		setFilterMatchType('ALL');
		setFilterMap('');
	}

	return (
		<TeamPageCard title="Match History">
			<div className='match-history-filters'>
				<Input
				id="otherTeam"
				value={filterOtherTeam}
				onChange={(e) => setFilterOtherTeam(e.target.value)}
				placeholder="Opponent..." />

				<Select 
				value={filterMap} 
				onValueChange={(value: Map_t) => {
					setPageIndex(0); // reset to first page on filter change
					setFilterMap(value)
				}}>
					<SelectTrigger className='max-w-32'>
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

				<Select 
				value={filterMatchType} 
				onValueChange={(value: MatchType_t) => {
					setPageIndex(0); // reset to first page on filter change
					setFilterMatchType(value)
				}}>
					<SelectTrigger className='max-w-32'>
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

				<div> {/* no div here = button shrinks. idfk lol */}
					<Button variant="outline" size="iconsm" onClick={handleClearFilters}>
						<XIcon />
					</Button>
				</div>
			</div>

			{isLoading? (
				<div className='flex flex-col justify-center gap-2 py-4' style={{height: tablePreviousHeight}}>
					<SquareLoader className='mx-auto' color='hsl(var(--primary))' />
					<p className='text-muted-foreground text-center'>Loading Matches</p>
				</div>
			) : error? (
				<div className='flex flex-col justify-center py-8' style={{height: tablePreviousHeight}}>
					<XIcon className='text-4xl mx-auto mb-2 text-destructive' />
					<p className='text-secondary-foreground text-center'>Failed to Load Matches!</p>
					<p className='text-sm text-muted-foreground text-center'>Maybe refresh?</p>
				</div>
			) : /* else */ (
				<table ref={tableRef} className='match-history-content'>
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