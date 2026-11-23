"use client";

import React from "react";
import Link from "next/link";

import { Button } from "@/components";
import { SelfTeamDto } from "@/api/model";
import { SessionInfo } from "@/api/get";

import { useCompetition } from "../../components/CompetitionProvider";
import { SubmissionForm } from "../../submissions/components/SubmissionForm";

export function ManageSubmissionButton({
	team,
	session,
}: {
	team?: SelfTeamDto;
	session: SessionInfo;
}) {
	const { competition } = useCompetition();
	let hasSubmission = false;

	if (team) {
		if (team.currentSubmissionDTO) {
			hasSubmission = true;
		}
	}

	if (!team) {
		return null;
	}

	if (hasSubmission) {
		return (
			<Button asChild variant="outline">
				<Link href={`/compete/${competition.slug}/submissions`}>
					View Submission
				</Link>
			</Button>
		);
	} else {
		return <SubmissionForm session={session} team={team} />;
	}
}