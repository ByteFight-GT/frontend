import React from 'react'
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface ArrowNavProps {
  number: number;
  setIndex: (index: number) => void;
}

const ArrowNav: React.FC<ArrowNavProps> = ({ number: index, setIndex }) => {
  return (
    <div className="flex flex-row justify-between">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
            <ArrowLeft />
        </button>
        <button onClick={() => setIndex(index + 1)}>
            <ArrowRight />
        </button>
    </div>
  )
}

export default ArrowNav