import React, { memo, useRef, useState } from 'react';
import RenameFileModal from '@/components/server/files/RenameFileModal';
import { ServerContext } from '@/state/server';
import { join } from '@/lib/nova/path';
import deleteFiles from '@/api/server/files/deleteFiles';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import copyFile from '@/api/server/files/copyFile';
import Can from '@/components/elements/Can';
import getFileDownloadUrl from '@/api/server/files/getFileDownloadUrl';
import useFlash from '@/plugins/useFlash';
import { FileObject } from '@/api/server/files/loadDirectory';
import useFileManagerSwr from '@/plugins/useFileManagerSwr';
import DropdownMenu from '@/components/elements/DropdownMenu';
import useEventListener from '@/plugins/useEventListener';
import compressFiles from '@/api/server/files/compressFiles';
import decompressFiles from '@/api/server/files/decompressFiles';
import isEqual from 'react-fast-compare';
import ChmodFileModal from '@/components/server/files/ChmodFileModal';
import { Dialog } from '@/components/elements/dialog';
import DropdownItem from '@/components/elements/DropdownItem';
import {
    ArchiveBoxArrowDownIcon,
    ArchiveBoxIcon,
    ArrowUturnUpIcon,
    DocumentDuplicateIcon,
    PencilIcon,
    ShieldExclamationIcon,
    CloudArrowDownIcon,
    TrashIcon,
    EllipsisVerticalIcon,
} from 'heroicons-v2/20/solid';
import { Button } from '@/components/elements/button';
import { Trans, useTranslation } from 'react-i18next';

import DropdownItems from '@/blueprint/components/Server/Files/Browse/DropdownItems';

type ModalType = 'rename' | 'move' | 'chmod';

type RowProps = {
    icon: React.ReactNode;
    title: string;
    onClick: () => void;
    $danger?: boolean;
};

const Row = (props: RowProps) => (
    <DropdownItem
        onClick={(e) => {
            e.preventDefault();
            props.onClick();
        }}
        $danger={props.$danger}
    >
        {props.icon}
        {props.title}
    </DropdownItem>
);

const FileDropdownMenu = ({ file }: { file: FileObject }) => {
    const { t } = useTranslation(['nova/servers/files', 'nova/core']);
    const onClickRef = useRef<DropdownMenu>(null);
    const [showSpinner, setShowSpinner] = useState(false);
    const [modal, setModal] = useState<ModalType | null>(null);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { mutate } = useFileManagerSwr();
    const { clearAndAddHttpError, clearFlashes } = useFlash();
    const directory = ServerContext.useStoreState((state) => state.files.directory);

    useEventListener(`pterodactyl:files:ctx:${file.key}`, (e: CustomEvent) => {
        if (onClickRef.current) {
            onClickRef.current.triggerMenu(e.detail.x, e.detail.y);
        }
    });

    const doDeletion = () => {
        clearFlashes('files');

        // For UI speed, immediately remove the file from the listing before calling the deletion function.
        // If the delete actually fails, we'll fetch the current directory contents again automatically.
        mutate((files) => files.filter((f) => f.key !== file.key), false);

        deleteFiles(uuid, directory, [file.name]).catch((error) => {
            mutate();
            clearAndAddHttpError({ key: 'files', error });
        });
    };

    const doCopy = () => {
        setShowSpinner(true);
        clearFlashes('files');

        copyFile(uuid, join(directory, file.name))
            .then(() => mutate())
            .catch((error) => clearAndAddHttpError({ key: 'files', error }))
            .then(() => setShowSpinner(false));
    };

    const doDownload = () => {
        setShowSpinner(true);
        clearFlashes('files');

        getFileDownloadUrl(uuid, join(directory, file.name))
            .then((url) => {
                // @ts-expect-error this is valid
                window.location = url;
            })
            .catch((error) => clearAndAddHttpError({ key: 'files', error }))
            .then(() => setShowSpinner(false));
    };

    const doArchive = () => {
        setShowSpinner(true);
        clearFlashes('files');

        compressFiles(uuid, directory, [file.name])
            .then(() => mutate())
            .catch((error) => clearAndAddHttpError({ key: 'files', error }))
            .then(() => setShowSpinner(false));
    };

    const doUnarchive = () => {
        setShowSpinner(true);
        clearFlashes('files');

        decompressFiles(uuid, directory, file.name)
            .then(() => mutate())
            .catch((error) => clearAndAddHttpError({ key: 'files', error }))
            .then(() => setShowSpinner(false));
    };

    return (
        <>
            <Dialog.Confirm
                open={showConfirmation}
                onClose={() => setShowConfirmation(false)}
                title={t(file.isFile ? 'dialogs.delete.titleFile' : 'dialogs.delete.titleDir')}
                confirm={t('dialogs.delete.confirm')}
                onConfirmed={doDeletion}
            >
                <Trans t={t} i18nKey='dialogs.delete.flavorText'>
                    You will not be able to recover the contents of
                    <span className={'font-semibold text-gray-50'}>{{ name: file.name }}</span>
                    once deleted.
                </Trans>
            </Dialog.Confirm>
            <DropdownMenu
                ref={onClickRef}
                renderToggle={(onClick) => (
                    <>
                        <Button.Text
                            shape={Button.Shapes.IconSquare}
                            size={Button.Sizes.Small}
                            variant={Button.Variants.Secondary}
                            onClick={onClick}
                        >
                            <EllipsisVerticalIcon className='w-5 h-5' />
                        </Button.Text>
                        {modal ? (
                            modal === 'chmod' ? (
                                <ChmodFileModal
                                    visible
                                    files={[{ file: file.name, mode: file.modeBits }]}
                                    onDismissed={() => setModal(null)}
                                />
                            ) : (
                                <RenameFileModal
                                    visible
                                    files={[file.name]}
                                    useMoveTerminology={modal === 'move'}
                                    onDismissed={() => setModal(null)}
                                />
                            )
                        ) : null}
                        <SpinnerOverlay visible={showSpinner} fixed size={'large'} />
                    </>
                )}
            >
                <Can action={'file.update'}>
                    <Row onClick={() => setModal('rename')} icon={<PencilIcon />} title={t('dropdown.rename')} />
                    <Row onClick={() => setModal('move')} icon={<ArrowUturnUpIcon />} title={t('dropdown.move')} />
                    <Row
                        onClick={() => setModal('chmod')}
                        icon={<ShieldExclamationIcon />}
                        title={t('dropdown.permissions')}
                    />
                </Can>
                {file.isFile && (
                    <Can action={'file.create'}>
                        <Row onClick={doCopy} icon={<DocumentDuplicateIcon />} title={t('dropdown.copy')} />
                    </Can>
                )}
                {file.isArchiveType() ? (
                    <Can action={'file.create'}>
                        <Row onClick={doUnarchive} icon={<ArchiveBoxArrowDownIcon />} title={t('dropdown.unarchive')} />
                    </Can>
                ) : (
                    <Can action={'file.archive'}>
                        <Row onClick={doArchive} icon={<ArchiveBoxIcon />} title={t('dropdown.archive')} />
                    </Can>
                )}
                {file.isFile && (
                    <Row onClick={doDownload} icon={<CloudArrowDownIcon />} title={t('dropdown.download')} />
                )}
                <Can action={'file.delete'}>
                    <Row
                        onClick={() => setShowConfirmation(true)}
                        icon={<TrashIcon />}
                        title={t('dropdown.delete')}
                        $danger
                    />
                </Can>
                <DropdownItems />
            </DropdownMenu>
        </>
    );
};

export default memo(FileDropdownMenu, isEqual);
