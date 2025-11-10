'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchFilter({ 
	teamName, 
	setTeamName, 
	handleSearch, 
	handleClearSearch, 
	isSearching
}: { 
	teamName: string;
	setTeamName: (value: string) => void;
	handleSearch: () => void;
	handleClearSearch: () => void;
	isSearching: boolean;
}) { 
	return (
		<div className="flex flex-row space-x-4">
			<Input
				type="text"
				placeholder="Search for a team"
				className="w-64"
				value={teamName}
				onChange={(e) => setTeamName(e.target.value)}
			/>
			 <Button onClick={handleSearch}>Search</Button>
			{isSearching && (
				<Button variant="outline" onClick={handleClearSearch}>
					Clear
				</Button>
			)}
		</div>
	)
}