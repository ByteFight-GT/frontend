"use client"

import React from 'react';
import { SearchFilter } from './SearchFilter';
import { LeaderboardTable } from './LeaderboardTable';

export default function LeaderboardMain() {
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
			<SearchFilter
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

