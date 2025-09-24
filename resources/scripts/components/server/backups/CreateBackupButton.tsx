import React, { useEffect, useState } from 'react';
import { Field as FormikField, Form, Formik, FormikHelpers, useFormikContext } from 'formik';
import { boolean, object, string } from 'yup';
import Field from '@/components/elements/Field';
import FormikFieldWrapper from '@/components/elements/FormikFieldWrapper';
import useFlash from '@/plugins/useFlash';
import createServerBackup from '@/api/server/backups/createServerBackup';
import FlashMessageRender from '@/components/FlashMessageRender';
import { Button } from '@/components/elements/button';
import { Textarea } from '@/components/elements/Input';
import getServerBackups from '@/api/swr/getServerBackups';
import { ServerContext } from '@/state/server';
import FormikSwitch from '@/components/elements/FormikSwitch';
import Can from '@/components/elements/Can';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';

interface Values {
    name: string;
    ignored: string;
    isLocked: boolean;
}

type ModalProps = {
    open: boolean;
    onClose: () => void;
};

const ModalContent = ({ ...props }: ModalProps) => {
    const { t } = useTranslation(['nova/servers/backups', 'nova/core']);
    const { isSubmitting, submitForm } = useFormikContext<Values>();

    return (
        <Form>
            <Dialog open={props.open} onClose={props.onClose} title={t('create.title')}>
                <SpinnerOverlay visible={isSubmitting} />
                <FlashMessageRender byKey={'backups:create'} className='mb-4' />
                <div>
                    <Field name={'name'} label={t('create.nameField')} description={t('create.nameDesc')} />
                </div>
                <div className='mt-4'>
                    <FormikFieldWrapper
                        name={'ignored'}
                        label={t('create.ignoredField')}
                        description={t('create.ignoredDesc')}
                    >
                        <FormikField as={Textarea} name={'ignored'} rows={6} />
                    </FormikFieldWrapper>
                </div>
                <Can action={'backup.delete'}>
                    <div className='mt-4'>
                        <FormikSwitch
                            name={'isLocked'}
                            label={t('create.lockedField')}
                            description={t('create.lockedDesc')}
                        />
                    </div>
                </Can>
                <Dialog.Footer>
                    <Button.Text type='button' onClick={props.onClose}>
                        {t('nova/core:cancel')}
                    </Button.Text>
                    <Button onClick={() => submitForm()} disabled={isSubmitting}>
                        {t('create.confirm')}
                    </Button>
                </Dialog.Footer>
            </Dialog>
        </Form>
    );
};

export default () => {
    const { t } = useTranslation('nova/servers/backups');
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const [visible, setVisible] = useState(false);
    const { mutate } = getServerBackups();

    useEffect(() => {
        clearFlashes('backups:create');
    }, [visible]);

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes('backups:create');
        createServerBackup(uuid, values)
            .then((backup) => {
                mutate(
                    (data) => ({ ...data, items: data.items.concat(backup), backupCount: data.backupCount + 1 }),
                    false
                );
                setVisible(false);
            })
            .catch((error) => {
                clearAndAddHttpError({ key: 'backups:create', error });
                setSubmitting(false);
            });
    };

    return (
        <>
            <Formik
                onSubmit={submit}
                initialValues={{ name: '', ignored: '', isLocked: false }}
                validationSchema={object().shape({
                    name: string().max(191),
                    ignored: string(),
                    isLocked: boolean(),
                })}
            >
                <ModalContent open={visible} onClose={() => setVisible(false)} />
            </Formik>
            <Button onClick={() => setVisible(true)}>{t('create.btn')}</Button>
        </>
    );
};
