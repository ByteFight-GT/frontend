import React from 'react';
import Link from 'next/link';


const LINKS = [
	{ title: 'Grafana', href: 'https://grafana.bytefight.org' },
	{ title: 'Admin', href: 'https://admin.bytefight.org' },
	{ title: 'Portainer', href: 'https://portainer.bytefight.org' },
	{ title: 'Plane', href: 'https://plane.bytefight.org' },
	{ title: 'Wiki', href: 'https://wiki.bytefight.org' },
];

export default async function AdminPage() {
	return (
		<div className="p-16">
			<h1 className="text-4xl font-bold">Admin Links :3</h1>
			<p className="text-muted-foreground">placeholder, THERE WILL BE MORE HERE EVENTUALLY</p>
			<br />
			<div className="flex flex-col gap-2">
				{LINKS.map(({ title, href }) => (
					<AdminLink key={href} href={href}>
						{title}
					</AdminLink>
				))}
			</div>
			<br />
			<Link href="/home" className="underline">Go Back</Link>
		</div>
	);
};


function AdminLink({ href, children }: { href: string; children: React.ReactNode }) {
	return (
		<Link href={href} className="block p-2 border border-border rounded hover:bg-secondary">
			{children}
		</Link>
	);
}