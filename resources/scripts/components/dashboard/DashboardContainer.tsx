import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Server } from '@/api/server/getServer';
import getServers, { ServersWithFoldersResult } from '@/api/getServers';
import Spinner from '@/components/elements/Spinner';
import PageContentBlock from '@/components/elements/PageContentBlock';
import useFlash from '@/plugins/useFlash';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { usePersistedState } from '@/plugins/usePersistedState';
import Switch from '@/components/elements/Switch';
import useSWR from 'swr';
import Pagination from '@/components/elements/Pagination';
import { useLocation } from 'react-router-dom';
import { Alert } from '@/components/elements/alert';
import Markdown from 'markdown-to-jsx';
import PageHeader from '@/components/elements/PageHeader';
import NovaVersionWarning from '@/components/dashboard/NovaVersionWarning';
import { Button } from '@/components/elements/button/index';
import { BarsArrowDownIcon } from 'heroicons-v2/20/solid';
import Tooltip from '@/components/elements/tooltip/Tooltip';
import DropdownMenu from '@/components/elements/DropdownMenu';
import DropdownItem from '@/components/elements/DropdownItem';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, rectSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import SortableServerBlock from '@/components/dashboard/SortableServerBlock';
import ServerFolder, { ServerFolderObject } from '@/components/dashboard/ServerFolder';
import { useTranslation } from 'react-i18next';
import CreateFolderDialog from '@/components/dashboard/CreateFolderDialog';
import addServerToFolder from '@/api/account/addServerToFolder';
import removeServerFromFolder from '@/api/account/removeServerFromFolder';
import { FolderHack } from '@/components/dashboard/FolderHack';

import BeforeContent from '@/blueprint/components/Dashboard/BeforeContent';
import AfterContent from '@/blueprint/components/Dashboard/AfterContent';

type DragInfo =
    | {
          kind: 'server' | 'folder' | 'folder-hack';
      }
    | {
          kind: 'server-in-folder';
          owningFolder: number;
      };

