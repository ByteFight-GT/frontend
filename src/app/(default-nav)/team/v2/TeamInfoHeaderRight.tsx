'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { EditTeam } from './EditTeam';
import { ScrimmageButton } from './ScrimmageButton';

export const TeamInfoHeaderRight = ({ isMyTeam, teamUuid } : { isMyTeam: boolean, teamUuid: string }) => {

	return (
		<div>
			<div className='team-info-page-actions'>
				<ScrimmageButton isSelf={isMyTeam} teamUuid={teamUuid} />
				{isMyTeam && <EditTeam />}
			</div>
		</div>
	);
};
