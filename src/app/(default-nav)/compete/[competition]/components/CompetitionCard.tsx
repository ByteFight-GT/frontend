'use client';

import React from 'react';
import '../page.css';
import TeamName from '@/components/team-name';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrimmageButton } from '@/app/(default-nav)/team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';
import { useTeamStore } from '@/app/(default-nav)/team/teamStore';

type CompetitionCardProps = {
    amRegistered: boolean;
    competition: CompetitionDTO;
};

export const CompetitionCard = ({ competition, amRegistered }: CompetitionCardProps) => {
    const teamStore = useTeamStore();
    
    return (
        <>
            <div className='text-xl flex items-center'>
                <RankDisplay rank={team.glicko === GLICKO_UNRATED? null : team.rank} />
            </div>

            <div className='text-xl flex items-center'>
                <EloDisplay value={team.glicko} />
            </div>
            

            <div className='overflow-x-hidden flex items-center'>
                {team.quote?
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger className='w-full cursor-default'>
                                <p className='text-left ellipsis text-muted-foreground'>{team.quote}</p>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className='max-w-xl'>{team.quote}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                :
                    <p className='text-left italic text-muted-foreground'>No team quote set</p>
                }
            </div>

            {teamStore.hasTeam &&
                <ScrimmageButton noButtonText variant="secondary" isSelf={isMyTeam} teamUuid={team.teamUuid} />
            }
        </>
    );
}