export default () => {
    const { t } = useTranslation('nova/dashboard/servers');
    const { search } = useLocation();
    const defaultPage = Number(new URLSearchParams(search).get('page') || '1');

    const [page, setPage] = useState(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const uuid = useStoreState((state) => state.user.data!.uuid);
    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const [showOnlyAdmin, setShowOnlyAdmin] = usePersistedState(`${uuid}:show_all_servers`, false);
    const firstName = useStoreState((state) => state.user.data!.firstName);

    const serverOrder = useStoreState((state) => state.user.data!.serverOrder);
    const updateServerOrder = useStoreActions((actions) => actions.user.updateUserServerOrder);

    const {
        data: servers,
        error,
        mutate,
    } = useSWR<ServersWithFoldersResult>(['/api/client', showOnlyAdmin && rootAdmin, page], () =>
        getServers({ page, type: showOnlyAdmin && rootAdmin ? 'admin' : undefined })
    );

    useEffect(() => {
        if (!servers) return;
        if (servers.pagination.currentPage > 1 && !servers.items.length) {
            setPage(1);
        }
    }, [servers?.pagination.currentPage]);

    useEffect(() => {
        // Don't use react-router to handle changing this part of the URL, otherwise it
        // triggers a needless re-render. We just want to track this in the URL incase the
        // user refreshes the page.
        window.history.replaceState(null, document.title, `/${page <= 1 ? '' : `?page=${page}`}`);
    }, [page]);

    useEffect(() => {
        if (error) clearAndAddHttpError({ key: 'dashboard', error });
        if (!error) clearFlashes('dashboard');
    }, [error]);

    const alertData = useStoreState((state) => state.themeData.data!.alert);

    const sortServers = useCallback(
        (by: 'name' | 'port', direction: 'asc' | 'dsc') => {
            if (!servers?.items) return;

            const sorted = [...servers.items].sort((a, b) => {
                const aValue =
                    by === 'name' ? a.name.toLowerCase() : a.allocations.find((alloc) => alloc.isDefault)?.port || 0;

                const bValue =
                    by === 'name' ? b.name.toLowerCase() : b.allocations.find((alloc) => alloc.isDefault)?.port || 0;

                if (aValue < bValue) return direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return direction === 'asc' ? 1 : -1;
                return 0;
            });

            updateServerOrder(sorted.map((server) => server.uuid));
        },
        [servers, updateServerOrder]
    );

    const orderedServers = useMemo(() => {
        if (!servers?.items) return;
        const orderMap = new Map(serverOrder.map((uuid, index) => [uuid, index]));
        return [...servers.items].sort((a, b) => {
            const aIndex = orderMap.has(a.uuid) ? orderMap.get(a.uuid)! : Infinity;
            const bIndex = orderMap.has(b.uuid) ? orderMap.get(b.uuid)! : Infinity;
            return aIndex - bIndex;
        });
    }, [servers, serverOrder]);

    const [serverFolders, setServerFolders] = useState<ServerFolderObject[]>([]);
    const [createFolderOpen, setCreateFolderOpen] = useState(false);
    const [openFolder, setOpenFolder] = useState<number>();
    const openFolderObject = serverFolders.find((f) => f.id === openFolder);

    // Update folders when servers data changes
    useEffect(() => {
        if (servers?.folders) {
            setServerFolders(servers.folders);
        }
    }, [servers?.folders]);

    const refreshFolders = (newFolder?: any) => {
        if (newFolder) {
            // Add the new folder to local state immediately
            const folderData = {
                id: newFolder.id,
                name: newFolder.name,
                color: newFolder.color,
                servers: newFolder.servers?.data || [],
                order: newFolder.servers?.data?.map((s: any) => s.uuid) || [],
            };
            setServerFolders((prev) => [...prev, folderData]);
        } else {
            // Trigger a refetch of the servers data to get updated folders
            mutate();
        }
    };

    const isServerNotInAFolder = (server: Server) => {
        for (const folder of serverFolders) {
            for (const s of folder.servers) {
                if (s.uuid === server.uuid) return false;
            }
        }
        return true;
    };

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        })
    );

    const [forceRerender, setForceRerender] = useState(false);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over || active.id === over.id) return;
        const activeData = active.data?.current as DragInfo;
        const overData = over.data?.current as DragInfo;

        if (activeData.kind === 'server' && overData.kind === 'server') {
            // Regular server reordering
            const oldIndex = serverOrder.indexOf(active.id as string);
            const newIndex = serverOrder.indexOf(over.id as string);

            if (oldIndex === -1 || newIndex === -1) return;

            const newOrder = arrayMove(serverOrder, oldIndex, newIndex);
            updateServerOrder(newOrder);
        } else if (activeData.kind === 'folder' && overData.kind === 'server') {
            return; // this is invalid, ignore
        } else if (activeData.kind === 'server' && overData.kind === 'folder') {
            // server dropped into folder
            const targetFolder = serverFolders.find((folder) => folder.id === over.id);
            const targetServer = servers?.items.find((server) => server.uuid === active.id);
            if (!targetFolder || !targetServer) throw new Error('folder or server are nullish');

            // Update local state immediately
            targetFolder.servers.push(targetServer);
            targetFolder.order.push(targetServer.uuid);
            setServerFolders([...serverFolders]);
            setForceRerender(!forceRerender);

            // Call backend to add server to folder (fire-and-forget)
            addServerToFolder(targetFolder.id, targetServer.uuid).catch((error) => {
                console.error('Failed to add server to folder:', error);
            });
        } else if (
            activeData.kind === 'server-in-folder' &&
            (overData.kind === 'server' || overData.kind === 'folder-hack')
        ) {
            // Server is being removed from a folder
            const sourceServer = servers?.items.find((server) => server.uuid === active.id);

            if (sourceServer && openFolderObject) {
                // Update local state immediately
                openFolderObject.servers = openFolderObject.servers.filter((s) => s.uuid !== sourceServer.uuid);
                openFolderObject.order = openFolderObject.order.filter((uuid) => uuid !== sourceServer.uuid);
                setServerFolders([...serverFolders]);
                setForceRerender(!forceRerender);

                // Call backend to remove server from folder (fire-and-forget)
                removeServerFromFolder(openFolderObject.id, sourceServer.id).catch((error) => {
                    console.error('Failed to remove server from folder:', error);
                });

                // if open folder now has no children, close it
                if (openFolderObject.servers.length === 0) {
                    setOpenFolder(undefined);
                }
            }
        } else {
            console.error(`unimplemented active/over kinds ${activeData.kind}/${overData.kind}`);
        }
    };

    return (
        <PageContentBlock title={t('title')} showFlashKey={'dashboard'}>
            <PageHeader
                title={t('welcome', { name: firstName })}
                className='mb-4'
                renderRight={
                    <div className='flex flex-wrap gap-2 justify-center lg:justify-end items-center'>
                        {rootAdmin && (
                            <div className='flex justify-end items-center gap-2 mr-4'>
                                <p className='text-xs text-neutral-400'>
                                    {t(showOnlyAdmin ? 'admin_server_toggle.others' : 'admin_server_toggle.yours')}
                                </p>
                                <Switch
                                    name={'show_all_servers'}
                                    defaultChecked={showOnlyAdmin}
                                    onChange={() => setShowOnlyAdmin((s) => !s)}
                                />
                            </div>
                        )}
                        <DropdownMenu
                            renderToggle={(onClick) => (
                                <Tooltip content={t('sort_by') as string} arrow placement='bottom'>
                                    <Button.Text
                                        shape={Button.Shapes.IconSquare}
                                        size={Button.Sizes.Small}
                                        onClick={onClick}
                                    >
                                        <BarsArrowDownIcon className='size-5' />
                                    </Button.Text>
                                </Tooltip>
                            )}
                        >
                            <DropdownItem onClick={() => sortServers('name', 'asc')}>{t('by_name_asc')}</DropdownItem>
                            <DropdownItem onClick={() => sortServers('name', 'dsc')}>{t('by_name_dsc')}</DropdownItem>
                            <DropdownItem onClick={() => sortServers('port', 'asc')}>{t('by_port_asc')}</DropdownItem>
                            <DropdownItem onClick={() => sortServers('port', 'dsc')}>{t('by_port_dsc')}</DropdownItem>
                        </DropdownMenu>
                        <Button.Text onClick={() => setCreateFolderOpen(true)}>{t('serverFolders.create')}</Button.Text>
                    </div>
                }
            />

            <BeforeContent />
            {rootAdmin && <NovaVersionWarning />}

            {alertData.type !== 'none' && (
                <Alert className='mb-4' type={alertData.type}>
                    <Markdown>{alertData.message}</Markdown>
                </Alert>
            )}

            {!orderedServers || !servers ? (
                <Spinner centered size={'large'} />
            ) : (
                <Pagination data={{ items: orderedServers, pagination: servers.pagination }} onPageSelect={setPage}>
                    {({ items }) =>
                        items.length > 0 ? (
                            <div className='mt-8 space-y-8'>
                                <DndContext
                                    sensors={sensors}
                                    collisionDetection={closestCenter}
                                    onDragEnd={handleDragEnd}
                                >
                                    {openFolderObject && (
                                        <>
                                            <ServerFolder
                                                folder={openFolderObject}
                                                onFolderUpdated={refreshFolders}
                                                onFolderDeleted={refreshFolders}
                                                open={true}
                                                onOpen={() => setOpenFolder(undefined)}
                                            />
                                        </>
                                    )}
                                    {serverFolders.filter((f) => f.id !== openFolder).length !== 0 && (
                                        <SortableContext
                                            items={serverFolders.filter((f) => f.id !== openFolder).map((f) => f.id)}
                                            strategy={rectSortingStrategy}
                                        >
                                            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                                                {serverFolders
                                                    .filter((f) => f.id !== openFolder)
                                                    .map((folder) => (
                                                        <ServerFolder
                                                            key={folder.id}
                                                            folder={folder}
                                                            onFolderUpdated={refreshFolders}
                                                            onFolderDeleted={refreshFolders}
                                                            open={false}
                                                            onOpen={() => setOpenFolder(folder.id)}
                                                        />
                                                    ))}
                                            </div>
                                        </SortableContext>
                                    )}
                                    <SortableContext
                                        items={items.filter(isServerNotInAFolder).map((s) => s.uuid)}
                                        strategy={rectSortingStrategy}
                                    >
                                        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                                            {items.filter(isServerNotInAFolder).map((server, i) => (
                                                <SortableServerBlock key={server.uuid} server={server} i={i} />
                                            ))}
                                        </div>
                                        {/* if there are no other servers outside of folders, add the folder hack object to enable drag-out functionality */}
                                        {items.filter(isServerNotInAFolder).length === 0 && <FolderHack />}
                                    </SortableContext>
                                </DndContext>
                            </div>
                        ) : (
                            <p>{t(showOnlyAdmin ? 'no_servers_others' : 'no_servers')}</p>
                        )
                    }
                </Pagination>
            )}
            <AfterContent />
            <CreateFolderDialog
                open={createFolderOpen}
                onClose={() => setCreateFolderOpen(false)}
                onFolderCreated={refreshFolders}
            />
        </PageContentBlock>
    );
};
