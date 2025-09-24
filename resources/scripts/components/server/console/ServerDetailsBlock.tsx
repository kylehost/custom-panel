import UptimeDuration from '@/components/server/UptimeDuration';
import StatBlock from '@/components/server/console/StatBlock';
import StatGraphs from '@/components/server/console/StatGraphs';
import { SocketRequest, SocketEvent } from '@/components/server/events';
import { ip } from '@/lib/formatters';
import useWebsocketEvent from '@/plugins/useWebsocketEvent';
import { ServerContext } from '@/state/server';
import { ClockIcon, FingerPrintIcon, WifiIcon } from 'heroicons-v2/24/solid';
import React, { useEffect, useState } from 'react';

import BeforeInformation from '@/blueprint/components/Server/Terminal/BeforeInformation';
import AfterInformation from '@/blueprint/components/Server/Terminal/AfterInformation';
import { useStoreState } from 'easy-peasy';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

type Stats = Record<'uptime', number>;

export default () => {
    const { t } = useTranslation('nova/servers/console');
    const [stats, setStats] = useState<Stats>({ uptime: 0 });

    const id = ServerContext.useStoreState((state) => state.server.data!.id);
    const status = ServerContext.useStoreState((state) => state.status.value);
    const connected = ServerContext.useStoreState((state) => state.socket.connected);
    const instance = ServerContext.useStoreState((state) => state.socket.instance);

    const { showServerID } = useStoreState((state) => state.themeData.data!.servers);

    useEffect(() => {
        if (!connected || !instance) {
            return;
        }

        instance.send(SocketRequest.SEND_STATS);
    }, [instance, connected]);

    useWebsocketEvent(SocketEvent.STATS, (data) => {
        let stats: any = {};
        try {
            stats = JSON.parse(data);
        } catch (e) {
            return;
        }

        setStats({
            uptime: stats.uptime || 0,
        });
    });

    const allocation = ServerContext.useStoreState((state) => {
        const match = state.server.data!.allocations.find((allocation) => allocation.isDefault);

        return !match ? 'n/a' : `${match.alias || ip(match.ip)}:${match.port}`;
    });

    return (
        <div className='flex flex-col gap-4'>
            <BeforeInformation />
            <div className={classNames('grid grid-cols-1 sm:grid-cols-2 gap-4', showServerID && 'lg:grid-cols-3')}>
                <StatBlock icon={<WifiIcon />} title={t('cards.address')} copyOnClick={allocation}>
                    {allocation}
                </StatBlock>
                <StatBlock icon={<ClockIcon />} title={t('cards.uptime')}>
                    {status === null ? (
                        t('statuses.offline')
                    ) : stats.uptime > 0 ? (
                        <UptimeDuration uptime={stats.uptime / 1000} />
                    ) : (
                        t(`statuses.${status}`)
                    )}
                </StatBlock>
                {showServerID && (
                    <StatBlock
                        icon={<FingerPrintIcon />}
                        title={t('cards.server_id')}
                        className='sm:col-span-2 lg:col-span-1'
                        copyOnClick={id}
                    >
                        {id}
                    </StatBlock>
                )}
            </div>
            <AfterInformation />
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
                <StatGraphs />
            </div>
        </div>
    );
};
