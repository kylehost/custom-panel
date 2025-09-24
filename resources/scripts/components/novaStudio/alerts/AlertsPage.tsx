import React from 'react';
import StudioPage from '@/components/novaStudio/StudioPage';
import { NovaStudioContext } from '@/state/novaStudio';
import Select from '@/components/elements/Select';
import { AlertType } from '@/state/themeData';
import Input from '@/components/elements/Input';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default () => {
    const alertData = NovaStudioContext.useStoreState((state) => state.editedData!.alert);
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);
    const { t } = useTranslation('nova/studio/alerts');

    return (
        <StudioPage title={t('title')}>
            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <p className='mt-1'>{t('subtitle')}</p>

            <p className='mt-4 text-sm mb-1'>{t('typeLabel')}</p>
            <Select
                value={alertData.type}
                onChange={(e) =>
                    updateEditedData({
                        alert: {
                            type: e.currentTarget.value as AlertType,
                            message: alertData.message,
                        },
                    })
                }
            >
                {['none', 'info', 'success', 'warning', 'danger'].map((type) => (
                    <option value={type} key={type}>
                        {t(type)}
                    </option>
                ))}
            </Select>

            <AnimatePresence>
                {alertData.type !== 'none' && (
                    <motion.div
                        className='mt-4'
                        initial={{ opacity: 0, y: '100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '100%' }}
                    >
                        <p className='text-sm mb-1'>{t('messageLabel')}</p>
                        <Input
                            type='text'
                            value={alertData.message}
                            onChange={(e) =>
                                updateEditedData({
                                    alert: {
                                        type: alertData.type,
                                        message: e.currentTarget.value,
                                    },
                                })
                            }
                        />
                        <p className='text-sm mt-1'>{t('messageFlavorText')}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </StudioPage>
    );
};
