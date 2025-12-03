'use client';

import React from 'react';

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import useSWR from "swr";
import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { getLeaderboardPublicAll } from '@/api/get';
import { LeaderboardCard } from './LeaderboardCard';
import { useTeamStore } from '../../team/teamStore';
import { StickyLeaderboardCard } from './StickyLeaderboardCard';
import { LoadingBlock } from '@/components/loading-block';
import { ErrorBlock } from '@/components/error-block';

type LeaderboardTableProps = {
	searchTeamName: string;
}

export function LeaderboardTable(props: LeaderboardTableProps) {
	const teamStore = useTeamStore();

	const { data, error } = useSWR(
		getGetLeaderboardAllUrl(), getLeaderboardPublicAll
	);
	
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
		if (!renderedData || !teamStore.team) {
			return -1;
		}
		return renderedData.findIndex(team => team.teamUuid === teamStore.team?.uuid);
	}, [renderedData, teamStore.team]);

	// 1=bottom (our row is downward) | 2=top (our row is upward) | 3=none (our row is onscreen)
	const [myRowLocation, setMyRowLocation] = React.useState<1 | 2 | 3>(3);
	const [myRowElement, setMyRowElement] = React.useState<HTMLTableRowElement | null>(null);

	// sizing/positioning params for the sticky row (SCUFFED)
	const [stickyRowWidth, setStickyRowWidth] = React.useState<number | null>(null);
	const [tableColumnWidths, setTableColumnWidths] = React.useState<number[] | null>(null);

	React.useEffect(() => {
		const handler = () => {
			if (myRowElement) {
				setTableColumnWidths(
					Array.from(myRowElement.querySelectorAll('td')).map(td => td.getBoundingClientRect().width)
				);
				setStickyRowWidth(myRowElement.offsetWidth);
			}
		}
		handler();
		window.addEventListener("resize", handler);
		return () => window.removeEventListener("resize", handler);
	}, [myRowElement]);

	// logic for making curr team's row sticky
	React.useEffect(() => {

		if (!myRowElement) {
			return;
		};

		const handleScroll = () => {
			const myRowRect = myRowElement.getBoundingClientRect();

			// if we are scrolled above it (sticky-bottom)
			if (myRowRect.top > window.innerHeight - myRowRect.height) {
				//console.log(`sticking to bottom (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation(1);

			// if we are scrolled below it (sticky-top)
			} else if (myRowRect.bottom < myRowRect.height) {
				//console.log(`sticking to top (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation(2);

			// we are actually at the correct range (do nothing special)
			} else {
				//console.log(`not sticky (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation(3);
			}
		};
		handleScroll();
		document.addEventListener("scroll", handleScroll);
		return () => {
			document.removeEventListener("scroll", handleScroll);
		};
  }, [error, renderedData, myRowElement]);

	if (error) return <ErrorBlock />;
	if (!data) return <LoadingBlock />;

	return (
		<>
			<Table className='table-fixed'>

				{/* this is so DIGUSTING but its the only way :sob: :sob::sob::sob::sob: */}
				<TableHeader>
					<TableRow>
						<TableHead className="w-16 font-bold text-yellow-400">Rank</TableHead>
						<TableHead className="w-24 font-bold text-yellow-400">Elo</TableHead>
						<TableHead className="w-64 font-bold text-yellow-400">Team</TableHead>
						<TableHead className="w-full font-bold text-yellow-400">Quote</TableHead>
						{teamStore.team && !teamStore.error && <TableHead className="w-48"></TableHead>}
					</TableRow>
				</TableHeader>
				<TableBody>
					{renderedData && renderedData.length > 0?
						renderedData.map((team, i) =>
							<LeaderboardCard 
							key={team.teamUuid}
							ref={i === myTeamIdx? setMyRowElement : null}
							team={team} 
							isMyTeam={i === myTeamIdx} />
						) : (
							<TableRow>
								<TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
									No teams found
								</TableCell>
							</TableRow>
						)
					}
				</TableBody>
			</Table>
			
			{renderedData && myTeamIdx !== -1 && stickyRowWidth && tableColumnWidths &&
				<div 
				style={{width: stickyRowWidth}}
				className={`
					sticky-lb-card 
					${
						myRowLocation === 1? "sticky-bottom" : 
						myRowLocation === 2? "sticky-top" : 
						"hidden"
					}
				`}>
					<StickyLeaderboardCard 
					columnWidths={tableColumnWidths}
					team={renderedData[myTeamIdx]} 
					isMyTeam={myTeamIdx !== -1} />
				</div>
			}
		</>
	);
}