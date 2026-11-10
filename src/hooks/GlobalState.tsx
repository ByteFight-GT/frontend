"use client";

import React from 'react';

import { CompetitionDto, SelfAuthUserDto } from '@/api/model';


type GlobalState = {
	selectedCompetitionSlug: null | string; // if null, try to get a default
	errors: string[]; // for any issues when fetching global state on init
	allCompetitions: CompetitionDto[]; // list of all the competitions available
};

type GlobalStateAction =
	| { type: "SELECT_COMPETITION"; slug: string }

function reducer(state: GlobalState, action: GlobalStateAction): GlobalState {
	switch (action.type) {
		case "SELECT_COMPETITION":
			return { ...state, selectedCompetitionSlug: action.slug };
	}
}

const GlobalStateContext = React.createContext<GlobalState | null>(null);
const GlobalDispatchContext = React.createContext<React.Dispatch<GlobalStateAction> | null>(null);


// this is given in the top-level app layout.tsx
type GlobalStateProviderProps = {
	currentUser: SelfAuthUserDto | null; // whos logged in
	errors: string[]; // for any issues when fetching global state on init
	allCompetitions: CompetitionDto[]; // list of all the competition available
	children: React.ReactNode;
};
export function GlobalStateProvider(props: GlobalStateProviderProps) {
	const initial: GlobalState = {
		selectedCompetitionSlug: null,
		errors: props.errors,
		allCompetitions: props.allCompetitions,
	};

	const [state, dispatch] = React.useReducer(reducer, initial);
	return (
		<GlobalStateContext.Provider value={state}>
			<GlobalDispatchContext.Provider value={dispatch}>
				{props.children}
			</GlobalDispatchContext.Provider>
		</GlobalStateContext.Provider>
	);
}


export function useGlobalState() {
	const ctx = React.useContext(GlobalStateContext);
	if (!ctx) throw new Error("useGlobalState must be used within GlobalStateProvider");
	return ctx;
}

export function useGlobalDispatch() {
	const ctx = React.useContext(GlobalDispatchContext);
	if (!ctx) throw new Error("useGlobalDispatch must be used within GlobalStateProvider");
	return ctx;
}

