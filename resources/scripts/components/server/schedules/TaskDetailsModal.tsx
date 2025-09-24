import React, { useEffect } from 'react';
import { Schedule, Task } from '@/api/server/schedules/getServerSchedules';
import { Field as FormikField, Form, Formik, FormikHelpers, useField } from 'formik';
import { ServerContext } from '@/state/server';
import createOrUpdateScheduleTask from '@/api/server/schedules/createOrUpdateScheduleTask';
import { httpErrorToHuman } from '@/api/http';
import Field from '@/components/elements/Field';
import FlashMessageRender from '@/components/FlashMessageRender';
import { boolean, number, object, string } from 'yup';
import useFlash from '@/plugins/useFlash';
import FormikFieldWrapper from '@/components/elements/FormikFieldWrapper';
import Label from '@/components/elements/Label';
import { Textarea } from '@/components/elements/Input';
import { Button } from '@/components/elements/button/index';
import Select from '@/components/elements/Select';
import FormikSwitch from '@/components/elements/FormikSwitch';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';

interface Props {
    schedule: Schedule;
    // If a task is provided we can assume we're editing it. If not provided,
    // we are creating a new one.
    task?: Task;

    open: boolean;
    onClose: () => void;
}

interface Values {
    action: string;
    payload: string;
    timeOffset: string;
    continueOnFailure: boolean;
}

const ActionListener = () => {
    const [{ value }, { initialValue: initialAction }] = useField<string>('action');
    const [, { initialValue: initialPayload }, { setValue, setTouched }] = useField<string>('payload');

    useEffect(() => {
        if (value !== initialAction) {
            setValue(value === 'power' ? 'start' : '');
            setTouched(false);
        } else {
            setValue(initialPayload || '');
            setTouched(false);
        }
    }, [value]);

    return null;
};

const TaskDetailsModal = ({ schedule, task, open, onClose }: Props) => {
    const { t } = useTranslation('nova/servers/schedules');
    const { clearFlashes, addError } = useFlash();

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const appendSchedule = ServerContext.useStoreActions((actions) => actions.schedules.appendSchedule);
    const backupLimit = ServerContext.useStoreState((state) => state.server.data!.featureLimits.backups);

    const schema = object().shape({
        action: string().required().oneOf(['command', 'power', 'backup']),
        payload: string().when('action', {
            is: (v) => v !== 'backup',
            then: string().required(t('taskDetails.errors.payloadReq')),
            otherwise: string(),
        }),
        continueOnFailure: boolean(),
        timeOffset: number()
            .typeError(t('taskDetails.errors.timeOffsetType'))
            .required(t('taskDetails.errors.timeOffsetReq'))
            .min(0, t('taskDetails.errors.timeOffsetMin'))
            .max(900, t('taskDetails.errors.timeOffsetMax')),
    });

    useEffect(() => {
        return () => {
            clearFlashes('schedule:task');
        };
    }, []);

    const submit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes('schedule:task');
        if (backupLimit === 0 && values.action === 'backup') {
            setSubmitting(false);
            addError({
                message: t('taskDetails.errors.backup'),
                key: 'schedule:task',
            });
        } else {
            createOrUpdateScheduleTask(uuid, schedule.id, task?.id, values)
                .then((task) => {
                    let tasks = schedule.tasks.map((t) => (t.id === task.id ? task : t));
                    if (!schedule.tasks.find((t) => t.id === task.id)) {
                        tasks = [...tasks, task];
                    }

                    appendSchedule({ ...schedule, tasks });
                    onClose();
                })
                .catch((error) => {
                    console.error(error);
                    setSubmitting(false);
                    addError({ message: httpErrorToHuman(error), key: 'schedule:task' });
                });
        }
    };

    return (
        <Dialog open={open} onClose={onClose} title={t(task ? 'taskDetails.editTitle' : 'taskDetails.createTitle')}>
            <Formik
                onSubmit={submit}
                validationSchema={schema}
                initialValues={{
                    action: task?.action || 'command',
                    payload: task?.payload || '',
                    timeOffset: task?.timeOffset.toString() || '0',
                    continueOnFailure: task?.continueOnFailure || false,
                }}
            >
                {({ isSubmitting, values, handleSubmit }) => (
                    <Form>
                        <FlashMessageRender byKey={'schedule:task'} className='mb-4' />
                        <div className='flex'>
                            <div className='mr-2 w-1/3'>
                                <Label>Action</Label>
                                <ActionListener />
                                <FormikFieldWrapper name={'action'}>
                                    <FormikField as={Select} name={'action'}>
                                        <option value={'command'}>{t('tasks.command')}</option>
                                        <option value={'power'}>{t('tasks.power')}</option>
                                        <option value={'backup'}>{t('tasks.backup')}</option>
                                    </FormikField>
                                </FormikFieldWrapper>
                            </div>
                            <div className='flex-1 ml-6'>
                                <Field
                                    name={'timeOffset'}
                                    label={t('taskDetails.timeOffset')}
                                    description={t('taskDetails.timeOffsetDesc')}
                                />
                            </div>
                        </div>
                        <div className='mt-4'>
                            {values.action === 'command' ? (
                                <div>
                                    <Label>{t('taskDetails.payload')}</Label>
                                    <FormikFieldWrapper name={'payload'}>
                                        <FormikField as={Textarea} name={'payload'} rows={6} />
                                    </FormikFieldWrapper>
                                </div>
                            ) : values.action === 'power' ? (
                                <div>
                                    <Label>{t('taskDetails.payload')}</Label>
                                    <FormikFieldWrapper name={'payload'}>
                                        <FormikField as={Select} name={'payload'}>
                                            <option value={'start'}>{t('taskDetails.power.start')}</option>
                                            <option value={'restart'}>{t('taskDetails.power.restart')}</option>
                                            <option value={'stop'}>{t('taskDetails.power.stop')}</option>
                                            <option value={'kill'}>{t('taskDetails.power.kill')}</option>
                                        </FormikField>
                                    </FormikFieldWrapper>
                                </div>
                            ) : (
                                <div>
                                    <Label>{t('taskDetails.ignored')}</Label>
                                    <FormikFieldWrapper name={'payload'} description={t('taskDetails.ignoredDesc')}>
                                        <FormikField as={Textarea} name={'payload'} rows={6} />
                                    </FormikFieldWrapper>
                                </div>
                            )}
                        </div>
                        <div className='mt-4'>
                            <FormikSwitch
                                name={'continueOnFailure'}
                                description={t('taskDetails.continueOnFailureDesc')}
                                label={t('taskDetails.continueOnFailure')}
                            />
                        </div>
                        <Dialog.Footer>
                            <Button.Text onClick={onClose}>{t('nova/core:cancel')}</Button.Text>
                            <Button onClick={() => handleSubmit()} type={'submit'} disabled={isSubmitting}>
                                {t(task ? 'taskDetails.save' : 'taskDetails.create')}
                            </Button>
                        </Dialog.Footer>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
};

export default TaskDetailsModal;
