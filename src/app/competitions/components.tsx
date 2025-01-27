'use client'

import {
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { Competition } from "@/interfaces/interfaces";
import Link from "next/link";
import { useState } from "react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

interface CompetitionRowProps {
  competition: Competition;
  status: string;
}

export function CompetitionRow({ competition, status }: CompetitionRowProps) {

  return (
    <TableRow>
      <TableCell>
        <Link href={`/competitions/${competition.title}`} className="underline">
          {competition.title}
        </Link>
      </TableCell>
      <TableCell>{status}</TableCell>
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
  team: any;
}

export function SubmissionForm({ competition, team}: SubmissionFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0] || null;

    // 50 MB in bytes
    const maxFileSize = 50 * 1000 * 1000;

    if (uploadedFile) {
      if (uploadedFile.size > maxFileSize) {
        setError("The file is too large. Maximum allowed size is 50 MB.");
        setFile(null); // Reset file state
      } else {
        setError(null); // Clear any existing error
        setFile(uploadedFile); // Set the valid file
      }
    }
  };

  const handleCancel = () => {
    setFile(null); // Reset the file input
    setError(null); // Clear any error
    setIsDialogOpen(false); // Close the dialog
  };

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button onClick={() => setIsDialogOpen(true)}>Submit Bot</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit a bot for {competition}</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Make a submission for {team.name}
          </DialogDescription>
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="submission">
              Upload a zip file for submission (50MB max file size)
            </Label>
            <Input
              id="submission"
              type="file"
              accept=".zip"
              onChange={handleFileChange}
            />
            {file && !error && (
              <div className="text-sm">
                Selected file: {file.name}{" "}
                {file.size < 1000 * 1000
                  ? `(${(file.size / 1000).toFixed(2)} KB)`
                  : `(${(file.size / (1000 * 1000)).toFixed(2)} MB)`}
              </div>
            )}
            {error && <div className="text-sm text-red-600">{error}</div>}
          </div>
          <DialogFooter>
            <div className="flex flex-row gap-4 justify-end">
              <Button variant={"outline"} onClick={handleCancel}>
                Cancel
              </Button>
              <Link href={`/competitions/${competition}/submission`}>
              <Button disabled={!file || !!error}>Upload</Button>
              </Link>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}