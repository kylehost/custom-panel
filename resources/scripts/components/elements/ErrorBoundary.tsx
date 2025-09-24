import React from 'react';
import { t } from 'i18next';
import { ExclamationTriangleIcon } from 'heroicons-v2/16/solid';

interface State {
    hasError: boolean;
}

// eslint-disable-next-line @typescript-eslint/ban-types
class ErrorBoundary extends React.Component<{}, State> {
    state: State = {
        hasError: false,
    };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error) {
        console.error(error);
    }

    render() {
        return this.state.hasError ? (
            <div className='flex items-center justify-center w-full my-4'>
                <div className='flex items-center bg-neutral-900 rounded p-3 text-red-500'>
                    <ExclamationTriangleIcon className='size-4 mr-2' />
                    <p className='text-sm text-neutral-100'>{t('nova/core:renderError')}</p>
                </div>
            </div>
        ) : (
            this.props.children
        );
    }
}

export default ErrorBoundary;
