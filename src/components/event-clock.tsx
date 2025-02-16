'use client';

import { getLastScheduled } from '@/api/get';
import { useIsMobile } from '@/hooks/use-mobile';
import React, { useEffect } from 'react'
import useSWR from 'swr';
import moment from 'moment-timezone';

interface CountdownTimeLeft {
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
}

const INITAL_COUNTDOWN_TIME_LEFT: CountdownTimeLeft = {days:0, hours:0, minutes:0, seconds:0};

function EventClock() {

    const [timeLeft, setTimeLeft] = React.useState<CountdownTimeLeft>(INITAL_COUNTDOWN_TIME_LEFT);
    const { data: lastEvent, error: fetchError } = useSWR(
        '/api/v1/matches/public/last-scheduled',
        () => getLastScheduled(),
      );

      useEffect(() => {
        if (!lastEvent) return;
        const eventTime = moment.tz(lastEvent.creationDateTime, 'America/New_York'); // interpret as EST
        const localEventTime = eventTime.local(); // convert to local time
        const nextEvent = new Date(localEventTime.add(1, 'hour').toISOString());
        const calculateTimeLeft = (): CountdownTimeLeft => {
          let timeLeft: CountdownTimeLeft = {};

          let difference = nextEvent.getTime() - new Date().getTime();
          if (difference > 0) {
            timeLeft = {
              days: Math.floor(difference / (1000 * 60 * 60 * 24)),
              hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
              minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
              seconds: Math.floor((difference % (1000 * 60)) / 1000),
            };
          } else{
            timeLeft = {
              days: 0,
              hours: 0,
              minutes: 0,
              seconds: 0,
            };
          }
          return timeLeft;
        }; 
        
        setTimeLeft(calculateTimeLeft());
        
        const timer = setInterval(() => {
          setTimeLeft(calculateTimeLeft());
        }, 1000);
    
        return () => clearInterval(timer);
      }, [lastEvent]);
    if (useIsMobile()) {
        return null;
    }

    if (fetchError) {
        return <div>Error loading event data</div>;
    }
    if (!lastEvent) {
        return <div>Loading...</div>;
}
    if (lastEvent.error) {
        return <div>Error: {lastEvent.error}</div>;
    }
    return (
        <div className="flex flex-col items-center space-y-4">
          <div className="flex space-x-4 text-xl font-semibold">
          <h1 className="text-4xl font-bold">Matches in:</h1>
            <div className="flex flex-col items-center">
              <span className="text-2xl">{timeLeft.hours}</span>
              <span className="text-sm">Hours</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl">{timeLeft.minutes}</span>
              <span className="text-sm">Minutes</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl">{timeLeft.seconds}</span>
              <span className="text-sm">Seconds</span>
            </div>
          </div>
        </div>
      );
}


export default EventClock