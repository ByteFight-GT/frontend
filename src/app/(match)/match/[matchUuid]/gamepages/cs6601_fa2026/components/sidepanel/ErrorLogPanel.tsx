"use client";

import React from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components';
import { GamePGN } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from './sidepanel.module.css';


type CommentaryPanelProps = {
  gamePGN: GamePGN;
};

export const CommentaryPanel = (props: CommentaryPanelProps) => {

  const commentaryA = props.gamePGN.errlog_black.trim();
  const commentaryB = props.gamePGN.errlog_white.trim();

  return (
    <div className={styles["SidePanel-card"]}>
      <p className='text-center text-muted-foreground mb-2'>COMMENTARY</p>

      <Tabs defaultValue='a' className='w-full border border-border rounded'>
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger value='a'>Black</TabsTrigger>
          <TabsTrigger value='b'>White</TabsTrigger>
        </TabsList>

        <TabsContent value='a'>
          {commentaryA.length > 0?
            <pre className={styles["commentary-pre"]}>
              {commentaryA}
            </pre>
          :
            <p className='text-muted-foreground text-center text-sm p-2'>No commentary from Black.</p>
          }
        </TabsContent>

        <TabsContent value='b'>
          {commentaryB.length > 0?
            <pre className={styles["commentary-pre"]}>
              {commentaryB}
            </pre>
          :
            <p className='text-muted-foreground text-center text-sm p-2'>No commentary from White.</p>
          }
        </TabsContent>
      </Tabs>
    </div>
  );
};
