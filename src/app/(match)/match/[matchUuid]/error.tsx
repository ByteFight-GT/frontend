'use client';

import React from 'react';
import { ArrowLeftIcon, RefreshCwIcon } from 'lucide-react';

import { ErrorBlock } from '@/components';
import { Button } from '@/components';


interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ErrorBlock>Failed to load match!</ErrorBlock>
      <p className="text-muted-foreground max-w-lg text-center">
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
