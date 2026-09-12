"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SendIcon,
  UserPlusIcon,
  UsersRoundIcon,
} from "lucide-react";
import { toast } from "sonner";
import useSWR from "swr";

import type {
  PageMetadata,
  PagedModelPublicTeamDto,
  PublicPlayerDto,
  PublicTeamDto,
} from "@/api/model";
import { useCompetition } from "../components/CompetitionProvider";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  InputLabel,
} from "@/components";

const PAGE_SIZE = 24;
const REQUEST_LIMIT = 10;
const REQUEST_WINDOW_MS = 48 * 60 * 60 * 1000;
const REQUEST_RATE_LIMIT_KEY_PREFIX = "bytefight-team-connect-requests";

type TeamProfileMember = PublicPlayerDto & {
  email?: string | null;
};

type RecruitingTeam = Omit<PublicTeamDto, "members"> & {
  members?: TeamProfileMember[];
};

interface TeamSearchClientProps {
  competitionSlug: string;
  isAuthenticated: boolean;
  hasTeam: boolean;
  userEmail: string | null;
}

type TeamSearchResult = Omit<PagedModelPublicTeamDto, "content"> & {
  content?: RecruitingTeam[];
};

function useDebouncedValue<T>(value: T, delayMs: number) {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  React.useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedValue(value),
      delayMs,
    );
    return () => window.clearTimeout(timeoutId);
  }, [delayMs, value]);

  return debouncedValue;
}

async function loadRecruitingTeams({
  competitionSlug,
  query,
  page,
}: {
  competitionSlug: string;
  query: string;
  page: number;
}) {
  const params = new URLSearchParams();
  params.set("competitionSlug", competitionSlug);
  params.set("page", Math.max(0, page).toString());
  params.set("size", PAGE_SIZE.toString());
  params.set("searchParam", query.trim());

  const response = await fetch(`/api/team-search?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Failed to load teams (${response.status})${body ? `: ${body}` : ""}`,
    );
  }

  return (await response.json()) as TeamSearchResult;
}

function teamCapacityText(team: RecruitingTeam) {
  return `${team.numMembers} member${team.numMembers === 1 ? "" : "s"}`;
}

function memberSummary(team: RecruitingTeam) {
  if (!team.members?.length) return "No visible members yet.";
  return team.members.map((member) => member.username).join(", ");
}

function memberEmail(member: TeamProfileMember) {
  return member.email?.trim() || null;
}

function visibleMemberEmails(team: RecruitingTeam) {
  return Array.from(
    new Set((team.members ?? []).map(memberEmail).filter(Boolean) as string[]),
  );
}

function buildMailtoHref({
  team,
  message,
}: {
  team: RecruitingTeam;
  message: string;
}) {
  const emails = visibleMemberEmails(team);
  const [to, ...cc] = emails;
  if (!to) return null;

  const subject = `Request to join ${team.name} on ByteFight`;

  const body = [`Hi ${team.name},`, "", message.trim()]
    .filter((line, index, lines) => line || lines[index - 1])
    .join("\n");

  const params = [
    ["subject", subject],
    ["body", body],
    ...(cc.length > 0 ? [["cc", cc.join(",")]] : []),
  ]
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

  return `mailto:${encodeURIComponent(to)}?${params}`;
}

function defaultConnectMessage(userEmail: string | null) {
  return [
    "Hello, I would like to join your team.",
    "",
    userEmail
      ? `If you would like me on the team, please have the team leader send the join code to ${userEmail}.`
      : "If you would like me on the team, please have the team leader send me the join code.",
  ].join("\n");
}

function requestRateLimitKey(userEmail: string) {
  return `${REQUEST_RATE_LIMIT_KEY_PREFIX}:${userEmail.trim().toLowerCase()}`;
}

function getRecentRequestTimestamps(userEmail: string) {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(requestRateLimitKey(userEmail));
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const windowStart = Date.now() - REQUEST_WINDOW_MS;
    return parsed
      .filter((value): value is number => typeof value === "number")
      .filter((value) => value > windowStart);
  } catch {
    return [];
  }
}

function recordConnectRequest(userEmail: string) {
  const timestamps = [...getRecentRequestTimestamps(userEmail), Date.now()];
  window.localStorage.setItem(
    requestRateLimitKey(userEmail),
    JSON.stringify(timestamps.slice(-REQUEST_LIMIT)),
  );
}

