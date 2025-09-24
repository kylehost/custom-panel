import React, { useState } from 'react';
import deleteSchedule from '@/api/server/schedules/deleteSchedule';
import { ServerContext } from '@/state/server';
import { Actions, useStoreActions } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import { httpErrorToHuman } from '@/api/http';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';

interface Props {
    scheduleId: number;
    onDeleted: () => void;
    open: boolean;
    onClose: () => void;
}

export default ({ scheduleId, onDeleted, open, onClose }: Props) => {
    const { t } = useTranslation('nova/servers/schedules');
    const [isLoading, setIsLoading] = useState(false);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { addError, clearFlashes } = useStoreActions((actions: Actions<ApplicationStore>) => actions.flashes);

    const onDelete = () => {
        setIsLoading(true);
        clearFlashes('schedules');
        deleteSchedule(uuid, scheduleId)
            .then(() => {
                setIsLoading(false);
                onDeleted();
            })
            .catch((error) => {
                console.error(error);

                addError({ key: 'schedules', message: httpErrorToHuman(error) });
                setIsLoading(false);
                onClose();
            });
    };

    return (
        <Dialog.Confirm
            open={open}
            onClose={onClose}
            title={t('deleteDialog.title')}
            confirm={t('deleteDialog.confirm')}
            onConfirmed={onDelete}
        >
            <SpinnerOverlay visible={isLoading} />
            {t('deleteDialog.flavorText')}
        </Dialog.Confirm>
    );
};
