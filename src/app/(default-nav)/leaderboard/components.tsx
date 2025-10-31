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
import { fuzzySearchTeam, getLeaderboardPublicPage } from "@/api/get";
import ArrowNav from "@/components/ui/arrow_nav";
import { useEffect, useState } from "react";
import useSWR from "swr";
import LinkedTeamName from "@/components/linked-team-name";
import Link from "next/link";
import { Input } from '@/components/ui/input';
import { Button } from "@/components/ui/button";
import { Icon, Swords } from "lucide-react";
import { ScrimmageButton } from "../team/components";
import { getCurrentTeam, paginateLeaderboard } from "@/api/bytefight";
import { LeaderboardDTO } from "@/api/model";

export default function WholeLeaderboard({session}: {session: any}) {
    const [teamName, setTeamName] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [searchKey, setSearchKey] = useState("");

    const handleSearch = () => {
        if (teamName) {
            setIsSearching(true);
            setSearchKey(prev => prev + 1)
        }
    }

    const handleClearSearch = () => {
        setIsSearching(false);        
        setSearchKey(prev => prev + 1)
        setTeamName("");
    }

    return (
        <div className="space-y-4">
            <SearchTeam
                teamName={teamName}
                setTeamName={setTeamName}
                handleSearch={handleSearch}
                handleClearSearch={handleClearSearch}
                isSearching={isSearching}                />
            <LeaderboardTable session={session} teamName={teamName} isSearching={isSearching}/>
        </div>
    )
}

export function SearchTeam({ 
    teamName, 
    setTeamName, 
    handleSearch, 
    handleClearSearch, 
    isSearching
}: { 
    teamName: string;
    setTeamName: (value: string) => void;
    handleSearch: () => void;
    handleClearSearch: () => void;
    isSearching: boolean;
}) { 
    return (
        <div className="flex flex-row space-x-4">
            <Input
                type="text"
                placeholder="Search for a team"
                className="w-64"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
            />
             <Button onClick={handleSearch}>Search</Button>
            {isSearching && (
                <Button variant="outline" onClick={handleClearSearch}>
                    Clear
                </Button>
            )}
        </div>
    )
}

export function LeaderboardTable({
    session,
    teamName,
    isSearching
}: {
    session: any;
    teamName: string;
    isSearching: boolean;
}) {
    const [index, setIndex] = useState(0);

    const { data: myTeam, error: teamError } = useSWR(
        session?.access_token ? '/api/v1/team/my-team' : null,
        getCurrentTeam
    );

    const { data, error } = useSWR(
        `/api/v1/public/leaderboard/all/paginated?page=${index}&size=10`,
        () => paginateLeaderboard({page: index, size: 10})
    );

    if (error) return <div>Error loading leaderboard data</div>;
    if (!data) return <div>Loading...</div>;

    // Filter teams based on search term (client-side filtering)
    let displayedTeams = data.content!;
    let totalPages = data.page!.totalPages || 1;
    
    // If searching, filter the teams by name
    if (isSearching && teamName) {
        console.log("HHERE " + teamName)
        const searchTermLower = teamName.toLowerCase();
        displayedTeams = data.content!.filter((team: LeaderboardDTO) => 
            team.teamName.toLowerCase().includes(searchTermLower)
        );
        
        // For client-side filtering, we don't need pagination
        // We'll display all matched teams on one page
        totalPages = 1;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px] font-bold text-yellow-400">Rank</TableHead>
                            <TableHead className="font-bold text-yellow-400">Team</TableHead>
                            <TableHead className="font-bold text-yellow-400">Members</TableHead>
                            <TableHead className="font-bold text-yellow-400">Quote</TableHead>
                            <TableHead className="font-bold text-yellow-400">ELO</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {displayedTeams.length > 0 ? (
                            displayedTeams.map((team: LeaderboardDTO) => (
                                <TableRow key={team.teamUuid}>
                                    <TableCell className="font-medium">{team.rank}</TableCell>
                                    <TableCell>
                                        {myTeam ?
                                            <LinkedTeamName teamName={team.teamName} teamUuid={team.teamUuid} myTeamUuid={myTeam.uuid}/>
                                            :
                                            <LinkedTeamName teamName={team.teamName} teamUuid={team.teamUuid}/>
                                        }
                                    </TableCell>
                                    <TableCell>{team.members ? team.members.join(", ") : "???"}</TableCell>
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
                                    <TableCell>
                                        {team.glicko !== null && team.glicko !== undefined ? team.glicko.toFixed(2) : "N/A"}
                                    </TableCell>
                                    <TableCell>
                                        {myTeam && (myTeam.uuid == team.teamUuid) ?
                                            <ScrimmageButton isSelf={true} teamUuid={team.teamUuid} />
                                            :
                                            <ScrimmageButton isSelf={false} teamUuid={team.teamUuid}/>
                                        }
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                                    No teams found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            {!isSearching && <ArrowNav index={index} setIndex={setIndex} pages={totalPages} />}
        </div>
    );
}