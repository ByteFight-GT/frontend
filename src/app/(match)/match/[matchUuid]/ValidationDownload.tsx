'use client';

import React from 'react';
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react';

import { Button } from '@/components';
import { downloadStringData } from '@/app/util/util';

import { ValidationJsonType } from './types';


type ValidationDownloadPageProps = {
  data: ValidationJsonType,
}

export function ValidationDownloadPage(props: ValidationDownloadPageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className='text-xl font-bold'>Validation</h1>
      <p className="text-muted-foreground text-center">
        Submission UUID: <span className="text-foreground">{props.data.submission_a_uuid}</span>
        <br />
        Result: {props.data.is_valid?
          <span className='text-foreground'>Valid</span> :
          <span className="text-destructive">Invalid</span>
        }
      </p>

      
      {props.data.error && 
        <pre className='p-2 bg-secondary border border-border rounded max-w-[90vw] lg:max-w-xl overflow-auto'>
          {props.data.error}
        </pre>
      }

      <div className='flex gap-2 items-center'>
        <Button variant="secondary" onClick={() => window.history.back()}>
          <ArrowLeftIcon /> Go Back
        </Button>
        <Button onClick={() => downloadStringData(JSON.stringify(props.data), "validation.json")}>
          <DownloadIcon /> Download JSON
        </Button>
      </div>
    </div>
  );
}
