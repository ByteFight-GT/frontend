'use client';

import { SelfTeamDto } from "@/api/model";
import { EloDisplay, GLICKO_UNRATED } from "@/components/elo-display";
import { RankDisplay } from "@/components/rank-display";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { EloGraph } from "../../team/v2/EloHistory";
import { WDLView } from "../../team/v2/WDLView";

export function StatsModal({ team }: { team: SelfTeamDto }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="secondary">View Stats</Button>
			</DialogTrigger>
			<DialogContent className="max-w-3xl w-[95vw] max-h-[90vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle>Team Stats</DialogTitle>
					<DialogDescription>{team.name}</DialogDescription>
				</DialogHeader>

				<div className="grid grid-cols-2 gap-3">
					<div className="rounded-md border p-3">
						<p className="text-sm text-muted-foreground">Rating</p>
						<div className="text-2xl">
							<EloDisplay value={team.glicko} />
						</div>
					</div>
					<div className="rounded-md border p-3">
						<p className="text-sm text-muted-foreground">Rank</p>
						<div className="text-2xl">
							<RankDisplay rank={team.glicko === GLICKO_UNRATED ? null : team.rank} />
						</div>
					</div>
				</div>

				{/* min-w-0 lets the chart shrink inside the dialog's grid */}
				<div className="min-w-0 space-y-3">
					<WDLView team={team} />
					<EloGraph teamUuid={team.uuid} />
				</div>
			</DialogContent>
		</Dialog>
	);
}
