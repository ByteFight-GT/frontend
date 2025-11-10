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
import { Download, LockIcon, Trash, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import generateV4ReadSignedUrl from "@/lib/actions";
import useSWR, { mutate } from "swr";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { deleteSubmission, getPermissionField, getSubmissionDownloadUrl, getTeamSubmissions, setCurrentSubmission } from "@/api/bytefight";
import { SelfTeamDto, SubmissionDTO } from "@/api/model";
import { ApiError } from "@/app/types/api-error";




interface SubmissionHistoryProps {
  team: SelfTeamDto
}


export function SubmissionHistory({ team }: SubmissionHistoryProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [current, setCurrent] = useState(team.currentSubmissionDTO ? team.currentSubmissionDTO.uuid : "");
  const [newCurrent, setNewCurrent] = useState<string>()
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [allowSetSubmission, setAllowSetSubmission] = useState<boolean>(false);

  const { data: submissions, error: submissionsError } = useSWR('/api/v1/submission/team', getTeamSubmissions);

  useEffect(() => {
    getPermissionField("allowSetSubmission").then((value) => {
      setAllowSetSubmission(value.allowSetSubmission === true);
    });
  }, []);

  if (submissionsError) return <div>Error loading submissions</div>;
  if (!submissions) return <div>Loading...</div>;


  function handleCheckboxClick(uuid: string) {
    if (uuid === current) {
      return
    } else {
      setNewCurrent(uuid)
      setError(null)
      setIsDialogOpen(true)
    }
  }


  async function handleCurrentChange() {
    if (newCurrent) {
      setIsLoading(true);
      try {
        const result = await setCurrentSubmission({ submissionUuid: newCurrent });
        setCurrent(newCurrent)
        console.log("Current submission updated successfully:", result);
        setIsDialogOpen(false);
        setError(null)
      } catch (error) {
        if (error instanceof ApiError && error.problem?.detail) {
          setError(error.problem?.detail);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setIsLoading(false);
      }

    }
  }


  async function handleDownload(submissionUuid: string) {
    try {
      const downloadUrlDto = await getSubmissionDownloadUrl({ submissionUuid });
      window.open(downloadUrlDto.uri, "_blank");
    } catch (error) {
      console.error("Error fetching signed URL:", error);
      setError("Failed to generate download link.");
    }
  }
  return (
    <div>
      <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open) }}>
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
            <TableRow key={submission.uuid}>
              <TableCell className="pl-7">
                {!allowSetSubmission ? (
                  submission.uuid === current ? <LockIcon /> : null
                ) : (
                  <Checkbox checked={submission.uuid === current} onClick={() => { handleCheckboxClick(submission.uuid) }} />
                )}
              </TableCell>
              <TableCell>{submission.validity}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {submission.name}
                  <Download className="w-4 h-4 cursor-pointer" onClick={() => handleDownload(submission.uuid)} />
                </div>
              </TableCell>
              <TableCell className="text-right">{new Date(submission.createdAt).toLocaleString()}</TableCell>
              <TableCell className="flex justify-center">
                <DeleteDialog submission={submission} currentUuid={current} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}


interface DeleteDialogProps {
  submission: SubmissionDTO
  currentUuid: string
}
export function DeleteDialog({ submission, currentUuid }: DeleteDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleTrashClick() {
    if (currentUuid == submission.uuid) {
      toast("Cannot delete current submission!")
    } else if (submission.validity == "NOT_EVALUATED") {
      toast("Cannot delete not evaluate submission!")
    } else {
      setIsDialogOpen(true);
    }
  }


  async function handleDelete() {
    if (currentUuid != submission.uuid) {
      setIsLoading(true);
      try {
        await deleteSubmission({ submissionUuid: submission.uuid });
        setIsDialogOpen(false);
        mutate('/api/v1/submission/team')
        setError(null)
      } catch (error) {
        console.error(error);
        setError("Failed to delete submission!");
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsDialogOpen(false);
    }
  }


  return (
    <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open) }}>
      <Trash2 className="hover:text-red-600 h-4 w-4" onClick={handleTrashClick} />
      <DialogContent className="w-96">
        <DialogHeader>
          <DialogTitle>{submission.uuid == currentUuid ? "Cannot delete current submission!" : "Are you sure?"}</DialogTitle>
          <DialogDescription>
            {submission.uuid == currentUuid ?
              "Make another submission your current submission to delete this one."
              :
              `This will delete your submission: ${submission.name}`}
          </DialogDescription>
        </DialogHeader>
        {error && <div className="text-sm text-red-600 text-center sm:text-left">{error}</div>}
        <DialogFooter className="mr-auto ml-auto">
          <Button className="w-32" onClick={handleDelete}>
            {submission.uuid == currentUuid ? "Ok" : isLoading ? "Deleting..." : "Yes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
