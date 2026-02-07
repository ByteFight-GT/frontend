'use client';

import React from 'react';

import useSWR from "swr";
import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { getLeaderboardPublicAll } from '@/api/get';
import { LeaderboardRow } from './LeaderboardRow';
import { useTeamStore } from '../../../../team/teamStore';
import { LoadingBlock } from '@/components/loading-block';
import { ErrorBlock } from '@/components/error-block';
import { LeaderboardDTOType } from '@/api/model';

type LeaderboardTableProps = {
	searchTeamName: string;
}

export function LeaderboardTable(props: LeaderboardTableProps) {
	const teamStore = useTeamStore();

	/*
	const { data, error } = useSWR(
		getGetLeaderboardAllUrl(), getLeaderboardPublicAll
	);
	*/

	// TEST DATA
	const data = React.useMemo(() => ([
		{
			"teamUuid":"02381424-d3bf-4420-bb7a-3fa4b815c646",
			"teamName":"StockChicken",
			"quote":"turds together strong",
			"createdAt":"2025-11-15T21:37:52.892776",
			"type":LeaderboardDTOType.NORMAL,
			"rank":1,
			"glicko":1951.6726281473054,
			"members":["jmo46","tomas_tusha"]
		},
		...Array.from({length: 50}, (_, i) => ({
			teamUuid: i.toString(),
			teamName: `i love the real luv_chicken${i}`,
			quote: "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
			createdAt: "2025-11-21T15:00:24.042197",
			type: i%16 === 0? LeaderboardDTOType.TA_BOT : LeaderboardDTOType.NORMAL,
			rank: 10*i + 2,
			glicko: 1800 - i*5,
			members: ["donald","joe"]
		}))
	]), []);
	const error = null;
	
	// filtering data client-side cuz why not lol
	const renderedData = React.useMemo(() => {
		if (!data) {
			return [];
		}
		if (props.searchTeamName.trim() === "") {
			return data;
		}

		return data.filter(team =>
			team.teamName.toLowerCase().includes(props.searchTeamName.toLowerCase())
		);
	}, [data, props.searchTeamName]);

	const myTeamIdx = React.useMemo(() => {
		return 25; // TESTING PURPOSES ONLY
		if (!renderedData || !teamStore.team) {
			return -1;
		}
		return renderedData.findIndex(team => team.teamUuid === teamStore.team?.uuid);
	}, [renderedData, teamStore.team]);

	// 1=bottom (our row is downward) | 2=top (our row is upward) | 3=none (our row is onscreen)
	const [myRowLocation, setMyRowLocation] = React.useState<'bottom' | 'top' | 'none'>('none');
	const myRowElement = React.useRef<HTMLDivElement | null>(null);

	// logic for making curr team's row sticky
	React.useEffect(() => {
		const handleScroll = () => {
			if (!myRowElement.current) {
				return;
			};

			const myRowRect = myRowElement.current.getBoundingClientRect();

			// if we are scrolled above it (sticky-bottom)
			if (myRowRect.top > window.innerHeight - myRowRect.height) {
				//console.log(`sticking to bottom (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation('bottom');

			// if we are scrolled below it (sticky-top)
			} else if (myRowRect.bottom < myRowRect.height) {
				//console.log(`sticking to top (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation('top');

			// we are actually at the correct range (do nothing special)
			} else {
				//console.log(`not sticky (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation('none');
			}
		};

		handleScroll();
		document.addEventListener("scroll", handleScroll);
		return () => document.removeEventListener("scroll", handleScroll);
  }, [error, renderedData, myRowElement]);

	if (error) return <ErrorBlock />;
	if (!data) return <LoadingBlock />;

	return (
		<>
			{myRowLocation === 'top' &&
				<div className={`
					leaderboard-table-row${teamStore.hasTeam? '' : '-no-scrim'}
					sticky-lb-card sticky-top
				`}>
					<LeaderboardRow
					isMyTeam={true} 
					team={renderedData[myTeamIdx]} />
				</div>
			}

			<div className='leaderboard-table'>
				<div className='leaderboard-table-row font-bold text-yellow-400'>
					<div>Rank</div>
					<div>Elo</div>
					<div>Team</div>
					<div>Quote</div>
					{teamStore.hasTeam && <div>Scrimmage</div>}
				</div>
				{renderedData && renderedData.length > 0?
					renderedData.map((team, i) =>
						<div
						key={team.teamUuid}
						ref={i === myTeamIdx? myRowElement : null}
						className={`
							leaderboard-table-row${teamStore.hasTeam? '' : '-no-scrim'}
							${i === myTeamIdx? 'my-lb-card ' : ''}
							${team.type === 'TA_BOT'? 'ta-lb-card' : ''}
							border-t border-border
						`}>
							<LeaderboardRow
							team={team} 
							isMyTeam={i === myTeamIdx} />
						</div>
					) : (
						<div className="text-center py-8 text-muted-foreground">
							No teams found
						</div>
					)
				}
			</div>
			
			{myRowLocation === 'bottom' &&
				<div className={`
					leaderboard-table-row${teamStore.hasTeam? '' : '-no-scrim'}
					sticky-lb-card sticky-bottom
				`}>
					<LeaderboardRow
					isMyTeam={true}
					team={renderedData[myTeamIdx]} />
				</div>
			}
		</>
	);
}