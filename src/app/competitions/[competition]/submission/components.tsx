import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download } from "lucide-react";

const submissions = [
  {
    id: 1,
    current: true,
    validity: "VALID",
    file: "Application.pdf",
    date: "2025-01-20",
  },
  {
    id: 2,
    current: false,
    validity: "VALID",
    file: "Resume.docx",
    date: "2024-12-15",
  }
];

interface SubmissionHistoryProps {
  team: any
}

export function SubmissionHistory({team}:SubmissionHistoryProps) {
  return (
    <ScrollArea>
      <Table>
        <TableCaption>Submissions by {team.name}.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[125px]">Current</TableHead>
            <TableHead>Validity</TableHead>
            <TableHead>File</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {submissions.map((submission) => (
            <TableRow key={submission.id}>
              <TableCell className="pl-7">
                <Checkbox checked={submission.current}/>
              </TableCell>
              <TableCell>{submission.validity}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {submission.file}
                  <Download className="w-4 h-4 cursor-pointer" />
                </div>
              </TableCell>
              <TableCell className="text-right">{submission.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
