import React, { useState } from 'react';
import useAssets from '@/api/swr/useAssets';
import styles from './styles.module.css';
import { CubeTransparentIcon, QuestionMarkCircleIcon } from 'heroicons-v2/20/solid';
import { CubeTransparentIcon as BigCubeIcon, QuestionMarkCircleIcon as BigQuestionIcon } from 'heroicons-v2/24/solid';
import { Dialog } from '@/components/elements/dialog';
import AssetView, { BaseAssetCard } from '@/components/novaStudio/assets/AssetView';
import Input from '@/components/elements/Input';
import Label from '@/components/elements/Label';
import { useTranslation } from 'react-i18next';

type NonNullValue = {
    value: string;
    onChange: (newValue: string) => void;
    nullable?: false;
};

type NullableValue = {
    value: string | null;
    onChange: (newValue: string | null) => void;
    nullable: true;
};

type PropsValue = NonNullValue | NullableValue;

type Props = PropsValue & {
    disabled?: boolean;
};

export default (props: Props) => {
    const { data: assets } = useAssets();
    const pathToAsset = (path: string | null) => assets?.find((asset) => asset.path === path);
    const valueAsAsset = pathToAsset(props.value);
    const [open, setOpen] = useState(false);
    const [externalOpen, setExternalOpen] = useState(false);
    const { t } = useTranslation('nova/studio/core');

    return (
        <button className={styles.assetInput} disabled={props.disabled} onClick={() => setOpen(true)}>
            {props.value === null ? (
                <>
                    <CubeTransparentIcon className='size-5' />
                    {t('emptyAsset')}
                </>
            ) : valueAsAsset === undefined ? (
                <>
                    <QuestionMarkCircleIcon className='size-5' />
                    {t('externalAsset')}
                </>
            ) : (
                <>
                    <div
                        className='bg-center bg-contain size-5'
                        style={{
                            backgroundImage: `url(${props.value})`,
                        }}
                    ></div>
                    {valueAsAsset.name}
                </>
            )}

            <Dialog open={open} onClose={() => setOpen(false)} title={t('pickAsset')}>
                <div className='grid lg:grid-cols-2 gap-4'>
                    {assets?.map((asset) => (
                        <AssetView
                            key={asset.id}
                            asset={asset}
                            onClick={() => {
                                props.onChange(asset.path);
                                setOpen(false);
                            }}
                        />
                    ))}
                    <BaseAssetCard
                        name={t('externalAsset')}
                        icon={<BigQuestionIcon className='size-12 text-gray-600' />}
                        onClick={() => {
                            setOpen(false);
                            setExternalOpen(true);
                        }}
                    />
                    {props.nullable && (
                        <BaseAssetCard
                            name={t('emptyAsset')}
                            icon={<BigCubeIcon className='size-12 text-gray-600' />}
                            onClick={() => {
                                props.onChange(null);
                                setOpen(false);
                            }}
                        />
                    )}
                </div>
            </Dialog>

            <Dialog open={externalOpen} onClose={() => setExternalOpen(false)} title={t('useExternalAsset')}>
                <Label>{t('externalAssetPath')}</Label>
                <Input type='text' value={props.value || ''} onChange={(e) => props.onChange(e.target.value)} />
            </Dialog>
        </button>
    );
};
