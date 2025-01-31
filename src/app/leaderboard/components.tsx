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
import { getLeaderboardPublicPage } from "@/api/get";
import ArrowNav from "@/components/ui/arrow_nav";
import { useEffect, useState } from "react";

interface LeaderboardProps {
    leaderboardPage: Page<Leaderboard[]>   
} 



export default function LeaderboardTable() {

    const [index, setIndex] = useState(0);
    const [leaderboard, setLeaderboard] = useState<Page<Leaderboard[]>>();
    const [pages, setPages] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await getLeaderboardPublicPage(index, 10);
                setPages(result.page.totalPages);
                setLeaderboard(result);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, [index]); // Add dependencies if needed

    if (!leaderboard) {
        return <div>Loading...</div>;
    }
    
  return (
    <div className="flex flex-col gap-4">
    <div className="rounded-md border">
      <Table>
          <TableHeader>
              <TableRow>
                  <TableHead className="w-[100px]">Rank</TableHead>
                  <TableHead>Team</TableHead>
                  <TableHead>Members</TableHead>
                  <TableHead>Quote</TableHead>
                  <TableHead className="text-right">ELO</TableHead>
              </TableRow>
          </TableHeader>
          <TableBody>
              {leaderboard?.content.map((team)=> (
                  <TableRow key={team.teamId}>
                      <TableCell className="font-medium">{team.rank}</TableCell>
                      <TableCell>{team.teamName}</TableCell>
                      <TableCell>{team.members.join(', ')}</TableCell>
                      <TableCell>
                          <TooltipProvider>
                              <Tooltip>
                                  <TooltipTrigger className="text-nowrap overflow-ellipsis">
                                      {team.quote}
                                  </TooltipTrigger>
                                  <TooltipContent>
                                      <p>{team.quote}</p>
                                  </TooltipContent>
                              </Tooltip>
                          </TooltipProvider>
                      </TableCell>
                      <TableCell className="text-right">{team.glicko !== null && team.glicko !== undefined ? team.glicko.toFixed(2) : 'N/A'}</TableCell>
                  </TableRow>
              ))}
          </TableBody>
      </Table>
  </div>
  <ArrowNav index={index} setIndex={setIndex} pages={pages}/>
  </div>
  )
}