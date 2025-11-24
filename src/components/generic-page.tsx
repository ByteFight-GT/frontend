"use client";

import React from 'react';

interface GenericPageProps extends React.HTMLAttributes<HTMLDivElement> {
	titleEle?: React.ReactNode;
	subtitleEle?: React.ReactNode;
	children: React.ReactNode;
};

export const GenericPage = (
	{className, titleEle, subtitleEle, children, ...rest}: GenericPageProps
) => {
	return (
		<div className={`w-[90vw] mx-auto ${className}`} {...rest}>
			{titleEle && <>
				<h1 className="text-3xl font-bold">{titleEle}</h1>
			</>}
			{subtitleEle && <>
				<p className="text-lg text-muted-foreground">{subtitleEle}</p>
			</>}
			{(titleEle || subtitleEle) && <br />}

			{children}
		</div>
	);
};
