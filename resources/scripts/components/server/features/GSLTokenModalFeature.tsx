import React, { useEffect, useState } from 'react';
import { ServerContext } from '@/state/server';
import { Button } from '@/components/elements/button';
import FlashMessageRender from '@/components/FlashMessageRender';
import useFlash from '@/plugins/useFlash';
import { SocketEvent, SocketRequest } from '@/components/server/events';
import Field from '@/components/elements/Field';
import updateStartupVariable from '@/api/server/updateStartupVariable';
import { Form, Formik } from 'formik';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';

interface Values {
    gslToken: string;
}

const GSLTokenModalFeature = () => {
    const { t } = useTranslation('nova/servers/features/gslToken');
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const { connected, instance } = ServerContext.useStoreState((state) => state.socket);

    useEffect(() => {
        if (!connected || !instance || status === 'running') return;

        const errors = ['(gsl token expired)', '(account not found)'];

        const listener = (line: string) => {
            if (errors.some((p) => line.toLowerCase().includes(p))) {
                setVisible(true);
            }
        };

        instance.addListener(SocketEvent.CONSOLE_OUTPUT, listener);

        return () => {
            instance.removeListener(SocketEvent.CONSOLE_OUTPUT, listener);
        };
    }, [connected, instance, status]);

    const updateGSLToken = (values: Values) => {
        setLoading(true);
        clearFlashes('feature:gslToken');

        updateStartupVariable(uuid, 'STEAM_ACC', values.gslToken)
            .then(() => {
                if (instance) {
                    instance.send(SocketRequest.SET_STATE, 'restart');
                }

                setLoading(false);
                setVisible(false);
            })
            .catch((error) => {
                console.error(error);
                clearAndAddHttpError({ key: 'feature:gslToken', error });
            })
            .then(() => setLoading(false));
    };

    useEffect(() => {
        clearFlashes('feature:gslToken');
    }, []);

    return (
        <Formik onSubmit={updateGSLToken} initialValues={{ gslToken: '' }}>
            <Dialog open={visible} onClose={() => setVisible(false)} title={t('invalidToken')}>
                <FlashMessageRender key={'feature:gslToken'} className='mb-4' />
                <SpinnerOverlay visible={loading} />
                <Form>
                    <p>{t('desc1')}</p>
                    <p className='mt-4'>{t('desc2')}</p>
                    <div className='sm:flex items-center mt-4'>
                        <Field name={'gslToken'} label={t('gslToken')} description={t('fieldDesc')} autoFocus />
                    </div>
                    <Dialog.Footer>
                        <Button type={'submit'}>{t('updateToken')}</Button>
                    </Dialog.Footer>
                </Form>
            </Dialog>
        </Formik>
    );
};

export default GSLTokenModalFeature;
