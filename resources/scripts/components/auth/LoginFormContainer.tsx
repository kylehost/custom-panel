import React, { forwardRef } from 'react';
import { Form } from 'formik';
import FlashMessageRender from '@/components/FlashMessageRender';
import { useStoreState } from 'easy-peasy';

import Attribution from '@/blueprint/extends/Attribution';
import BeforeContent from '@/blueprint/components/Authentication/Container/BeforeContent';
import AfterContent from '@/blueprint/components/Authentication/Container/AfterContent';
import CustomFooter from '@/components/elements/footer/CustomFooter';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

const BrandHeader = () => {
    const { header, icon, wordmark } = useStoreState((state) => state.themeData.data!);
    const name = useStoreState((state) => state.settings.data!.name);

    switch (header) {
        case 'text':
            return <h1 className='text-4xl font-bold text-gray-50'>{name}</h1>;
        case 'icon':
            return (
                <h1 className='text-4xl font-bold text-gray-50 flex items-center mb-4'>
                    <img src={icon} className='size-[1.25em] mr-4' />
                    {name}
                </h1>
            );
        case 'wordmark':
            return <img src={wordmark} className='text-4xl h-[1.25em]' alt={name} />;
        default:
            throw new Error(`unexpected header style ${header}`);
    }
};

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => (
    <div className='max-w-lg mx-auto px-4 py-16 flex items-center min-h-screen'>
        <div className='w-full'>
            <BrandHeader />
            {title && <h2 className='text-2xl mt-2 font-bold text-gray-300'>{title}</h2>}
            <FlashMessageRender className='mt-4 px-1' />
            <BeforeContent />
            <Form {...props} ref={ref}>
                <div className='w-full mt-6 flex flex-col gap-4'>{props.children}</div>
            </Form>
            <AfterContent />
            <p className='text-center text-gray-500 text-xs mt-8'>
                <a
                    rel={'noopener nofollow noreferrer'}
                    href={'https://pterodactyl.io'}
                    target={'_blank'}
                    className='no-underline hover:text-gray-300'
                >
                    Pterodactyl&reg;
                </a>{' '}
                &copy; 2015 - {new Date().getFullYear()}&nbsp;
                <Attribution />
            </p>
            <CustomFooter />
        </div>
    </div>
));
