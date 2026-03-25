'use client';

import { ErrorBlock } from '@/components/error-block';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon, RefreshCwIcon } from 'lucide-react';
import React from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ErrorBlock text='Failed to load match!' />
      <p className="text-muted-foreground">
        {error.message || 'An unknown error occurred while fetching match data.'}
      </p>

      <div className='flex gap-2 items-center'>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeftIcon /> Go Back
        </Button>
        <Button onClick={reset}>
          <RefreshCwIcon /> Retry
        </Button>
      </div>
    </div>
  );
}
