"use client";

import React from 'react';

interface GenericPageProps extends React.HTMLAttributes<HTMLDivElement> {
	title?: string;
	children: React.ReactNode;
};

export const GenericPage = (
	{className, title, children, ...rest}: GenericPageProps
) => {
	return (
		<div className={`w-[90vw] mx-auto ${className}`} {...rest}>
			{title && <>
				<h1 className="text-3xl font-bold">{title}</h1>
				<br />
			</>}

			{children}
		</div>
	);
};
