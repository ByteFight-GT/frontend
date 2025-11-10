"use client"

import React from 'react';
import { SearchFilter } from './SearchFilter';
import { LeaderboardTable } from './LeaderboardTable';

export default function LeaderboardMain() {

	const [searchTeamName, setSearchTeamName] = React.useState("");

	return (
		<div>
			<SearchFilter
			handleSearch={(val: string) => setSearchTeamName(val)}
			handleClearSearch={() => setSearchTeamName("")} />
			<br />
			<LeaderboardTable searchTeamName={searchTeamName} />
		</div>
	)
}

