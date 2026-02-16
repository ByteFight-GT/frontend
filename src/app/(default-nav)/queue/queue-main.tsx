"use client";

import React from "react";
import useSWR from "swr";

import { adminListGameMatches, getAdminListGameMatchesUrl } from "@/api/bytefight";
import type { AdminListGameMatchesParams } from "@/api/model/adminListGameMatchesParams";
// import { AdminListGameMatchesStatusItem } from "@/api/model/adminListGameMatchesStatusItem";
import type { AdminGameMatchDto } from "@/api/model/adminGameMatchDto";

// import { SearchFilter } from "../leaderboard/v2/SearchFilter";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LoadingBlock } from "@/components/loading-block";
import { ErrorBlock } from "@/components/error-block";
import { formatDateTime, timeAgo } from "@/app/util/util";

const PAGE_SIZE = 1000;
const REFRESH_INTERVAL_MS = 10_000;

// function buildParams(): AdminListGameMatchesParams {
//   return {
//     pageable: {
//       page: 0,
//       size: PAGE_SIZE,
//       // oldest first = more "queue-like"
//       sort: ["createdAt,asc"],
//     },
//     status: [AdminListGameMatchesStatusItem.WAITING],
//   };
// }

export default function QueueMain() {
  const [searchTeamName, setSearchTeamName] = React.useState("");
  const [lastUpdatedAt, setLastUpdatedAt] = React.useState<Date | null>(null);

  // const params = React.useMemo(() => buildParams(), []);
  // const swrKey = React.useMemo(() => getAdminListGameMatchesUrl(params), [params]);

  // const {
  //   data,
  //   error,
  //   isLoading,
  //   mutate,
  // } = useSWR(swrKey, () => adminListGameMatches(params), {
  //   refreshInterval: REFRESH_INTERVAL_MS,
  //   revalidateOnFocus: true,
  // });

  // React.useEffect(() => {
  //   if (data) setLastUpdatedAt(new Date());
  // }, [data]);

  // const allMatches: AdminGameMatchDto[] = React.useMemo(
  //   () => data?.content ?? [],
  //   [data]
  // );

  // const renderedMatches: AdminGameMatchDto[] = React.useMemo(() => {
  //   const q = searchTeamName.trim().toLowerCase();
  //   if (!q) return allMatches;
  //   return allMatches.filter(
  //     (m) =>
  //       m.teamOneName.toLowerCase().includes(q) ||
  //       m.teamTwoName.toLowerCase().includes(q)
  //   );
  // }, [allMatches, searchTeamName]);

  // const totalWaiting = data?.page?.totalElements ?? allMatches.length;

  // if (error) return <ErrorBlock />;
  // if (isLoading && !data) return <LoadingBlock />;

  return (
    <div className="flex flex-col gap-3">
      {/* <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between">
        <SearchFilter
          handleSearch={(val: string) => setSearchTeamName(val)}
          handleClearSearch={() => setSearchTeamName("")}
        />

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => mutate()}>
            Refresh
          </Button>
          <div className="text-sm text-muted-foreground">
            {lastUpdatedAt ? `Updated ${timeAgo(lastUpdatedAt)} ago` : ""}
          </div>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Showing <span className="text-foreground font-medium">{renderedMatches.length}</span>{" "}
        of <span className="text-foreground font-medium">{totalWaiting}</span>{" "}
        waiting matches
        {totalWaiting > PAGE_SIZE ? (
          <>
            {" "}
            (loaded first {PAGE_SIZE}; refine search if you can’t find one)
          </>
        ) : null}
      </div>

      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-16 font-bold text-yellow-400">#</TableHead>
            <TableHead className="w-24 font-bold text-yellow-400">ID</TableHead>
            <TableHead className="font-bold text-yellow-400">Team 1</TableHead>
            <TableHead className="font-bold text-yellow-400">Team 2</TableHead>
            <TableHead className="w-36 font-bold text-yellow-400">Reason</TableHead>
            <TableHead className="w-28 font-bold text-yellow-400">Map</TableHead>
            <TableHead className="w-56 font-bold text-yellow-400">
              Queued At
            </TableHead>
            <TableHead className="w-28 font-bold text-yellow-400">
              Requeues
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {renderedMatches.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground">
                No waiting matches right now.
              </TableCell>
            </TableRow>
          ) : (
            renderedMatches.map((m, idx) => (
              <TableRow key={m.uuid}>
                <TableCell className="font-mono">{idx + 1}</TableCell>
                <TableCell className="font-mono">{m.id}</TableCell>
                <TableCell className="truncate">{m.teamOneName}</TableCell>
                <TableCell className="truncate">{m.teamTwoName}</TableCell>
                <TableCell className="truncate">{m.reason ?? "—"}</TableCell>
                <TableCell className="truncate">{m.map ?? "—"}</TableCell>
                <TableCell className="truncate">
                  {m.createdAt ? formatDateTime(m.createdAt) : "—"}
                </TableCell>
                <TableCell className="font-mono">
                  {m.timesQueued ?? 0}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table> */}
    </div>
  );
}

