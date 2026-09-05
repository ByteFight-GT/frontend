"use client";

import React from 'react';

import { LATEST_TOS_TIMESTAMP } from '@/constants';
import { SelfAuthUserDto } from '@/api/model';


type GlobalState = {
	selectedCompetitionSlug: null | string; // if null, try to get a default
	mustAcceptTos: boolean;
};

type GlobalStateAction =
	| { type: "SELECT_COMPETITION"; slug: string }
	| { type: "ACCEPT_LATEST_TOS" };

function reducer(state: GlobalState, action: GlobalStateAction): GlobalState {
	switch (action.type) {
		case "SELECT_COMPETITION":
			return { ...state, selectedCompetitionSlug: action.slug };
		case "ACCEPT_LATEST_TOS":
			return { ...state, mustAcceptTos: false };
	}
}

const GlobalStateContext = React.createContext<GlobalState | null>(null);
const GlobalDispatchContext = React.createContext<React.Dispatch<GlobalStateAction> | null>(null);


// this is given in the top-level app layout.tsx
type GlobalStateProviderProps = {
	currentUser: SelfAuthUserDto | null; // whos logged in
	errors: string[]; // for any issues when fetching global state on init

	children: React.ReactNode;
};
export function GlobalStateProvider(props: GlobalStateProviderProps) {
	const initial: GlobalState = {
		selectedCompetitionSlug: null,

		// IF logged in, then always force user to be up to date with TOS
		mustAcceptTos: !!props.currentUser && (props.currentUser?.lastAcceptedTos !== LATEST_TOS_TIMESTAMP),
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

