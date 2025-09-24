import React, { useMemo } from 'react';
import { Actions, State, useStoreActions, useStoreState } from 'easy-peasy';
import { Form, Formik, FormikHelpers } from 'formik';
import Field from '@/components/elements/Field';
import * as Yup from 'yup';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import updateAccountPassword from '@/api/account/updateAccountPassword';
import { httpErrorToHuman } from '@/api/http';
import { ApplicationStore } from '@/state';
import { Button } from '@/components/elements/button/index';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';

interface Values {
    current: string;
    password: string;
    confirmPassword: string;
}

export default () => {
    const { t } = useTranslation(['nova/dashboard/account', 'nova/core']);
    const user = useStoreState((state: State<ApplicationStore>) => state.user.data);
    const { clearFlashes, addFlash } = useStoreActions((actions: Actions<ApplicationStore>) => actions.flashes);

    if (!user) {
        return null;
    }

    const schema = useMemo(
        () =>
            Yup.object().shape({
                current: Yup.string().min(1).required(t('passwordDialog.currentPasswordError')),
                password: Yup.string()
                    .min(8, t('passwordDialog.newPasswordShort'))
                    .required(t('passwordDialog.newPasswordRequired')),
                confirmPassword: Yup.string().test(
                    'password',
                    t('passwordDialog.confirmNewPasswordError'),
                    function (value) {
                        return value === this.parent.password;
                    }
                ),
            }),
        [t]
    );

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes('account:password');
        updateAccountPassword({ ...values })
            .then(() => {
                // @ts-expect-error this is valid
                window.location = '/auth/login';
            })
            .catch((error) =>
                addFlash({
                    key: 'account:password',
                    type: 'error',
                    title: 'Error',
                    message: httpErrorToHuman(error),
                })
            )
            .then(() => setSubmitting(false));
    };

    return (
        <React.Fragment>
            <Formik
                onSubmit={submit}
                validationSchema={schema}
                initialValues={{ current: '', password: '', confirmPassword: '' }}
            >
                {({ isSubmitting, isValid, submitForm }) => (
                    <React.Fragment>
                        <SpinnerOverlay size={'large'} visible={isSubmitting} />
                        <Form>
                            <Field
                                id={'current_password'}
                                autoComplete='current-password'
                                type={'password'}
                                name={'current'}
                                label={t('passwordDialog.currentPassword')}
                            />
                            <div className='mt-4'>
                                <Field
                                    id={'new_password'}
                                    autoComplete='new-password'
                                    type={'password'}
                                    name={'password'}
                                    label={t('passwordDialog.newPassword')}
                                    description={t('passwordDialog.newPasswordFlavorText')}
                                />
                            </div>
                            <div className='mt-4'>
                                <Field
                                    id={'confirm_new_password'}
                                    autoComplete='new-password'
                                    type={'password'}
                                    name={'confirmPassword'}
                                    label={t('passwordDialog.confirmNewPassword')}
                                />
                            </div>
                            <Dialog.Footer>
                                <Button onClick={() => submitForm()} disabled={isSubmitting || !isValid}>
                                    {t('passwordDialog.confirm')}
                                </Button>
                            </Dialog.Footer>
                        </Form>
                    </React.Fragment>
                )}
            </Formik>
        </React.Fragment>
    );
};
