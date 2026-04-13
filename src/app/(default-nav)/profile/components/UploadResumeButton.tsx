"use client";

import React from "react";
import { UploadIcon } from "lucide-react";
import { toast } from "sonner";

import { uploadResume } from "@/api/bytefight";
import { ApiError } from "@/app/types/api-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const MAX_RESUME_SIZE_BYTES = 2 * 1024 * 1024;

export function UploadResumeButton() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);

  const resetState = () => {
    setSelectedFile(null);
    setIsDragActive(false);
  };

  const validateFile = (file: File) => {
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      toast.error("Only PDF files are allowed.");
      return false;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      toast.error("Resume must be smaller than 2 MiB.");
      return false;
    }

    return true;
  };

  const handleFileSelect = (file: File | null | undefined) => {
    if (!file) return;
    if (!validateFile(file)) return;
    setSelectedFile(file);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      await toast.promise(uploadResume({ file: selectedFile }), {
        loading: "Uploading resume...",
        success: "Resume uploaded successfully.",
        error: (error) => {
          if (error instanceof ApiError) {
            return error.problem?.detail ?? "Failed to upload resume.";
          }
          return "Failed to upload resume.";
        },
      });

      setIsDialogOpen(false);
      resetState();
    } finally {
      setIsUploading(false);
    }
  };

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  return (
    <Dialog
      open={isDialogOpen}
      onOpenChange={(open) => {
        setIsDialogOpen(open);
        if (!open && !isUploading) {
          resetState();
        }
      }}
    >
      <DialogTrigger asChild>
        <Button type="button" disabled={isUploading}>
          <UploadIcon />
          Upload your Resume
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Only Pdf allowed</DialogTitle>
          <DialogDescription>
            Drag and drop your resume below, or click to choose a PDF file.
          </DialogDescription>
        </DialogHeader>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf"
        onChange={handleInputChange}
      />

        <button
          type="button"
          onClick={openFilePicker}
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
  );
}
