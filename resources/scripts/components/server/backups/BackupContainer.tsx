import React, { useContext, useEffect, useState } from 'react';
import Spinner from '@/components/elements/Spinner';
import useFlash from '@/plugins/useFlash';
import Can from '@/components/elements/Can';
import CreateBackupButton from '@/components/server/backups/CreateBackupButton';
import FlashMessageRender from '@/components/FlashMessageRender';
import BackupRow from '@/components/server/backups/BackupRow';
import getServerBackups, { Context as ServerBackupContext } from '@/api/swr/getServerBackups';
import { ServerContext } from '@/state/server';
import ServerContentBlock from '@/components/elements/ServerContentBlock';
import Pagination from '@/components/elements/Pagination';
import styles from './styles.module.css';
import PageHeader from '@/components/elements/PageHeader';
import { useTranslation } from 'react-i18next';

import BeforeContent from '@/blueprint/components/Server/Backups/BeforeContent';
import AfterContent from '@/blueprint/components/Server/Backups/AfterContent';

const BackupContainer = () => {
    const { t } = useTranslation('nova/servers/backups');
    const { page: _, setPage } = useContext(ServerBackupContext);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const { data: backups, error, isValidating } = getServerBackups();

    const backupLimit = ServerContext.useStoreState((state) => state.server.data!.featureLimits.backups);

    useEffect(() => {
        if (!error) {
            clearFlashes('backups');

            return;
        }

        clearAndAddHttpError({ error, key: 'backups' });
    }, [error]);

    if (!backups || (error && isValidating)) {
        return <Spinner size={'large'} centered />;
    }

    return (
        <ServerContentBlock title={t('title')} className='max-w-5xl mx-auto'>
            <PageHeader
                title={t('title')}
                className='mb-8'
                renderRight={
                    <Can action={'backup.create'}>
                        {backupLimit > 0 && backupLimit > backups.backupCount && <CreateBackupButton />}
                    </Can>
                }
            >
                {backupLimit > 0 && !backups.backupCount && <p className='mt-1'>{t('noBackups')}</p>}
                {backupLimit === 0 && <p className='mt-1'>{t('backupsBlocked')}</p>}
                <Can action={'backup.create'}>
                    {backupLimit > 0 && backups.backupCount > 0 && (
                        <p className='mt-1'>
                            {/* {backups.backupCount} of {backupLimit} backups have been created for this server. */}
                            {t('backupsCreated', { count: backups.backupCount, limit: backupLimit })}
                        </p>
                    )}
                </Can>
            </PageHeader>

            <FlashMessageRender byKey={'backups'} className='mb-4' />
            <BeforeContent />
            <Pagination data={backups} onPageSelect={setPage}>
                {({ items }) =>
                    !!items.length && (
                        <table className={styles.backupTable}>
                            <thead>
                                <tr>
                                    <th>{/* Icon */}</th>
                                    <th>{t('name')}</th>
                                    <th>{t('size')}</th>
                                    <th className='hidden lg:table-cell'>{t('hash')}</th>
                                    <th>{/* Menu */}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((backup) => (
                                    <BackupRow key={backup.uuid} backup={backup} />
                                ))}
                            </tbody>
                        </table>
                    )
                }
            </Pagination>
            <AfterContent />
        </ServerContentBlock>
    );
};

export default () => {
    const [page, setPage] = useState<number>(1);
    return (
        <ServerBackupContext.Provider value={{ page, setPage }}>
            <BackupContainer />
        </ServerBackupContext.Provider>
    );
};
