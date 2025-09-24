import React, { useEffect, useRef, useState } from 'react';
import { Subuser } from '@/state/server/subusers';
import { Form, Formik } from 'formik';
import { array, object, string } from 'yup';
import Field from '@/components/elements/Field';
import { Actions, useStoreActions, useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import createOrUpdateSubuser from '@/api/server/users/createOrUpdateSubuser';
import { ServerContext } from '@/state/server';
import FlashMessageRender from '@/components/FlashMessageRender';
import Can from '@/components/elements/Can';
import { usePermissions } from '@/plugins/usePermissions';
import { useDeepCompareMemo } from '@/plugins/useDeepCompareMemo';
import tw from 'twin.macro';
import { Button } from '@/components/elements/button';
import PermissionTitleBox from '@/components/server/users/PermissionTitleBox';
import PermissionRow from '@/components/server/users/PermissionRow';
import { Dialog } from '@/components/elements/dialog';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import Checkbox from '@/components/elements/inputs/Checkbox';
import { useTranslation } from 'react-i18next';

type Props = {
    subuser?: Subuser;
    open: boolean;
    onClose: () => void;
};

interface Values {
    email: string;
    permissions: string[];
}

const EditSubuserModal = ({ subuser, ...props }: Props) => {
    const { t } = useTranslation(['nova/servers/users', 'nova/user-permissions', 'nova/core']);
    const ref = useRef<HTMLDivElement>(null);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const appendSubuser = ServerContext.useStoreActions((actions) => actions.subusers.appendSubuser);
    const { clearFlashes, clearAndAddHttpError } = useStoreActions(
        (actions: Actions<ApplicationStore>) => actions.flashes
    );

    const isRootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const permissions = useStoreState((state) => state.permissions.data);
    // The currently logged in user's permissions. We're going to filter out any permissions
    // that they should not need.
    const loggedInPermissions = ServerContext.useStoreState((state) => state.server.permissions);
    const [canEditUser] = usePermissions(subuser ? ['user.update'] : ['user.create']);
    const [isSpinning, setIsSpinning] = useState(false);

    // The permissions that can be modified by this user.
    const editablePermissions = useDeepCompareMemo(() => {
        const cleaned = Object.keys(permissions).map((key) =>
            Object.keys(permissions[key].keys).map((pkey) => `${key}.${pkey}`)
        );

        const list: string[] = ([] as string[]).concat.apply([], Object.values(cleaned));

        if (isRootAdmin || (loggedInPermissions.length === 1 && loggedInPermissions[0] === '*')) {
            return list;
        }

        return list.filter((key) => loggedInPermissions.indexOf(key) >= 0);
    }, [isRootAdmin, permissions, loggedInPermissions]);

    const submit = (values: Values) => {
        setIsSpinning(true);
        clearFlashes('user:edit');

        createOrUpdateSubuser(uuid, values, subuser)
            .then((subuser) => {
                appendSubuser(subuser);
                props.onClose();
            })
            .catch((error) => {
                console.error(error);
                clearAndAddHttpError({ key: 'user:edit', error });

                if (ref.current) {
                    ref.current.scrollIntoView();
                }
            })
            .then(() => setIsSpinning(false));
    };

    useEffect(
        () => () => {
            clearFlashes('user:edit');
        },
        []
    );

    return (
        <Dialog
            {...props}
            title={
                subuser
                    ? t(canEditUser ? 'edit.titles.modify' : 'edit.titles.view', { subuser })
                    : t('edit.titles.invite')
            }
        >
            <SpinnerOverlay visible={isSpinning} />
            <Formik
                onSubmit={submit}
                initialValues={
                    {
                        email: subuser?.email || '',
                        permissions: subuser?.permissions || [],
                    } as Values
                }
                validationSchema={object().shape({
                    email: string()
                        .max(191, t('edit.errors.emailMax'))
                        .email(t('edit.errors.emailReq'))
                        .required(t('edit.errors.emailReq')),
                    permissions: array().of(string()),
                })}
            >
                {({ submitForm, resetForm, values, setFieldValue }) => (
                    <Form>
                        <div ref={ref} />
                        <FlashMessageRender byKey={'user:edit'} css={tw`mt-4`} />
                        {!isRootAdmin && loggedInPermissions[0] !== '*' && (
                            <div css={tw`mt-4 pl-4 py-2 border-l-4 border-cyan-400`}>
                                <p css={tw`text-sm text-neutral-300`}>{t('edit.nonRootPerms')}</p>
                            </div>
                        )}
                        {!subuser && (
                            <div className='mb-4'>
                                <Field
                                    name={'email'}
                                    label={t('edit.userEmail')}
                                    description={t('edit.userEmailDesc')}
                                />
                            </div>
                        )}
                        {canEditUser && (
                            <div
                                onClick={(e) => {
                                    e.preventDefault();

                                    if (editablePermissions.every((v) => values.permissions.includes(v))) {
                                        // uncheck all permissions
                                        setFieldValue('permissions', []);
                                    } else {
                                        // check all permissions
                                        setFieldValue('permissions', [...editablePermissions]);
                                    }
                                }}
                                className='flex items-center gap-4 cursor-pointer mb-4'
                            >
                                <div className='flex-1'>
                                    <p className='font-medium'>{t('edit.selectAll')}</p>
                                    <p className='text-xs text-gray-300 mt-1'>{t('edit.selectAllDesc')}</p>
                                </div>
                                <Checkbox checked={editablePermissions.every((v) => values.permissions.includes(v))} />
                            </div>
                        )}
                        <div className='mt-4'>
                            {Object.keys(permissions)
                                .filter((key) => key !== 'websocket')
                                .map((key) => (
                                    <PermissionTitleBox
                                        key={`permission_${key}`}
                                        title={key}
                                        description={t(`nova/user-permissions:${key}.description`)}
                                        isEditable={canEditUser}
                                        permissions={Object.keys(permissions[key].keys).map((pkey) => `${key}.${pkey}`)}
                                    >
                                        {Object.keys(permissions[key].keys).map((pkey) => (
                                            <PermissionRow
                                                key={`permission_${key}.${pkey}`}
                                                permission={`${key}.${pkey}`}
                                                disabled={
                                                    !canEditUser || editablePermissions.indexOf(`${key}.${pkey}`) < 0
                                                }
                                            />
                                        ))}
                                    </PermissionTitleBox>
                                ))}
                        </div>
                        <Dialog.Footer>
                            <Button.Text
                                onClick={() => {
                                    resetForm();
                                    props.onClose();
                                }}
                            >
                                {t(canEditUser ? 'nova/core:cancel' : 'edit.close')}
                            </Button.Text>
                            <Can action={subuser ? 'user.update' : 'user.create'}>
                                <Button onClick={() => submitForm()} css={tw`w-full sm:w-auto`}>
                                    {t(subuser ? 'edit.save' : 'edit.inviteUser')}
                                </Button>
                            </Can>
                        </Dialog.Footer>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
};

export default EditSubuserModal;
