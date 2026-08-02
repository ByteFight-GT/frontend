"use client";

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components';
import { GamePGN } from '@/gamerenderer-cs3600/types';

type CommentaryPanelProps = {
  gamePGN: GamePGN | Record<string, unknown>;
};

export const CommentaryPanel = (props: CommentaryPanelProps) => {
  const gamePGN = props.gamePGN as GamePGN;

  const commentaryA = gamePGN.errlog_a.trim();
  const commentaryB = gamePGN.errlog_b.trim();

  return (
    <div className='SidePanel-card'>
      <p className='text-center text-muted-foreground mb-2'>COMMENTARY</p>

      <Tabs defaultValue='a' className='w-full border border-border rounded'>
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger value='a'>A</TabsTrigger>
          <TabsTrigger value='b'>B</TabsTrigger>
        </TabsList>

        <TabsContent value='a'>
          {commentaryA.length > 0?
            <pre className='commentary-pre'>
              {commentaryA}
            </pre>
          :
            <p className='text-muted-foreground text-center text-sm p-2'>No commentary from Player A.</p>
          }
        </TabsContent>

        <TabsContent value='b'>
          {commentaryB.length > 0?
            <pre className='commentary-pre'>
              {commentaryB}
            </pre>
          :
            <p className='text-muted-foreground text-center text-sm p-2'>No commentary from Player B.</p>
          }
        </TabsContent>
      </Tabs>
    </div>
  );
};
