"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeftIcon } from 'lucide-react';

import { ErrorBlock } from '@/components';
import { Button } from '@/components';


export default function MatchNotFoundPage() {
  const { matchUuid } = useParams<{ matchUuid: string }>();

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ErrorBlock>Failed to load match!</ErrorBlock>
      <p className="text-muted-foreground">
        Match not found: {matchUuid}
      </p>

      <div className='flex gap-2 items-center'>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeftIcon /> Go Back
        </Button>
      </div>
    </div>
  );
}
