"use server";

import React from 'react';
import { ArrowLeftIcon } from 'lucide-react';

import { ErrorBlock } from '@/components';
import { Button } from '@/components';


type MatchNotFoundPageProps = {
  params: Promise<{
    matchUuid: string;
  }>;
};

export default async function MatchNotFoundPage(props: MatchNotFoundPageProps) {

  const { matchUuid } = await props.params;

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
