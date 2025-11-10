"use client"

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
import { Input } from '@/components/ui/input';
import { Button } from "@/components/ui/button";
import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { LeaderboardDTO } from "@/api/model";
import { getLeaderboardPublicAll } from '@/api/get';
import { LeaderboardCard } from './v2/LeaderboardCard';
import { useTeamStore } from '../team/teamStore';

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
		<div className="space-y-4">
			<SearchTeam
				teamName={teamName}
				setTeamName={setTeamName}
				handleSearch={handleSearch}
				handleClearSearch={handleClearSearch}
				isSearching={isSearching} />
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

	if (error) return <div>Error loading leaderboard data</div>;
	if (!data) return <div>Loading...</div>;
	
	// If searching, filter the teams by name
	/*
	if (isSearching && teamName) {
		const searchTermLower = teamName.toLowerCase();
		data = data.content!.filter((team: LeaderboardDTO) => 
			team.teamName.toLowerCase().includes(searchTermLower)
		);
	}
		*/

	return (
		<div className="flex flex-col gap-4">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="pl-0 lg:w-16 font-bold text-yellow-400">Rank</TableHead>
						<TableHead className="lg:w-24 font-bold text-yellow-400">Elo</TableHead>
						<TableHead className="font-bold text-yellow-400">Team</TableHead>
						<TableHead className="font-bold text-yellow-400">Quote</TableHead>
						{/* no header for scrimmage btn */}
					</TableRow>
				</TableHeader>
				<TableBody>
					{data?.length > 0 ? (
						data.map((team: LeaderboardDTO) => (
							<LeaderboardCard 
							key={team.teamUuid}
							team={team} 
							isMyTeam={teamStore.team?.uuid === team.teamUuid} />
						))
					) : (
						<TableRow>
							<TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
								No teams found
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}