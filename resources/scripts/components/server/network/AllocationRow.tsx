import React, { memo, useCallback, useState } from 'react';
import isEqual from 'react-fast-compare';
import InputSpinner from '@/components/elements/InputSpinner';
import { Textarea } from '@/components/elements/Input';
import Can from '@/components/elements/Can';
import { Button } from '@/components/elements/button/index';
import { Allocation } from '@/api/server/getServer';
import { debounce } from 'debounce';
import setServerAllocationNotes from '@/api/server/network/setServerAllocationNotes';
import { useFlashKey } from '@/plugins/useFlash';
import { ServerContext } from '@/state/server';
import CopyOnClick from '@/components/elements/CopyOnClick';
import DeleteAllocationButton from '@/components/server/network/DeleteAllocationButton';
import setPrimaryServerAllocation from '@/api/server/network/setPrimaryServerAllocation';
import getServerAllocations from '@/api/swr/getServerAllocations';
import { ip } from '@/lib/formatters';
import { GlobeAltIcon } from 'heroicons-v2/24/solid';
import { useTranslation } from 'react-i18next';

interface Props {
    allocation: Allocation;
}

const AllocationRow = ({ allocation }: Props) => {
    const { t } = useTranslation('nova/servers/network');
    const [loading, setLoading] = useState(false);
    const { clearFlashes, clearAndAddHttpError } = useFlashKey('server:network');
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const { mutate } = getServerAllocations();

    const onNotesChanged = useCallback((id: number, notes: string) => {
        mutate((data) => data?.map((a) => (a.id === id ? { ...a, notes } : a)), false);
    }, []);

    const setAllocationNotes = debounce((notes: string) => {
        setLoading(true);
        clearFlashes();

        setServerAllocationNotes(uuid, allocation.id, notes)
            .then(() => onNotesChanged(allocation.id, notes))
            .catch((error) => clearAndAddHttpError(error))
            .then(() => setLoading(false));
    }, 750);

    const setPrimaryAllocation = () => {
        clearFlashes();
        mutate((data) => data?.map((a) => ({ ...a, isDefault: a.id === allocation.id })), false);

        setPrimaryServerAllocation(uuid, allocation.id).catch((error) => {
            clearAndAddHttpError(error);
            mutate();
        });
    };

    return (
        <tr>
            <td>
                <GlobeAltIcon className='w-6 h-6' />
            </td>
            <td>
                <div>
                    {allocation.alias ? (
                        <CopyOnClick text={allocation.alias}>
                            <p className='truncate font-mono'>{allocation.alias}</p>
                        </CopyOnClick>
                    ) : (
                        <CopyOnClick text={ip(allocation.ip)}>
                            <p className='font-mono'>{ip(allocation.ip)}</p>
                        </CopyOnClick>
                    )}
                </div>
            </td>
            <td>
                <p className='font-mono'>{allocation.port}</p>
            </td>
            <td className='hidden md:table-cell'>
                <InputSpinner visible={loading}>
                    <Textarea
                        className={'bg-neutral-800 hover:border-neutral-600 border-transparent'}
                        placeholder={t('notes')}
                        defaultValue={allocation.notes || undefined}
                        onChange={(e) => setAllocationNotes(e.currentTarget.value)}
                    />
                </InputSpinner>
            </td>
            <td>
                <div className='flex gap-2 justify-end items-center'>
                    {allocation.isDefault ? (
                        <Button size={Button.Sizes.Small} className={'!text-gray-50 !bg-blue-600'} disabled>
                            {t('primary')}
                        </Button>
                    ) : (
                        <>
                            <Can action={'allocation.delete'}>
                                <DeleteAllocationButton allocation={allocation.id} />
                            </Can>
                            <Can action={'allocation.update'}>
                                <Button.Text size={Button.Sizes.Small} onClick={setPrimaryAllocation}>
                                    {t('makePrimaryBtn')}
                                </Button.Text>
                            </Can>
                        </>
                    )}
                </div>
            </td>
        </tr>
    );
};

export default memo(AllocationRow, isEqual);
