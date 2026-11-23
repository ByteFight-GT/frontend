'use client';

import React from "react";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { CompetePageCard } from "../../components/CompetePageCard";

export function AchievementsShowcase({team} : {team : PublicTeamDto | SelfTeamDto}) {

	// TODO - we dont have a team achievements system yet (i think)
	// just a placeholder component for now to make the team page look better ;)
	void team;

	return (
		<CompetePageCard header="Achievements">
			<p className="text-muted-foreground text-center py-2">
				No Highlighted Achievements
			</p>
		</CompetePageCard>
	);
}
