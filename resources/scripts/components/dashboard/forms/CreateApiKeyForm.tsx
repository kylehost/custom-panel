import React, { useState } from 'react';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { object, string } from 'yup';
import FormikFieldWrapper from '@/components/elements/FormikFieldWrapper';
import createApiKey from '@/api/account/createApiKey';
import { Actions, useStoreActions } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import { httpErrorToHuman } from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { ApiKey } from '@/api/account/getApiKeys';
import tw from 'twin.macro';
import { Button } from '@/components/elements/button/index';
import Input, { Textarea } from '@/components/elements/Input';
import styled from 'styled-components/macro';
import ApiKeyModal from '@/components/dashboard/ApiKeyModal';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';

interface Values {
    description: string;
    allowedIps: string;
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
    const { t } = useTranslation(['nova/dashboard/api-keys', 'nova/core']);
    return (
        <Formik
            onSubmit={submit}
            initialValues={{ description: '', allowedIps: '' }}
            validationSchema={object().shape({
                allowedIps: string(),
                description: string().required().min(4),
            })}
        >
            {({ isSubmitting, submitForm }) => (
                <Dialog title={t('create_key.title')} open={open} onClose={onClose}>
                    <Form>
                        <SpinnerOverlay visible={isSubmitting} />
                        <FormikFieldWrapper
                            label={t('create_key.desc')}
                            name={'description'}
                            description={t('create_key.desc_flavor_text')}
                            css={tw`mb-2`}
                        >
                            <Field name={'description'} as={Input} />
                        </FormikFieldWrapper>
                        <FormikFieldWrapper
                            label={t('create_key.allowed_ips')}
                            name={'allowedIps'}
                            description={t('create_key.allowed_ips_flavor_text')}
                        >
                            <Field name={'allowedIps'} as={CustomTextarea} />
                        </FormikFieldWrapper>
                    </Form>
                    <Dialog.Footer>
                        <Button.Text onClick={onClose}>{t('nova/core:cancel')}</Button.Text>
                        <Button onClick={() => submitForm()}>{t('create_key.create')}</Button>
                    </Dialog.Footer>
                </Dialog>
            )}
        </Formik>
    );
};

export default ({ onKeyCreated }: { onKeyCreated: (key: ApiKey) => void }) => {
    const { t } = useTranslation('nova/dashboard/api-keys');
    const [apiKey, setApiKey] = useState('');
    const [open, setOpen] = useState(false);
    const { addError, clearFlashes } = useStoreActions((actions: Actions<ApplicationStore>) => actions.flashes);

    const submit = (values: Values, { setSubmitting, resetForm }: FormikHelpers<Values>) => {
        clearFlashes('account');
        createApiKey(values.description, values.allowedIps)
            .then(({ secretToken, ...key }) => {
                resetForm();
                setSubmitting(false);
                setApiKey(`${key.identifier}${secretToken}`);
                setOpen(false);
                onKeyCreated(key);
            })
            .catch((error) => {
                console.error(error);

                addError({ key: 'account', message: httpErrorToHuman(error) });
                setSubmitting(false);
            });
    };

    return (
        <>
            <ApiKeyModal open={apiKey.length > 0} onClose={() => setApiKey('')} apiKey={apiKey} />
            <CreateKeyModal open={open} onClose={() => setOpen(false)} submit={submit} />
            <Button onClick={() => setOpen(true)}>{t('create_key.title')}</Button>
        </>
    );
};
