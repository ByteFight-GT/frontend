import React from "react";
import { Button } from "./Button/Button";

interface InfoBlockProps {
  title: string;
  desc: string;
  subheading?: string;
  button?: {
    label: string;
    href: string;
  };
}

export function InfoBlock({ title, desc, subheading, button }: InfoBlockProps) {
  return (
    <div
      className={`bg-background border border-gold-gradient rounded-xl p-8 w-full max-w-[384px] h-full flex flex-col card-shadow`}
    >
      <h4 className="uppercase text-sm font-bold text-muted-foreground mb-2">
        {subheading}
      </h4>
      <h3 className="text-2xl font-bold text-foreground">{title}</h3>

      <p className="text-base mt-6 text-secondary-foreground leading-relaxed flex-grow">
        {desc}
      </p>

      {button && (
        <div className="mt-8 flex justify-center w-full">
          <Button asChild variant="default">
            <a href={button.href}>{button.label}</a>
          </Button>
        </div>
      )}
    </div>
  );
}
