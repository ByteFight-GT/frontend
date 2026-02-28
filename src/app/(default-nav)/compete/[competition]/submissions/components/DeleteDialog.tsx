"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { mutate } from "swr";
import { toast } from "sonner";
import { SubmissionDto } from "@/api/model";
import { deleteSubmission } from "@/api/bytefight";

type DeleteDialogProps = {
  submission: SubmissionDto;
  currentUuid: string;
};
export function DeleteDialog({ submission, currentUuid }: DeleteDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function handleTrashClick() {
    if (currentUuid == submission.uuid) {
      toast("Cannot delete current submission!");
    } else if (submission.validity == "not_evaluated") {
      toast("Cannot delete not evaluate submission!");
    } else {
      setIsDialogOpen(true);
    }
  }

  async function handleDelete() {
    if (currentUuid != submission.uuid) {
      setIsLoading(true);
      try {
        await deleteSubmission(submission.teamUuid, submission.uuid);
        setIsDialogOpen(false);
        await mutate(["submissions", submission.teamUuid]);
        await mutate(["submission-status", submission.teamUuid]);
        setError(null);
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
    <Dialog
      open={isDialogOpen}
      onOpenChange={(open) => {
        setIsDialogOpen(open);
      }}
    >
      <Trash2
        className="cursor-pointer text-destructive"
        onClick={handleTrashClick}
      />
      <DialogContent className="w-96">
        <DialogHeader>
          <DialogTitle>
            {submission.uuid == currentUuid
              ? "Cannot delete current submission!"
              : "Are you sure?"}
          </DialogTitle>
          <DialogDescription>
            {submission.uuid == currentUuid
              ? "Make another submission your current submission to delete this one."
              : `This will delete your submission: ${submission.name}`}
          </DialogDescription>
        </DialogHeader>
        {error && (
          <div className="text-sm text-red-600 text-center sm:text-left">
            {error}
          </div>
        )}
        <DialogFooter className="mr-auto ml-auto">
          <Button className="w-32" onClick={handleDelete}>
            {submission.uuid == currentUuid
              ? "Ok"
              : isLoading
                ? "Deleting..."
                : "Yes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
