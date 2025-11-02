'use client';

import React from "react";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { TeamPageCard } from "./Card";

export function AchievementsShowcase({team} : {team : PublicTeamDto | SelfTeamDto}) {

	// TODO - we dont have a team achievements system yet (i think)
	// just a placeholder component for now to make the team page look better ;)
	void team;

	return (
		<TeamPageCard title="Achievements">
			<p className="text-muted-foreground text-center py-2">
				No Highlighted Achievements
			</p>
		</TeamPageCard>
	);
}
