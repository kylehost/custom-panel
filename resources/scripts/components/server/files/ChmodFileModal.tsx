import { fileBitsToString } from '@/helpers';
import useFileManagerSwr from '@/plugins/useFileManagerSwr';
import React from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import Field from '@/components/elements/Field';
import chmodFiles from '@/api/server/files/chmodFiles';
import { ServerContext } from '@/state/server';
import { Button } from '@/components/elements/button';
import useFlash from '@/plugins/useFlash';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';

interface FormikValues {
    mode: string;
}

interface File {
    file: string;
    mode: string;
}

type OwnProps = {
    files: File[];
    visible: boolean;
    onDismissed: () => void;
};

const ChmodFileModal = ({ files, ...props }: OwnProps) => {
    const { t } = useTranslation(['nova/servers/files', 'nova/core']);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { mutate } = useFileManagerSwr();
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const directory = ServerContext.useStoreState((state) => state.files.directory);
    const setSelectedFiles = ServerContext.useStoreActions((actions) => actions.files.setSelectedFiles);

    const submit = ({ mode }: FormikValues, { setSubmitting }: FormikHelpers<FormikValues>) => {
        clearFlashes('files');

        mutate(
            (data) =>
                data.map((f) =>
                    f.name === files[0].file ? { ...f, mode: fileBitsToString(mode, !f.isFile), modeBits: mode } : f
                ),
            false
        );

        const data = files.map((f) => ({ file: f.file, mode: mode }));

        chmodFiles(uuid, directory, data)
            .then((): Promise<any> => (files.length > 0 ? mutate() : Promise.resolve()))
            .then(() => setSelectedFiles([]))
            .catch((error) => {
                mutate();
                setSubmitting(false);
                clearAndAddHttpError({ key: 'files', error });
            })
            .then(() => props.onDismissed());
    };

    return (
        <Formik onSubmit={submit} initialValues={{ mode: files.length > 1 ? '' : files[0].mode || '' }}>
            {({ isSubmitting, submitForm }) => (
                <Dialog
                    title={t('dialogs.chmod.title')}
                    open={props.visible}
                    onClose={props.onDismissed}
                    preventExternalClose={isSubmitting}
                >
                    <SpinnerOverlay visible={isSubmitting} />
                    <Form>
                        <Field
                            type={'string'}
                            id={'file_mode'}
                            name={'mode'}
                            label={t('dialogs.chmod.mode')}
                            autoFocus
                        />
                    </Form>
                    <Dialog.Footer>
                        <Button.Text onClick={props.onDismissed}>{t('nova/core:cancel')}</Button.Text>
                        <Button onClick={() => submitForm()}>{t('dialogs.chmod.update')}</Button>
                    </Dialog.Footer>
                </Dialog>
            )}
        </Formik>
    );
};

export default ChmodFileModal;
