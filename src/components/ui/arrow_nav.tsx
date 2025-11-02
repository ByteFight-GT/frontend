import React from 'react'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';

interface ArrowNavProps {
  index: number;
  setIndex: (index: number) => void;
  allowJump?: boolean; // whether to show an input box to jump to a specific page
  pages: number;
  disableLeft?: boolean;
  disableRight?: boolean;
}

const ArrowNav: React.FC<ArrowNavProps> = (props) => {

  const [currPageNum, setCurrPageNum] = React.useState<number>(0);
  React.useEffect(() => {
    setCurrPageNum(props.pages != 0? props.index + 1 : 0);
  }, [props.index, props.pages]);

  const submitPageNum = () => {
    if (Number.isNaN(currPageNum)) {
      return;
    }

    // clamp
    const clampedPageNum = Math.min(Math.max(1, currPageNum), props.pages);
    setCurrPageNum(clampedPageNum);
    props.setIndex(clampedPageNum - 1);
  }

  return (
    <div className="flex flex-row justify-center items-center">
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={props.disableLeft || (props.index <= 0)}
      onClick={() => props.setIndex(props.index - 1)} >
        <ArrowLeftIcon />
      </Button>
      &nbsp;
      {props.allowJump && props.pages > 0? (
        <>
          <Input
          type="number"
          className='w-min'
          min={0}
          max={props.pages}
          value={currPageNum}
          onChange={e => setCurrPageNum(Number(e.target.value))}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              submitPageNum();
            }
          }}
          onBlur={submitPageNum} />
          &nbsp;
          <Button
          variant='outline'
          size="iconsm"
          onClick={submitPageNum}>
            <CheckIcon />
          </Button>
        </>
      ) : (
        <p>{currPageNum}</p>
      )}
      &nbsp;of {props.pages}
      &nbsp;
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={props.disableRight || (props.index >= props.pages - 1)}
      onClick={() => props.setIndex(props.index + 1)}>
        <ArrowRightIcon />
      </Button>
    </div>
  );
}

export default ArrowNav;