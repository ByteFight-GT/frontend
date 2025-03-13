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
import { postDeleteSubmission, postSetCurrentSubmission } from "@/api/post";
import generateV4ReadSignedUrl from "@/lib/actions";
import { getTeamSubmissions } from "@/api/get";
import useSWR, { mutate } from "swr";
import { Trash } from "lucide-react";
import { toast } from "sonner";
import { refresh } from "aos";

interface SubmissionHistoryProps {
  jwt: string
  team: any
}

export function SubmissionHistory({jwt, team}:SubmissionHistoryProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [current, setCurrent] = useState(team.currentSubmissionDTO ? team.currentSubmissionDTO.id : 0);
  const [newCurrent, setNewCurrent] = useState<number>()
  const [toDelete, setToDelete] = useState<number>()
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [submissionName, setSubmissionName] = useState<string>("");

  const { data: submissions, error: submissionsError } = useSWR('/api/v1/submission/team', () => getTeamSubmissions(jwt));

  if (submissionsError) return <div>Error loading submissions</div>;
  if (!submissions) return <div>Loading...</div>;

  function handleCheckboxClick(id: number) {
    if (id === current) {
      toast("Cannot delete current submission")
    } else {
      setNewCurrent(id)
      setError(null)
      setIsDialogOpen(true)
    }
  }

  function handleTrashClick(id: number, submissionName: string) {
    if (id === current) {
      toast.error("Cannot delete current submission")
    } else {
         setIsDeleting(true)
         setIsDialogOpen(true)
         setToDelete(id)
         setSubmissionName(submissionName)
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

  async function handleDelete() {
    if (toDelete) {
      setIsLoading(true);
        try {
          const result = await postDeleteSubmission(jwt, toDelete);
          console.log("Submission deleted successfully:", result);
          setIsDialogOpen(false);
          setError(null)          
          mutate('/api/v1/submission/team')
        } catch (error) {
          console.error("Error deleting submission:", error);
          setError("error " + error)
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
  
  function setSubmissionDialog() {
    return <Dialog open={isDialogOpen} onOpenChange={(open) => {setIsDialogOpen(open)}}>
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
  }

  function deleteSubmissionDialog() {
    return <Dialog open={isDialogOpen} onOpenChange={(open) => {setIsDialogOpen(open)}}>
    <DialogContent className="w-96">
      <DialogHeader>
        <DialogTitle>Are you sure you want to delete {submissionName}?</DialogTitle>
        <DialogDescription>
          This is irreversible.
        </DialogDescription>
      </DialogHeader>
      {error && <div className="text-sm text-red-600 text-center sm:text-left">{error}</div>}
      <DialogFooter className="mr-auto ml-auto">
        <Button className="w-32" onClick={handleDelete}>
          {isLoading ? "Updating..." : "Yes"}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
  }
  
  
  return (
    <div>
      {isDeleting ? deleteSubmissionDialog() : setSubmissionDialog()}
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
              <TableCell className="pl-7 flex flex-row space-x-4">
                <Checkbox checked={submission.id === current} onClick={() => {handleCheckboxClick(submission.id)}}/>
                <Trash className="mt-[-4px] cursor-pointer" onClick={() => handleTrashClick(submission.id, submission.name)}/>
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
