import { httpErrorToHuman } from '@/api/http';
import uploadAsset from '@/api/novaStudio/uploadAsset';
import { Alert } from '@/components/elements/alert';
import { Button } from '@/components/elements/button';
import { Dialog } from '@/components/elements/dialog';
import Input from '@/components/elements/Input';
import Label from '@/components/elements/Label';
import { PhotoIcon } from 'heroicons-v2/24/solid';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
    open: boolean;
    onClose: () => void;
    onUpload: () => void;
};

const allowedTypes: readonly string[] = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'] as const;

export default (props: Props) => {
    const [name, setName] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [blobUrl, setBlobUrl] = useState<string | null>(null);
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const { t } = useTranslation(['nova/studio/assets', 'nova/core']);

    const handleDrop: React.DragEventHandler<HTMLButtonElement> = (event) => {
        event.preventDefault();
        if (event.dataTransfer.files.length > 0) {
            const file = event.dataTransfer.files[0];
            if (!allowedTypes.includes(file.type)) {
                return;
            }
            setName(file.name);
            setFile(file);
        }
    };

    const cleanupAndClose = () => {
        setName('');
        setFile(null);
        setError('');
        props.onClose();
    };

    useEffect(() => {
        if (blobUrl) {
            URL.revokeObjectURL(blobUrl);
        }
        if (!file) {
            setBlobUrl(null);
            return;
        }
        setBlobUrl(URL.createObjectURL(file));
    }, [file]);

    const handleUpload = () => {
        if (!name || !file) return;
        setUploading(true);
        setError('');

        uploadAsset(name, file)
            .then(props.onUpload)
            .then(cleanupAndClose)
            .catch((error) => setError(httpErrorToHuman(error)))
            .then(() => setUploading(false));
    };

    return (
        <Dialog title={t('upload.title')} {...props}>
            {error && (
                <Alert className='mb-4' type='danger'>
                    {error}
                </Alert>
            )}
            <input
                type='file'
                className='hidden'
                aria-hidden
                ref={inputRef}
                accept={allowedTypes.join(',')}
                onChange={(event) => {
                    if (event.target.files && event.target.files.length > 0) {
                        setFile(event.target.files[0]);
                        setName(event.target.files[0].name);
                    }
                }}
            />
            <button
                className='w-full rounded-xl flex flex-col justify-center items-center p-8 border-2 border-gray-600 border-dashed disabled:opacity-50 transition-opacity duration-100'
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
            >
                {blobUrl ? (
                    <img src={blobUrl} className='max-w-full max-h-48' />
                ) : (
                    <>
                        <PhotoIcon className='size-16 text-gray-500' />
                        <p className='text-gray-500'>{t('upload.dragDrop')}</p>
                        <p className='text-gray-500 text-xs'>{t('upload.click')}</p>
                        <p className='text-gray-500 text-xs mt-2'>
                            {t('upload.supportedFiles', { extList: '.jpg, .png, .webp, .svg' })}
                        </p>
                    </>
                )}
            </button>

            <Label className='mt-4' htmlFor='asset-name'>
                {t('upload.name')}
            </Label>
            <Input maxLength={100} id='asset-name' type='text' value={name} onChange={(e) => setName(e.target.value)} />

            <Dialog.Footer>
                <Button.Text disabled={uploading} onClick={cleanupAndClose}>
                    {t('cancel', { ns: 'nova/core' })}
                </Button.Text>
                <Button onClick={handleUpload} disabled={uploading}>
                    {t('upload.confirm')}
                </Button>
            </Dialog.Footer>
        </Dialog>
    );
};
