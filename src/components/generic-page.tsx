"use client";

import React from 'react';

type GenericPageProps = {
	title: string;
	children: React.ReactNode;
};

export const GenericPage = (props: GenericPageProps) => {
	return (
		<div className="w-[90vw] mx-auto">
			<h1 className="text-3xl font-bold">{props.title}</h1>

			<br />

			{props.children}
		</div>
	);
};
