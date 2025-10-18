import React from 'react';
import './skeleton.css';

type TextSkeletonProps = {
	show?: boolean;
	fontSize?: number | string;
	width?: number | string;
	borderRadius?: number | string;

	children?: React.ReactNode;
};

export const TextSkeleton = (props: TextSkeletonProps) => {
	return props.show? (
		<div 
		className="skeleton" 
		style={{
		// defaults are set on the skeleton css class
		fontSize: props.fontSize,
		width: props.width,
		borderRadius: props.borderRadius }}>
			&nbsp;
		</div>
	) : (
		<>{props.children}</>
	);
};
