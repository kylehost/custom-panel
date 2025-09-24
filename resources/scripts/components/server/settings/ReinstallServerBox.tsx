import React, { useEffect, useState } from 'react';
import { ServerContext } from '@/state/server';
import reinstallServer from '@/api/server/reinstallServer';
import { Actions, useStoreActions } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import { httpErrorToHuman } from '@/api/http';
import { Button } from '@/components/elements/button/index';
import { Dialog } from '@/components/elements/dialog';
import HeaderedContent from '@/components/elements/HeaderedContent';
import { useTranslation } from 'react-i18next';

export default () => {
    const { t } = useTranslation('nova/servers/settings');
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const [modalVisible, setModalVisible] = useState(false);
    const { addFlash, clearFlashes } = useStoreActions((actions: Actions<ApplicationStore>) => actions.flashes);

    const reinstall = () => {
        clearFlashes('settings');
        reinstallServer(uuid)
            .then(() => {
                addFlash({
                    key: 'settings',
                    type: 'success',
                    message: 'Your server has begun the reinstallation process.',
                });
            })
            .catch((error) => {
                console.error(error);

                addFlash({ key: 'settings', type: 'error', message: httpErrorToHuman(error) });
            })
            .then(() => setModalVisible(false));
    };

    useEffect(() => {
        clearFlashes();
    }, []);

    return (
        <HeaderedContent
            title={t('reinstall.title')}
            description={t('reinstall.description')}
            className='mt-16 relative'
        >
            <Dialog.Confirm
                open={modalVisible}
                title={t('reinstall.dialogTitle')}
                confirm={t('reinstall.confirm')}
                onClose={() => setModalVisible(false)}
                onConfirmed={reinstall}
            >
                {t('reinstall.flavorText')}
            </Dialog.Confirm>
            <div className='text-right'>
                <Button.Danger onClick={() => setModalVisible(true)}>{t('reinstall.title')}</Button.Danger>
            </div>
        </HeaderedContent>
    );
};
