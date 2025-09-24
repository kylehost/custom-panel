import React, { useEffect, useState } from 'react';
import { Button } from '@/components/elements/button/index';
import Can from '@/components/elements/Can';
import { ServerContext } from '@/state/server';
import { PowerAction } from '@/components/server/console/ServerConsoleContainer';
import { Dialog } from '@/components/elements/dialog';
import styles from './style.module.css';
import classNames from 'classnames';
import { ArrowPathIcon, PowerIcon, StopIcon } from 'heroicons-v2/20/solid';
import { useTranslation } from 'react-i18next';

import AdditionalPowerButtons from '@/blueprint/components/Server/Terminal/AdditionalPowerButtons';

interface PowerButtonProps {
    className?: string;
}

export default ({ className }: PowerButtonProps) => {
    const { t } = useTranslation('nova/servers/console');
    const [open, setOpen] = useState(false);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const instance = ServerContext.useStoreState((state) => state.socket.instance);

    const killable = status === 'stopping';
    const onButtonClick = (
        action: PowerAction | 'kill-confirmed',
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ): void => {
        e.preventDefault();
        if (action === 'kill') {
            return setOpen(true);
        }

        if (instance) {
            setOpen(false);
            instance.send('set state', action === 'kill-confirmed' ? 'kill' : action);
        }
    };

    useEffect(() => {
        if (status === 'offline') {
            setOpen(false);
        }
    }, [status]);

    return (
        <div className={classNames(className, styles.powerButtonContainer)}>
            <Dialog.Confirm
                open={open}
                hideCloseIcon
                onClose={() => setOpen(false)}
                title={t('power.force_stop')}
                confirm={t('power.force_stop_continue')}
                onConfirmed={onButtonClick.bind(this, 'kill-confirmed')}
            >
                {t('power.force_stop_flavor_text')}
            </Dialog.Confirm>
            <AdditionalPowerButtons />
            <Can action={'control.start'}>
                <Button
                    className={'flex-1'}
                    disabled={status !== 'offline'}
                    onClick={onButtonClick.bind(this, 'start')}
                >
                    <PowerIcon />
                    {t('power.start')}
                </Button>
            </Can>
            <Can action={'control.restart'}>
                <Button.Text
                    className={styles.restartButton}
                    disabled={!status}
                    onClick={onButtonClick.bind(this, 'restart')}
                >
                    <ArrowPathIcon />
                    {t('power.restart')}
                </Button.Text>
            </Can>
            <Can action={'control.stop'}>
                <Button.Danger
                    className={'flex-1'}
                    disabled={status === 'offline'}
                    onClick={onButtonClick.bind(this, killable ? 'kill' : 'stop')}
                >
                    <StopIcon />
                    {t(killable ? 'power.kill' : 'power.stop')}
                </Button.Danger>
            </Can>
        </div>
    );
};
