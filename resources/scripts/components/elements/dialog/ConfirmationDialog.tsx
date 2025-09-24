import React from 'react';
import { Dialog, RenderDialogProps } from './';
import { Button } from '@/components/elements/button/index';
import { t } from 'i18next';

type ConfirmationProps = Omit<RenderDialogProps, 'description' | 'children'> & {
    children: React.ReactNode;
    confirm?: string | undefined;
    onConfirmed: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};

export default ({ confirm = 'TL#nova/core:defaultConfirm', children, onConfirmed, ...props }: ConfirmationProps) => {
    return (
        <Dialog {...props} description={typeof children === 'string' ? children : undefined}>
            {typeof children !== 'string' && children}
            <Dialog.Footer>
                <Button.Text onClick={props.onClose}>{t('nova/core:cancel')}</Button.Text>
                <Button.Danger onClick={onConfirmed}>
                    {confirm.startsWith('TL#') ? t(confirm.substring(3)) : confirm}
                </Button.Danger>
            </Dialog.Footer>
        </Dialog>
    );
};
