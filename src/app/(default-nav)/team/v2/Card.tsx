import React from 'react';
import './Card.css';

type TeamPageCardProps = {
	title?: string;
	children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export const TeamPageCard = ({title, children, className, ...rest}: TeamPageCardProps) => (
	<div className={`team-page-card ${className ?? ""}`} {...rest}>
		<h2 className="team-page-card-header">{title}</h2>
		{children}
	</div>
);
