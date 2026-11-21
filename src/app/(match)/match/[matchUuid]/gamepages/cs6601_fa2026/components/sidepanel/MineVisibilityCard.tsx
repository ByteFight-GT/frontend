"use client";

import React from 'react';
import { Button, ButtonGroup } from '@/components';
import { useVisualizer } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from './sidepanel.module.css';


const OPTIONS = [
  { value: "none", label: "Hide" },
  { value: "revealed", label: "Revealed" },
  { value: "all", label: "All" },
] as const;

export const MineVisibilityCard = () => {
  const { showMines, setShowMines } = useVisualizer();

  return (
    <div className={styles["SidePanel-card"]}>
      <p className='text-center text-muted-foreground mb-2'>SHOW MINES</p>
      <ButtonGroup className='w-full'>
        {OPTIONS.map((opt) => (
          <Button
          key={opt.value}
          className='flex-1'
          variant={showMines === opt.value? "default" : "secondary"}
          aria-pressed={showMines === opt.value}
          onClick={() => setShowMines(opt.value)}>
            {opt.label}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
};
