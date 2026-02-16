'use client';

import React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRightIcon, BanIcon } from "lucide-react";

type SearchFilterProps = {
	handleSearch: (val: string) => void;
	handleClearSearch: () => void;
};

export function SearchFilter(props: SearchFilterProps) { 
	
	const [inputValue, setInputValue] = React.useState("");
	
	return (
		<div className="flex flex-row items-center gap-2 lg:w-fit w-full">
			<Input
				type="text"
				placeholder="Search for a team"
				className="flex-grow lg:min-w-64"
				value={inputValue}
				onChange={(e) => setInputValue(e.target.value)}
				onKeyDown={(e) => {
					if (e.key === "Enter") {
						props.handleSearch(inputValue);
					}
				}}
			/>
			<Button className="flex-shrink-0" variant="default" size="iconsm" onClick={() => props.handleSearch(inputValue)}>
				<ArrowRightIcon />
			</Button>
			<Button
				className="flex-shrink-0"
				variant="outline"
				size="iconsm"
				onClick={() => {
					setInputValue("");
					props.handleClearSearch();
				}}
			>
				<BanIcon />
			</Button>
		</div>
	)
}