import React, { useMemo, useState } from 'react';
import UpdatePasswordForm from '@/components/dashboard/forms/UpdatePasswordForm';
import UpdateEmailAddressForm from '@/components/dashboard/forms/UpdateEmailAddressForm';
import ConfigureTwoFactorForm from '@/components/dashboard/forms/ConfigureTwoFactorForm';
import PageContentBlock from '@/components/elements/PageContentBlock';
import { useLocation } from 'react-router-dom';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import { Alert } from '@/components/elements/alert';
import PageHeader from '@/components/elements/PageHeader';
import UpdateAvatarForm from '@/components/dashboard/forms/UpdateAvatarForm';
import { Button } from '@/components/elements/button/index';
import { Dialog } from '@/components/elements/dialog';
import LanguageSection from '@/components/dashboard/LanguageSection';

import BeforeContent from '@/blueprint/components/Account/Overview/BeforeContent';
import AfterContent from '@/blueprint/components/Account/Overview/AfterContent';
import { Trans, useTranslation } from 'react-i18next';

const censorEmail = (email: string): string => {
    const emailUsernameRegex = /^(.*)@/g;
    const emailUsername = emailUsernameRegex.exec(email)?.[1];
    return email.replace(emailUsername ?? '', '*****');
};

export default () => {
    const { t } = useTranslation(['nova/dashboard/account', 'nova/core']);
    const { state } = useLocation<undefined | { twoFactorRedirect?: boolean }>();
    const totpIsEnabled = useStoreState((state: ApplicationStore) => state.user.data!.useTotp);
    const firstName = useStoreState((state: ApplicationStore) => state.user.data!.firstName);
    const lastName = useStoreState((state: ApplicationStore) => state.user.data!.lastName);
    const username = useStoreState((state: ApplicationStore) => state.user.data!.username);
    const email = useStoreState((state: ApplicationStore) => state.user.data!.email);

    const censoredEmail = useMemo(() => censorEmail(email), [email]);

    const [emailFormOpen, setEmailFormOpen] = useState(false);
    const [passwordFormOpen, setPasswordFormOpen] = useState(false);

    return (
        <PageContentBlock title={t('title')} className='max-w-5xl mx-auto'>
            <PageHeader title={t('title')} />

            {state?.twoFactorRedirect && <Alert type={'danger'}>{t('twoFactorRedirect')}</Alert>}

            {!totpIsEnabled && (
                <Alert className='mt-4' type='warning'>
                    <span>
                        <Trans t={t} i18nKey='2faDisabled'>
                            <b>Two-factor authentication is not enabled.</b> Two-factor authentication is important for
                            your account&apos;s safety.
                        </Trans>
                    </span>
                </Alert>
            )}

            <BeforeContent />

            <div className='bg-gray-700 p-6 rounded-lg mt-8'>
                <div className='flex items-center justify-between gap-4'>
                    <UpdateAvatarForm />

                    <div className='flex-1'>
                        <p className='font-header font-bold text-lg'>
                            {firstName} {lastName}
                        </p>
                        <p className='text-sm'>{username}</p>
                    </div>
                </div>

                <p className='font-header font-bold mt-6'>{t('nova/core:email')}</p>
                <p className='text-sm'>{censoredEmail}</p>
            </div>

            <div className='mt-8 flex flex-wrap gap-4'>
                <Button.Text onClick={() => setEmailFormOpen(true)}>{t('action.details')}</Button.Text>
                <Button.Text onClick={() => setPasswordFormOpen(true)}>{t('action.password')}</Button.Text>
                <ConfigureTwoFactorForm />
            </div>

            <LanguageSection />

            <Dialog open={emailFormOpen} onClose={() => setEmailFormOpen(false)} title={t('detailsDialog.title')}>
                <UpdateEmailAddressForm />
            </Dialog>

            <Dialog
                open={passwordFormOpen}
                onClose={() => setPasswordFormOpen(false)}
                title={t('passwordDialog.title')}
            >
                <UpdatePasswordForm />
            </Dialog>

            <AfterContent />
        </PageContentBlock>
    );
};
