import React, { lazy } from 'react';
import DatabasesContainer from '@/components/server/databases/DatabasesContainer';
import ScheduleContainer from '@/components/server/schedules/ScheduleContainer';
import UsersContainer from '@/components/server/users/UsersContainer';
import BackupContainer from '@/components/server/backups/BackupContainer';
import NetworkContainer from '@/components/server/network/NetworkContainer';
import StartupContainer from '@/components/server/startup/StartupContainer';
import FileManagerContainer from '@/components/server/files/FileManagerContainer';
import SettingsContainer from '@/components/server/settings/SettingsContainer';
import AccountOverviewContainer from '@/components/dashboard/AccountOverviewContainer';
import AccountApiContainer from '@/components/dashboard/AccountApiContainer';
import AccountSSHContainer from '@/components/dashboard/ssh/AccountSSHContainer';
import ActivityLogContainer from '@/components/dashboard/activity/ActivityLogContainer';
import ServerActivityLogContainer from '@/components/server/ServerActivityLogContainer';
import {
    ArchiveBoxIcon,
    CalendarDaysIcon,
    CircleStackIcon,
    ClipboardDocumentListIcon,
    CodeBracketIcon,
    Cog6ToothIcon,
    CommandLineIcon,
    FolderIcon,
    GlobeAltIcon,
    KeyIcon,
    PowerIcon,
    UserCircleIcon,
    UserGroupIcon,
} from 'heroicons-v2/24/solid';
import { Condition } from '@/lib/nova/conditions';

// [*] Uncomment the import below if you want to use conditions!
// import { isNest, isEgg, and, or } from '@/lib/nova/conditions';

// Each of the router files is already code split out appropriately — so
// all of the items above will only be loaded in when that router is loaded.
//
// These specific lazy loaded routes are to avoid loading in heavy screens
// for the server dashboard when they're only needed for specific instances.
const ServerConsole = lazy(() => import('@/components/server/console/ServerConsoleContainer'));
const FileEditContainer = lazy(() => import('@/components/server/files/FileEditContainer'));
const ScheduleEditContainer = lazy(() => import('@/components/server/schedules/ScheduleEditContainer'));

interface RouteDefinition {
    path: string;
    // If undefined is passed this route is still rendered into the router itself
    // but no navigation link is displayed in the sub-navigation menu.
    name: string | undefined;
    component: React.ComponentType;
    icon?: React.ComponentType;
    exact?: boolean;
    condition?: Condition;
}

export interface ServerRouteDefinition extends RouteDefinition {
    permission: string | string[] | null;
    header: false;
}

interface ServerHeaderDefinition {
    header: true;
    content: string;
    condition?: Condition;
}

type ServerRouteOrHeaderDefinition = ServerRouteDefinition | ServerHeaderDefinition;

// [!] NOTE: Before you add any routes here, please read the route guide!
// https://getnova.zip/docs/routes

export const accountRoutes = [
    {
        path: '/',
        name: 'Account',
        component: AccountOverviewContainer,
        exact: true,
        icon: UserCircleIcon,
    },
    {
        path: '/api',
        name: 'API Credentials',
        component: AccountApiContainer,
        icon: CodeBracketIcon,
    },
    {
        path: '/ssh',
        name: 'SSH Keys',
        component: AccountSSHContainer,
        icon: KeyIcon,
    },
    {
        path: '/activity',
        name: 'Activity',
        component: ActivityLogContainer,
        icon: ClipboardDocumentListIcon,
    },
] as RouteDefinition[];

export const serverRoutes = [
    {
        path: '/',
        permission: null,
        name: 'Console',
        component: ServerConsole,
        exact: true,
        icon: CommandLineIcon,
        header: false,
    },
    {
        path: '/files',
        permission: 'file.*',
        name: 'Files',
        component: FileManagerContainer,
        icon: FolderIcon,
    },
    {
        path: '/files/:action(edit|new)',
        permission: 'file.*',
        name: undefined,
        component: FileEditContainer,
    },
    {
        path: '/databases',
        permission: 'database.*',
        name: 'Databases',
        component: DatabasesContainer,
        icon: CircleStackIcon,
    },
    {
        path: '/schedules',
        permission: 'schedule.*',
        name: 'Schedules',
        component: ScheduleContainer,
        icon: CalendarDaysIcon,
    },
    {
        path: '/schedules/:id',
        permission: 'schedule.*',
        name: undefined,
        component: ScheduleEditContainer,
    },
    {
        path: '/users',
        permission: 'user.*',
        name: 'Users',
        component: UsersContainer,
        icon: UserGroupIcon,
    },
    {
        path: '/backups',
        permission: 'backup.*',
        name: 'Backups',
        component: BackupContainer,
        icon: ArchiveBoxIcon,
    },
    {
        path: '/network',
        permission: 'allocation.*',
        name: 'Network',
        component: NetworkContainer,
        icon: GlobeAltIcon,
    },
    {
        path: '/startup',
        permission: 'startup.*',
        name: 'Startup',
        component: StartupContainer,
        icon: PowerIcon,
    },
    {
        path: '/settings',
        permission: ['settings.*', 'file.sftp'],
        name: 'Settings',
        component: SettingsContainer,
        icon: Cog6ToothIcon,
    },
    {
        path: '/activity',
        permission: 'activity.*',
        name: 'Activity',
        component: ServerActivityLogContainer,
        icon: ClipboardDocumentListIcon,
    },
] as ServerRouteOrHeaderDefinition[];
