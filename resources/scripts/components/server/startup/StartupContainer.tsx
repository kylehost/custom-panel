import React, { useCallback, useEffect, useState } from 'react';
import VariableBox from '@/components/server/startup/VariableBox';
import ServerContentBlock from '@/components/elements/ServerContentBlock';
import getServerStartup from '@/api/swr/getServerStartup';
import Spinner from '@/components/elements/Spinner';
import { ServerError } from '@/components/elements/ScreenBlock';
import { httpErrorToHuman } from '@/api/http';
import { ServerContext } from '@/state/server';
import { useDeepCompareEffect } from '@/plugins/useDeepCompareEffect';
import Select from '@/components/elements/Select';
import isEqual from 'react-fast-compare';
import Input from '@/components/elements/Input';
import setSelectedDockerImage from '@/api/server/setSelectedDockerImage';
import InputSpinner from '@/components/elements/InputSpinner';
import useFlash from '@/plugins/useFlash';
import FlashMessageRender from '@/components/FlashMessageRender';
import HeaderedContent from '@/components/elements/HeaderedContent';
import { useTranslation } from 'react-i18next';

import BeforeContent from '@/blueprint/components/Server/Startup/BeforeContent';
import AfterContent from '@/blueprint/components/Server/Startup/AfterContent';

const StartupContainer = () => {
    const { t } = useTranslation('nova/servers/startup');
    const [loading, setLoading] = useState(false);
    const { clearFlashes, clearAndAddHttpError } = useFlash();

    const uuid = ServerContext.useStoreState((state) => state.server.data!.uuid);
    const variables = ServerContext.useStoreState(
        ({ server }) => ({
            variables: server.data!.variables,
            invocation: server.data!.invocation,
            dockerImage: server.data!.dockerImage,
        }),
        isEqual
    );

    const { data, error, isValidating, mutate } = getServerStartup(uuid, {
        ...variables,
        dockerImages: { [variables.dockerImage]: variables.dockerImage },
    });

    const setServerFromState = ServerContext.useStoreActions((actions) => actions.server.setServerFromState);
    const isCustomImage =
        data &&
        !Object.values(data.dockerImages)
            .map((v) => v.toLowerCase())
            .includes(variables.dockerImage.toLowerCase());

    useEffect(() => {
        // Since we're passing in initial data this will not trigger on mount automatically. We
        // want to always fetch fresh information from the API however when we're loading the startup
        // information.
        mutate();
    }, []);

    useDeepCompareEffect(() => {
        if (!data) return;

        setServerFromState((s) => ({
            ...s,
            invocation: data.invocation,
            variables: data.variables,
        }));
    }, [data]);

    const updateSelectedDockerImage = useCallback(
        (v: React.ChangeEvent<HTMLSelectElement>) => {
            setLoading(true);
            clearFlashes('startup:image');

            const image = v.currentTarget.value;
            setSelectedDockerImage(uuid, image)
                .then(() => setServerFromState((s) => ({ ...s, dockerImage: image })))
                .catch((error) => {
                    console.error(error);
                    clearAndAddHttpError({ key: 'startup:image', error });
                })
                .then(() => setLoading(false));
        },
        [uuid]
    );

    return !data ? (
        !error || (error && isValidating) ? (
            <Spinner centered size={Spinner.Size.LARGE} />
        ) : (
            <ServerError title={t('error_oops')} message={httpErrorToHuman(error)} onRetry={() => mutate()} />
        )
    ) : (
        <ServerContentBlock title={t('title')} className='max-w-5xl mx-auto'>
            <h1 className='text-3xl font-bold text-gray-50'>{t('title')}</h1>
            <FlashMessageRender byKey={'startup:image'} className='mt-4' />

            <BeforeContent />

            <HeaderedContent
                title={t('information.title')}
                description={t(
                    Object.keys(data.dockerImages).length > 1 && !isCustomImage
                        ? 'information.descriptionWithDocker'
                        : 'information.description'
                )}
                className='mt-8'
            >
                <p className='text-sm mb-2'>{t('information.command')}</p>
                <p className='font-mono bg-neutral-900 rounded py-2 px-4'>{data.invocation}</p>

                <p className='text-sm mt-4 mb-2'>{t('information.image')}</p>
                {Object.keys(data.dockerImages).length > 1 && !isCustomImage ? (
                    <>
                        <InputSpinner visible={loading}>
                            <Select
                                disabled={Object.keys(data.dockerImages).length < 2}
                                onChange={updateSelectedDockerImage}
                                defaultValue={variables.dockerImage}
                            >
                                {Object.keys(data.dockerImages).map((key) => (
                                    <option key={data.dockerImages[key]} value={data.dockerImages[key]}>
                                        {key}
                                    </option>
                                ))}
                            </Select>
                        </InputSpinner>
                        <p className='text-xs text-neutral-300 mt-2'>{t('information.imageFlavorText')}</p>
                    </>
                ) : (
                    <>
                        <Input disabled readOnly value={variables.dockerImage} />
                        {isCustomImage && (
                            <p className='text-xs text-neutral-300 mt-2'>{t('information.customImageSet')}</p>
                        )}
                    </>
                )}
            </HeaderedContent>

            <HeaderedContent title={t('variables.title')} description={t('variables.description')} className='mt-16'>
                {data.variables.map((variable) => (
                    <VariableBox key={variable.envVariable} variable={variable} />
                ))}
            </HeaderedContent>

            <AfterContent />
        </ServerContentBlock>
    );
};

export default StartupContainer;
