import React from 'react';
import StudioPage from '../StudioPage';
import PageHeader from '@/components/elements/PageHeader';
import { NovaStudioContext } from '@/state/novaStudio';
import Switch from '@/components/elements/Switch';
import { useTranslation } from 'react-i18next';

export default () => {
    const { t } = useTranslation('nova/studio/servers');
    const { showServerID, normalizeCPU, interactiveGraphs } = NovaStudioContext.useStoreState(
        (state) => state.editedData!.servers
    );
    const update = NovaStudioContext.useStoreActions((actions) => actions.updateServersData);

    return (
        <StudioPage title={t('title')}>
            <PageHeader title={t('title')}>
                <p className='mt-1'>{t('subtitle')}</p>
            </PageHeader>

            <div className='mt-6'>
                <Switch
                    name='showServerID'
                    label={t('serverId')}
                    description={t('serverIdFlavorText')}
                    defaultChecked={showServerID}
                    onChange={(e) => update({ showServerID: e.currentTarget.checked })}
                />
            </div>

            <div className='mt-6'>
                <Switch
                    name='normalizeCPU'
                    label={t('normalizeCpu')}
                    description={t('normalizeCpuFlavorText')}
                    defaultChecked={normalizeCPU}
                    onChange={(e) => update({ normalizeCPU: e.currentTarget.checked })}
                />
            </div>

            <div className='mt-6'>
                <Switch
                    name='interactiveGraphs'
                    label={t('interactiveGraphs')}
                    description={t('interactiveGraphsFlavorText')}
                    defaultChecked={interactiveGraphs}
                    onChange={(e) => update({ interactiveGraphs: e.currentTarget.checked })}
                />
            </div>
        </StudioPage>
    );
};
