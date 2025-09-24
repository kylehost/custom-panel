import React, { useState } from 'react';
import { useFlashKey } from '@/plugins/useFlash';
import { deleteSSHKey, useSSHKeys } from '@/api/account/ssh-keys';
import { Dialog } from '@/components/elements/dialog';
import Code from '@/components/elements/Code';
import { Button } from '@/components/elements/button';
import { TrashIcon } from 'heroicons-v2/20/solid';
import { Trans, useTranslation } from 'react-i18next';

export default ({ name, fingerprint }: { name: string; fingerprint: string }) => {
    const { t } = useTranslation('nova/dashboard/ssh-keys');
    const { clearAndAddHttpError } = useFlashKey('account');
    const [visible, setVisible] = useState(false);
    const { mutate } = useSSHKeys();

    const onClick = () => {
        clearAndAddHttpError();

        Promise.all([
            mutate((data) => data?.filter((value) => value.fingerprint !== fingerprint), false),
            deleteSSHKey(fingerprint),
        ]).catch((error) => {
            mutate(undefined, true).catch(console.error);
            clearAndAddHttpError(error);
        });
    };

    return (
        <>
            <Dialog.Confirm
                open={visible}
                title={t('deleteKey.title')}
                confirm={t('deleteKey.confirm')}
                onConfirmed={onClick}
                onClose={() => setVisible(false)}
            >
                <Trans t={t} i18nKey='deleteKey.flavorText'>
                    Removing the <Code>{{ name }}</Code> SSH key will invalidate its usage across the panel.
                </Trans>
            </Dialog.Confirm>
            <Button.Text size={Button.Sizes.Small} shape={Button.Shapes.IconSquare} onClick={() => setVisible(true)}>
                <TrashIcon className='w-5 h-5' />
            </Button.Text>
        </>
    );
};
