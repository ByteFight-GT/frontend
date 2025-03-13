import React from 'react'
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface ArrowNavProps {
  index: number;
  setIndex: (index: number) => void;
  pages: number;
}

const ArrowNav: React.FC<ArrowNavProps> = ({ index, setIndex, pages }) => {
  return (
    <div className="flex flex-row justify-center">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
            <ArrowLeft />
        </button>
        <p>{pages != 0? index + 1: 0} of {pages}</p>
        <button onClick={() => setIndex(index + 1)} disabled={index >= pages - 1}>
            <ArrowRight />
        </button>
    </div>
  );
}

export default ArrowNav;