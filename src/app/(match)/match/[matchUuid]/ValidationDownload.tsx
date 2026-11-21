'use client';

import React from 'react';
import { DownloadIcon, WrapTextIcon } from 'lucide-react';

import { Button } from '@/components';
import { downloadStringData } from '@/app/util/util';
import { GameMatchDto } from '@/api/model';


const STATUS_COLOR_CLASSES: Record<string, string> = {
  submission_valid: 'text-success',
  submission_invalid: 'text-destructive',
};

type ValidationDownloadPageProps = {
  match: GameMatchDto;
  logs: string,
}

export function ValidationDownloadPage(props: ValidationDownloadPageProps) {
  const [wrap, setWrap] = React.useState(false);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className='text-xl font-bold'>
        Validation Match
      </h1>
      <h2 className={STATUS_COLOR_CLASSES[props.match.status ?? ''] ?? ''}>
        {props.match.status}
      </h2>

      <p className="text-muted-foreground">{props.match.submissionAName}</p>

      <pre className={`p-2 bg-secondary border border-border rounded max-w-[90vw] lg:max-w-4xl max-h-[60vh] overflow-auto ${wrap ? 'whitespace-pre-wrap break-words' : ''}`}>
        {props.logs || "(no logs)"}
      </pre>

      <div className='flex gap-2 items-center'>
        <Button variant="secondary" onClick={() => setWrap(w => !w)}>
          <WrapTextIcon /> Wrap {wrap ? 'On' : 'Off'}
        </Button>
        <Button onClick={() => downloadStringData(props.logs, "validation.txt")}>
          <DownloadIcon /> Download Logs
        </Button>
      </div>

      <p className="text-sm text-muted-foreground">{props.match.uuid}</p>
    </div>
  );
}
