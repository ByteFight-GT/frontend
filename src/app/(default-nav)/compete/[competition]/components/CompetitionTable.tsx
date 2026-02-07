'use client';

import React from 'react';

import useSWR from "swr";
import { getGetLeaderboardAllUrl } from "@/api/bytefight";
import { getLeaderboardPublicAll } from '@/api/get';
import { useTeamStore } from '../../../team/teamStore';
import { LoadingBlock } from '@/components/loading-block';
import { ErrorBlock } from '@/components/error-block';
import { LeaderboardDTOType } from '@/api/model';

export function CompetitionTable() {
    const teamStore = useTeamStore();

    /*
    const { data, error } = useSWR(
        getGetLeaderboardAllUrl(), getLeaderboardPublicAll
    );
    */

    // TEST DATA
    const data = React.useMemo(() => ([
        {
            "teamUuid":"02381424-d3bf-4420-bb7a-3fa4b815c646",
            "teamName":"StockChicken",
            "quote":"turds together strong",
            "createdAt":"2025-11-15T21:37:52.892776",
            "type":LeaderboardDTOType.NORMAL,
            "rank":1,
            "glicko":1951.6726281473054,
            "members":["jmo46","tomas_tusha"]
        },
        ...Array.from({length: 50}, (_, i) => ({
            teamUuid: i.toString(),
            teamName: `i love the real luv_chicken${i}`,
            quote: "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
            createdAt: "2025-11-21T15:00:24.042197",
            type: i%16 === 0? LeaderboardDTOType.TA_BOT : LeaderboardDTOType.NORMAL,
            rank: 10*i + 2,
            glicko: 1800 - i*5,
            members: ["donald","joe"]
        }))
    ]), []);
    const error = null;

    let renderedData = data
    
    // filtering data client-side cuz why not lol

    if (error) return <ErrorBlock />;
    if (!data) return <LoadingBlock />;

    return (
        <>
            <div className='leaderboard-table'>
                {renderedData && renderedData.length > 0?
                    renderedData.map((competition, i) =>
                        <div
                        key={competition.teamUuid}
                        ref={i === myTeamIdx? myRowElement : null}
                        className={`
                            leaderboard-table-row${teamStore.hasTeam? '' : '-no-scrim'}
                            ${i === myTeamIdx? 'my-lb-card ' : ''}
                            ${team.type === 'TA_BOT'? 'ta-lb-card' : ''}
                        `}>
                            <LeaderboardRow
                            team={team} 
                            isMyTeam={i === myTeamIdx} />
                        </div>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            No competitions
                        </div>
                    )
                }
            </div>
            
        </>
    );
}