import React, { useEffect, useState } from 'react';
import { Button } from '@/components/elements/button/index';
import Fade from '@/components/elements/Fade';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import useFileManagerSwr from '@/plugins/useFileManagerSwr';
import useFlash from '@/plugins/useFlash';
import compressFiles from '@/api/server/files/compressFiles';
import { ServerContext } from '@/state/server';
import deleteFiles from '@/api/server/files/deleteFiles';
import RenameFileModal from '@/components/server/files/RenameFileModal';
import Portal from '@/components/elements/Portal';
import { Dialog } from '@/components/elements/dialog';
import { Trans, useTranslation } from 'react-i18next';

const MassActionsBar = () => {
    const { t } = useTranslation('nova/servers/files');
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);

    const { mutate } = useFileManagerSwr();
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [showConfirm, setShowConfirm] = useState(false);
    const [showMove, setShowMove] = useState(false);
    const directory = ServerContext.useStoreState((state) => state.files.directory);

    const selectedFiles = ServerContext.useStoreState((state) => state.files.selectedFiles);
    const setSelectedFiles = ServerContext.useStoreActions((actions) => actions.files.setSelectedFiles);

    useEffect(() => {
        if (!loading) setLoadingMessage('');
    }, [loading]);

    const onClickCompress = () => {
        setLoading(true);
        clearFlashes('files');
        setLoadingMessage('massActions.archiving');

        compressFiles(uuid, directory, selectedFiles)
            .then(() => mutate())
            .then(() => setSelectedFiles([]))
            .catch((error) => clearAndAddHttpError({ key: 'files', error }))
            .then(() => setLoading(false));
    };

    const onClickConfirmDeletion = () => {
        setLoading(true);
        setShowConfirm(false);
        clearFlashes('files');
        setLoadingMessage('massActions.deleting');

        deleteFiles(uuid, directory, selectedFiles)
            .then(() => {
                mutate((files) => files.filter((f) => selectedFiles.indexOf(f.name) < 0), false);
                setSelectedFiles([]);
            })
            .catch((error) => {
                mutate();
                clearAndAddHttpError({ key: 'files', error });
            })
            .then(() => setLoading(false));
    };

    return (
        <>
            <SpinnerOverlay visible={loading} size={'large'} fixed>
                {t(loadingMessage)}
            </SpinnerOverlay>
            <Dialog.Confirm
                title={t('dialogs.massDelete.title')}
                open={showConfirm}
                confirm={t('dialogs.delete.confirm')}
                onClose={() => setShowConfirm(false)}
                onConfirmed={onClickConfirmDeletion}
            >
                <p className={'mb-2'}>
                    <span className='font-semibold'>
                        {t('dialogs.massDelete.flavorText', { count: selectedFiles.length })}
                    </span>{' '}
                    {t('dialogs.massDelete.flavorText2')}
                </p>
                <ul className='list-disc ml-6'>
                    {selectedFiles.slice(0, 15).map((file) => (
                        <li key={file}>{file}</li>
                    ))}
                    {selectedFiles.length > 15 && (
                        <li>{t('dialogs.massDelete.andOthers', { count: selectedFiles.length - 15 })}</li>
                    )}
                </ul>
            </Dialog.Confirm>
            {showMove && (
                <RenameFileModal
                    files={selectedFiles}
                    visible
                    useMoveTerminology
                    onDismissed={() => setShowMove(false)}
                />
            )}
            <Portal>
                <div className={'pointer-events-none fixed bottom-0 mb-6 flex justify-center w-full z-10'}>
                    <Fade timeout={75} in={selectedFiles.length > 0} unmountOnExit>
                        <div className='backdrop-blur-lg flex items-center space-x-4 pointer-events-auto rounded-xl p-4 bg-gray-900/70 border border-white/20'>
                            <Button onClick={() => setShowMove(true)}>{t('dropdown.move')}</Button>
                            <Button onClick={onClickCompress}>{t('dropdown.archive')}</Button>
                            <Button.Text onClick={() => setShowConfirm(true)}>{t('dropdown.delete')}</Button.Text>
                        </div>
                    </Fade>
                </div>
            </Portal>
        </>
    );
};

export default MassActionsBar;
