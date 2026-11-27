"use client";

import React from 'react';
import { Switch } from '@/components';
import { useVisualizer } from '@/gamerenderer/competitions/cs6601_fa2026';

import styles from './sidepanel.module.css';


// allows toggling things like show mines / show signals in the visualizer
export const DisplayOptionsCard = () => {
  const { showMines, setShowMines, showSignals, setShowSignals } = useVisualizer();

  const rows = [
    {
      id: 'show-mines',
      label: 'Show mines',
      checked: showMines !== "none",
      onChange: (checked: boolean) => setShowMines(checked ? "all" : "none"),
    },
    {
      id: 'show-signals',
      label: 'Show signals',
      checked: showSignals,
      onChange: setShowSignals,
    },
  ];

  return (
    <div className={styles["SidePanel-card"]}>
      <div className='flex flex-col gap-2 text-sm'>
        <h3 className='text-center text-secondary-foreground'>Display Options</h3>
        {rows.map((row) => (
          <div key={row.id} className='flex items-center justify-between'>
            <label
              htmlFor={row.id}
              className={row.checked ? 'text-foreground' : 'text-muted-foreground'}
            >
              {row.label}
            </label>
            <Switch id={row.id} checked={row.checked} onCheckedChange={row.onChange} />
          </div>
        ))}
      </div>
    </div>
  );
};
