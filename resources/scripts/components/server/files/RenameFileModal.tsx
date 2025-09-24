import React from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import Field from '@/components/elements/Field';
import { join } from '@/lib/nova/path';
import renameFiles from '@/api/server/files/renameFiles';
import { ServerContext } from '@/state/server';
import tw from 'twin.macro';
import { Button } from '@/components/elements/button';
import useFileManagerSwr from '@/plugins/useFileManagerSwr';
import useFlash from '@/plugins/useFlash';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { Trans, useTranslation } from 'react-i18next';

interface FormikValues {
    name: string;
}

type OwnProps = {
    files: string[];
    useMoveTerminology?: boolean;
    visible: boolean;
    onDismissed: () => void;
};

const RenameFileModal = ({ files, useMoveTerminology, ...props }: OwnProps) => {
    const { t } = useTranslation(['nova/servers/files', 'nova/core']);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { mutate } = useFileManagerSwr();
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const directory = ServerContext.useStoreState((state) => state.files.directory);
    const setSelectedFiles = ServerContext.useStoreActions((actions) => actions.files.setSelectedFiles);

    const submit = ({ name }: FormikValues, { setSubmitting }: FormikHelpers<FormikValues>) => {
        clearFlashes('files');

        const len = name.split('/').length;
        if (files.length === 1) {
            if (!useMoveTerminology && len === 1) {
                // Rename the file within this directory.
                mutate((data) => data.map((f) => (f.name === files[0] ? { ...f, name } : f)), false);
            } else if (useMoveTerminology || len > 1) {
                // Remove the file from this directory since they moved it elsewhere.
                mutate((data) => data.filter((f) => f.name !== files[0]), false);
            }
        }

        let data;
        if (useMoveTerminology && files.length > 1) {
            data = files.map((f) => ({ from: f, to: join(name, f) }));
        } else {
            data = files.map((f) => ({ from: f, to: name }));
        }

        renameFiles(uuid, directory, data)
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
        <Formik onSubmit={submit} initialValues={{ name: files.length > 1 ? '' : files[0] || '' }}>
            {({ isSubmitting, values, submitForm }) => (
                <Dialog
                    title={t(useMoveTerminology ? 'dialogs.rename.moveTitle' : 'dialogs.rename.title')}
                    open={props.visible}
                    onClose={props.onDismissed}
                    preventExternalClose={isSubmitting}
                >
                    <SpinnerOverlay visible={isSubmitting} />
                    <Form>
                        <Field
                            type={'string'}
                            id={'file_name'}
                            name={'name'}
                            label={t('dialogs.rename.name')}
                            description={useMoveTerminology ? t('dialogs.rename.moveDesc') : undefined}
                            autoFocus
                        />
                        {useMoveTerminology && (
                            <p className='text-xs mt-2 text-gray-400'>
                                <Trans t={t} i18nKey='dialogs.rename.newLocation'>
                                    <strong className='text-gray-200'>New location:</strong>
                                    {{
                                        location: `/home/container/${join(directory, values.name).replace(
                                            /^(\.\.\/|\/)+/,
                                            ''
                                        )}`,
                                    }}
                                </Trans>
                            </p>
                        )}
                    </Form>
                    <Dialog.Footer>
                        <Button.Text onClick={() => props.onDismissed()}>{t('nova/core:cancel')}</Button.Text>
                        <Button onClick={() => submitForm()}>
                            {t(useMoveTerminology ? 'dialogs.rename.move' : 'dialogs.rename.rename')}
                        </Button>
                    </Dialog.Footer>
                </Dialog>
            )}
        </Formik>
    );
};

export default RenameFileModal;
