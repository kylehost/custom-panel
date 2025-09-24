import React, { useEffect, useRef, useState } from 'react';
import getFileContents from '@/api/server/files/getFileContents';
import { httpErrorToHuman } from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import saveFileContents from '@/api/server/files/saveFileContents';
import FileManagerBreadcrumbs from '@/components/server/files/FileManagerBreadcrumbs';
import { useHistory, useLocation, useParams } from 'react-router';
import FileNameModal from '@/components/server/files/FileNameModal';
import Can from '@/components/elements/Can';
import FlashMessageRender from '@/components/FlashMessageRender';
import PageContentBlock from '@/components/elements/PageContentBlock';
import { ServerError } from '@/components/elements/ScreenBlock';
import { Button } from '@/components/elements/button';
import Select from '@/components/elements/Select';
import modes from '@/modes';
import useFlash from '@/plugins/useFlash';
import { ServerContext } from '@/state/server';
import ErrorBoundary from '@/components/elements/ErrorBoundary';
import { encodePathSegments, hashToPath } from '@/helpers';
import { dirname } from '@/lib/nova/path';
import { Editor, Monaco } from '@monaco-editor/react';
import { editor, KeyCode, KeyMod, languages } from 'monaco-editor';
import PageHeader from '@/components/elements/PageHeader';
import { useStoreState } from 'easy-peasy';

import BeforeEdit from '@/blueprint/components/Server/Files/Edit/BeforeEdit';
import AfterEdit from '@/blueprint/components/Server/Files/Edit/AfterEdit';
import { Trans, useTranslation } from 'react-i18next';
import Code from '@/components/elements/Code';

export default () => {
    const { t } = useTranslation('nova/servers/files');
    const editorRef = useRef<editor.IStandaloneCodeEditor>();
    const monacoRef = useRef<Monaco>();
    const [error, setError] = useState('');
    const { action } = useParams<{ action: 'new' | string }>();
    const [loading, setLoading] = useState(action === 'edit');
    const [content, setContent] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [mode, setMode] = useState('text/plain');
    const colors = useStoreState((state) => state.themeData.data!.colors);

    const history = useHistory();
    const { hash } = useLocation();

    const id = ServerContext.useStoreState((state) => state.server.data!.id);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const setDirectory = ServerContext.useStoreActions((actions) => actions.files.setDirectory);
    const { addError, clearFlashes } = useFlash();

    useEffect(() => {
        if (action === 'new') return;

        setError('');
        setLoading(true);
        const path = hashToPath(hash);
        setDirectory(dirname(path));
        getFileContents(uuid, path)
            .then(setContent)
            .catch((error) => {
                console.error(error);
                setError(httpErrorToHuman(error));
            })
            .then(() => setLoading(false));
    }, [action, uuid, hash]);

    useEffect(() => {
        if (!monacoRef.current || !editorRef.current || !mode) return;
        monacoRef.current.editor.setModelLanguage(editorRef.current.getModel()!, mode);
    }, [monacoRef, editorRef, mode]);

    useEffect(() => {
        if (!editorRef.current) return;
        editorRef.current.setValue(content);
    }, [editorRef, content]);

    const save = (name?: string) => {
        if (!editorRef.current) {
            return;
        }

        setLoading(true);
        clearFlashes('files:view');
        saveFileContents(uuid, name || hashToPath(hash), editorRef.current.getValue())
            .then(() => {
                if (name) {
                    history.push(`/server/${id}/files/edit#/${encodePathSegments(name)}`);
                    return;
                }

                return Promise.resolve();
            })
            .catch((error) => {
                console.error(error);
                addError({ message: httpErrorToHuman(error), key: 'files:view' });
            })
            .then(() => setLoading(false));
    };

    if (error) {
        return <ServerError message={error} onBack={() => history.goBack()} />;
    }

    return (
        <PageContentBlock>
            <FlashMessageRender byKey={'files:view'} className='mb-4' />
            <ErrorBoundary>
                <PageHeader
                    title={t('editor.title')}
                    className='mb-4'
                    renderRight={
                        <div className='flex items-start justify-end gap-4'>
                            <Select
                                className='max-w-[10rem]'
                                value={mode}
                                onChange={(e) => setMode(e.currentTarget.value)}
                            >
                                {modes.map((mode) => (
                                    <option key={`${mode.name}_${mode.mime}`} value={mode.mime}>
                                        {mode.name}
                                    </option>
                                ))}
                            </Select>
                            {action === 'edit' ? (
                                <Can action={'file.update'}>
                                    <Button className='flex-none' onClick={() => save()}>
                                        {t('editor.save')}
                                    </Button>
                                </Can>
                            ) : (
                                <Can action={'file.create'}>
                                    <Button className='flex-none' onClick={() => setModalVisible(true)}>
                                        {t('editor.create')}
                                    </Button>
                                </Can>
                            )}
                        </div>
                    }
                >
                    <FileManagerBreadcrumbs withinFileEditor isNewFile={action !== 'edit'} />
                </PageHeader>
            </ErrorBoundary>
            <BeforeEdit />
            {hash.replace(/^#/, '').endsWith('.pteroignore') && (
                <p className='text-neutral-300 text-sm mb-4'>
                    <Trans t={t} i18nKey='editor.pteroignore'>
                        You&apos;re editing a <Code dark>.pteroignore</Code> file. Any files or directories listed in
                        here will be excluded from backups. Wildcards are supported by using an asterisk (
                        <Code dark>*</Code>
                        ). You can negate a prior rule by prepending an exclamation point (<Code dark>!</Code>).
                    </Trans>
                </p>
            )}
            <FileNameModal
                visible={modalVisible}
                onDismissed={() => setModalVisible(false)}
                onFileNamed={(name) => {
                    setModalVisible(false);
                    save(name);
                }}
            />
            <div className='relative p-4 rounded-lg bg-gray-900'>
                <SpinnerOverlay visible={loading} />
                <Editor
                    defaultValue={content}
                    path={hashToPath(hash)}
                    height='75vh'
                    theme='nova'
                    beforeMount={(monaco) => {
                        monaco.editor.defineTheme('nova', {
                            base: 'vs-dark',
                            inherit: true,
                            rules: [],
                            colors: {
                                'editor.background': colors.gray[900],
                                'widget.background': colors.gray[800],
                                'editorWidget.background': colors.gray[800],
                                'input.background': colors.gray[700],
                                'menu.background': colors.gray[700],
                                'list.hoverBackground': colors.gray[700],

                                'list.activeSelectionBackground': colors.blue[600],
                                'list.activeSelectionForeground': colors.blue[50],

                                foreground: colors.gray[300],
                                'commandCenter.activeForeground': colors.gray[100],
                            },
                        });
                    }}
                    onMount={(editor, monaco) => {
                        editorRef.current = editor;
                        monacoRef.current = monaco;
                        const newMode = editor.getModel()?.getLanguageId();
                        const mimes = languages.getLanguages().find((lang) => lang.id === newMode)?.mimetypes;
                        if (!mimes) return;
                        const mode = modes.find((mode) => mimes.includes(mode.mime));
                        if (!mode) return;
                        setMode(mode.mime);

                        editor.addAction({
                            id: 'save-shortcut',
                            label: 'Save file',
                            keybindings: [KeyMod.CtrlCmd | KeyCode.KeyS],
                            run: () => {
                                if (action !== 'edit') {
                                    setModalVisible(true);
                                } else {
                                    save();
                                }
                            },
                        });
                    }}
                />
            </div>
            <AfterEdit />
        </PageContentBlock>
    );
};
