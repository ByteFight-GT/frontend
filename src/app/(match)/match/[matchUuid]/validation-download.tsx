'use client';

import { downloadStringData } from '@/app/util/util';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react';
import React from 'react';

/** im PRETTY sure this is what it looks like */
type ValidationJsonType = {
  type: string,
  game_match_uuid: string,
  submission_a_uuid: string,
  status: string,
  is_valid: boolean,
  error: string,
}

interface ValidationDownloadPageProps {
  data: ValidationJsonType,
}

export default function ValidationDownloadPage({ data }: ValidationDownloadPageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className='text-xl font-bold'>Validation</h1>
      <p className="text-muted-foreground text-center">
        Submission UUID: <span className="text-foreground">{data.submission_a_uuid}</span>
        <br />
        Result: {data.is_valid?
          <span className='text-foreground'>Valid</span> :
          <span className="text-destructive">Invalid</span>
        }
      </p>

      
      {data.error && 
        <pre className='p-2 bg-secondary border border-border rounded max-w-[90vw] lg:max-w-xl overflow-auto'>
          {data.error}
        </pre>
      }

      <div className='flex gap-2 items-center'>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeftIcon /> Go Back
        </Button>
        <Button onClick={() => downloadStringData(JSON.stringify(data), "validation.json")}>
          <DownloadIcon /> Download JSON
        </Button>
      </div>
    </div>
  );
}