function requestLimitMessage(timestamps: number[]) {
  if (timestamps.length < REQUEST_LIMIT) return null;

  const oldestRequest = Math.min(...timestamps);
  const retryAt = new Date(oldestRequest + REQUEST_WINDOW_MS);
  return `You can send up to ${REQUEST_LIMIT} team requests every 48 hours. Try again after ${retryAt.toLocaleString()}.`;
}

function ContactDialog({
  team,
  isAuthenticated,
  userEmail,
}: {
  team: RecruitingTeam;
  isAuthenticated: boolean;
  userEmail: string | null;
}) {
  const [open, setOpen] = React.useState(false);
  const [includeEmail, setIncludeEmail] = React.useState(true);
  const [message, setMessage] = React.useState(
    defaultConnectMessage(userEmail),
  );
  const mailtoHref = React.useMemo(
    () => buildMailtoHref({ team, message }),
    [team, message],
  );
  const hasVisibleEmail = Boolean(mailtoHref);

  React.useEffect(() => {
    setMessage(defaultConnectMessage(includeEmail ? userEmail : null));
  }, [includeEmail, userEmail]);

  const handleSubmit = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAuthenticated) {
      event.preventDefault();
      toast.info("Log in to contact this team.");
      return;
    }

    if (!userEmail) {
      event.preventDefault();
      toast.info("Your account email is needed before contacting a team.");
      return;
    }

    const recentRequests = getRecentRequestTimestamps(userEmail);
    const limitMessage = requestLimitMessage(recentRequests);
    if (limitMessage) {
      event.preventDefault();
      toast.info(limitMessage);
      return;
    }

    if (!mailtoHref) {
      event.preventDefault();
      toast.info("This team has no visible member email address.");
      return;
    }

    recordConnectRequest(userEmail);
    setOpen(false);
    setMessage(defaultConnectMessage(includeEmail ? userEmail : null));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="default"
        onClick={() => setOpen(true)}
        className="mx-auto w-full justify-center sm:w-auto"
      >
        <UserPlusIcon className="h-4 w-4" />
        Connect
      </Button>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect with {team.name}</DialogTitle>
          <DialogDescription>Send a short note to this team.</DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {!isAuthenticated && (
            <div className="border border-border p-3 text-sm text-muted-foreground">
              You need to log in before sending a message.
            </div>
          )}

          <div className="flex items-center gap-2">
            <Checkbox
              id={`request-${team.uuid}-email`}
              checked={includeEmail}
              onCheckedChange={(checked) => setIncludeEmail(checked === true)}
              disabled={!isAuthenticated || !userEmail}
            />
            <InputLabel
              htmlFor={`request-${team.uuid}-email`}
              className="text-sm text-muted-foreground"
            >
              Include my email{userEmail ? ` (${userEmail})` : ""}
            </InputLabel>
          </div>

          <div>
            <InputLabel htmlFor={`request-${team.uuid}-message`}>
              <p className="mb-1 text-sm text-secondary-foreground">Message</p>
            </InputLabel>
            <textarea
              id={`request-${team.uuid}-message`}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell them why you want to join"
              maxLength={600}
              className="min-h-28 w-full resize-y border border-border bg-secondary px-3 py-1.5 text-sm"
              disabled={!isAuthenticated}
            />
            <p className="mt-1 text-right text-xs text-muted-foreground">
              {message.length}/600
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            asChild
            aria-disabled={
              !isAuthenticated || !message.trim() || !hasVisibleEmail
            }
            className={
              !isAuthenticated || !message.trim() || !hasVisibleEmail
                ? "pointer-events-none brightness-50 saturate-80"
                : undefined
            }
          >
            <a href={mailtoHref ?? "#"} onClick={handleSubmit}>
              <SendIcon className="h-4 w-4" />
              Send
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TeamSearchClient({
  competitionSlug,
  isAuthenticated,
  hasTeam,
  userEmail,
}: TeamSearchClientProps) {
  const competition = useCompetition();
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(0);
  const [pageInput, setPageInput] = React.useState("1");
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebouncedValue(trimmedQuery, 300);

  React.useEffect(() => {
    setPage(0);
    setPageInput("1");
  }, [competitionSlug, trimmedQuery]);

  const teamSearchKey = debouncedQuery
    ? { competitionSlug, query: debouncedQuery, page }
    : null;
  const {
    data,
    error: searchError,
    isLoading,
  } = useSWR<TeamSearchResult, Error>(teamSearchKey, loadRecruitingTeams);

  const visibleTeams = data?.content ?? [];
  const pageInfo: PageMetadata | undefined = data?.page;
  const isSearching =
    isLoading || Boolean(trimmedQuery && trimmedQuery !== debouncedQuery);
  const totalPages = pageInfo?.totalPages ?? 0;
  const totalElements = pageInfo?.totalElements ?? visibleTeams.length;
  const currentPage = Math.min(
    pageInfo?.number ?? page,
    Math.max(totalPages - 1, 0),
  );
  const displayPage = totalPages > 0 ? currentPage + 1 : 1;
  const canMoveLeft =
    Boolean(debouncedQuery) && currentPage > 0 && !isSearching;
  const canMoveRight =
    Boolean(debouncedQuery) &&
    !isSearching &&
    (totalPages > 0
      ? currentPage < totalPages - 1
      : visibleTeams.length === PAGE_SIZE);

  React.useEffect(() => {
    setPageInput(displayPage.toString());
  }, [displayPage]);

  function goToPage(nextPage: number) {
    const maxPage = totalPages > 0 ? totalPages - 1 : nextPage;
    setPage(Math.min(Math.max(0, nextPage), maxPage));
  }

  function handlePageJump(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const requestedPage = Number.parseInt(pageInput, 10);
    if (Number.isNaN(requestedPage)) {
      setPageInput(displayPage.toString());
      return;
    }
    goToPage(requestedPage - 1);
  }

  const paginationControls =
    debouncedQuery && pageInfo && !searchError ? (
      <div className="flex flex-col gap-3 border border-border p-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Page {displayPage} of {Math.max(totalPages, 1)}
          {typeof totalElements === "number"
            ? ` (${totalElements} team${totalElements === 1 ? "" : "s"})`
            : ""}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(currentPage - 1)}
            disabled={!canMoveLeft}
            aria-label="Previous page"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>

          <form className="flex items-center gap-2" onSubmit={handlePageJump}>
            <InputLabel
              htmlFor="team-search-page"
              className="text-sm text-muted-foreground"
            >
              Page
            </InputLabel>
            <Input
              id="team-search-page"
              type="number"
              min={1}
              max={Math.max(totalPages, 1)}
              value={pageInput}
              onChange={(event) => setPageInput(event.target.value)}
              className="h-9 w-20"
              disabled={isSearching}
            />
            <Button type="submit" variant="outline" disabled={isSearching}>
              Go
            </Button>
          </form>

          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(currentPage + 1)}
            disabled={!canMoveRight}
            aria-label="Next page"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Find a Team</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse teams looking for members under competition {competition.name}.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4">
          <Input
            label="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Team name, player name, or team description"
          />
        </CardContent>
      </Card>

      {paginationControls}

      {!trimmedQuery ? (
        <div className="flex min-h-40 flex-col items-center justify-center border border-border text-center text-muted-foreground">
          <UsersRoundIcon className="mb-2 h-8 w-8" />
          <p>Search by team name, player name, or team description.</p>
        </div>
      ) : isSearching ? (
        <div className="flex min-h-40 items-center justify-center border border-border text-muted-foreground">
          Loading teams...
        </div>
      ) : searchError ? (
        <div className="flex min-h-40 items-center justify-center border border-border text-destructive">
          {searchError.message}
        </div>
      ) : visibleTeams.length === 0 ? (
        <div className="flex min-h-40 flex-col items-center justify-center border border-border text-center text-muted-foreground">
          <UsersRoundIcon className="mb-2 h-8 w-8" />
          <p>No teams are currently looking for players here.</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleTeams.map((team) => {
            const canRequest = !hasTeam;

            return (
              <Card key={team.uuid}>
                <CardHeader>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold">
                      {team.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {teamCapacityText(team)}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {team.quote && (
                    <p className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                      {team.quote}
                    </p>
                  )}

                  <div>
                    <p className="text-xs uppercase text-muted-foreground">
                      Members
                    </p>
                    <p className="text-sm font-medium [overflow-wrap:anywhere]">
                      {memberSummary(team)}
                    </p>
                  </div>

                  <div className="flex justify-center">
                    {canRequest && (
                      <ContactDialog
                        team={team}
                        isAuthenticated={isAuthenticated}
                        userEmail={userEmail}
                      />
                    )}
                  </div>

                  <Button asChild variant="link" className="w-full">
                    <Link
                      href={`/compete/${competitionSlug}/team/${team.uuid}`}
                    >
                      View Team
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {paginationControls}
    </div>
  );
}
