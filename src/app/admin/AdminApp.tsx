'use client';

import { Admin, Resource, ListGuesser, EditGuesser, List, Datagrid, TextField, FunctionField, ChipField, DateField, SelectInput, SelectArrayInput } from 'react-admin';
import simpleRestProvider from 'ra-data-simple-rest';
import { httpClient } from '@/api/raHttpClient';
import { springDataProvider } from './dataProvider';
import { createBrowserHistory } from 'history';
import { GameMatchDTO } from '@/api/model';
import Chip from '@mui/material/Chip';

const history = createBrowserHistory();

const MatchFilters = [
    <SelectArrayInput
        source="status"
        label="Status"
        choices={["WAITING", "IN_PROGRESS", "FAILED", "MANUALLY_FAILED", "TEAM_ONE_WIN", "TEAM_TWO_WIN", "DRAW"]}
    />,
    <SelectArrayInput
        source="reason"
        label="Reason"
        choices={["VALIDATION", "SCRIMMAGE", "LADDER", "TOURNAMENT", "UNKNOWN"]}
    />
];

function MatchList() {
    return (
        <List sort={{ field: 'createdAt', order: 'DESC' }} filters={MatchFilters}>
            <Datagrid>
                <TextField source="id" />
                <FunctionField
                    label="Status"
                    render={(record: GameMatchDTO) => (
                        <Chip
                            label={record.status}
                            size="small"
                            color={
                                (record.status === 'WAITING' || record.status === 'IN_PROGRESS') ? 'warning' :
                                    (record.status === 'TEAM_ONE_WIN' || record.status === 'TEAM_TWO_WIN' || record.status === 'DRAW') ? 'success' : 'error'
                            }
                        />
                    )}
                />
                <TextField source="reason" />
                <TextField source="teamOneName" />
                <TextField source="teamTwoName" />
                <DateField source="createdAt" showTime={true} />
                <DateField source="processedAt" showTime={true} />
            </Datagrid>
        </List>
    )
}

export default function AdminApp() {
    return (
        <Admin dataProvider={springDataProvider} >
            <Resource options={{ label: "Matches" }} name="game-match" list={MatchList} />
        </Admin>
    );
}
