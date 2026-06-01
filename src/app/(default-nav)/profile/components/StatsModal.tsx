'use client';

import useSWR from 'swr';
import { BarChart2Icon } from 'lucide-react';
import { getCurrentTeam, getTeamSubmissions } from '@/api/bytefight';
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  ErrorBlock,
  LoadingBlock
} from '@/components';


function StatRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

export function StatsModal() {
  const { data: team, error: teamError } = useSWR('/api/v1/team/my-team', getCurrentTeam);
  const { data: submissions, error: submissionsError } = useSWR('/api/v1/submission/team', getTeamSubmissions);

  const isLoading = !team && !teamError;
  const hasError = teamError && teamError.status !== 404;

  const winRate =
    team && team.matchesPlayed > 0
      ? ((team.numberWins / team.matchesPlayed) * 100).toFixed(1)
      : null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <BarChart2Icon className="w-4 h-4" />
          Stats
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Team Stats</DialogTitle>
        </DialogHeader>

        {hasError ? (
          <ErrorBlock>
            Failed to load stats: {teamError}
          </ErrorBlock>
        ) : isLoading ? (
          <LoadingBlock text="Loading stats..." />
        ) : !team ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No team — join or create one to see stats.
          </p>
        ) : (
          <div className="mt-2">
            <StatRow label="Matches Played" value={team.matchesPlayed} />
            <StatRow label="Wins" value={team.numberWins} />
            <StatRow label="Losses" value={team.numberLosses} />
            <StatRow label="Draws" value={team.numberDraws} />
            {winRate !== null && (
              <StatRow label="Win Rate" value={`${winRate}%`} />
            )}
            <StatRow
              label="Total Submissions"
              value={
                submissionsError
                  ? '—'
                  : submissions == null
                  ? '…'
                  : submissions.length
              }
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
