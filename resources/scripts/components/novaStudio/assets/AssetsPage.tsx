import React, { useState } from 'react';
import StudioPage from '@/components/novaStudio/StudioPage';
import PageHeader from '@/components/elements/PageHeader';
import { Button } from '@/components/elements/button';
import { PlusIcon } from 'heroicons-v2/24/solid';
import UploadAssetForm from '@/components/novaStudio/assets/UploadAssetForm';
import useAssets, { Asset } from '@/api/swr/useAssets';
import deleteAsset from '@/api/novaStudio/deleteAsset';
import AssetView from '@/components/novaStudio/assets/AssetView';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { useTranslation } from 'react-i18next';

export default () => {
    const [uploadOpen, setUploadOpen] = useState(false);
    const { data: assets, revalidate, isValidating, mutate } = useAssets();
    const { t } = useTranslation('nova/studio/assets');

    const optimisticDelete = async (asset: Asset) => {
        await mutate((assets) => assets.filter((other) => other.id !== asset.id), false);
        // in case of failure, re-fetch the asset list
        await deleteAsset(asset.id).catch(() => revalidate());
    };

    return (
        <StudioPage title={t('title')}>
            <PageHeader
                title={t('title')}
                className='mb-4'
                renderRight={
                    <Button onClick={() => setUploadOpen(true)}>
                        <PlusIcon className='size-6 mr-2' />
                        {t('upload.button')}
                    </Button>
                }
            >
                <p className='mt-1'>{t('subtitle')}</p>
            </PageHeader>

            <SpinnerOverlay size='large' visible={isValidating} />

            <div className='grid xl:grid-cols-2 gap-4'>
                {assets?.map((asset) => (
                    <AssetView key={asset.id} asset={asset} onDelete={() => optimisticDelete(asset)} />
                ))}
            </div>

            <UploadAssetForm
                open={uploadOpen}
                onClose={() => setUploadOpen(false)}
                onUpload={() => {
                    revalidate();
                }}
            />
        </StudioPage>
    );
};
