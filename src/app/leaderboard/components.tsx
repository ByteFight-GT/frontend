"use client"

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
  import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Leaderboard, Page
} from "@/interfaces/interfaces"
import { getLeaderboardPublicPage, getTeam } from "@/api/get";
import ArrowNav from "@/components/ui/arrow_nav";
import { useEffect, useState } from "react";
import useSWR from "swr";
import LinkedTeamName from "@/components/linked-team-name";
import Link from "next/link";



export default function LeaderboardTable({session}: {session: any}) {
    const [index, setIndex] = useState(0);

    const { data: myTeam, error: teamError } = useSWR(
        session?.access_token ? '/api/v1/team/my-team' : null,
        () => getTeam(session.access_token)
    );

    console.log(myTeam)
    
    const { data, error } = useSWR(
        `/api/v1/public/leaderboard/all/paginated?page=${index}&size=10`,
        () => getLeaderboardPublicPage(index, 10)
    );

    if (error) return <div>Error loading leaderboard data</div>;
    if (!data) return <div>Loading...</div>;


    const totalPages = data.page.totalPages || 1;

    return (
        <div className="flex flex-col gap-4">
            <div className="rounded-md ">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px] font-bold text-yellow-400">Rank</TableHead>
                            <TableHead className=" font-bold text-yellow-400">Team</TableHead>
                            <TableHead className="font-bold text-yellow-400">Members</TableHead>
                            <TableHead className="font-bold text-yellow-400">Quote</TableHead>
                            <TableHead className="font-bold text-right text-yellow-400">ELO</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data?.content.map((team: Leaderboard) => (
                            <TableRow key={team.teamId}>
                                <TableCell className="font-medium">{team.rank}</TableCell>
                                <TableCell>
                                    {myTeam ?
                                        <Link href={team.teamId == myTeam.id ? "/team" : `/team/${team.teamId}` }>
                                            {team.teamName}
                                        </Link>
                                        :
                                        <Link href={`/team/${team.teamId}`}>
                                            {team.teamName}
                                        </Link>
                                    }
                                    
                                </TableCell>
                                <TableCell>{team.members.join(", ")}</TableCell>
                                <TableCell>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger className="text-nowrap overflow-hidden overflow-ellipsis whitespace-nowrap">
                                                {team.quote}
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{team.quote}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </TableCell>
                                <TableCell className="text-right">
                                    {team.glicko !== null && team.glicko !== undefined ? team.glicko.toFixed(2) : "N/A"}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <ArrowNav index={index} setIndex={setIndex} pages={totalPages} />
        </div>
    );
}