'use client';

import { CitrusIcon } from "lucide-react";
import useSWR from "swr";
import Link from 'next/link';



import { EloDisplay, GLICKO_UNRATED } from "@/components/elo-display";
import { ErrorBlock } from "@/components/error-block";
import { LoadingBlock } from "@/components/loading-block";
import { RankDisplay } from "@/components/rank-display";
import TeamName from "@/components/team-name";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LeaveTeam } from "../../compete/[competition]/team/v2/LeaveTeam";

export function TeamInfoCard() {
	// const { data: team, error, isLoading } = useSWR('/api/v1/team/my-team', getCurrentTeam);


	return (
		<Card>
			<CardHeader>
				<h2>Team & Competition History</h2>
			</CardHeader>

			<CardContent className="space-y-4 mt-4">
				<div>
					<p className="text-sm text-muted-foreground">Coming soon...</p>
					{/* <p className="text-lg font-medium">Active Teams</p> */}
				</div>
				<div>
					{/* <p className="text-sm text-muted-foreground">Former Teams</p> */}
					{/* <p className="text-lg font-medium">Former Teams</p> */}
				</div>
				
			</CardContent>
		</Card>
	)


	// if (!team) {
	// 	return (
	// 		<Card>
	// 			<CardHeader>
	// 				
	// 			</CardHeader>
	// 			<CardContent className="h-full">
	// 				{error && error.status !== 404? // note: as of 19 nov 2025, 404 seems to mean no team
	// 					<ErrorBlock text="Failed to load team information!" /> :
	// 				isLoading?
	// 					<LoadingBlock text="Loading team..." /> :
	// 					<div className="flex flex-col justify-center gap-2 py-4 h-full">
	// 						<CitrusIcon className="text-4xl mx-auto text-primary" />
	// 						<p className="text-sm text-muted-foreground text-center">
	// 							Not part of a team.
	// 						</p>
	// 						<Button className="w-fit mx-auto">
	// 							<Link href="/team-management">
	// 								Find or Create one!
	// 							</Link>
	// 						</Button>
	// 					</div>
	// 				}
	// 			</CardContent>
	// 		</Card>
	// 	);
	// }
	
	// const fmtCreationDate = new Date(team.creationDateTime).toLocaleDateString();

	// return (
	// 	<Card>
	// 		<CardHeader>
	// 			<h2>Team Information</h2>
	// 		</CardHeader>
	// 		<CardContent className="space-y-4 mt-4">
	// 			<div>
	// 				<p className="text-sm text-muted-foreground">Current Team</p>
	// 				<div className='flex flex-wrap items-center gap-2'>
	// 					<h2 className='lg:text-xl font-bold'>
	// 						<TeamName 
	// 						asLink 
	// 						teamUuid={team.uuid} 
	// 						showTeamTypeBadge={true} 
	// 						teamName={team.name}
	// 						teamType={team.type} />
	// 					</h2>
		
	// 					<div className='flex gap-2 flex-wrap items-center'>
	// 						<EloDisplay value={team.glicko} />
	// 						<RankDisplay rank={team.glicko === GLICKO_UNRATED? null : team.rank} />
	// 					</div>
	// 				</div>
	// 			</div>

	// 			<div>
	// 				<p className="text-sm text-muted-foreground">Team Quote</p>
	// 				<p className="text-lg font-medium">{team.quote}</p>
	// 			</div>
	// 			<div>
	// 				<p className="text-sm text-muted-foreground">Team Created</p>
	// 				<p className="text-lg font-medium">{fmtCreationDate}</p>
	// 			</div>

	// 			{team && 
	// 				<div className='flex flex-wrap flex-col md:flex-row gap-2 mt-4'>
	// 					<Button asChild>
	// 						<Link href="/team">
	// 							Go to Team
	// 						</Link>
	// 					</Button>
	// 					<LeaveTeam team={team} />
	// 				</div>
	// 			}
	// 		</CardContent>
	// 	</Card>
	// )
}