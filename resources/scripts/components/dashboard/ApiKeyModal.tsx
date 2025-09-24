import React from 'react';
import CopyOnClick from '@/components/elements/CopyOnClick';
import { useTranslation } from 'react-i18next';
import { Dialog } from '@/components/elements/dialog';
import Code from '@/components/elements/Code';

interface Props {
    apiKey: string;
    open: boolean;
    onClose: () => void;
}

const ApiKeyModal = ({ apiKey, ...props }: Props) => {
    const { t } = useTranslation('nova/dashboard/api-keys');

    return (
        <Dialog {...props} title={t('api_key_modal.title')}>
            <p className='mb-4'>{t('api_key_modal.text')}</p>
            <CopyOnClick text={apiKey}>
                <Code>{apiKey}</Code>
            </CopyOnClick>
        </Dialog>
    );
};

export default ApiKeyModal;
