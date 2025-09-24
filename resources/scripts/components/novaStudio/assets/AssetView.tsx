import React from 'react';
import { Asset } from '@/api/swr/useAssets';
import { Button } from '@/components/elements/button';
import { TrashIcon } from 'heroicons-v2/24/solid';
import classNames from 'classnames';

type Props = {
    asset: Asset;
    onDelete?: () => void;
    onClick?: () => void;
};

type BaseAssetCardProps = {
    onClick?: () => void;
    name: string;
    icon: React.ReactNode;
    buttons?: React.ReactNode;
};

export const BaseAssetCard = ({ onClick, ...props }: BaseAssetCardProps) => (
    <div
        className={classNames(
            'bg-gray-700 p-4 rounded-lg flex flex-col justify-between gap-3',
            onClick && 'hover:bg-gray-600 transition-colors duration-100 cursor-pointer'
        )}
        onClick={onClick}
    >
        <div className='bg-gray-900 rounded h-48 flex items-center justify-center overflow-hidden'>{props.icon}</div>

        <div className='flex justify-between items-end gap-4'>
            <p style={{ wordBreak: 'break-word' }}>{props.name}</p>

            <div className='flex-none'>{props.buttons}</div>
        </div>
    </div>
);

export default ({ asset, onDelete, onClick }: Props) => (
    <BaseAssetCard
        onClick={onClick}
        name={asset.name}
        icon={<img src={asset.path} className='max-w-full max-h-48' />}
        buttons={
            onDelete && (
                <Button.Danger size={Button.Sizes.Small} shape={Button.Shapes.IconSquare} onClick={onDelete}>
                    <TrashIcon className='size-4' />
                </Button.Danger>
            )
        }
    />
);
