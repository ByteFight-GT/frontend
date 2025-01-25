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
import { getLeaderboardPublicAll } from "@/api/api";

const teams = [
  { rank: 1, name: "Alpha Squad", members: ["John, Mike, Alex, Sam"], quote: "Victory awaits!", elo: 1000 },
  { rank: 2, name: "Beta Team", members: ["Chris, James"], quote: "Game on!", elo: 850 },
  { rank: 3, name: "Omega Force", members: ["David, Thomas"], quote: "Never give up", elo: 750 },
  { rank: 4, name: "Delta Group", members: ["Sarah, Emily, Jessica"], quote: "Together we win", elo: 600 },
  { rank: 5, name: "Gamma Unit", members: ["Michael, Robert"], quote: "i lost..", elo: 500 },
]

const truncateText = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}...`;
};

export default function Leaderboard() {
  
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
              {teams.map((team) => (
                  <TableRow key={team.rank}>
                      <TableCell className="font-medium">{team.rank}</TableCell>
                      <TableCell>{team.name}</TableCell>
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
                      <TableCell className="text-right">{team.elo}</TableCell>
                  </TableRow>
              ))}
          </TableBody>
      </Table>
  </div>
  )
}