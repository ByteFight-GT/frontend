import React from 'react';
import { GithubIcon, GlobeIcon, LinkedinIcon } from 'lucide-react';

import { PublicPlayerDto } from '@/api/model';

interface ProfileLinksProps {
	player: PublicPlayerDto;
}

/**
 * Player-supplied links are free-form text, so normalize them before rendering:
 * add a scheme when it's missing and drop anything that isn't http(s)
 * (e.g. javascript: URLs).
 */
function safeExternalUrl(raw?: string): string | null {
	if (!raw) return null;

	const trimmed = raw.trim();
	if (!trimmed) return null;

	const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

	try {
		const url = new URL(withScheme);
		return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
	} catch {
		return null;
	}
}

/** Rendered inline in the profile header, under the school/major line. */
export function ProfileLinks({ player }: ProfileLinksProps) {
	const links = [
		{ key: 'website', label: 'Website', href: safeExternalUrl(player.websiteLink), icon: GlobeIcon },
		{ key: 'github', label: 'GitHub', href: safeExternalUrl(player.githubLink), icon: GithubIcon },
		{ key: 'linkedin', label: 'LinkedIn', href: safeExternalUrl(player.linkedinLink), icon: LinkedinIcon },
	].filter((link) => link.href !== null);

	if (links.length === 0) {
		return null;
	}

	return (
		<div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
			{links.map(({ key, label, href, icon: Icon }) => (
				<a
					key={key}
					href={href!}
					target="_blank"
					rel="noopener noreferrer nofollow"
					className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary-foreground hover:underline"
				>
					<Icon size={16} aria-hidden="true" />
					{label}
				</a>
			))}
		</div>
	);
}
