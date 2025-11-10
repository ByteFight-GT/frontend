'use client';

import { Admin, CustomRoutes, Layout, ListGuesser, Menu, Resource } from 'react-admin';
import { springDataProvider } from './dataProvider';
import MatchList from './MatchList';
import SchoolIcon from '@mui/icons-material/School';
import StudentList from './StudentList';
import { Route } from 'react-router-dom';
import PermissionsPage from './PermissionsPage';
import { SettingsIcon } from 'lucide-react';

const MyMenu = () => (
    <Menu>
        <Menu.ResourceItem name="game-match" />
        <Menu.ResourceItem name="student" />
        <Menu.Item
            to="/permissions"
            primaryText="Permissions"
            leftIcon={<SettingsIcon />}
        />
    </Menu>
);

const MyLayout = (props: any) => <Layout {...props} menu={MyMenu} />;

export default function AdminApp() {
    return (
        <Admin dataProvider={springDataProvider} layout={MyLayout}  >
            <Resource options={{ label: "Matches" }} name="game-match" list={MatchList} />
            <Resource options={{ label: "Students" }} icon={SchoolIcon} name="student" list={StudentList} />
            <CustomRoutes>
                <Route path="/permissions" element={<PermissionsPage />} />
            </CustomRoutes>
        </Admin>
    );
}
