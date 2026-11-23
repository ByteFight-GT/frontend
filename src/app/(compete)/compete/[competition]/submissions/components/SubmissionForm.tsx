"use client";

import React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components";
import { Button, Input, InputLabel } from "@/components";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components";
import useSWR, { mutate } from "swr";
import { getAllSubmissionsByTeam, uploadSubmission } from "@/api/bytefight";
import { toast } from "sonner";
import { LockIcon } from "lucide-react";
import { SessionInfo } from "@/api/get";
import { SelfTeamDto, SubmissionDto, UploadSubmissionDto } from "@/api/model";
import Link from "next/link";
import { useCompetition } from "../../components/CompetitionProvider";
import { ApiError } from "@/app/types/api-error";

type SubmissionFormProps = {
  session: SessionInfo;
  team: SelfTeamDto;
  // if set, clicking Submit first shows a survey reminder dialog,
  // but only for teams that have no submissions yet
  surveyUrl?: string;
  initialSubmissions?: SubmissionDto[]; // undefined if the server fetch failed
};
export function SubmissionForm({
  session,
  team,
  surveyUrl,
  initialSubmissions,
}: SubmissionFormProps) {
  const { competition } = useCompetition();
  // same key as SubmissionHistory, so this stays in sync with mutate() after uploads/deletes
  const { data: submissions } = useSWR(
    ["submissions", team.uuid],
    ([, teamUuid]) => getAllSubmissionsByTeam(teamUuid),
    {
      fallbackData: initialSubmissions,
      revalidateOnMount: initialSubmissions ? false : undefined,
    },
  );
  // if we don't know yet (or the fetch failed), show the reminder to be safe
  const showSurveyReminder = !!surveyUrl && (!submissions || submissions.length === 0);
  const [file, setFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isSurveyDialogOpen, setIsSurveyDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const router = useRouter();
  const [currentCheck, setCurrentCheck] = React.useState(true);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0] || null;
    const maxFileSize = 200 * 1000 * 1000;

    if (uploadedFile) {
      if (uploadedFile.size > maxFileSize) {
        setError("The file is too large. Maximum allowed size is 1 GB.");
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

    try {
      await toast.promise(
        async () => {
          const dto: UploadSubmissionDto = {
            file: file,
            description: "Description here",
            isAutoSet: currentCheck,
          };
          await uploadSubmission(team.uuid, dto);
          setIsDialogOpen(false);
          router.push(`/compete/${competition.slug}/submissions`);
        },
        {
          success: "Uploaded submission",
          error: (e) => {
            console.error("Error uploading submission:", error, "/", e);
            if (e instanceof ApiError) {
              return e.problem?.detail;
            } else {
              return "Failed to upload submission. Please try again.";
            }
          },
        },
      );

      await mutate(["submissions", team.uuid]);
      await mutate(["submission-status", team.uuid]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setFile(null);
    setError(null);
    setIsDialogOpen(false);
  };

  const openSubmitDialog = () => {
    setError(null);
    setFile(null);
    setIsDialogOpen(true);
  };

  return (
    <>
      <Button
        onClick={() =>
          showSurveyReminder ? setIsSurveyDialogOpen(true) : openSubmitDialog()
        }
        disabled={!competition.allowNewSubmission}
      >
        {!competition.allowNewSubmission && <LockIcon />} Submit Bot
      </Button>

      {showSurveyReminder && (
        <Dialog open={isSurveyDialogOpen} onOpenChange={setIsSurveyDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Have you completed the pre-survey?</DialogTitle>
              <DialogDescription>
                Before submitting, please make sure to complete the{" "}
                <Link
                  className="underline"
                  href={surveyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  pre-survey ({surveyUrl})
                </Link> ({surveyUrl}),
                unless you have elected to do the post-writeup option for credit.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setIsSurveyDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setIsSurveyDialogOpen(false);
                    openSubmitDialog();
                  }}
                >
                  I understand, continue
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {
        /* {team ? */
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (open) {
              setError(null);
              setFile(null);
            }
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {competition?.name
                  ? `Submit a bot for ${competition.name}`
                  : "Submit a bot"}
              </DialogTitle>
              <DialogDescription>
                Make a submission for {team.name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid w-full items-center gap-1.5">
              <InputLabel htmlFor="submission">
                Upload a zip file for submission (200MB max file size)
              </InputLabel>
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
              {error && <div className="text-sm text-destructive">{error}</div>}
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox
                  id="terms"
                  checked={currentCheck}
                  onCheckedChange={(checked) =>
                    setCurrentCheck(checked === true)
                  }
                />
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
                <Button
                  disabled={!file || !!error}
                  onClick={handleFileUpload}
                >
                  {isUploading ? "Uploading..." : "Upload"}
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        // :
        // <Button asChild>
        //   {session.isAuthenticated ?
        //     <Link href='/team-management'>
        //       Join Team
        //     </Link>
        //     :
        //     <Link href='/login'>
        //       Login
        //     </Link>
        //   }
        // </Button>
      }
    </>
  );
}
