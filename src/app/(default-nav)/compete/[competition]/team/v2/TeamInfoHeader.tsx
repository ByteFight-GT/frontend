'use client';

import React from 'react';
import { formatDateTime, formatPlural } from "@/app/util/util";

import './TeamInfoHeader.css';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';
import { Trash2Icon } from 'lucide-react';
import { SessionInfo } from '@/api/get';
import { EditTeam } from "./EditTeam";
import { ScrimmageButton } from "./ScrimmageButton";
import { ManageSubmissionButton } from '../../util_components';
import { LeaveTeam } from "./LeaveTeam";

interface TeamInfoHeaderProps {
	session: SessionInfo;
	isMyTeam: boolean;
	teamUuid: string;
	team: PublicTeamDto | SelfTeamDto;
	onNameUpdate?: (name: string) => void;
	onQuoteUpdate?: (quote: string) => void;
	competitionSlug: string;
}

export const TeamInfoHeader = (props: TeamInfoHeaderProps) => {
	// if (props.team.isDeleted) {
	// 	return (
	// 		<div className="mt-2 inline-flex items-center gap-2 px-2 py-1 rounded-md bg-gray-600 text-white text-md font-normal tracking-wide">
	// 			<Trash2Icon size={14} className="inline-block" />
	// 			<span>Team Deleted</span>
	// 		</div>
	// 	)
	// }
	return (
		<div className='flex-grow'>
			{(props.team.type != 'ta_bot') && <div className='team-info-subheader-item'>
				<p>Team Created: </p>
				<p className='font-bold'>{formatDateTime(props.team.timestampsDto.createdAt)}</p>
			</div>}

			{("joinCode" in props.team) &&
				<div className='team-info-subheader-item'>
					<p>Team Code: </p>
					<p className='font-bold'>{props.team.joinCode}</p>
				</div>
			}

			{(props.team.type != 'ta_bot') && <div className='team-info-subheader-item'>
			<p className='font-bold'>
				{formatPlural((props.team.members?.length ?? 0), 'Member', 'Members')}
			</p>
			</div>}


			<div className="flex flex-wrap flex-col md:flex-row gap-2 mt-4">
        {/* {!props.team?.isDeleted && <ScrimmageButton isSelf={props.isMyTeam} teamUuid={props.teamUuid} /> } */}

		{<ScrimmageButton isSelf={props.isMyTeam} teamUuid={props.teamUuid} competitionSlug={props.competitionSlug}/>}
        {props.isMyTeam &&
          <>
            <ManageSubmissionButton session={props.session} competition={props.competitionSlug} team={props.team as SelfTeamDto} />
            <EditTeam onNameUpdate={props.onNameUpdate} onQuoteUpdate={props.onQuoteUpdate} competitionSlug={props.competitionSlug}/>
            <LeaveTeam team={props.team as SelfTeamDto}/>
          </>
        }
      </div>
		</div>
	)
};
