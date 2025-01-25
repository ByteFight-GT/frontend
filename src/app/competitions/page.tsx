import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Competition } from "@/interfaces/interfaces";
import { CompetitionRow } from "./components";


const competitionsData: Competition[] = [
  {
    title: "CS6601",
    numberOfTeams: 12,
    status: "Submitted",
    startDate: "2025-02-03",
    endDate: "2025-02-17",
  },
  {
    title: "Drakes Snakes",
    status: "No Submission",
    numberOfTeams: 8,
    startDate: "2025-03-01",
    endDate: "2025-03-31",
  },
];

export default function CompetitionsPage() {
  return (
    <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between">
          <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
            Events and Competitions
          </h1> 
        </div>
        <p className="leading-7">
          Explore past, current and future events and competitions.
        </p>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Number of Teams</TableHead>
            <TableHead>Start</TableHead>
            <TableHead>End</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {competitionsData.map((competition, index) => (
            <CompetitionRow key={index} competition={competition} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}