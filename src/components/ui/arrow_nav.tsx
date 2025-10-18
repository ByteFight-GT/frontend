import React from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Button } from './button';

interface ArrowNavProps {
  index: number;
  setIndex: (index: number) => void;
  pages: number;
}

const ArrowNav: React.FC<ArrowNavProps> = ({ index, setIndex, pages }) => {
  return (
    <div className="flex flex-row justify-center items-center">
      <Button variant="ghost" size="icon" onClick={() => setIndex(index - 1)} disabled={index <= 0}>
        <ArrowLeftIcon />
      </Button>
      &nbsp;
      <p>{pages != 0? index + 1 : 0} of {pages}</p>
      &nbsp;
      <Button variant="ghost" size="icon" onClick={() => setIndex(index + 1)} disabled={index >= pages - 1}>
        <ArrowRightIcon />
      </Button>
    </div>
  );
}

export default ArrowNav;