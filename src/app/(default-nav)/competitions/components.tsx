'use client'

import React, { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import { Competition } from "@/interfaces/interfaces";
import Link from "next/link";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

interface CompetitionRowProps {
  competition: Competition;
  status: string;
  numSubmissions: number;
}

export function CompetitionRow({ competition, status, numSubmissions }: CompetitionRowProps) {

  return (
    <TableRow>
      <TableCell>
        <Link href={`/competitions/${competition.title}`} className="underline">
          {competition.title}
        </Link>
      </TableCell>
      <TableCell>{status}</TableCell>
      <TableCell>{numSubmissions}</TableCell>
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
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { getTeamsWithSubmission, SessionInfo } from "@/api/get";
import useSWR, { mutate } from "swr";
import { getCurrentTeam, getPermissionField, uploadSubmission } from "@/api/bytefight";
import { SelfTeamDto } from "@/api/model";
import { toast } from "sonner";
import { LockIcon } from "lucide-react";

interface SubmissionFormProps {
  session: SessionInfo;
  competition: string;
  team?: SelfTeamDto;
}

export function SubmissionForm({ session, competition, team }: SubmissionFormProps) {
  const [file, setFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const router = useRouter();
  const [currentCheck, setCurrentCheck] = React.useState(true);
  const [allowNewSubmission, setAllowNewSubmission] = useState<boolean>(false);

  useEffect(() => {
    getPermissionField("allowNewSubmission").then((value) => {
      setAllowNewSubmission(value.allowNewSubmission === true);
    });
  });
  

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0] || null;
    const maxFileSize = 50 * 1000 * 1000;

    if (uploadedFile) {
      if (uploadedFile.size > maxFileSize) {
        setError("The file is too large. Maximum allowed size is 50 MB.");
        setFile(null);
      } else {
        setError(null);
        setFile(uploadedFile);
      }
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setError(null);

    toast.promise(async () => {
      await uploadSubmission({
        file,
        isAutoSet: currentCheck
      });
      setIsDialogOpen(false);
      router.push(`/competitions/${competition}/submission`);
    }, {
      success: "Uploaded submission",
      error: (e) => {
        console.error("Error uploading submission:", error, "/", e);
        return "Failed to upload submission. Please try again.";
      },

    })

    setIsUploading(false);
    mutate('/api/v1/submission/team');
  };

  const handleCancel = () => {
    setFile(null);
    setError(null);
    setIsDialogOpen(false);
  };

  return (
    <>
      {team ?
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setError(null);
              setFile(null);
              setIsDialogOpen(true);
            }} disabled={!allowNewSubmission}>
              {!allowNewSubmission && <LockIcon />} Submit Bot
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{
                competition? `Submit a bot for ${competition}` : "Submit a bot"
              }</DialogTitle>
              <DialogDescription>
                Make a submission for {team.name}
              </DialogDescription>
            </DialogHeader>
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
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="terms" checked={currentCheck} onCheckedChange={(checked) => setCurrentCheck(checked === true)} />
                <label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Set as current submission once validated
                </label>
              </div>
            </div>
            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button variant={"outline"} onClick={handleCancel}>
                  Cancel
                </Button>
                <Button disabled={!file || !!error} onClick={handleFileUpload}>{isUploading ? "Uploading..." : "Upload"}</Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        :
        <Button asChild>
          {session.isAuthenticated ?
            <Link href='/team-management'>
              Join Team
            </Link>
            :
            <Link href='/login'>
              Login
            </Link>
          }
        </Button>
      }
    </>
  );
}

const competitionsData: Competition[] = [
  {
    title: "Snake",
    numberOfTeams: 0,
    startDate: "2025-03-10",
    endDate: "2025-04-06",
  },
];


export default function CompetitionTable() {
  const { data: team, error: teamError } = useSWR(
    '/api/v1/team/my-team',
    getCurrentTeam
  );

  // Fetch number of teams (always called in the same order)
  const { data: numberOfTeams, error: submissionError } = useSWR(
    '/api/v1/team/public/teams-with-submission',
    () => getTeamsWithSubmission()
  );
  if (teamError || submissionError) return <div>Error loading data</div>;
  if (!numberOfTeams && numberOfTeams != 0) return <div>Loading...</div>;

  const status = team?.currentSubmissionDTO?.validity || "No Submission";

  return (<Table>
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
        <CompetitionRow key={index} competition={competition} status={status} numSubmissions={numberOfTeams} />
      ))}
    </TableBody>
  </Table>
  );
}