import { List, Datagrid, TextField, FunctionField, NumberField, useListContext, useNotify, useRefresh, Button } from 'react-admin';
import { Box, Dialog, DialogContent, DialogTitle, Link, Typography } from '@mui/material';
import { adminImpersonateUser } from '@/api/bytefight';
import { useState } from 'react';

const StudentCount = () => {
    const { total, data, isLoading } = useListContext();

    if (isLoading || !data) return null;

    const uniqueTeams = new Set(data.map((s) => s.teamUuid)).size;

    return (
        <Box sx={{ m: 2 }}>
            <Typography variant="h6">
                Total Students: {total ?? 0}
            </Typography>
            <Typography variant="h6">
                Total Teams: {uniqueTeams}
            </Typography>
        </Box>
    );
};

export const ImpersonateButton = () => {
    const { selectedIds, data } = useListContext();
    const [open, setOpen] = useState(false);
    const [impersonationUrl, setImpersonationUrl] = useState("");

    if (!selectedIds || selectedIds.length !== 1) return null;

    const selectedId = selectedIds[0];

    const handleClick = async () => {
        const {action_link} = await adminImpersonateUser({
            uuid: selectedId
        });
        setImpersonationUrl(action_link!);
        setOpen(true);
    };

    return <>
        <Button onClick={handleClick}>Impersonate</Button>;
        <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle>Impersonate User</DialogTitle>
            <DialogContent>
                <Link href={impersonationUrl} target="_blank" rel="noopener">
                    Click this link to sign in as this user
                </Link>
                <p>Note: You will be logged out of your current session.</p>
            </DialogContent>
        </Dialog>
    </>;
};

const Actions = () => (
    <>
        <ImpersonateButton />
    </>
);

export default function StudentList() {
    return (
        <List
            pagination={false}
            perPage={10000}
        >
            <StudentCount />
            <Datagrid bulkActionButtons={<Actions />}>
                <FunctionField
                    label="UUID"
                    source="id"
                    render={(r) => `${r.id && r.id.slice(0, 8)}…`}
                />
                <TextField label="Username" source="playerName" />
                <TextField label="Email" source="email" />
                <FunctionField
                    label="Team UUID"
                    source="teamUuid"
                    render={(r) => `${r.teamUuid && r.teamUuid.slice(0, 8)}…`}
                />
                <TextField label="Team Name" source="teamName" />
                <NumberField label="Team Ranking" source="teamRanking" />
                <NumberField label="Team Glicko" source="teamGlicko" />
            </Datagrid>
        </List>
    )
}
