import React, { useEffect } from 'react';
import { Schedule } from '@/api/server/schedules/getServerSchedules';
import Field from '@/components/elements/Field';
import { Form, Formik, FormikHelpers } from 'formik';
import FormikSwitch from '@/components/elements/FormikSwitch';
import createOrUpdateSchedule from '@/api/server/schedules/createOrUpdateSchedule';
import { ServerContext } from '@/state/server';
import { httpErrorToHuman } from '@/api/http';
import FlashMessageRender from '@/components/FlashMessageRender';
import useFlash from '@/plugins/useFlash';
import { Button } from '@/components/elements/button/index';
import { Dialog } from '@/components/elements/dialog';
import { Trans, useTranslation } from 'react-i18next';

interface Props {
    schedule?: Schedule;
    open: boolean;
    onClose: () => void;
}

interface Values {
    name: string;
    dayOfWeek: string;
    month: string;
    dayOfMonth: string;
    hour: string;
    minute: string;
    enabled: boolean;
    onlyWhenOnline: boolean;
}

const EditScheduleModal = ({ schedule, open, onClose }: Props) => {
    const { t } = useTranslation('nova/servers/schedules');
    const { addError, clearFlashes } = useFlash();

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const appendSchedule = ServerContext.useStoreActions((actions) => actions.schedules.appendSchedule);

    useEffect(() => {
        return () => {
            clearFlashes('schedule:edit');
        };
    }, []);

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes('schedule:edit');
        createOrUpdateSchedule(uuid, {
            id: schedule?.id,
            name: values.name,
            cron: {
                minute: values.minute,
                hour: values.hour,
                dayOfWeek: values.dayOfWeek,
                month: values.month,
                dayOfMonth: values.dayOfMonth,
            },
            onlyWhenOnline: values.onlyWhenOnline,
            isActive: values.enabled,
        })
            .then((schedule) => {
                setSubmitting(false);
                appendSchedule(schedule);
                onClose();
            })
            .catch((error) => {
                console.error(error);

                setSubmitting(false);
                addError({ key: 'schedule:edit', message: httpErrorToHuman(error) });
            });
    };

    return (
        <Dialog open={open} title={t(schedule ? 'edit.editTitle' : 'edit.createTitle')} onClose={onClose}>
            <Formik
                onSubmit={submit}
                initialValues={
                    {
                        name: schedule?.name || '',
                        minute: schedule?.cron.minute || '*/5',
                        hour: schedule?.cron.hour || '*',
                        dayOfMonth: schedule?.cron.dayOfMonth || '*',
                        month: schedule?.cron.month || '*',
                        dayOfWeek: schedule?.cron.dayOfWeek || '*',
                        enabled: schedule?.isActive ?? true,
                        onlyWhenOnline: schedule?.onlyWhenOnline ?? true,
                    } as Values
                }
            >
                {({ isSubmitting, handleSubmit }) => (
                    <Form>
                        <FlashMessageRender byKey={'schedule:edit'} className='mb-4' />
                        <Field name={'name'} label={t('edit.name')} description={t('edit.nameDesc')} />
                        <div className='grid grid-cols-2 sm:grid-cols-5 gap-4 mt-4'>
                            <Field name={'minute'} label={t('minute')} />
                            <Field name={'hour'} label={t('hour')} />
                            <Field name={'dayOfMonth'} label={t('dayOfMonth')} />
                            <Field name={'month'} label={t('month')} />
                            <Field name={'dayOfWeek'} label={t('dayOfWeek')} />
                        </div>
                        <p className='text-neutral-400 text-xs mt-2'>
                            <Trans t={t} i18nKey='edit.cronHelper'>
                                The schedule system uses the Cron syntax for defining schedules. If you need help
                                understanding the syntax, you can use
                                <a
                                    className='text-blue-400 hover:underline'
                                    target='_blank'
                                    rel='noreferrer noopener'
                                    href='https://cron.help'
                                >
                                    Cron Helper
                                </a>
                                .
                            </Trans>
                        </p>
                        <div className='mt-6'>
                            <FormikSwitch
                                name={'onlyWhenOnline'}
                                description={t('edit.onlyWhenOnlineDesc')}
                                label={t('edit.onlyWhenOnline')}
                            />
                        </div>
                        <div className='mt-4'>
                            <FormikSwitch
                                name={'enabled'}
                                description={t('edit.enabledDesc')}
                                label={t('edit.enabled')}
                            />
                        </div>
                        <Dialog.Footer>
                            <Button.Text type={'button'} onClick={onClose}>
                                {t('nova/core:cancel')}
                            </Button.Text>
                            <Button
                                onClick={() => {
                                    // weird edge case happening here causing it to not work properly
                                    handleSubmit();
                                }}
                                disabled={isSubmitting}
                            >
                                {t(schedule ? 'edit.save' : 'edit.createBtn')}
                            </Button>
                        </Dialog.Footer>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
};

export default EditScheduleModal;
