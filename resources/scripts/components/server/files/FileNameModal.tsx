import React from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import { object, string } from 'yup';
import Field from '@/components/elements/Field';
import { ServerContext } from '@/state/server';
import { join } from '@/lib/nova/path';
import { Button } from '@/components/elements/button';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';

type Props = {
    visible: boolean;
    onDismissed: () => void;
    onFileNamed: (name: string) => void;
};

interface Values {
    fileName: string;
}

export default ({ onFileNamed, onDismissed, ...props }: Props) => {
    const { t } = useTranslation(['nova/servers/files', 'nova/core']);
    const directory = ServerContext.useStoreState((state) => state.files.directory);

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        onFileNamed(join(directory, values.fileName));
        setSubmitting(false);
    };

    return (
        <Formik
            onSubmit={submit}
            initialValues={{ fileName: '' }}
            validationSchema={object().shape({
                fileName: string().required().min(1),
            })}
        >
            {({ resetForm, submitForm }) => (
                <Dialog
                    open={props.visible}
                    onClose={() => {
                        resetForm();
                        onDismissed();
                    }}
                    title={t('dialogs.create.title')}
                >
                    <Form>
                        <Field
                            id={'fileName'}
                            name={'fileName'}
                            label={t('dialogs.create.name')}
                            description={t('dialogs.create.desc')}
                            autoFocus
                        />
                    </Form>
                    <Dialog.Footer>
                        <Button.Text
                            onClick={() => {
                                resetForm();
                                onDismissed();
                            }}
                        >
                            {t('nova/core:cancel')}
                        </Button.Text>
                        <Button onClick={() => submitForm()}>{t('dialogs.create.create')}</Button>
                    </Dialog.Footer>
                </Dialog>
            )}
        </Formik>
    );
};
