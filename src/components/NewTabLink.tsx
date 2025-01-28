import React, { ReactNode } from 'react';
import { Button } from './ui/button';

interface NewTabLinkProps {
  href: string;
  children: ReactNode;
}

export default function NewTabLink({ href, children }: NewTabLinkProps) {
  return (
    <Button asChild className="cursor-pointer">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>

  );
}