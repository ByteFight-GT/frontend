import { List, Datagrid, TextField, FunctionField, NumberField, useListContext } from 'react-admin';
import { Box, Typography } from '@mui/material';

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

export default function StudentList() {
    return (
        <List
            pagination={false}
            perPage={10000}
        >
            <StudentCount />
            <Datagrid>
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
