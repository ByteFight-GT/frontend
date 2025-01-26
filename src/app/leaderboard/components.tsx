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
    Leaderboard
} from "@/interfaces/interfaces"
import { getLeaderboardPublicAll } from "@/api/api";


const truncateText = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}...`;
};

interface LeaderboardProps {
    leaderboard: Leaderboard[]   
} 

export default function LeaderboardTable({leaderboard}: LeaderboardProps) {
  
  return (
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
              {leaderboard.map((team)=> (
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
  )
}