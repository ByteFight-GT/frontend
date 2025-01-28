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


const truncateText = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}...`;
};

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
                // Replace this with your actual query
                console.log("I AM HERE")
                const result = await getLeaderboardPublicPage(index, 10);
                setPages(result.totalPages);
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
    <div>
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
                                  <TooltipTrigger>
                                      {truncateText(team.quote, 20)}
                                  </TooltipTrigger>
                                  <TooltipContent>
                                      <p>{team.quote}</p>
                                  </TooltipContent>
                              </Tooltip>
                          </TooltipProvider>
                      </TableCell>
                      <TableCell className="text-right">{team.glicko}</TableCell>
                  </TableRow>
              ))}
          </TableBody>
      </Table>
  </div>
  <ArrowNav index={index} setIndex={setIndex} pages={pages}/>
  </div>
  )
}