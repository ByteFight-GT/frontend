"use client";

import React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { mutate } from "swr";
import { uploadSubmission } from "@/api/bytefight";
import { toast } from "sonner";
import { LockIcon } from "lucide-react";
import { SessionInfo } from "@/api/get";
import { SelfTeamDto, UploadSubmissionDto } from "@/api/model";
import Link from "next/link";
import { useCompetition } from "../../components/CompetitionProvider";
import { ApiError } from "@/app/types/api-error";
import TurnstileWidget from "@/components/turnstile-widget";

type SubmissionFormProps = {
  session: SessionInfo;
  team: SelfTeamDto;
};
export function SubmissionForm({ session, team }: SubmissionFormProps) {
  const competition = useCompetition();
  const [file, setFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(
    null,
  );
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
          await uploadSubmission(
            team.uuid,
            dto,
            turnstileToken
              ? { headers: { "CF-Turnstile-Response": turnstileToken } }
              : undefined,
          );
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
    setTurnstileToken(null);
  };

  return (
    <>
      {
        /* {team ? */
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (open) {
              setError(null);
              setFile(null);
              setTurnstileToken(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setError(null);
                setFile(null);
                setIsDialogOpen(true);
              }}
              disabled={!competition.allowNewSubmission}
            >
              {!competition.allowNewSubmission && <LockIcon />} Submit Bot
            </Button>
          </DialogTrigger>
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
              <Label htmlFor="submission">
                Upload a zip file for submission (200MB max file size)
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
              <div className="flex flex-col gap-2 pt-2">
                <TurnstileWidget
                  action="submission"
                  className="min-h-[65px]"
                  onVerify={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken(null)}
                  onError={() => setTurnstileToken(null)}
                />
              </div>
            </div>
            <DialogFooter>
              <div className="flex flex-row gap-4 justify-end">
                <Button variant={"outline"} onClick={handleCancel}>
                  Cancel
                </Button>
                <Button
                  disabled={!file || !!error || !turnstileToken}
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
