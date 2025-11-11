"use client"

import React from 'react';
import { SearchFilter } from './SearchFilter';
import { LeaderboardTable } from './LeaderboardTable';
import { useIsMobile } from '@/hooks/use-mobile';
import { LeaderboardMobile } from './mobile/LeaderboardMobile';

export default function LeaderboardMain() {

	const [searchTeamName, setSearchTeamName] = React.useState("");
	const isMobile = useIsMobile();

	if (isMobile) {
		return (
			<div>
				<SearchFilter
				handleSearch={(val: string) => setSearchTeamName(val)}
				handleClearSearch={() => setSearchTeamName("")} />
				<br />
				<LeaderboardMobile searchTeamName={searchTeamName} />
			</div>
		);
	}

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

