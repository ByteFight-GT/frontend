"use client";

import React from "react";
import Link from "next/link";

import "./TeamInfoHeader.css";

import { EditTeam } from "./EditTeam";
import { ScrimmageButton } from "./ScrimmageButton";
import { SubmissionForm } from "../../competitions/components";
import { Button } from "@/components/ui/button";

import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { SessionInfo } from "@/api/get";
import { ManageSubmissionButton } from "../../competitions/[competition]/components";

export const TeamInfoHeaderRight = ({
  session,
  isMyTeam,
  teamUuid,
  team,
  onNameUpdate,
  onQuoteUpdate,
}: {
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
  team: PublicTeamDto | SelfTeamDto | null;
  onNameUpdate?: (name: string) => void;
  onQuoteUpdate?: (quote: string) => void;
}) => {
  return (
    <div>
      <div className="team-info-page-actions">
        {!team?.isDeleted && <ScrimmageButton isSelf={isMyTeam} teamUuid={teamUuid} /> }
        {isMyTeam && (
          <ManageSubmissionButton session={session} competition="chicken" team={team as SelfTeamDto} />
        )}
        {isMyTeam && (
          <EditTeam onNameUpdate={onNameUpdate} onQuoteUpdate={onQuoteUpdate} />
        )}
        {/* isMyTeam && team?.currentSubmissionDTO && (
					<Button variant="outline">
						<Link href={`${competition}/submission`}>
							View Submission
						</Link>
					</Button>
				) ADD WHEN WE GET A /competition-info ENDPOINT SO WE CAN GET ${competition} */}
      </div>
    </div>
  );
};
