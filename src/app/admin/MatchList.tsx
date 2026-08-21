import { adminScheduleMatches } from '@/api/bytefight';
import { GameMatchDto } from '@/api/model';
import { Button } from '@mui/material';
import Chip from '@mui/material/Chip';
import { Datagrid, DateField, FunctionField, List, Pagination, SelectArrayInput, TextField, useListContext, useNotify, useRefresh, useUnselectAll } from 'react-admin';
import { ApiError } from '../types/api-error';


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


export const BulkRequeueButton = () => {
    const { selectedIds, resource } = useListContext();
    const notify = useNotify();
    const refresh = useRefresh();
    const unselectAll = useUnselectAll(resource);

    const handleClick = async () => {
        // react-admin hands back Identifier[] (string | number); the endpoint takes string[].
        adminScheduleMatches(selectedIds.map(String)).then(() => {
            notify(`Rescheduled ${selectedIds.length} matches`, { type: 'success' });
            unselectAll();
            refresh();
        }).catch((e) => {
            if(e instanceof ApiError) {
                notify(e.problem?.detail, { type: "error" });
            } else {
                notify("Error rescheduling matches", { type: "error" });
            }
        });
    };

    return <Button onClick={handleClick}>Requeue Selected</Button>;
};

export const BulkActions = () => (
    <>
        <BulkRequeueButton />
    </>
);

export default function MatchList() {
    return (
        <List perPage={25} pagination={<Pagination rowsPerPageOptions={[25, 50, 100, 200]}/>} sort={{ field: 'createdAt', order: 'DESC' }} filters={MatchFilters}>
            <Datagrid bulkActionButtons={<BulkActions />}>
                <TextField source="id" />
                {/* <FunctionField
                    label="Status"
                    render={(record: GameMatchDto) => (
                        <Chip
                            label={record.status}
                            size="small"
                            color={
                                (record.status === 'WAITING' || record.status === 'IN_PROGRESS') ? 'warning' :
                                    (record.status === 'TEAM_ONE_WIN' || record.status === 'TEAM_TWO_WIN' || record.status === 'DRAW') ? 'success' : 'error'
                            }
                        />
                    )}
                /> */}
                <TextField source="reason" />
                <TextField source="teamOneName" />
                <TextField source="teamTwoName" />
                <DateField source="createdAt" showTime={true} />
                <DateField source="processedAt" showTime={true} />
            </Datagrid>
        </List>
    )
}
