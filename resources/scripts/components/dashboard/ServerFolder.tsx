import React, { CSSProperties, useState } from 'react';
import { Server } from '@/api/server/getServer';
import { rectSortingStrategy, SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FolderIcon, TrashIcon } from 'heroicons-v2/20/solid';
import { useTranslation } from 'react-i18next';
import { useDroppable } from '@dnd-kit/core';
import classNames from 'classnames';
import { Dialog } from '@/components/elements/dialog';
import { Button } from '@/components/elements/button';
import updateServerFolder from '@/api/account/updateServerFolder';
import deleteServerFolder from '@/api/account/deleteServerFolder';
import useFlash from '@/plugins/useFlash';
import SortableServerBlock from '@/components/dashboard/SortableServerBlock';

export type ServerFolderObject = {
    id: number;
    name: string;
    color?: string; // hex
    servers: Server[];
    order: string[];
};

export default ({
    folder,
    onFolderUpdated,
    onFolderDeleted,
    open,
    onOpen,
}: {
    folder: ServerFolderObject;
    onFolderUpdated?: () => void;
    onFolderDeleted?: () => void;
    open: boolean;
    onOpen: () => void;
}) => {
    const { t } = useTranslation('nova/dashboard/servers');
    const { addFlash } = useFlash();
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: folder.id,
        data: { kind: 'folder' },
        disabled: open,
    });
    const {
        setNodeRef: droppableNodeRef,
        isOver,
        active,
    } = useDroppable({
        id: folder.id,
        data: { kind: 'folder' },
        disabled: open,
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(folder.name);
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 'auto',
    } as CSSProperties;

    const isServerOver = isOver && active?.data.current?.kind === 'server';
    const hasServers = folder.servers.length !== 0;

    const handleNameEdit = async () => {
        if (!editName.trim() || editName === folder.name) {
            setEditName(folder.name);
            setIsEditing(false);
            return;
        }

        setIsLoading(true);
        try {
            await updateServerFolder(folder.id, { name: editName.trim() });
            addFlash({
                key: 'folder-update',
                type: 'success',
                message: t('serverFolders.updated_successfully'),
            });
            onFolderUpdated?.();
        } catch (error) {
            addFlash({
                key: 'folder-update',
                type: 'error',
                message: t('serverFolders.update_error'),
            });
            setEditName(folder.name);
        } finally {
            setIsLoading(false);
            setIsEditing(false);
        }
    };

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            await deleteServerFolder(folder.id);
            addFlash({
                key: 'folder-delete',
                type: 'success',
                message: t('serverFolders.deleted_successfully'),
            });
            onFolderDeleted?.();
        } catch (error) {
            addFlash({
                key: 'folder-delete',
                type: 'error',
                message: t('serverFolders.delete_error'),
            });
        } finally {
            setIsLoading(false);
            setShowDeleteConfirm(false);
        }
    };

    const handleNameClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsEditing(true);
    };

    return (
        <>
            <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
                <div
                    ref={droppableNodeRef}
                    className={classNames(
                        'rounded-md p-4 shadow-md outline outline-2 outline-transparent hover:outline-gray-400 transition-all duration-100',
                        !folder.color && 'bg-gray-700',
                        isServerOver && 'opacity-50',
                        hasServers && 'cursor-pointer'
                    )}
                    style={{
                        backgroundColor: folder.color,
                    }}
                    onClick={() => hasServers && onOpen()}
                >
                    <div className='flex items-center justify-between'>
                        <h2 className='flex items-center gap-2 text-lg'>
                            <FolderIcon className='size-5' />
                            {isEditing ? (
                                <input
                                    value={editName}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditName(e.target.value)}
                                    onBlur={handleNameEdit}
                                    onKeyDown={(e: React.KeyboardEvent) => {
                                        if (e.key === 'Enter') {
                                            handleNameEdit();
                                        } else if (e.key === 'Escape') {
                                            setEditName(folder.name);
                                            setIsEditing(false);
                                        }
                                    }}
                                    autoFocus
                                    disabled={isLoading}
                                    className='text-lg text-white bg-transparent border-0 outline-none px-1 focus:ring-0'
                                />
                            ) : (
                                <span onClick={handleNameClick} className='cursor-text hover:text-white px-1 rounded'>
                                    {folder.name}
                                </span>
                            )}
                        </h2>
                        {folder.servers.length === 0 && (
                            <Button.Text
                                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                    e.stopPropagation();
                                    setShowDeleteConfirm(true);
                                }}
                                disabled={isLoading}
                                className='text-red-400 hover:text-red-300'
                            >
                                <TrashIcon className='size-4' />
                            </Button.Text>
                        )}
                    </div>

                    {folder.servers.length === 0 && <p className='mt-4'>{t('serverFolders.empty_drag')}</p>}
                    {!open &&
                        folder.servers.map((server) => (
                            <p className='first-of-type:mt-4' key={server.uuid}>
                                {server.name}
                            </p>
                        ))}
                    {open && (
                        <SortableContext items={folder.servers.map((s) => s.uuid)} strategy={rectSortingStrategy}>
                            <div className='grid grid-cols-1 gap-4 mt-4 lg:grid-cols-2'>
                                {folder.servers.map((server, i) => (
                                    <SortableServerBlock key={i} server={server} i={i} owningFolder={folder.id} />
                                ))}
                            </div>
                        </SortableContext>
                    )}
                </div>
            </div>

            <Dialog.Confirm
                open={showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(false)}
                title={t('serverFolders.deleteDialog.title')}
                confirm={t('serverFolders.deleteDialog.confirm')}
                onConfirmed={handleDelete}
            >
                {t('serverFolders.deleteDialog.flavorText')}
            </Dialog.Confirm>
        </>
    );
};
