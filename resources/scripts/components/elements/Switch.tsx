import React, { useMemo } from 'react';
import { v4 } from 'uuid';
import Label from '@/components/elements/Label';
import Input from '@/components/elements/Input';
import classNames from 'classnames';
import styles from './Switch.module.css';

export interface SwitchProps {
    name: string;
    label?: string;
    description?: string;
    defaultChecked?: boolean;
    readOnly?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    children?: React.ReactNode;
}

const Switch = ({ name, label, description, defaultChecked, readOnly, onChange, children }: SwitchProps) => {
    const uuid = useMemo(() => v4(), []);

    return (
        <div className='flex items-center'>
            <div className={classNames(styles.toggle_container, 'flex-none')}>
                {children || (
                    <Input
                        id={uuid}
                        name={name}
                        type={'checkbox'}
                        onChange={(e) => onChange && onChange(e)}
                        defaultChecked={defaultChecked}
                        disabled={readOnly}
                    />
                )}
                <Label htmlFor={uuid} />
            </div>
            {(label || description) && (
                <div className='ml-4 w-full'>
                    {label && (
                        <Label className={classNames('cursor-pointer', !!description && 'mb-0')} htmlFor={uuid}>
                            {label}
                        </Label>
                    )}
                    {description && <p className='text-neutral-400 text-xs mt-1'>{description}</p>}
                </div>
            )}
        </div>
    );
};

export default Switch;
