'use client';

import React from "react";

import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRightIcon, BanIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, InputProps } from "@/components/ui/input";
import { useCompetition } from "@/app/(default-nav)/compete/[competition]/components/CompetitionProvider";

type URLSearchFilterProps = {
	initialValue?: string;
} & InputProps;

/**
 * Search bar that uses URL query parameters so it can be used in server components i think
 */
export function URLSearchFilter({ initialValue, ...rest }: URLSearchFilterProps) { 
	
	const [inputValue, setInputValue] = React.useState<string>(initialValue ?? "");
  const router = useRouter();
  const params = useSearchParams();
  const competition = useCompetition();
	
	function applySearch(q: string) {
    const next = new URLSearchParams(params);
    if (q) {
			next.set("q", q)
			setInputValue(q);
		} else {
      next.delete("q");
			setInputValue("");
    }
    router.push(`/compete/${competition.slug}/submissions/?${next.toString()}`);
  }
	
	return (
		<div className="flex flex-row items-center gap-2 lg:w-fit w-full">
			<Input
				type="text"
				value={inputValue}
				onChange={(e) => setInputValue(e.target.value)}
				onKeyDown={(e) => {
					if (e.key === "Enter") {
						applySearch(inputValue);
					}
				}}
				{...rest}
			/>
			<Button className="flex-shrink-0" variant="default" size="iconsm" onClick={() => applySearch(inputValue)}>
				<ArrowRightIcon />
			</Button>
			<Button className="flex-shrink-0" variant="outline" size="iconsm" onClick={() => applySearch("")}>
				<BanIcon />
			</Button>
		</div>
	)
}
