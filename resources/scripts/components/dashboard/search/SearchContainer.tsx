import React, { useState } from 'react';
import useEventListener from '@/plugins/useEventListener';
import SearchModal from '@/components/dashboard/search/SearchModal';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon } from 'heroicons-v2/20/solid';

export default () => {
    const { t } = useTranslation('nova/dashboard/search');
    const [visible, setVisible] = useState(false);

    useEventListener('keydown', (e: KeyboardEvent) => {
        if (['input', 'textarea'].indexOf(((e.target as HTMLElement).tagName || 'input').toLowerCase()) < 0) {
            if (!visible && e.metaKey && e.key.toLowerCase() === '/') {
                setVisible(true);
            }
        }
    });

    return (
        <>
            <SearchModal open={visible} onClose={() => setVisible(false)} />
            <button
                className='bg-gray-700/40 mb-4 flex items-center justify-center gap-2 py-2 mx-4 rounded-full text-sm hover:bg-gray-600/50 transition-colors'
                onClick={() => setVisible(true)}
            >
                <MagnifyingGlassIcon className='size-5' />
                {t('search_button')}
            </button>
        </>
    );
};
