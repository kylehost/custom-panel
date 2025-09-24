import React, { useEffect, useState } from 'react';
import { ServerContext } from '@/state/server';
import { Button } from '@/components/elements/button';
import saveFileContents from '@/api/server/files/saveFileContents';
import FlashMessageRender from '@/components/FlashMessageRender';
import useFlash from '@/plugins/useFlash';
import { SocketEvent, SocketRequest } from '@/components/server/events';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { Trans, useTranslation } from 'react-i18next';

const EulaModalFeature = () => {
    const { t } = useTranslation('nova/servers/features/eula');
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const { connected, instance } = ServerContext.useStoreState((state) => state.socket);

    useEffect(() => {
        if (!connected || !instance || status === 'running') return;

        const listener = (line: string) => {
            if (line.toLowerCase().indexOf('you need to agree to the eula in order to run the server') >= 0) {
                setVisible(true);
            }
        };

        instance.addListener(SocketEvent.CONSOLE_OUTPUT, listener);

        return () => {
            instance.removeListener(SocketEvent.CONSOLE_OUTPUT, listener);
        };
    }, [connected, instance, status]);

    const onAcceptEULA = () => {
        setLoading(true);
        clearFlashes('feature:eula');

        saveFileContents(uuid, 'eula.txt', 'eula=true')
            .then(() => {
                if (status === 'offline' && instance) {
                    instance.send(SocketRequest.SET_STATE, 'restart');
                }

                setLoading(false);
                setVisible(false);
            })
            .catch((error) => {
                console.error(error);
                clearAndAddHttpError({ key: 'feature:eula', error });
            })
            .then(() => setLoading(false));
    };

    useEffect(() => {
        clearFlashes('feature:eula');
    }, []);

    return (
        <Dialog open={visible} onClose={() => setVisible(false)} title={t('title')}>
            <FlashMessageRender key={'feature:eula'} className='mb-4' />
            <SpinnerOverlay visible={loading} />
            <p>
                <Trans t={t} i18nKey='flavorText'>
                    By pressing &quot;I Accept&quot; below you are indicating your agreement to the
                    <a
                        target={'_blank'}
                        className='text-primary-300 underline transition-colors duration-150 hover:text-primary-400'
                        rel={'noreferrer noopener'}
                        href='https://www.minecraft.net/eula'
                    >
                        Minecraft&reg; EULA
                    </a>
                    .
                </Trans>
            </p>
            <Dialog.Footer>
                <Button.Text onClick={() => setVisible(false)}>{t('cancel')}</Button.Text>
                <Button onClick={onAcceptEULA}>{t('accept')}</Button>
            </Dialog.Footer>
        </Dialog>
    );
};

export default EulaModalFeature;
