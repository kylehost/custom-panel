import React, { useEffect, useState } from 'react';
import CreateApiKeyForm from '@/components/dashboard/forms/CreateApiKeyForm';
import getApiKeys, { ApiKey } from '@/api/account/getApiKeys';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import deleteApiKey from '@/api/account/deleteApiKey';
import FlashMessageRender from '@/components/FlashMessageRender';
import PageContentBlock from '@/components/elements/PageContentBlock';
import { Dialog } from '@/components/elements/dialog';
import { useFlashKey } from '@/plugins/useFlash';
import Code from '@/components/elements/Code';
import { KeyIcon } from 'heroicons-v2/24/solid';
import { TrashIcon } from 'heroicons-v2/20/solid';
import { Button } from '@/components/elements/button/index';
import PageHeader from '@/components/elements/PageHeader';
import classNames from 'classnames';

import BeforeContent from '@/blueprint/components/Account/API/BeforeContent';
import AfterContent from '@/blueprint/components/Account/API/AfterContent';
import { Trans, useTranslation } from 'react-i18next';

export default () => {
    const { t } = useTranslation(['nova/dashboard/api-keys', 'nova/core']);
    const [deleteIdentifier, setDeleteIdentifier] = useState('');
    const [keys, setKeys] = useState<ApiKey[]>([]);
    const [loading, setLoading] = useState(true);
    const { clearAndAddHttpError } = useFlashKey('account');

    useEffect(() => {
        getApiKeys()
            .then((keys) => setKeys(keys))
            .then(() => setLoading(false))
            .catch((error) => clearAndAddHttpError(error));
    }, []);

    const doDeletion = (identifier: string) => {
        setLoading(true);

        clearAndAddHttpError();
        deleteApiKey(identifier)
            .then(() => setKeys((s) => [...(s || []).filter((key) => key.identifier !== identifier)]))
            .catch((error) => clearAndAddHttpError(error))
            .then(() => {
                setLoading(false);
                setDeleteIdentifier('');
            });
    };

    return (
        <PageContentBlock title={t('title')} className='max-w-5xl mx-auto'>
            <PageHeader
                title={t('title')}
                className='mb-4'
                renderRight={<CreateApiKeyForm onKeyCreated={(key) => setKeys((s) => [...s!, key])} />}
            />
            <FlashMessageRender byKey={'account'} />
            <SpinnerOverlay visible={loading} />
            <Dialog.Confirm
                title={t('delete_dialog.title')}
                confirm={t('delete_dialog.confirm')}
                open={!!deleteIdentifier}
                onClose={() => setDeleteIdentifier('')}
                onConfirmed={() => doDeletion(deleteIdentifier)}
            >
                <Trans t={t} i18nKey='delete_dialog.flavor_text'>
                    All requests using the <Code>{{ deleteIdentifier }}</Code> key will be invalidated.
                </Trans>
            </Dialog.Confirm>
            <BeforeContent />
            {keys.length === 0 ? (
                <p>{t(loading ? 'nova/core:loading' : 'no_keys')}</p>
            ) : (
                <div className='flex flex-col'>
                    {keys.map((key, index) => (
                        <div
                            key={key.identifier}
                            className={classNames(
                                'flex gap-4 items-center py-4',
                                index > 0 && 'border-t border-gray-700'
                            )}
                        >
                            <KeyIcon className='w-6 h-6' />
                            <div className='flex-1 overflow-hidden'>
                                <p className='font-header font-medium break-words'>{key.description}</p>
                                <p className='text-xs text-neutral-300'>
                                    {key.lastUsedAt
                                        ? t('last_used', {
                                              lastUsedAt: key.lastUsedAt,
                                              formatParams: {
                                                  lastUsedAt: {
                                                      dateStyle: 'long',
                                                      timeStyle: 'short',
                                                  },
                                              },
                                          })
                                        : t('last_used_never')}
                                </p>
                            </div>
                            <p className='text-sm hidden md:block'>
                                <code className='font-mono py-1 px-2 bg-neutral-900 rounded'>{key.identifier}</code>
                            </p>
                            <Button.Text
                                size={Button.Sizes.Small}
                                shape={Button.Shapes.IconSquare}
                                onClick={() => setDeleteIdentifier(key.identifier)}
                            >
                                <TrashIcon className='w-5 h-5' />
                            </Button.Text>
                        </div>
                    ))}
                </div>
            )}
            <AfterContent />
        </PageContentBlock>
    );
};
