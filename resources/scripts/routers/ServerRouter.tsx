import TransferListener from '@/components/server/TransferListener';
import React, { useEffect, useState } from 'react';
import { NavLink, Route, Switch, useRouteMatch } from 'react-router-dom';
import TransitionRouter from '@/TransitionRouter';
import WebsocketHandler from '@/components/server/WebsocketHandler';
import { ServerContext } from '@/state/server';
import Can from '@/components/elements/Can';
import Spinner from '@/components/elements/Spinner';
import { NotFound, ServerError } from '@/components/elements/ScreenBlock';
import { httpErrorToHuman } from '@/api/http';
import { useStoreState } from 'easy-peasy';
import InstallListener from '@/components/server/InstallListener';
import ErrorBoundary from '@/components/elements/ErrorBoundary';
import { useLocation } from 'react-router';
import ConflictStateRenderer from '@/components/server/ConflictStateRenderer';
import PermissionRoute from '@/components/elements/PermissionRoute';
import { serverRoutes, type ServerRouteDefinition } from '@/routers/routes';
import Sidebar from '@/components/Sidebar';
import { ArrowTopRightOnSquareIcon } from 'heroicons-v2/24/solid';
import { evalCondition } from '@/lib/nova/conditions';
import { useTranslation } from 'react-i18next';

import { useBlueprintServerRoutes } from '@/blueprint/extends/routers/useBlueprintServerRoutes';
import BeforeSubNavigation from '@/blueprint/components/Navigation/SubNavigation/BeforeSubNavigation';
import AdditionalServerItems from '@/blueprint/components/Navigation/SubNavigation/AdditionalServerItems';
import AfterSubNavigation from '@/blueprint/components/Navigation/SubNavigation/AfterSubNavigation';
import BackgroundDisplay from '@/components/elements/backgrounds/BackgroundDisplay';
import { BPServerRouteDefinition } from '@/routers/bpRouteTypes';
import { RouteIconRenderer } from '@/routers/RouteIconRenderer';

export default () => {
    const { t } = useTranslation('nova/routes');
    const match = useRouteMatch<{ id: string }>();
    const location = useLocation();

    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const routeOrder = useStoreState((state) => state.themeData.data!.serverRouteOrder);
    const [error, setError] = useState('');

    const id = ServerContext.useStoreState((state) => state.server.data?.id);
    const uuid = ServerContext.useStoreState((state) => state.server.data?.uuid);
    const name = ServerContext.useStoreState((state) => state.server.data?.name);
    const inConflictState = ServerContext.useStoreState((state) => state.server.inConflictState);
    const serverId = ServerContext.useStoreState((state) => state.server.data?.internalId);
    const getServer = ServerContext.useStoreActions((actions) => actions.server.getServer);
    const clearServerState = ServerContext.useStoreActions((actions) => actions.clearServerState);
    const bpServerRoutes = useBlueprintServerRoutes();

    const to = (value: string, url = false) => {
        if (value === '/') {
            return url ? match.url : match.path;
        }
        return `${(url ? match.url : match.path).replace(/\/*$/, '')}/${value.replace(/^\/+/, '')}`;
    };

    const filteredRoutes = serverRoutes.filter((route) => evalCondition(route.condition));
    const mergedRoutes = [...filteredRoutes, ...bpServerRoutes];

    const routesByOrder = mergedRoutes
        .filter((route) => ('header' in route && route.header) || !!route.name)
        .sort((a, b) => {
            if (!('name' in a) || !('name' in b) || !a.name || !b.name) return 0;
            const aPos = routeOrder[a.name]?.position;
            const bPos = routeOrder[b.name]?.position;
            if (aPos === undefined || bPos === undefined) return 0; // one of these doens't have a defined position, leave as-is
            return aPos - bPos;
        });

    useEffect(
        () => () => {
            clearServerState();
        },
        []
    );

    useEffect(() => {
        setError('');

        getServer(match.params.id).catch((error) => {
            console.error(error);
            setError(httpErrorToHuman(error));
        });

        return () => {
            clearServerState();
        };
    }, [match.params.id]);

    return (
        <>
            <BackgroundDisplay eggId={ServerContext.useStoreState((state) => state.server.data?.eggId)} />
            <div className='flex w-full min-h-screen'>
                <Sidebar>
                    <h3>{name}</h3>
                    <BeforeSubNavigation />
                    {routesByOrder.map((route) =>
                        'header' in route && route.header ? (
                            <h3>{route.content}</h3>
                        ) : route.permission ? (
                            <Can key={route.path} action={route.permission} matchAny>
                                <NavLink to={to(route.path, true)} exact={route.exact}>
                                    <RouteIconRenderer
                                        name={route.name!}
                                        icon={'icon' in route ? route.icon : undefined}
                                    />
                                    {t([`server.${route.name}`, route.name!])}
                                </NavLink>
                            </Can>
                        ) : (
                            <NavLink key={route.path} to={to(route.path, true)} exact={route.exact}>
                                <RouteIconRenderer name={route.name!} icon={'icon' in route ? route.icon : undefined} />
                                {t([`server.${route.name}`, route.name!])}
                            </NavLink>
                        )
                    )}
                    <AdditionalServerItems />
                    {rootAdmin && serverId && (
                        // eslint-disable-next-line react/jsx-no-target-blank
                        <a href={`/admin/servers/view/${serverId}`} target={'_blank'}>
                            <ArrowTopRightOnSquareIcon />
                            {t('server.adminView')}
                        </a>
                    )}
                    <AfterSubNavigation />
                </Sidebar>
                <div className='flex-1 max-h-screen overflow-auto'>
                    {!uuid || !id ? (
                        error ? (
                            <ServerError message={error} />
                        ) : (
                            <Spinner size={'large'} centered />
                        )
                    ) : (
                        <>
                            <InstallListener />
                            <TransferListener />
                            <WebsocketHandler />
                            {inConflictState &&
                            (!rootAdmin || (rootAdmin && !location.pathname.endsWith(`/server/${id}`))) ? (
                                <ConflictStateRenderer />
                            ) : (
                                <ErrorBoundary>
                                    <TransitionRouter>
                                        <Switch location={location}>
                                            {(mergedRoutes as (ServerRouteDefinition | BPServerRouteDefinition)[])
                                                .filter((route) => !('header' in route && route.header))
                                                .map(({ path, permission, component: Component }) => (
                                                    <PermissionRoute
                                                        key={path}
                                                        permission={permission}
                                                        path={to(path)}
                                                        exact
                                                    >
                                                        <Spinner.Suspense>
                                                            <Component />
                                                        </Spinner.Suspense>
                                                    </PermissionRoute>
                                                ))}
                                            <Route path={'*'} component={NotFound} />
                                        </Switch>
                                    </TransitionRouter>
                                </ErrorBoundary>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
};
