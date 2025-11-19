import { XIcon } from 'lucide-react';
import React from 'react';

type ErrorBlockProps = {
	text?: string;
  outerStyle?: React.CSSProperties;
  loaderStyle?: React.CSSProperties;
  loadTextStyle?: React.CSSProperties;
};

export const ErrorBlock = (props: ErrorBlockProps) => {
	return (
		<div
    className="flex flex-col justify-center gap-1 py-4 w-full h-full"
    style={props.outerStyle}>
      <XIcon className="text-[4em] mx-auto text-destructive" />
      <p className="text-secondary-foreground text-center">
        {props.text ?? 'An error occurred!'}
      </p>
    </div>
	);
};
