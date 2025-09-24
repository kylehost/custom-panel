import getVersionData, { useVersionErrorToHuman } from '@/api/novaStudio/getVersionData';
import { Alert } from '@/components/elements/alert';
import React, { useLayoutEffect, useRef, useState } from 'react';
import useSWR from 'swr';
import { lt } from 'semver';
import Markdown from 'markdown-to-jsx';
import styles from '@/components/elements/standardMarkdown.module.css';
import ourStyles from './styles.module.css';
import { Button } from '@/components/elements/button';
import { httpErrorToHuman } from '@/api/http';
import classNames from 'classnames';
import { ChevronDownIcon } from 'heroicons-v2/20/solid';
import { useTranslation } from 'react-i18next';
import Spinner from '@/components/elements/Spinner';

export default () => {
    const { data, error, isValidating } = useSWR('nova:versionData', getVersionData, { revalidateOnFocus: false });
    const [collapsed, setCollapsed] = useState(true);
    const contentRef = useRef<HTMLDivElement>(null);
    const versionErrorToHuman = useVersionErrorToHuman();

    const { t } = useTranslation('nova/studio/general');

    useLayoutEffect(() => {
        if (contentRef.current) {
            if (!collapsed) contentRef.current.style.maxHeight = contentRef.current.scrollHeight + 'px';
            else contentRef.current.style.maxHeight = '';
        }
    }, [contentRef, collapsed]);

    if (error) {
        return <Alert type='danger'>{httpErrorToHuman(error)}</Alert>;
    }

    if (isValidating || !data) {
        return <Spinner />;
    }

    if ('error' in data) {
        return (
            <Alert type='danger'>
                <Markdown>{versionErrorToHuman(data.error) + ` (code ${data.error.toString(16)})`}</Markdown>
            </Alert>
        );
    }

    // if the current version is < latest version, it needs an update
    const needsUpdate = lt(data.current, data.latest);

    return (
        <div>
            <p>{t(needsUpdate ? 'updates.needsUpdate' : 'updates.isUpToDate', { current: data.current })}</p>

            <div className='px-6 py-4 rounded-lg bg-gray-700 mt-2'>
                <h3 className='text-lg font-semibold'>{t('updates.changelog', { latest: data.latest })}</h3>
                <div
                    className={classNames(
                        styles.markdownContent,
                        ourStyles.collapsed,
                        'max-h-24 overflow-clip',
                        !collapsed && '[--vic-opacity:100%]'
                    )}
                    ref={contentRef}
                >
                    <Markdown className='[&>p]:my-2'>{data.changelog}</Markdown>
                </div>
                <button
                    className='mt-2 hover:underline flex items-center gap-1 text-gray-300'
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <ChevronDownIcon
                        className={classNames('size-5 transition-transform duration-300', !collapsed && '-rotate-180')}
                    />
                    {t(collapsed ? 'updates.expand' : 'updates.collapse')}
                </button>
            </div>

            {needsUpdate && (
                <>
                    <p className='mt-4 font-bold'>{t('updates.download')}</p>
                    <div className='grid grid-cols-2 gap-2 mt-2'>
                        <a href='https://bbyb.it/r/40094'>
                            <Button.Text className='w-full'>BuiltByBit</Button.Text>
                        </a>
                        <a href='https://sourcexchange.net/products/nova'>
                            <Button.Text className='w-full'>sourceXchange</Button.Text>
                        </a>
                    </div>
                </>
            )}
        </div>
    );
};
