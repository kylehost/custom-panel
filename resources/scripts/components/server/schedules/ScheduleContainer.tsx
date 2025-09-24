import React, { useEffect, useState } from 'react';
import getServerSchedules from '@/api/server/schedules/getServerSchedules';
import { ServerContext } from '@/state/server';
import Spinner from '@/components/elements/Spinner';
import { useHistory, useRouteMatch } from 'react-router-dom';
import FlashMessageRender from '@/components/FlashMessageRender';
import ScheduleRow from '@/components/server/schedules/ScheduleRow';
import { httpErrorToHuman } from '@/api/http';
import EditScheduleModal from '@/components/server/schedules/EditScheduleModal';
import Can from '@/components/elements/Can';
import useFlash from '@/plugins/useFlash';
import { Button } from '@/components/elements/button/index';
import ServerContentBlock from '@/components/elements/ServerContentBlock';
import styles from './styles.module.css';

import BeforeContent from '@/blueprint/components/Server/Schedules/List/BeforeContent';
import AfterContent from '@/blueprint/components/Server/Schedules/List/AfterContent';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/elements/PageHeader';

export default () => {
    const { t } = useTranslation('nova/servers/schedules');
    const match = useRouteMatch();
    const history = useHistory();

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { clearFlashes, addError } = useFlash();
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(false);

    const schedules = ServerContext.useStoreState((state) => state.schedules.data);
    const setSchedules = ServerContext.useStoreActions((actions) => actions.schedules.setSchedules);

    useEffect(() => {
        clearFlashes('schedules');
        getServerSchedules(uuid)
            .then((schedules) => setSchedules(schedules))
            .catch((error) => {
                addError({ message: httpErrorToHuman(error), key: 'schedules' });
                console.error(error);
            })
            .then(() => setLoading(false));
    }, []);

    return (
        <ServerContentBlock title={'Schedules'} className='max-w-5xl mx-auto'>
            <PageHeader
                title={t('title')}
                renderRight={
                    <Can action={'schedule.create'}>
                        <EditScheduleModal open={visible} onClose={() => setVisible(false)} />
                        <Button onClick={() => setVisible(true)}>{t('edit.createBtn')}</Button>
                    </Can>
                }
            >
                {!schedules.length && <p className='mt-1'>{t('noSchedules')}</p>}
            </PageHeader>
            <FlashMessageRender byKey={'schedules'} className='mt-4' />
            {!schedules.length && loading ? (
                <Spinner size={'large'} centered />
            ) : (
                <>
                    <BeforeContent />
                    {schedules.length !== 0 && (
                        <table className={styles.schedulesTable}>
                            <thead>
                                <tr>
                                    <th>{/* Icon */}</th>
                                    <th>{t('name')}</th>
                                    <th className='hidden sm:table-cell'>{t('schedule')}</th>
                                    <th>{/* Active badge */}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {schedules.map((schedule) => (
                                    <a
                                        key={schedule.id}
                                        href={`${match.url}/${schedule.id}`}
                                        onClick={(e: any) => {
                                            e.preventDefault();
                                            history.push(`${match.url}/${schedule.id}`);
                                        }}
                                    >
                                        <ScheduleRow schedule={schedule} />
                                    </a>
                                ))}
                            </tbody>
                        </table>
                    )}
                    <AfterContent />
                </>
            )}
        </ServerContentBlock>
    );
};
