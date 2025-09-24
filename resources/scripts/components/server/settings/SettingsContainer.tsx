import React from 'react';
import { ServerContext } from '@/state/server';
import { useStoreState } from 'easy-peasy';
import RenameServerBox from '@/components/server/settings/RenameServerBox';
import FlashMessageRender from '@/components/FlashMessageRender';
import Can from '@/components/elements/Can';
import ReinstallServerBox from '@/components/server/settings/ReinstallServerBox';
import Input from '@/components/elements/Input';
import Label from '@/components/elements/Label';
import ServerContentBlock from '@/components/elements/ServerContentBlock';
import isEqual from 'react-fast-compare';
import CopyOnClick from '@/components/elements/CopyOnClick';
import { ip } from '@/lib/formatters';
import { Button } from '@/components/elements/button/index';
import HeaderedContent from '@/components/elements/HeaderedContent';

import BeforeContent from '@/blueprint/components/Server/Settings/BeforeContent';
import AfterContent from '@/blueprint/components/Server/Settings/AfterContent';
import { useTranslation } from 'react-i18next';

export default () => {
    const { t } = useTranslation('nova/servers/settings');
    const username = useStoreState((state) => state.user.data!.username);
    const id = ServerContext.useStoreState((state) => state.server.data!.id);
    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const node = ServerContext.useStoreState((state) => state.server.data!.node);
    const sftp = ServerContext.useStoreState((state) => state.server.data!.sftpDetails, isEqual);

    return (
        <ServerContentBlock title={t('title')} className='max-w-5xl mx-auto'>
            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <FlashMessageRender byKey={'settings'} className='mt-4' />

            <BeforeContent />

            <Can action={'settings.rename'}>
                <RenameServerBox />
            </Can>

            <Can action={'file.sftp'}>
                <HeaderedContent
                    title={t('sftpDetails.title')}
                    description={t('sftpDetails.description')}
                    className='mt-16'
                >
                    <div>
                        <Label>{t('sftpDetails.address')}</Label>
                        <CopyOnClick text={`sftp://${ip(sftp.ip)}:${sftp.port}`}>
                            <Input type={'text'} value={`sftp://${ip(sftp.ip)}:${sftp.port}`} readOnly />
                        </CopyOnClick>
                    </div>
                    <div className='mt-4'>
                        <Label>{t('sftpDetails.username')}</Label>
                        <CopyOnClick text={`${username}.${id}`}>
                            <Input type={'text'} value={`${username}.${id}`} readOnly />
                        </CopyOnClick>
                    </div>
                    <div className='mt-6 text-right'>
                        <a href={`sftp://${username}.${id}@${ip(sftp.ip)}:${sftp.port}`}>
                            <Button.Text>{t('sftpDetails.launch')}</Button.Text>
                        </a>
                    </div>
                </HeaderedContent>
            </Can>

            <HeaderedContent title={t('debug.title')} description={t('debug.description')} className='mt-16'>
                <div className='text-sm mb-4'>
                    <p className='mb-2'>{t('debug.node')}</p>
                    <code className='font-mono bg-gray-700 rounded py-1 px-2'>{node}</code>
                </div>
                <CopyOnClick text={uuid}>
                    <div className='text-sm'>
                        <p className='mb-2'>{t('debug.serverId')}</p>
                        <code className='font-mono bg-gray-700 rounded py-1 px-2'>{uuid}</code>
                    </div>
                </CopyOnClick>
            </HeaderedContent>

            <Can action={'settings.reinstall'}>
                <ReinstallServerBox />
            </Can>

            <AfterContent />
        </ServerContentBlock>
    );
};
