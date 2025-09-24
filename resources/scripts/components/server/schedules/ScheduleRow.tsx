import React from 'react';
import { Schedule } from '@/api/server/schedules/getServerSchedules';
import ScheduleCronRow from '@/components/server/schedules/ScheduleCronRow';
import { CalendarDaysIcon } from 'heroicons-v2/24/solid';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

export default ({ schedule }: { schedule: Schedule }) => {
    const { t } = useTranslation('nova/servers/schedules');
    return (
        <>
            <td>
                <div className='flex h-full justify-center items-center pr-2'>
                    <CalendarDaysIcon className='w-6 h-6' />
                </div>
            </td>
            <td>
                <p>{schedule.name}</p>
                <p className='text-xs text-neutral-400'>
                    {schedule.lastRunAt
                        ? t('lastRun', {
                              date: schedule.lastRunAt,
                              formatParams: {
                                  date: {
                                      dateStyle: 'long',
                                      timeStyle: 'short',
                                  },
                              },
                          })
                        : t('lastRunNever')}
                </p>
            </td>
            <td className='hidden sm:table-cell'>
                <ScheduleCronRow cron={schedule.cron} />
            </td>
            <td>
                <div className='flex justify-end h-full items-center'>
                    <p
                        className={classNames(
                            'py-1 px-3 rounded text-xs text-white',
                            schedule.isActive && !schedule.isProcessing ? 'bg-emerald-600' : 'bg-gray-600'
                        )}
                    >
                        {t(schedule.isProcessing ? 'processing' : schedule.isActive ? 'active' : 'inactive')}
                    </p>
                </div>
            </td>
        </>
    );
};
