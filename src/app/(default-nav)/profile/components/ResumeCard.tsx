"use client";

import React from "react";
import { CheckCircle2Icon, FileTextIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { toast } from "sonner";

import { deleteResume, getResume, uploadResume } from "@/api/bytefight";
import { ApiError } from "@/app/types/api-error";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components";
import { ResumeDto } from "@/api/model";
import Link from "next/link";

const MAX_RESUME_SIZE_BYTES = 2 * 1024 * 1024;

export function ResumeCard() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [resumeDto, setResumeDto] = React.useState<ResumeDto | null>(null);

  const refreshResumeStatus = React.useCallback(async () => {
    try {
      const resume = await getResume();
      setResumeDto(resume);
    } catch (error) {
      if (error instanceof ApiError && error.status !== 404) {
        toast.error("Failed to load resume status.");
      }
      setResumeDto(null);
    }
  }, []);

  React.useEffect(() => {
    refreshResumeStatus();
  }, [refreshResumeStatus]);

  const resetState = () => {
    setSelectedFile(null);
    setIsDragActive(false);
  };

  const handleFileSelect = (file: File | null | undefined) => {
    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      toast.error("Only PDF files are allowed.");
      return;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      toast.error("Resume must be smaller than 2 MiB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    const uploadPromise = uploadResume({ file: selectedFile });
    toast.promise(uploadPromise, {
      loading: "Uploading resume...",
      success: "Resume uploaded successfully!",
      error: (error) => {
        if (error instanceof ApiError) {
          return error.problem?.detail ?? "Failed to upload resume.";
        }
        return "Failed to upload resume.";
      },
    });

    try {
      await uploadPromise;
      setIsDialogOpen(false);
      resetState();
      await refreshResumeStatus();
    } catch {
      // error shwn by toast
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    const deletePromise = deleteResume();
    toast.promise(deletePromise, {
      loading: "Deleting resume...",
      success: "Resume deleted.",
      error: (error) => {
        if (error instanceof ApiError) {
          return error.problem?.detail ?? "Failed to delete resume.";
        }
        return "Failed to delete resume.";
      },
    });

    try {
      await deletePromise;
      await refreshResumeStatus();
    } catch {
      // The error is displayed by the toast.
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <h2>Resume</h2>
      </CardHeader>
      <CardContent className="mt-4 flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <FileTextIcon className="mt-0.5 size-5 text-muted-foreground" />
          <div>
            <p className="font-medium">
              {resumeDto ? (
                <Link href={resumeDto?.downloadLink?.uri ?? "#"} className="underline" target="_blank" rel="noopener noreferrer">
                  Download Resume
                </Link>
              ) : (
                "No resume uploaded"
              )}
            </p>
            {resumeDto ? (
              <p className="mt-1 flex items-center gap-1.5 text-sm text-success">
                <CheckCircle2Icon className="size-4" />
                Resume successfully uploaded.
              </p>
            ) : resumeDto === null ? (
              <p className="mt-1 text-sm text-muted-foreground">
                No file uploaded yet.
              </p>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">
                Checking resume status...
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open && !isUploading) resetState();
            }}
          >
            <DialogTrigger asChild>
              <Button type="button" variant="secondary" disabled={isUploading}>
                <UploadIcon />
                {resumeDto ? "Replace Resume" : "Upload your Resume"}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Only PDF files allowed</DialogTitle>
                <DialogDescription>
                  Drag and drop your resume below, or click to choose a PDF file.
                </DialogDescription>
              </DialogHeader>

              <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={(event) => {
                  handleFileSelect(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragActive(true);
                }}
                onDragLeave={(event) => {
                  event.preventDefault();
                  setIsDragActive(false);
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDragActive(false);
                  handleFileSelect(event.dataTransfer.files?.[0]);
                }}
                className={`w-full rounded-md border border-dashed px-4 py-10 text-center transition-colors ${
                  isDragActive ? "border-primary bg-primary/10" : "border-border"
                }`}
              >
                <p className="font-medium">Upload / Drag and Drop PDF</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Max file size: 2 MiB
                </p>
              </button>

              {selectedFile && (
                <p className="text-sm text-muted-foreground">
                  Selected file: {selectedFile.name}
                </p>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  disabled={isUploading}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleUpload}
                  disabled={!selectedFile || isUploading}
                >
                  {isUploading ? "Uploading..." : "Upload"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {resumeDto && (
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting || isUploading}
            >
              <Trash2Icon />
              {isDeleting ? "Deleting..." : "Delete Resume"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
