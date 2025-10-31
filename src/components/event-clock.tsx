'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import React, { useEffect } from 'react';
import useSWR from 'swr';
import moment from 'moment-timezone';
import { getMatchMakingStatus } from '@/api/bytefight';
import { MatchMakingStatusDto } from '@/api/model';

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
  if (fetchError) return <div className="text-red-400 text-sm">Error loading event data</div>;
  if (!status) return <div className="text-gray-400 text-sm">Loading...</div>;
  if (!status.nextRunAt) return <div className="text-gray-400 text-sm">No event scheduled.</div>;

  return (
    <div className="bg-black text-gray-100 rounded-lg px-5 py-4 border border-gray-800 w-full max-w-xs shadow-[0_0_20px_rgba(255,255,255,0.05)]">
      <h2 className="text-base font-semibold text-center mb-2 text-white tracking-wide">
        Next Matchmaking Event
      </h2>

      <div className="flex justify-center space-x-4 text-center mb-1">
        {timeLeft.days > 0 && (
          <div>
            <div className="text-xl font-bold text-yellow-400">{timeLeft.days}</div>
            <div className="text-[10px] uppercase text-gray-500">Days</div>
          </div>
        )}
        <div>
          <div className="text-xl font-bold text-yellow-400">{timeLeft.hours}</div>
          <div className="text-[10px] uppercase text-gray-500">Hours</div>
        </div>
        <div>
          <div className="text-xl font-bold text-yellow-400">{timeLeft.minutes}</div>
          <div className="text-[10px] uppercase text-gray-500">Minutes</div>
        </div>
        <div>
          <div className="text-xl font-bold text-yellow-400">{timeLeft.seconds}</div>
          <div className="text-[10px] uppercase text-gray-500">Seconds</div>
        </div>
      </div>

      <div className="text-xs text-gray-500 text-center mt-1">
        Scheduled for{' '}
        <span className="text-gray-300 font-medium">
          {moment.utc(status.nextRunAt).local().format('ddd, MMM D, YYYY h:mm A')}
        </span>
      </div>
    </div>
  );
}

export default EventClock;
