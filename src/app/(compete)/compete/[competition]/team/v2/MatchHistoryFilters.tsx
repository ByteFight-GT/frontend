"use client";

import React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { SlidersHorizontalIcon } from "lucide-react";

import {
  Button,
  InputLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { SubmissionDto } from "@/api/model";
import { MATCH_TYPES, MatchType_t } from "../types";

export type MatchStatusFilter_t =
  | "all"
  | "draw"
  | "waiting"
  | "failed"
  | "running"
  | "resched"
  | "submission_valid"
  | "submission_invalid"
  | "won"
  | "lose";
export type InitiatorFilter_t =
  "all" | "initiated_by_team" | "not_initiated_by_team";

const MATCH_STATUS_FILTER_OPTIONS: ReadonlyArray<{
  value: MatchStatusFilter_t;
  label: string;
}> = [
  { value: "all", label: "Any Status" },
  { value: "draw", label: "Draw" },
  { value: "waiting", label: "Waiting" },
  { value: "failed", label: "Failed" },
  { value: "running", label: "Running" },
  { value: "resched", label: "Resched" },
  { value: "submission_valid", label: "submission_valid" },
  { value: "submission_invalid", label: "submission_invalid" },
  { value: "won", label: "Won" },
  { value: "lose", label: "Lose" },
];

/** the match history filters that live in the popup (so everything except the opponent name search) */
export interface MatchHistoryFilterValues {
  matchType: MatchType_t;
  matchStatus: MatchStatusFilter_t;
  /** "all", or the uuid of one of the team's submissions */
  submissionUuid: string;
  initiator: InitiatorFilter_t;
}

export const DEFAULT_MATCH_HISTORY_FILTERS: MatchHistoryFilterValues = {
  matchType: "all",
  matchStatus: "all",
  submissionUuid: "all",
  initiator: "all",
};

interface MatchHistoryFiltersProps {
  filters: MatchHistoryFilterValues;
  /** called with only the filters that changed */
  onFiltersChange: (changed: Partial<MatchHistoryFilterValues>) => void;
  /** the submission filter is only shown if this is given (i.e. when viewing your own team) */
  submissions?: SubmissionDto[];
}

/**
 * Config button that opens a popup with the match history filters.
 */
export function MatchHistoryFilters({
  filters,
  onFiltersChange,
  submissions,
}: MatchHistoryFiltersProps) {
  const numActiveFilters = (
    Object.keys(DEFAULT_MATCH_HISTORY_FILTERS) as Array<
      keyof MatchHistoryFilterValues
    >
  ).filter((key) => filters[key] !== DEFAULT_MATCH_HISTORY_FILTERS[key]).length;

  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger asChild>
        <Button
          variant={numActiveFilters > 0 ? "complementary" : "outline"}
          size="icon"
          className="relative flex-shrink-0"
          tooltip={numActiveFilters > 0? `Filters (${numActiveFilters})` : "Filters"}
          aria-label="Filters"
        >
          <SlidersHorizontalIcon />
        </Button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="end"
          sideOffset={4}
          collisionPadding={8}
          className="z-50 flex w-64 flex-col gap-3 border border-border bg-background p-3 text-foreground shadow-md duration-100 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
        >
          <div className="flex flex-col gap-1.5">
            <InputLabel className="text-xs">Match type</InputLabel>
            <Select
              value={filters.matchType}
              onValueChange={(value: MatchType_t) =>
                onFiltersChange({ matchType: value })
              }
            >
              <SelectTrigger className="overflow-x-hidden text-ellipsis text-nowrap text-xs">
                <SelectValue placeholder="Type..." />
              </SelectTrigger>
              <SelectContent className="text-xs">
                {Object.keys(MATCH_TYPES).map((key) => (
                  <SelectItem key={key} value={key} className="text-xs">
                    {key}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <InputLabel className="text-xs">Status</InputLabel>
            <Select
              value={filters.matchStatus}
              onValueChange={(value: MatchStatusFilter_t) =>
                onFiltersChange({ matchStatus: value })
              }
            >
              <SelectTrigger className="overflow-x-hidden text-ellipsis text-nowrap text-xs">
                <SelectValue placeholder="Status..." />
              </SelectTrigger>
              <SelectContent className="text-xs">
                {MATCH_STATUS_FILTER_OPTIONS.map((status) => (
                  <SelectItem
                    key={status.value}
                    value={status.value}
                    className="text-xs"
                  >
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {submissions && (
            <div className="flex flex-col gap-1.5">
              <InputLabel className="text-xs">Submission</InputLabel>
              <Select
                value={filters.submissionUuid}
                onValueChange={(value: string) =>
                  onFiltersChange({ submissionUuid: value })
                }
              >
                <SelectTrigger className="overflow-x-hidden text-ellipsis text-nowrap text-xs">
                  <SelectValue placeholder="Submission..." />
                </SelectTrigger>
                <SelectContent className="text-xs">
                  <SelectItem value="all" className="text-xs">
                    All Submissions
                  </SelectItem>
                  {submissions.map((submission) => (
                    <SelectItem
                      key={submission.uuid}
                      value={submission.uuid}
                      className="text-xs"
                    >
                      {submission.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <InputLabel className="text-xs">Initiated by</InputLabel>
            <Select
              value={filters.initiator}
              onValueChange={(value: InitiatorFilter_t) =>
                onFiltersChange({ initiator: value })
              }
            >
              <SelectTrigger className="overflow-x-hidden text-ellipsis text-nowrap text-xs">
                <SelectValue placeholder="Initiated by..." />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all" className="text-xs">
                  Any
                </SelectItem>
                <SelectItem value="initiated_by_team" className="text-xs">
                  Initiated by
                </SelectItem>
                <SelectItem value="not_initiated_by_team" className="text-xs">
                  Not initiated by
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
