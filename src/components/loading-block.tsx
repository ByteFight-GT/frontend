import Image from 'next/image';
import React from 'react';

type LoadingBlockProps = {
	text?: string;
	outerStyle?: React.CSSProperties;
	loaderStyle?: React.CSSProperties;
	loadTextStyle?: React.CSSProperties;
};

export const LoadingBlock = (props: LoadingBlockProps) => {
	return (
		<div 
		className="flex flex-col justify-center gap-1 py-4 w-full h-full" 
		style={props.outerStyle}>
			<Image 
			src="/loading-spinner.svg" 
			alt="Loading..." 
			width={64}
			height={64} 
			className="mx-auto w-[4em]" 
			style={props.loaderStyle} />
			<p 
			className="text-muted-foreground text-center" 
			style={props.loadTextStyle}>
				{props.text ?? 'Loading...'}
			</p>
		</div>
	);
};
