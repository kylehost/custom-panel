import getLanguages from '@/api/getLanguages';
import { Button } from '@/components/elements/button/index';
import Select from '@/components/elements/Select';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import i18n from '@/i18n';
import { useStoreActions, useStoreState } from 'easy-peasy';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';

export default () => {
    const { t } = useTranslation('nova/dashboard/account');

    const { data: languages, isValidating } = useSWR('nova:languages', getLanguages, {
        revalidateOnFocus: false,
    });

    const language = useStoreState((state) => state.user.data!.language);
    const updateUserLanguage = useStoreActions((actions) => actions.user.updateUserLanguage);

    const onUpdateLang = useCallback(
        (e: React.ChangeEvent<HTMLSelectElement>) => updateUserLanguage({ language: e.currentTarget.value }),
        [updateUserLanguage]
    );

    return (
        <div className='mt-8'>
            <SpinnerOverlay visible={isValidating} />
            <h2 className='font-header font-bold text-xl'>{t('languages.title')}</h2>
            <p className='mb-4'>{t('languages.flavorText')}</p>

            <Select onChange={onUpdateLang} value={language}>
                {languages &&
                    Object.keys(languages).map((code) => (
                        <option key={code} value={code}>
                            {languages[code]}
                        </option>
                    ))}
            </Select>

            {import.meta.env.DEV && (
                <Button className='mt-4' onClick={() => i18n.changeLanguage('cimode')}>
                    Switch to `cimode` language
                </Button>
            )}
        </div>
    );
};
