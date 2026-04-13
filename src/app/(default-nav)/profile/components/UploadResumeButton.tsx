"use client";

import React from "react";
import { UploadIcon } from "lucide-react";
import { toast } from "sonner";

import { uploadResume } from "@/api/bytefight";
import { ApiError } from "@/app/types/api-error";
import { Button } from "@/components/ui/button";

const MAX_RESUME_SIZE_BYTES = 2 * 1024 * 1024;

export function UploadResumeButton() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = React.useState(false);

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      toast.error("Resume must be smaller than 2 MiB.");
      return;
    }

    setIsUploading(true);
    try {
      await toast.promise(
        uploadResume({ file }),
        {
          loading: "Uploading resume...",
          success: "Resume uploaded successfully.",
          error: (error) => {
            if (error instanceof ApiError) {
              return error.problem?.detail ?? "Failed to upload resume.";
            }
            return "Failed to upload resume.";
          },
        },
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
      />
      <Button type="button" onClick={handleButtonClick} disabled={isUploading}>
        <UploadIcon />
        {isUploading ? "Uploading Resume..." : "Upload your Resume"}
      </Button>
    </>
  );
}
