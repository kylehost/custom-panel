import React from 'react';
import StudioPage from '@/components/novaStudio/StudioPage';
import { LayoutGroup, motion } from 'framer-motion';
import LinkField from '@/components/novaStudio/sidebar/LinkField';
import { NovaStudioContext } from '@/state/novaStudio';
import classNames from 'classnames';
import Switch from '@/components/elements/Switch';
import AssetInput from '@/components/novaStudio/assets/AssetInput';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/elements/button/index';

type HeaderStyleButtonProps = {
    children?: React.ReactNode;
    title: string;
    active: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const styles = ['full', 'pill', 'dot'] as const;

const HeaderStyleButton = ({ title, active, children, ...props }: HeaderStyleButtonProps) => (
    <div className='flex flex-col'>
        <button
            aria-label={`Button for the ${title} header style` + (active ? ', active' : '')}
            {...props}
            className={classNames(
                'flex-1 w-full p-4 flex justify-center items-center gap-3 transition-colors duration-300 rounded-full',
                'border border-white/10',
                active ? 'bg-blue-500 text-blue-50' : 'bg-gray-700 text-gray-500 hover:text-gray-300'
            )}
        >
            {children}
        </button>
        <p className={classNames('mt-2 transition-all duration-300', active && 'text-gray-50 font-bold')}>{title}</p>
    </div>
);

export default () => {
    const { t } = useTranslation('nova/studio/sidebar');
    const headerStyle = NovaStudioContext.useStoreState((state) => state.editedData!.header);
    const icon = NovaStudioContext.useStoreState((state) => state.editedData!.icon);
    const wordmark = NovaStudioContext.useStoreState((state) => state.editedData!.wordmark);
    const sidebarBlurred = NovaStudioContext.useStoreState((state) => state.editedData!.sidebarBlurred);
    const sidebarStyle = NovaStudioContext.useStoreState((state) => state.editedData!.sidebarStyle);
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);

    return (
        <StudioPage title={t('title')}>
            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <p className='mt-1'>{t('subtitle')}</p>

            <div className='mt-6'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('headerStyles.title')}</h2>
                <p className='mb-4'>{t('headerStyles.authFlavorText')}</p>

                <div className='grid grid-rows-3 gap-4'>
                    <HeaderStyleButton
                        title={t('headerStyles.text')}
                        active={headerStyle === 'text'}
                        onClick={() => updateEditedData({ header: 'text' })}
                    >
                        <div className='bg-current rounded-full w-full max-w-16 h-2'></div>
                    </HeaderStyleButton>
                    <HeaderStyleButton
                        title={t('headerStyles.icon')}
                        active={headerStyle === 'icon'}
                        onClick={() => updateEditedData({ header: 'icon' })}
                    >
                        <div className='bg-current rounded-full w-4 h-4'></div>
                        <div className='bg-current rounded-full w-full max-w-16 h-2'></div>
                    </HeaderStyleButton>
                    <HeaderStyleButton
                        title={t('headerStyles.wordmark')}
                        active={headerStyle === 'wordmark'}
                        onClick={() => updateEditedData({ header: 'wordmark' })}
                    >
                        <div className='bg-current rounded-sm w-full max-w-24 h-4'></div>
                    </HeaderStyleButton>
                </div>

                {headerStyle === 'icon' && (
                    <motion.div
                        layout
                        initial={{ y: '-100%', opacity: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='mt-6'
                    >
                        <p className='text-sm mb-1'>{t('iconImage')}</p>
                        <AssetInput value={icon} onChange={(icon) => updateEditedData({ icon })} />
                        <p className='text-xs mt-1'>{t('iconImageFlavorText')}</p>
                    </motion.div>
                )}

                {headerStyle === 'wordmark' && (
                    <motion.div
                        layout
                        initial={{ y: '-100%', opacity: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='mt-6'
                    >
                        <p className='text-sm mb-1'>{t('wordmarkImage')}</p>
                        <AssetInput value={wordmark} onChange={(wordmark) => updateEditedData({ wordmark })} />
                    </motion.div>
                )}
            </div>

            <motion.div layout className='mt-12'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('sidebar_styles.title')}</h2>

                <div className='grid grid-cols-3 gap-4 mb-4'>
                    {styles.map((value) =>
                        value === sidebarStyle ? (
                            <Button onClick={() => updateEditedData({ sidebarStyle: value })}>
                                {t(`sidebar_styles.${value}`)}
                            </Button>
                        ) : (
                            <Button.Text onClick={() => updateEditedData({ sidebarStyle: value })}>
                                {t(`sidebar_styles.${value}`)}
                            </Button.Text>
                        )
                    )}
                </div>

                <Switch
                    name='sidebarBlurred'
                    label={t('translucentSidebar')}
                    description={t('translucentSidebarFlavorText')}
                    defaultChecked={sidebarBlurred}
                    onChange={(e) => {
                        updateEditedData({ sidebarBlurred: e.currentTarget.checked });
                    }}
                />
            </motion.div>

            <motion.div layout className='mt-12'>
                <h2 className='text-xl font-bold text-gray-50 mb-2'>{t('customLinks')}</h2>
                <div className='space-y-4'>
                    <LayoutGroup>
                        <LinkField type='support' />
                        <LinkField type='discord' />
                    </LayoutGroup>
                </div>
            </motion.div>
        </StudioPage>
    );
};
