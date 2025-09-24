import React from 'react';
import { Dialog } from '@/components/elements/dialog';
import { Button } from '@/components/elements/button';
import { Form, Formik, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import Field from '@/components/elements/Field';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';
import createServerFolder from '@/api/account/createServerFolder';
import useFlash from '@/plugins/useFlash';

interface Values {
    name: string;
    color: string;
}

interface Props {
    open: boolean;
    onClose: () => void;
    onFolderCreated: (folder: any) => void;
}

export default function CreateFolderDialog({ open, onClose, onFolderCreated }: Props) {
    const { t } = useTranslation('nova/dashboard/servers');
    const { clearFlashes, addFlash } = useFlash();

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes('create-folder');

        createServerFolder({
            name: values.name.trim(),
            color: values.color || undefined,
        })
            .then((response) => {
                addFlash({
                    key: 'create-folder',
                    type: 'success',
                    message: t('serverFolders.created_successfully'),
                });
                onFolderCreated(response.data);
                onClose();
            })
            .catch(() => {
                addFlash({
                    key: 'create-folder',
                    type: 'error',
                    message: t('serverFolders.create_error'),
                });
            })
            .finally(() => setSubmitting(false));
    };

    const schema = Yup.object().shape({
        name: Yup.string().required(t('serverFolders.name_required')).min(1, t('serverFolders.name_min')),
        color: Yup.string()
            .matches(/^#[0-9A-F]{6}$/i, t('serverFolders.color_invalid'))
            .optional(),
    });

    return (
        <Dialog open={open} onClose={onClose} title={t('serverFolders.create_title')}>
            <Formik onSubmit={submit} initialValues={{ name: '', color: '#3B82F6' }} validationSchema={schema}>
                {({ isSubmitting, submitForm }) => (
                    <>
                        <SpinnerOverlay visible={isSubmitting} />
                        <Form className='space-y-4'>
                            <Field
                                id='folder-name'
                                name='name'
                                type='text'
                                label={t('serverFolders.name')}
                                placeholder={t('serverFolders.name_placeholder')}
                                autoComplete='off'
                            />

                            <Field id='folder-color' name='color' type='color' label={t('serverFolders.color')} />
                        </Form>
                        <Dialog.Footer>
                            <Button.Text onClick={onClose} disabled={isSubmitting}>
                                {t('nova/core:cancel')}
                            </Button.Text>
                            <Button onClick={() => submitForm()} disabled={isSubmitting}>
                                {t('serverFolders.create')}
                            </Button>
                        </Dialog.Footer>
                    </>
                )}
            </Formik>
        </Dialog>
    );
}
