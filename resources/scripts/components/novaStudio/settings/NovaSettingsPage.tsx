import deleteSettings from '@/api/novaStudio/deleteSettings';
import Input from '@/components/elements/Input';
import Switch from '@/components/elements/Switch';
import { Button } from '@/components/elements/button';
import { Dialog } from '@/components/elements/dialog';
import StudioPage from '@/components/novaStudio/StudioPage';
import AssetInput from '@/components/novaStudio/assets/AssetInput';
import VersionSection from '@/components/novaStudio/settings/VersionSection';
import { NovaStudioContext } from '@/state/novaStudio';
import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

export default () => {
    const editedData = NovaStudioContext.useStoreState((state) => state.editedData!);
    const { poweredFooter, footerContent, icon } = editedData;
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);
    const { t } = useTranslation('nova/studio/general');

    const [resetOpen, setResetOpen] = useState(false);

    const exportBackup = () => {
        const data = JSON.stringify(editedData);

        const blob = new Blob([data], { type: 'application/json' });
        const link = document.createElement('a');

        link.download = 'nova-settings.json';
        link.href = URL.createObjectURL(blob);
        link.dataset.downloadurl = ['application/json', link.download, link.href].join(':');

        link.click();
        link.remove();
    };

    const importBackup = async () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';

        input.click();

        // wait for change event
        await new Promise((resolve) => input.addEventListener('change', resolve));

        const file = input.files![0];
        if (file) {
            const text = await file.text();
            const json = JSON.parse(text);
            console.log(json);
            updateEditedData(json);
        }

        input.remove();
    };

    return (
        <StudioPage title={t('title')}>
            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <p className='mt-1'>{t('subtitle')}</p>

            <motion.div layout className='mt-6'>
                <Switch
                    name='poweredFooter'
                    label={t('customFooter')}
                    description={t('customFooterFlavorText')}
                    defaultChecked={poweredFooter}
                    onChange={(e) => {
                        updateEditedData({ poweredFooter: e.currentTarget.checked });
                    }}
                />
            </motion.div>

            {poweredFooter && (
                <motion.div className='mt-2' layout initial={{ y: '-100%', opacity: 0 }} animate={{ opacity: 1, y: 0 }}>
                    <Input
                        name='footerContent'
                        type='text'
                        defaultValue={footerContent}
                        onChange={(e) => {
                            updateEditedData({ footerContent: e.currentTarget.value });
                        }}
                    />
                </motion.div>
            )}

            <motion.div layout className='mt-6'>
                <p className='text-sm mb-1'>{t('iconImage')}</p>
                <AssetInput value={icon} onChange={(icon) => updateEditedData({ icon })} />
                <p className='text-xs mt-1'>{t('iconImageFlavorText')}</p>
            </motion.div>

            <motion.div layout className='mt-12' id='version'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('updates.title')}</h2>
                <VersionSection />
            </motion.div>

            <motion.div layout className='mt-12'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('factoryReset.title')}</h2>
                <p className='mb-4'>
                    <Trans t={t} i18nKey='factoryReset.flavorText'>
                        By resetting Nova to factory defaults, you will delete all of the customization done to the
                        theme and restore it to how it looks like on a brand new installation.
                        <b>You usually shouldn&apos;t need to do this.</b>
                    </Trans>
                </p>
                <Button.Danger onClick={() => setResetOpen(true)}>{t('factoryReset.button')}</Button.Danger>

                <Dialog.Confirm
                    title={t('factoryReset.title')}
                    confirm={t('factoryReset.reset')}
                    open={resetOpen}
                    onClose={() => setResetOpen(false)}
                    onConfirmed={() => {
                        deleteSettings()
                            .then(() => {
                                location.reload();
                            })
                            .catch(console.error)
                            .then(() => setResetOpen(false));
                    }}
                >
                    <Trans t={t} i18nKey='factoryReset.dangerFlavorText'>
                        Are you sure you want to reset Nova to factory defaults?
                        <b>You will lose all of your changes.</b>
                    </Trans>
                </Dialog.Confirm>
            </motion.div>

            <motion.div layout className='mt-12'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('backup')}</h2>
                <p className='mb-4'>{t('backupFlavorText')}</p>
                <div className='grid grid-cols-2 gap-4'>
                    <Button onClick={() => importBackup()}>{t('import')}</Button>
                    <Button.Text onClick={() => exportBackup()}>{t('export')}</Button.Text>
                </div>
            </motion.div>
        </StudioPage>
    );
};
