import React from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { Button } from './button';

interface ArrowNavProps {
  index: number;
  setIndex: (index: number) => void;
  pages: number;
  disableLeft?: boolean;
  disableRight?: boolean;
}

const ArrowNav: React.FC<ArrowNavProps> = ({ index, setIndex, pages, disableLeft, disableRight }) => {
  return (
    <div className="flex flex-row justify-center items-center">
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={disableLeft || (index <= 0)}
      onClick={() => setIndex(index - 1)} >
        <ArrowLeftIcon />
      </Button>
      &nbsp;
      <p>{pages != 0? index + 1 : 0} of {pages}</p>
      &nbsp;
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={disableRight || (index >= pages - 1)}
      onClick={() => setIndex(index + 1)}>
        <ArrowRightIcon />
      </Button>
    </div>
  );
}

export default ArrowNav;