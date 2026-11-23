"use client";

import React from "react";

import { 
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, 
  Tooltipped
} from "@/components";
import { DownloadIcon, LockIcon } from "lucide-react";
import useSWR from "swr";
import {
  getAllSubmissionsByTeam,
  getSubmissionDownloadUrl,
  setCurrentSubmission,
} from "@/api/bytefight";
import {
  SelfTeamDto,
  SetSubmissionDto,
  SubmissionDto,
  SubmissionDtoValidity,
} from "@/api/model";
import { ApiError } from "@/app/types/api-error";
// import { DeleteDialog } from "./DeleteDialog";
import { WithTooltip } from "@/components";
import { LoadingBlock, ErrorBlock } from "@/components";
import { useCompetition } from "../../components/CompetitionProvider";
import { DeleteDialog } from "./DeleteDialog";

type SubmissionHistoryProps = {
  team: SelfTeamDto;
  initialSubmissions?: SubmissionDto[]; // undefined if the server fetch failed
  searchSubmissionName?: string;
};
export function SubmissionHistory({
  team,
  initialSubmissions,
  searchSubmissionName,
}: SubmissionHistoryProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [current, setCurrent] = React.useState(
    team.currentSubmissionDTO ? team.currentSubmissionDTO.uuid : "",
  );
  const [newCurrent, setNewCurrent] = React.useState<string>();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const { competition } = useCompetition();

  const { data: submissions, error: submissionError } = useSWR(
    ["submissions", team.uuid],
    ([, teamUuid]) => getAllSubmissionsByTeam(teamUuid),
    // server-fetched list; mutate(["submissions", teamUuid]) still refreshes it
    {
      fallbackData: initialSubmissions,
      // only skip the mount fetch if the server actually gave us data
      revalidateOnMount: initialSubmissions ? false : undefined,
    },
  );

  //const { data: submissions, error: submissionsError } = useSWR('/api/v1/submission/team', getTeamSubmissions);
  // const submissions = Array.from({ length: 25 }, (_, i) => ({
  //   uuid: `submission-${i}`,
  //   teamUuid: team.uuid,
  //   validity: i % 10? SubmissionDTOValidity.VALID : SubmissionDTOValidity.INVALID,
  //   createdAt: "2026-02-07T08:08:31.900Z",
  //   name: i % 3? `testdfsd-${i*10}` : `submission-long-name-lol-i-gottatyprandomstuffsoimmastopinsertingspacesholythisisweirdtotype-fdfs_${i}.zip`,
  //   isAutoSet: false,
  // }))

  // filtering names based on search params
  const renderedData = React.useMemo(() => {
    if (!submissions) {
      return [];
    }
    if (!searchSubmissionName || searchSubmissionName.trim() === "") {
      return submissions;
    }

    return submissions.filter((submission) =>
      submission.name
        .toLowerCase()
        .includes(searchSubmissionName.toLowerCase()),
    );
  }, [searchSubmissionName, submissions]);

  if (!submissions && !submissionError) return <LoadingBlock />;

  function handleCheckboxClick(uuid: string) {
    if (uuid === current) {
      return;
    } else {
      setNewCurrent(uuid);
      setError(null);
      setIsDialogOpen(true);
    }
  }

  async function handleCurrentChange() {
    if (newCurrent) {
      setIsLoading(true);
      try {
        const dto: SetSubmissionDto = {
          submissionUuid: newCurrent,
        };
        const result = await setCurrentSubmission(team.uuid, dto);
        setCurrent(newCurrent);
        console.log("Current submission updated successfully:", result);
        setIsDialogOpen(false);
        setError(null);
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
      const downloadUrlDto = await getSubmissionDownloadUrl(submissionUuid);
      window.open(downloadUrlDto.uri, "_blank");
    } catch (error) {
      console.error("Error fetching signed URL:", error);
      setError("Failed to generate download link.");
    }
  }

  return (
    <>
      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
        }}
      >
        <DialogContent className="w-96">
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This will change your current submission.
            </DialogDescription>
          </DialogHeader>
          {error && (
            <div className="text-sm text-destructive text-center sm:text-left">
              {error}
            </div>
          )}
          <DialogFooter className="mr-auto ml-auto">
            <Button className="w-32" onClick={handleCurrentChange}>
              {isLoading ? "Updating..." : "Yes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-24">Current</TableHead>
            <TableHead className="w-25">Validity</TableHead>
            <TableHead>File</TableHead>
            <TableHead className="w-56 text-right">Date</TableHead>
            <TableHead className="w-12" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {submissionError && !submissions ? (
            <TableRow>
              <TableCell colSpan={5}>
                <ErrorBlock>Failed to load submissions.</ErrorBlock>
              </TableCell>
            </TableRow>
          ) : renderedData && renderedData.length > 0 ? (
            renderedData.map((submission) => (
              <TableRow
                key={submission.uuid}
                className={
                  submission.uuid === current
                    ? "submission-history-row-active"
                    : ""
                }
              >
                <TableCell className="text-left">
                  {!competition.allowSetSubmission ? (
                    submission.uuid === current ? (
                      <Tooltipped
                      tooltip="Submissions are currently locked! You may not upload new or change your submissions during this time.">
                        <LockIcon className="text-muted-foreground" />
                      </Tooltipped>
                    ) : null
                  ) : (
                    <Checkbox
                      checked={submission.uuid === current}
                      onClick={() => {
                        handleCheckboxClick(submission.uuid);
                      }}
                    />
                  )}
                </TableCell>

                <TableCell
                  className={
                    submission.validity === "valid"
                      ? "text-[hsl(var(--success))]"
                      : submission.validity === "invalid"
                        ? "text-destructive font-bold"
                        : "text-muted-foreground"
                  }
                >
                  {submission.validity}
                </TableCell>

                <TableCell>
                  <div
                    className={`
                    ${submission.validity !== "valid" ? "text-muted-foreground" : ""}
                    flex items-center gap-2 max-w-full overflow-hidden
                  `}
                  >
                    <DownloadIcon
                      className="cursor-pointer text-muted-foreground flex-shrink-0"
                      onClick={() => handleDownload(submission.uuid)}
                    />
                    <WithTooltip
                      className="ellipsis"
                      tooltipContent={submission.name}
                    >
                      {submission.name}
                    </WithTooltip>
                  </div>
                </TableCell>

                <TableCell className="text-right text-muted-foreground">
                  <span className="ellipsis">
                    {new Date(
                      submission.timestampsDto.createdAt,
                    ).toLocaleString()}
                  </span>
                </TableCell>

                <TableCell className="text-right">
                  <DeleteDialog submission={submission} currentUuid={current} />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-8 text-muted-foreground"
              >
                No submissions found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}
