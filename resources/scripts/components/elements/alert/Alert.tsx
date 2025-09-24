import {
    CheckIcon,
    ExclamationTriangleIcon,
    InformationCircleIcon,
    ShieldExclamationIcon,
} from 'heroicons-v2/24/solid';
import React from 'react';
import classNames from 'classnames';

interface AlertProps {
    type: 'warning' | 'danger' | 'success' | 'info';
    className?: string;
    children: React.ReactNode;
}

export default ({ type, className, children }: AlertProps) => {
    return (
        <div
            className={classNames(
                'flex items-center border-l-8 text-gray-50 rounded-md shadow px-4 py-3 backdrop-blur',
                {
                    ['border-red-500 bg-red-500/25']: type === 'danger',
                    ['border-yellow-500 bg-yellow-500/25']: type === 'warning',
                    ['border-green-500 bg-green-500/25']: type === 'success',
                    ['border-blue-500 bg-blue-500/25']: type === 'info',
                },
                className
            )}
        >
            {
                {
                    danger: <ShieldExclamationIcon className='flex-none w-6 h-6 text-red-400 mr-2' />,
                    warning: <ExclamationTriangleIcon className='flex-none w-6 h-6 text-yellow-400 mr-2' />,
                    success: <CheckIcon className='flex-none w-6 h-6 text-green-400 mr-2' />,
                    info: <InformationCircleIcon className='flex-none w-6 h-6 text-blue-400 mr-2' />,
                }[type]
            }
            {children}
        </div>
    );
};
