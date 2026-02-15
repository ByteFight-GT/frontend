import { List, Datagrid, TextField, FunctionField, NumberField, useListContext, Edit, Title, SimpleForm, BooleanInput, Toolbar, SaveButton, useNotify } from 'react-admin';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
// import { PermissionsDto } from '@/api/model';
// import { getPermissions, updatePermissions } from '@/api/bytefight';

const PermissionsToolbar = () => (
    <Toolbar>
        <SaveButton />
    </Toolbar>
);

export default function PermissionsPage() {
    // const [record, setRecord] = useState<PermissionsDto | null>(null);
    const [loading, setLoading] = useState(true);
    const notify = useNotify();

    // useEffect(() => {
    //     getPermissions().then(data => {
    //         setRecord(data);
    //         setLoading(false);
    //     }).catch(() => {
    //         notify('Error loading permissions', { type: 'warning' });
    //         setLoading(false);
    //     });
    // }, [notify]);

    // const handleSave = async (values: PermissionsDto) => {
    //     try {
    //         const data = await updatePermissions(values)
    //         setRecord(data);
    //     notify('Permissions updated', { type: 'success' });
    //     } catch(e) {
    //         notify('Error updating permissions', { type: 'error' });
    //     }
    // };

    // if (loading || !record) return <div>Loading permissions…</div>;

    return (
        <Card>
            <CardContent>
                <Title title="Global Permissions" />
                {/* <SimpleForm toolbar={<PermissionsToolbar />} defaultValues={record} onSubmit={handleSave}>
                    <BooleanInput source="allowNewSubmission" label="Allow New Submission" />
                    <BooleanInput source="allowSetSubmission" label="Allow Set Submission" />
                    <BooleanInput source="allowRegister" label="Allow Register" />
                    <BooleanInput source="allowUpdateTeam" label="Allow Update Team" />
                    <BooleanInput source="allowUpdateProfile" label="Allow Update Profile" />
                    <BooleanInput source="allowCreateTeam" label="Allow Create Team" />
                    <BooleanInput source="allowJoinTeam" label="Allow Join Team" />
                    <BooleanInput source="allowLeaveTeam" label="Allow Leave Team" />
                    <BooleanInput source="runScheduledMatchmaking" label="Run Scheduled Matchmaking" />
                    <BooleanInput source="restrictTeamCreationToStudentEmails" label="Only allow whitelisted student emails to create teams" />
                </SimpleForm> */}
            </CardContent>
        </Card>
    )
}
