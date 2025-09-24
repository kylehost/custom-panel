import React, { useState } from 'react';
import StudioPage from '@/components/novaStudio/StudioPage';
import { NovaStudioContext } from '@/state/novaStudio';
import useSWR from 'swr';
import getEggs from '@/api/novaStudio/getEggs';
import { Button } from '@/components/elements/button';
import { PlusIcon } from 'heroicons-v2/20/solid';
import Spinner from '@/components/elements/Spinner';
import { Dialog } from '@/components/elements/dialog';
import Label from '@/components/elements/Label';
import { TrashIcon } from 'heroicons-v2/24/solid';
import ImageSVG from '@/components/novaStudio/backgrounds/ImageSVG';
import classNames from 'classnames';
import AssetInput from '@/components/novaStudio/assets/AssetInput';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './styles.module.css';
import Switch from '@/components/elements/Switch';

// hell
const removeKey = (k: any, { [k]: _, ...o }) => o;

export default () => {
    const { t } = useTranslation('nova/studio/backgrounds');
    const [addEgg, setAddEgg] = useState(false);
    const backgroundStyle = NovaStudioContext.useStoreState((state) => state.editedData!.backgroundStyle);
    const backgrounds = NovaStudioContext.useStoreState((state) => state.editedData!.backgrounds);
    const blurStrength = NovaStudioContext.useStoreState((state) => state.editedData!.blurStrength);
    const servers = NovaStudioContext.useStoreState((state) => state.editedData!.servers);
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);
    const addedEggs = Object.keys(backgrounds).filter((k) => k !== 'global');

    const { data: eggs, isValidating } = useSWR(['novaStudio:eggs'], getEggs, { revalidateOnFocus: false });

    const eggsToAdd = eggs?.filter((egg) => !addedEggs.includes(egg.internalId.toString())) ?? [];

    return (
        <StudioPage title={t('title')}>
            <Dialog open={addEgg} onClose={() => setAddEgg(false)} title={t('perEggBgAdd')}>
                <div className='flex flex-wrap gap-4'>
                    {eggsToAdd.map((egg) => (
                        <Button.Text
                            key={egg.uuid}
                            onClick={() => {
                                updateEditedData({ backgrounds: { ...backgrounds, [egg.internalId]: '' } });
                                setAddEgg(false);
                            }}
                        >
                            <span className='text-xs text-gray-300 mr-2'>{egg.internalId}</span> {egg.name}
                        </Button.Text>
                    ))}
                </div>
            </Dialog>

            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <p className='mt-1'>{t('subtitle')}</p>

            <h2 className='text-xl font-bold text-gray-50 mt-6 mb-2'>{t('styles.title')}</h2>
            <div className='grid grid-cols-2 gap-4'>
                <div className='flex flex-col'>
                    <button
                        className={classNames(
                            'size-full flex items-center justify-center rounded-lg overflow-clip transition-colors duration-300',
                            backgroundStyle === 'simple' ? 'bg-blue-500 text-blue-50' : 'bg-gray-700 text-gray-50'
                        )}
                        onClick={() => updateEditedData({ backgroundStyle: 'simple' })}
                    >
                        <ImageSVG
                            className={classNames(
                                'transition-opacity duration-300',
                                backgroundStyle === 'simple' ? 'opacity-30' : 'opacity-50'
                            )}
                            style={{ maxWidth: '70%', maxHeight: '70%' }}
                        />
                    </button>
                    <p className={classNames('mt-1', backgroundStyle === 'simple' && 'font-bold')}>
                        {t('styles.simple')}
                    </p>
                </div>

                <div className='flex flex-col'>
                    <button
                        className={classNames(
                            'size-full relative rounded-lg overflow-visible transition-colors duration-300',
                            backgroundStyle === 'fade' ? 'bg-blue-500 text-blue-50' : 'bg-gray-700 text-gray-50'
                        )}
                        onClick={() => updateEditedData({ backgroundStyle: 'fade' })}
                    >
                        <div
                            className='top-0 left-0 size-full absolute flex justify-center items-center'
                            style={{
                                maskImage: 'radial-gradient(farthest-side at top center, black 0%, transparent 100%)',
                            }}
                        >
                            <ImageSVG
                                className={classNames(
                                    'transition-opacity duration-300',
                                    backgroundStyle === 'simple' ? 'opacity-30' : 'opacity-50'
                                )}
                                style={{ maxWidth: '70%', maxHeight: '70%' }}
                            />
                        </div>
                        <div
                            className='top-0 left-0 size-full absolute backdrop-blur-lg rounded-lg'
                            style={{
                                maskImage: 'radial-gradient(farthest-side at top center, transparent 0%, black 100%)',
                            }}
                        ></div>
                    </button>
                    <p className={classNames('mt-1', backgroundStyle === 'fade' && 'font-bold')}>
                        {t('styles.blurryFade')}
                    </p>
                </div>
            </div>

            {backgroundStyle === 'fade' && (
                <motion.div initial={{ y: '-100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} layout className='mt-6'>
                    <p>{t('blurry_fade_strength')}</p>
                    <input
                        type='range'
                        min={5}
                        max={100}
                        step={5}
                        value={blurStrength}
                        onChange={(e) => updateEditedData({ blurStrength: parseInt(e.currentTarget.value) })}
                        className={styles.slider}
                    />
                </motion.div>
            )}

            <motion.div layout>
                <h2 className='text-xl font-bold text-gray-50 mt-6'>{t('globalBg')}</h2>
                <p className='mt-1 mb-2'>{t('globalBgFlavorText')}</p>
                <AssetInput
                    nullable
                    value={backgrounds.global ?? null}
                    onChange={(global) =>
                        updateEditedData({ backgrounds: { ...backgrounds, global: global || undefined } })
                    }
                />
            </motion.div>

            <motion.div layout className='flex w-full justify-between gap-4 mt-6'>
                <h2 className='text-xl font-bold text-gray-50 flex-1'>{t('perEggBg')}</h2>

                <Button.Text
                    aria-label={t('perEggBgAdd')}
                    onClick={() => setAddEgg(true)}
                    size={Button.Sizes.Small}
                    shape={Button.Shapes.IconSquare}
                >
                    <PlusIcon className='size-5' />
                </Button.Text>
            </motion.div>
            {!addedEggs.length && (
                <motion.p layout className='mt-1'>
                    {t('perEggBgNone')}
                </motion.p>
            )}
            {isValidating && <Spinner centered />}
            {eggs && !!addedEggs.length && (
                <>
                    {addedEggs
                        .map((k) => eggs.find((egg) => egg.internalId.toString() === k))
                        .map((egg) =>
                            !egg ? null : (
                                <motion.div layout key={egg.uuid} className='mb-4'>
                                    <Label>{egg.name}</Label>
                                    <div className='grid grid-cols-[1fr_auto] gap-3 items-center'>
                                        <AssetInput
                                            nullable
                                            value={backgrounds[egg.internalId] || null}
                                            onChange={(bg) =>
                                                updateEditedData({
                                                    backgrounds: {
                                                        ...backgrounds,
                                                        [egg.internalId]: bg || undefined,
                                                    },
                                                })
                                            }
                                        />
                                        <Button.Danger
                                            variant={Button.Variants.Secondary}
                                            shape={Button.Shapes.IconSquare}
                                            size={Button.Sizes.Small}
                                            onClick={() =>
                                                updateEditedData({
                                                    backgrounds: removeKey(egg.internalId, backgrounds),
                                                })
                                            }
                                        >
                                            <TrashIcon className='size-5' />
                                        </Button.Danger>
                                    </div>
                                </motion.div>
                            )
                        )}
                </>
            )}

            <motion.div layout className='mt-4'>
                <Switch
                    name='showBackgroundOnDashboardCard'
                    label={t('show_background_in_server_card')}
                    description={t('show_background_in_server_card_flavor_text')}
                    defaultChecked={servers.showBackgroundOnDashboardCard}
                    onChange={(e) =>
                        updateEditedData({
                            servers: { ...servers, showBackgroundOnDashboardCard: e.currentTarget.checked },
                        })
                    }
                />
            </motion.div>
        </StudioPage>
    );
};
