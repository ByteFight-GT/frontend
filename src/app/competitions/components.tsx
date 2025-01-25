'use client'

import {
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { Competition } from "@/interfaces/interfaces";
import Link from "next/link";

interface CompetitionRowProps {
  competition: Competition;
}

export function CompetitionRow({ competition }: CompetitionRowProps) {
  return (
    <TableRow>
      <TableCell>
        <Link href={`/competitions/${competition.title}`} className="underline">
          {competition.title}
        </Link>
      </TableCell>
      <TableCell>{competition.status}</TableCell>
      <TableCell>{competition.numberOfTeams}</TableCell>
      <TableCell>{competition.startDate}</TableCell>
      <TableCell>{competition.endDate}</TableCell>
    </TableRow>
  );
}

import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface SubmissionFormProps {
  competition: string;
}

export function SubmissionForm({ competition }: SubmissionFormProps) {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Submit a bot for {competition}</DialogTitle>
      </DialogHeader>
      <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="submission">Upload a zip file for submission</Label>
        <Input id="submission" type="file" accept=".zip"/>
      </div>
      <DialogFooter>
        <div className="flex flex-row gap-4 justify-end">
          <Button variant={"outline"}>
            Cancel
          </Button>
          <Button>
            Upload
          </Button>
        </div>
      </DialogFooter>
    </DialogContent>
  )
}