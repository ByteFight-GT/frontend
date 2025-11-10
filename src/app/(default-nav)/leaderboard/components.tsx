"use client"

import React from 'react';
import './leaderboard.css';

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import useSWR from "swr";
import { Input } from '@/components/ui/input';
import { Button } from "@/components/ui/button";
import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { getLeaderboardPublicAll } from '@/api/get';
import { LeaderboardCard } from './v2/LeaderboardCard';
import { useTeamStore } from '../team/teamStore';
import { StickyLeaderboardCard } from './v2/StickyLeaderboardCard';
import { set } from 'zod';

export default function WholeLeaderboard() {
	const [teamName, setTeamName] = React.useState("");
	const [isSearching, setIsSearching] = React.useState(false);
	const [searchKey, setSearchKey] = React.useState("");

	const handleSearch = () => {
		if (teamName) {
			setIsSearching(true);
			setSearchKey(prev => prev + 1);
		}
	}

	const handleClearSearch = () => {
		setIsSearching(false);		
		setSearchKey(prev => prev + 1)
		setTeamName("");
	}

	return (
		<div>
			<SearchTeam
			teamName={teamName}
			setTeamName={setTeamName}
			handleSearch={handleSearch}
			handleClearSearch={handleClearSearch}
			isSearching={isSearching} />
			<br />
			<LeaderboardTable teamName={teamName} isSearching={isSearching}/>
		</div>
	)
}

export function SearchTeam({ 
	teamName, 
	setTeamName, 
	handleSearch, 
	handleClearSearch, 
	isSearching
}: { 
	teamName: string;
	setTeamName: (value: string) => void;
	handleSearch: () => void;
	handleClearSearch: () => void;
	isSearching: boolean;
}) { 
	return (
		<div className="flex flex-row space-x-4">
			<Input
				type="text"
				placeholder="Search for a team"
				className="w-64"
				value={teamName}
				onChange={(e) => setTeamName(e.target.value)}
			/>
			 <Button onClick={handleSearch}>Search</Button>
			{isSearching && (
				<Button variant="outline" onClick={handleClearSearch}>
					Clear
				</Button>
			)}
		</div>
	)
}

export function LeaderboardTable({
	teamName,
	isSearching
}: {
	teamName: string;
	isSearching: boolean;
}) {
	const teamStore = useTeamStore();

	const { data, error } = useSWR(
		getGetLeaderboardAllUrl(), getLeaderboardPublicAll
	);

	const myTeamIdx = React.useMemo(() => {
		if (!data || !teamStore.team) {
			return -1;
		}
		return 20; // TEST
		return data.findIndex(team => team.teamUuid === teamStore.team?.uuid);
	}, [data, teamStore.team]);
	
	// If searching, filter the teams by name
	/*
	if (isSearching && teamName) {
		const searchTermLower = teamName.toLowerCase();
		data = data.content!.filter((team: LeaderboardDTO) => 
			team.teamName.toLowerCase().includes(searchTermLower)
		);
	}
	*/

	// 1=bottom (our row is downward) | 2=top (our row is upward) | 3=none (our row is onscreen)
	const [myRowLocation, setMyRowLocation] = React.useState<1 | 2 | 3>(3);
	const [myRowElement, setMyRowElement] = React.useState<HTMLTableRowElement | null>(null);

	// sizing/positioning params for the sticky row (SCUFFED)
	const [stickyRowWidth, setStickyRowWidth] = React.useState<number | null>(null);
	const [tableColumnWidths, setTableColumnWidths] = React.useState<number[] | null>(null);

	React.useEffect(() => {
		const handler = () => {
			if (myRowElement) {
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

		setTableColumnWidths(
			Array.from(myRowElement.querySelectorAll('td')).map(td => td.getBoundingClientRect().width)
		);

		const handleScroll = () => {
			const myRowRect = myRowElement.getBoundingClientRect();

			const rowTop = myRowRect.top;
			const rowBottom = myRowRect.bottom;
			const rowHeight = myRowRect.height;

			// if we are scrolled above it (sticky-bottom)
			if (rowTop > window.innerHeight - rowHeight) {
				//console.log(`sticking to bottom (rowTop=${rowTop}, rowBottom=${rowBottom}, rowHeight=${rowHeight})`);
				setMyRowLocation(1);

			// if we are scrolled below it (sticky-top)
			} else if (rowBottom < rowHeight) {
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
		return () => document.removeEventListener("scroll", handleScroll);
  }, [error, data, myRowElement]);

	if (error) return <div>Error loading leaderboard data</div>;
	if (!data) return <div>Loading...</div>;

	return (
		<>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="lg:w-16 font-bold text-yellow-400">Rank</TableHead>
						<TableHead className="lg:w-24 font-bold text-yellow-400">Elo</TableHead>
						<TableHead className="font-bold text-yellow-400">Team</TableHead>
						<TableHead className="font-bold text-yellow-400">Quote</TableHead>
						{/* no header for scrimmage btn */}
					</TableRow>
				</TableHeader>
				<TableBody>
					{data && data.length > 0?
						data.map((team, i) =>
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
			
			{data && myTeamIdx !== -1 && stickyRowWidth && tableColumnWidths &&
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
					team={data[myTeamIdx]} 
					isMyTeam={myTeamIdx !== -1} />
				</div>
			}
		</>
	);
}