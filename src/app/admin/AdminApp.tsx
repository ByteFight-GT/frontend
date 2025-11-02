'use client';

import { Admin, ListGuesser, Resource } from 'react-admin';
import { springDataProvider } from './dataProvider';
import MatchList from './MatchList';
import SchoolIcon from '@mui/icons-material/School';
import StudentList from './StudentList';

export default function AdminApp() {
    return (
        <Admin dataProvider={springDataProvider} >
            <Resource options={{ label: "Matches" }} name="game-match" list={MatchList} />
            <Resource options={{ label: "Students"}} icon={SchoolIcon} name="student" list={StudentList} />
        </Admin>
    );
}
