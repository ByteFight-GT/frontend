"use client"

import { Checkbox } from "@/components/ui/checkbox";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { postSetCurrentSubmission } from "@/api/post";
import generateV4ReadSignedUrl from "@/lib/actions";
import { getTeamSubmissions } from "@/api/get";
import useSWR from "swr";


interface SubmissionHistoryProps {
  jwt: string
  team: any
}

export function SubmissionHistory({jwt, team}:SubmissionHistoryProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [current, setCurrent] = useState(team.currentSubmissionDTO ? team.currentSubmissionDTO.id : 0);
  const [newCurrent, setNewCurrent] = useState<number>()
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: submissions, error: submissionsError } = useSWR('/api/v1/submission/team', () => getTeamSubmissions(jwt));

  if (submissionsError) return <div>Error loading submissions</div>;
  if (!submissions) return <div>Loading...</div>;

  function handleCheckboxClick(id: number) {
    if (id === current) {
      return
    } else {
      setNewCurrent(id)
      setError(null)
      setIsDialogOpen(true)
    }
  }

  async function handleCurrentChange() {
    if (newCurrent) {
      setIsLoading(true);
  
      try {
        const result = await postSetCurrentSubmission(jwt, newCurrent);
        setCurrent(newCurrent)
        console.log("Current submission updated successfully:", result);
        setIsDialogOpen(false);
        setError(null)
      } catch (error) {
        console.error("Error uploading submission:", error);
        setError("Current Submission Must be Validated!")
      } finally {
        setIsLoading(false);
      }
      
    }
  }

  async function handleDownload(filePath: string) {
    try {
      const response = await fetch(`/api/generateSignedUrl?path=${encodeURIComponent(filePath)}`);
      const data = await response.json();
  
      if (response.ok) {
        window.open(data.url, "_blank");
      } else {
        setError(data.error || "Failed to generate download link.");
      }
    } catch (error) {
      console.error("Error fetching signed URL:", error);
      setError("Failed to generate download link.");
    }
  }
  
  return (
    <div>
      <Dialog open={isDialogOpen} onOpenChange={(open) => {setIsDialogOpen(open)}}>
        <DialogContent className="w-96">
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This will change your current submission.
            </DialogDescription>
          </DialogHeader>
          {error && <div className="text-sm text-red-600 text-center sm:text-left">{error}</div>}
          <DialogFooter className="mr-auto ml-auto">
            <Button className="w-32" onClick={handleCurrentChange}>
              {isLoading ? "Updating..." : "Yes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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
          {submissions.map((submission: any) => (
            <TableRow key={submission.id}>
              <TableCell className="pl-7">
                <Checkbox checked={submission.id === current} onClick={() => {handleCheckboxClick(submission.id)}}/>
              </TableCell>
              <TableCell>{submission.validity}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {submission.name}
                  <Download className="w-4 h-4 cursor-pointer" onClick={() => handleDownload(submission.storagePath)}/>
                </div>
              </TableCell>
              <TableCell className="text-right">{new Date(submission.createdAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
