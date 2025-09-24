import React, { useState } from 'react';
import { RouteComponentProps } from 'react-router';
import { Link } from 'react-router-dom';
import performPasswordReset from '@/api/auth/performPasswordReset';
import { httpErrorToHuman } from '@/api/http';
import LoginFormContainer from '@/components/auth/LoginFormContainer';
import { Actions, useStoreActions } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import { Formik, FormikHelpers } from 'formik';
import { object, ref, string } from 'yup';
import Field from '@/components/elements/Field';
import Input from '@/components/elements/Input';
import { Button } from '@/components/elements/button';
import Label from '@/components/elements/Label';
import { useTranslation } from 'react-i18next';

interface Values {
    password: string;
    passwordConfirmation: string;
}

export default ({ match, location }: RouteComponentProps<{ token: string }>) => {
    const { t } = useTranslation('nova/auth/reset-password');
    const [email, setEmail] = useState('');

    const { clearFlashes, addFlash } = useStoreActions((actions: Actions<ApplicationStore>) => actions.flashes);

    const parsed = new URLSearchParams(location.search);
    if (email.length === 0 && parsed.get('email')) {
        setEmail(parsed.get('email') || '');
    }

    const submit = ({ password, passwordConfirmation }: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes();
        performPasswordReset(email, { token: match.params.token, password, passwordConfirmation })
            .then(() => {
                // @ts-expect-error this is valid
                window.location = '/';
            })
            .catch((error) => {
                console.error(error);

                setSubmitting(false);
                addFlash({ type: 'error', title: 'Error', message: httpErrorToHuman(error) });
            });
    };

    return (
        <Formik
            onSubmit={submit}
            initialValues={{
                password: '',
                passwordConfirmation: '',
            }}
            validationSchema={object().shape({
                password: string().required(t('errors.passwordReq')).min(8, t('errors.passwordMin')),
                passwordConfirmation: string()
                    .required(t('errors.passwordConfirm'))
                    // @ts-expect-error this is valid
                    .oneOf([ref('password'), null], t('errors.passwordConfirm')),
            })}
        >
            {({ isSubmitting, submitForm }) => (
                <LoginFormContainer title={t('title')}>
                    <div>
                        <Label>{t('email')}</Label>
                        <Input value={email} disabled />
                    </div>
                    <Field
                        label={t('newPassword')}
                        name={'password'}
                        type={'password'}
                        description={'Passwords must be at least 8 characters in length.'}
                    />
                    <Field label={t('passwordConfirm')} name={'passwordConfirmation'} type={'password'} />
                    <div className='mt-2 flex flex-col gap-4 items-center'>
                        <Button onClick={() => submitForm()} disabled={isSubmitting}>
                            {t('resetPassword')}
                        </Button>
                        <Link to={'/auth/login'}>
                            <Button.Text variant={Button.Variants.Secondary}>{t('back')}</Button.Text>
                        </Link>
                    </div>
                </LoginFormContainer>
            )}
        </Formik>
    );
};
