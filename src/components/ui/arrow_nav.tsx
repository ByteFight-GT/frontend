import React from 'react'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';

interface ArrowNavProps {
  index: number;
  setIndex: (index: number) => void;
  allowJump?: boolean; // whether to show an input box to jump to a specific page
  pages: number;
  disableInput?: boolean;
  disableLeft?: boolean;
  disableRight?: boolean;
}

function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max);
}

const ArrowNav: React.FC<ArrowNavProps> = (props) => {

  const [lastSubmissionInvalid, setLastSubmissionInvalid] = React.useState<boolean>(false);

  // this controls the text value in the input
  const [inputtedPageNum, setInputtedPageNum] = React.useState<string>('0');
  React.useEffect(() => {
    setInputtedPageNum(props.pages != 0? (props.index + 1).toString() : '0');
  }, [props.index, props.pages]);

  const submitTypedPageNum = () => {
    if (Number.isNaN(Number(inputtedPageNum))) {
      setLastSubmissionInvalid(true);
      return;
    }

    // clamp
    const clampedPageNum = clamp(Number(inputtedPageNum), 1, props.pages);
    setInputtedPageNum(clampedPageNum.toString());
    props.setIndex(clampedPageNum - 1);
    setLastSubmissionInvalid(false);
  }
  const submitArrowPress = (newIndex: number) => {
    // these are 0-indexed
    const clampedPageNum = clamp(newIndex, 0, props.pages - 1);
    props.setIndex(clampedPageNum);
    setLastSubmissionInvalid(false); // input val will change, so its valid now
  }

  return (
    <div className="flex flex-row justify-center items-center">
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={props.disableLeft || (props.index <= 0)}
      onClick={() => submitArrowPress(props.index - 1)}>
        <ArrowLeftIcon />
      </Button>
      &nbsp;
      {props.allowJump && props.pages > 0? (
        <>
          <Input
          className={`max-w-12 text-center px-2 ${lastSubmissionInvalid? 'bg-destructive' : 'bg-background'}`}
          type="text"
          disabled={props.pages === 0 || props.disableInput}
          value={inputtedPageNum}
          onChange={e => setInputtedPageNum(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              submitTypedPageNum();
            }
          }}
          onBlur={submitTypedPageNum} />
          &nbsp;
          <Button
          variant='outline'
          size="iconsm"
          onClick={submitTypedPageNum}>
            <CheckIcon />
          </Button>
        </>
      ) : (
        <p>{inputtedPageNum}</p>
      )}
      &nbsp;of {props.pages}
      &nbsp;
      <Button 
      variant="ghost" 
      size="iconsm" 
      disabled={props.disableRight || (props.index >= props.pages - 1)}
      onClick={() => submitArrowPress(props.index + 1)}>
        <ArrowRightIcon />
      </Button>
    </div>
  );
}

export default ArrowNav;