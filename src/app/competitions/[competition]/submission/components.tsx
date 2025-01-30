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


interface SubmissionHistoryProps {
  jwt: string | undefined
  team: any
  submissions: any[]
}

export function SubmissionHistory({jwt, team, submissions}:SubmissionHistoryProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [current, setCurrent] = useState(team.currentSubmissionDTO ? team.currentSubmissionDTO.id : 0);
  const [newCurrent, setNewCurrent] = useState<number>()
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    if (jwt && newCurrent) {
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
          {submissions.map((submission) => (
            <TableRow key={submission.id}>
              <TableCell className="pl-7">
                <Checkbox checked={submission.id === current} onClick={() => {handleCheckboxClick(submission.id)}}/>
              </TableCell>
              <TableCell>{submission.validity}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {submission.name}
                  <Download className="w-4 h-4 cursor-pointer" />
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
