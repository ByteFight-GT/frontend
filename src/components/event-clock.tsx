'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import React, { useEffect } from 'react';
import useSWR from 'swr';
import moment from 'moment-timezone';
import { getMatchMakingStatus } from '@/api/bytefight';
import { MatchMakingStatusDto } from '@/api/model';
import { LoadingBlock } from './loading-block';
import { ErrorBlock } from './error-block';

interface CountdownTimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const INITIAL: CountdownTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function EventClock() {
  const isMobile = useIsMobile();

  const { data: status, error: fetchError } = useSWR<MatchMakingStatusDto>(
    '/api/v1/public/matches/status',
    getMatchMakingStatus
  );

  const [timeLeft, setTimeLeft] = React.useState<CountdownTimeLeft>(INITIAL);

  useEffect(() => {
    if (!status?.nextRunAt) return;

    const next = moment.utc(status.nextRunAt);

    const calc = (): CountdownTimeLeft => {
      const now = moment.utc();
      const diffMs = next.diff(now);
      if (diffMs <= 0) return { ...INITIAL };

      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / (24 * 3600));
      const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calc());
    const timer = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(timer);
  }, [status?.nextRunAt]);

  if (isMobile) return null;

  return (
    <div className="flex text-xs flex-col gap-2 bg-black border-gold-gradient rounded p-4 w-full max-w-xs card-shadow">
      {fetchError?
        <ErrorBlock /> :
      !status?
        <LoadingBlock /> :  
      !status.nextRunAt?
        <div className="text-muted-foreground text-sm">No event scheduled.</div> :
      /* else */
        <>
          <h2 className="text-base font-semibold text-secondary-foreground text-center tracking-wide">
            Next Matchmaking Event
          </h2>
          <div className="flex justify-center gap-x-4 text-center">
            {timeLeft.days > 0 && (
              <div>
                <div className="text-xl font-bold text-primary">{timeLeft.days}</div>
                <div className="uppercase text-muted-foreground">Days</div>
              </div>
            )}
            <div>
              <div className="text-xl font-bold text-primary">{timeLeft.hours}</div>
              <div className="uppercase text-muted-foreground">Hours</div>
            </div>
            <div>
              <div className="text-xl font-bold text-primary">{timeLeft.minutes}</div>
              <div className="uppercase text-muted-foreground">Minutes</div>
            </div>
            <div>
              <div className="text-xl font-bold text-primary">{timeLeft.seconds}</div>
              <div className="uppercase text-muted-foreground">Seconds</div>
            </div>
          </div>
          <div className="text-muted-foreground text-center">
            Scheduled for{' '}
            <span className="text-secondary-foreground font-medium">
              {moment.utc(status.nextRunAt).local().format('ddd, MMM D, YYYY h:mm A')}
            </span>
          </div>
        </>
      }
    </div>
  );
}

export default EventClock;
