import React, { useState } from 'react';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { object, string } from 'yup';
import FormikFieldWrapper from '@/components/elements/FormikFieldWrapper';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import tw from 'twin.macro';
import { Button } from '@/components/elements/button';
import Input, { Textarea } from '@/components/elements/Input';
import styled from 'styled-components/macro';
import { useFlashKey } from '@/plugins/useFlash';
import { createSSHKey, useSSHKeys } from '@/api/account/ssh-keys';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';

interface Values {
    name: string;
    publicKey: string;
}

const CustomTextarea = styled(Textarea)`
    ${tw`h-32`}
`;

type CreateKeyModalProps = {
    submit: (values: Values, helpers: FormikHelpers<Values>) => void;
    open: boolean;
    onClose: () => void;
};

const CreateKeyModal = ({ submit, open, onClose }: CreateKeyModalProps) => {
    const { t } = useTranslation(['nova/dashboard/ssh-keys', 'nova/core']);
    return (
        <Formik
            onSubmit={submit}
            initialValues={{ name: '', publicKey: '' }}
            validationSchema={object().shape({
                name: string().required(),
                publicKey: string().required(),
            })}
        >
            {({ isSubmitting, submitForm }) => (
                <Dialog title={t('createKey.title')} open={open} onClose={onClose}>
                    <Form>
                        <SpinnerOverlay visible={isSubmitting} />
                        <FormikFieldWrapper label={t('createKey.name')} name={'name'} css={tw`mb-2`}>
                            <Field name={'name'} as={Input} />
                        </FormikFieldWrapper>
                        <FormikFieldWrapper
                            label={t('createKey.key')}
                            name={'publicKey'}
                            description={t('createKey.keyDesc')}
                        >
                            <Field name={'publicKey'} as={CustomTextarea} />
                        </FormikFieldWrapper>
                    </Form>
                    <Dialog.Footer>
                        <Button.Text onClick={onClose}>{t('nova/core:cancel')}</Button.Text>
                        <Button onClick={() => submitForm()}>{t('createKey.create')}</Button>
                    </Dialog.Footer>
                </Dialog>
            )}
        </Formik>
    );
};

export default () => {
    const { t } = useTranslation('nova/dashboard/ssh-keys');
    const { clearAndAddHttpError } = useFlashKey('account');
    const { mutate } = useSSHKeys();
    const [open, setOpen] = useState(false);

    const submit = (values: Values, { setSubmitting, resetForm }: FormikHelpers<Values>) => {
        clearAndAddHttpError();

        createSSHKey(values.name, values.publicKey)
            .then((key) => {
                resetForm();
                mutate((data) => (data || []).concat(key));
            })
            .catch((error) => clearAndAddHttpError(error))
            .then(() => setSubmitting(false));
    };

    return (
        <>
            <CreateKeyModal open={open} onClose={() => setOpen(false)} submit={submit} />
            <Button onClick={() => setOpen(true)}>{t('createKey.title')}</Button>
        </>
    );
};
