import React from 'react';

import useSWR from "swr";
// import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { getLeaderboardPublicAll } from '@/api/get';
import { useTeamStore } from '@/app/(default-nav)/team-utils/teamStore';
import { LoadingBlock } from '@/components/loading-block';
import { ErrorBlock } from '@/components/error-block';
import { LeaderboardCardMobile } from './LeaderboardCardMobile';

import {
  getGetLadderLeaderboardByCompetitionUrl,
  getLadderLeaderboardByCompetition,
} from "@/api/bytefight";
import { useCompetition } from '../../../components/CompetitionProvider';


type LeaderboardMobileProps = {
	ladderSlug: string;
	searchTeamName: string;
};

export const LeaderboardMobile = (props: LeaderboardMobileProps) => {
	const teamStore = useTeamStore();
	
	const competition = useCompetition();
	const competitionSlug = competition.slug;

	const { data, error } = useSWR(
    	competitionSlug && props.ladderSlug
      ? [competitionSlug, props.ladderSlug]
      : null,
    ([competitionSlug, ladderSlug]) =>
      getLadderLeaderboardByCompetition(competitionSlug, ladderSlug),
  );
	
	// filtering data client-side cuz why not lol
	const renderedData = React.useMemo(() => {
		if (!data) {
			return [];
		}
		const filteredData =
			props.searchTeamName.trim() === ""
				? data
				: data.filter((team) =>
			team.teamName.toLowerCase().includes(props.searchTeamName.toLowerCase()),
				);

		return filteredData
			.map((team) => ({
				...team,
				glicko: -team.glicko,
			}))
			.sort((a, b) => b.glicko - a.glicko)
			.map((team, index) => ({
				...team,
				rank: index + 1,
			}));
	}, [data, props.searchTeamName]);

	const myTeamIdx = React.useMemo(() => {
		if (!renderedData || !teamStore.teams[competitionSlug]) {
			return -1;
		}
		return renderedData.findIndex(team => team.teamUuid === teamStore.teams[competitionSlug]?.uuid);
	}, [renderedData, teamStore.teams[competitionSlug]]);

	// 1=bottom (our row is downward) | 2=top (our row is upward) | 3=none (our row is onscreen)
	const [myRowLocation, setMyRowLocation] = React.useState<1 | 2 | 3>(3);
	const [myRowElement, setMyRowElement] = React.useState<HTMLDivElement | null>(null);


	// logic for making curr team's row sticky
	React.useEffect(() => {
		if (!myRowElement) {
			return;
		};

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
  }, [error, renderedData, myRowElement]);

	if (error) return <ErrorBlock />;
	if (!data) return <LoadingBlock />;

	return (
		<div className="flex flex-col w-full border-b border-border">
			{renderedData && renderedData.length > 0?
				renderedData.map((team, i) =>
					<LeaderboardCardMobile 
					key={team.teamUuid}
					ref={i === myTeamIdx? setMyRowElement : null}
					team={team} 
					isMyTeam={i === myTeamIdx} />
				) : (
					<div className="w-full text-center py-8 text-muted-foreground">
						No teams found
					</div>
				)
			}
		</div>
	);
};
