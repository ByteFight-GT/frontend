"use client";

import React from "react";
import useSWR from "swr";
import { getTeamSubmissionStatus } from "@/api/bytefight";

type SubmissionStorageUsageProps = {
  teamUuid: string;
  // undefined if the server fetch failed
  initialStatus?: {
    usedStorageSize: number;
    totalStorageSize: number;
  };
};

const formatBytes = (bytes: number) => {
  const gigabytes = bytes / (1024 * 1024 * 1024);
  if (gigabytes >= 1) {
    return `${gigabytes.toFixed(1)} GB`;
  }

  const megabytes = bytes / (1024 * 1024);
  return `${megabytes.toFixed(1)} MB`;
};

export function SubmissionStorageUsage({
  teamUuid,
  initialStatus,
}: SubmissionStorageUsageProps) {
  const { data: submissionStatus } = useSWR(
    ["submission-status", teamUuid],
    ([, uuid]) => getTeamSubmissionStatus(uuid),
    {
      fallbackData: initialStatus,
      revalidateOnMount: initialStatus ? false : undefined,
    },
  );

  if (!submissionStatus) {
    return null;
  }

  const storageUsageLabel = `${formatBytes(submissionStatus.usedStorageSize)} out of ${formatBytes(
    submissionStatus.totalStorageSize,
  )} used`;

  return (
    <span className="ml-auto text-sm text-muted-foreground">
      {storageUsageLabel}
    </span>
  );
}
