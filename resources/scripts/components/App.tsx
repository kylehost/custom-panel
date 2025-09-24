import React, { lazy } from 'react';
import { Route, Router, Switch } from 'react-router-dom';
import { StoreProvider } from 'easy-peasy';
import { store } from '@/state';
import { SiteSettings } from '@/state/settings';
import ProgressBar from '@/components/elements/ProgressBar';
import { NotFound } from '@/components/elements/ScreenBlock';
import tw from 'twin.macro';
import GlobalStylesheet from '@/assets/css/GlobalStylesheet';
import { history } from '@/components/history';
import { setupInterceptors } from '@/api/interceptors';
import AuthenticatedRoute from '@/components/elements/AuthenticatedRoute';
import { ServerContext } from '@/state/server';
import '@/assets/tailwind.css';
import Spinner from '@/components/elements/Spinner';
import { RawThemeData, ThemeData, fromRawTheme } from '@/state/themeData';
import { hexToRgb } from '@/lib/nova/helpers';
import i18n from '@/i18n';

const DashboardRouter = lazy(() => import('@/routers/DashboardRouter'));
const ServerRouter = lazy(() => import('@/routers/ServerRouter'));
const AuthenticationRouter = lazy(() => import('@/routers/AuthenticationRouter'));
const NovaStudioRouter = lazy(() => import('@/routers/NovaStudioRouter'));

interface ExtendedWindow extends Window {
    SiteConfiguration?: SiteSettings;
    PterodactylUser?: {
        uuid: string;
        username: string;
        email: string;
        /* eslint-disable camelcase */
        root_admin: boolean;
        use_totp: boolean;
        language: string;
        updated_at: string;
        created_at: string;
        name_first: string;
        name_last: string;
        avatar_hash: string | null;
        server_order: string[];
        /* eslint-enable camelcase */
    };
    NovaConfig?: RawThemeData;
}

setupInterceptors(history);

// used by Nova Studio's preview pane
window.addEventListener('nova:themeDataUpdate', (e) => {
    const event = e as unknown as CustomEvent<ThemeData>;
    store.getActions().themeData.setData(event.detail);

    // update color CSS
    const root = document.querySelector<HTMLElement>(':root');
    if (!root) return;
    for (const type in event.detail.colors) {
        for (const key in event.detail.colors[type as 'gray' | 'blue']) {
            // type fuckery don't mind me
            const [r, g, b] = hexToRgb((event.detail.colors[type as 'gray' | 'blue'] as Record<string, string>)[key]);
            root.style.setProperty(`--color-${type}-${key}`, `${r} ${g} ${b}`);
        }
    }
});

const App = () => {
    const { PterodactylUser, SiteConfiguration, NovaConfig } = window as ExtendedWindow;
    if (PterodactylUser && !store.getState().user.data) {
        store.getActions().user.setUserData({
            uuid: PterodactylUser.uuid,
            username: PterodactylUser.username,
            email: PterodactylUser.email,
            language: PterodactylUser.language,
            rootAdmin: PterodactylUser.root_admin,
            useTotp: PterodactylUser.use_totp,
            createdAt: new Date(PterodactylUser.created_at),
            updatedAt: new Date(PterodactylUser.updated_at),
            firstName: PterodactylUser.name_first,
            lastName: PterodactylUser.name_last,
            avatarHash: PterodactylUser.avatar_hash,
            serverOrder: PterodactylUser.server_order,
        });

        // set language from user data
        // kinda hacky, i know, but it works, so
        i18n.changeLanguage(PterodactylUser.language);
    }
    if (!PterodactylUser) {
        // set language from SiteConfiguration
        i18n.changeLanguage(SiteConfiguration!.locale);
    }
    if (NovaConfig && !store.getState().themeData.data) {
        // process raw data
        store.getActions().themeData.setData(fromRawTheme(NovaConfig));
    }

    if (!store.getState().settings.data) {
        store.getActions().settings.setSettings(SiteConfiguration!);
    }

    return (
        <>
            <GlobalStylesheet />
            <StoreProvider store={store}>
                <ProgressBar />
                <div css={tw`mx-auto w-auto`}>
                    <Router history={history}>
                        <Switch>
                            <Route path={'/auth'}>
                                <Spinner.Suspense>
                                    <AuthenticationRouter />
                                </Spinner.Suspense>
                            </Route>
                            <Route path={'/admin/nova'}>
                                <Spinner.Suspense>
                                    <NovaStudioRouter />
                                </Spinner.Suspense>
                            </Route>
                            <AuthenticatedRoute path={'/server/:id'}>
                                <Spinner.Suspense>
                                    <ServerContext.Provider>
                                        <ServerRouter />
                                    </ServerContext.Provider>
                                </Spinner.Suspense>
                            </AuthenticatedRoute>
                            <AuthenticatedRoute path={'/'}>
                                <Spinner.Suspense>
                                    <DashboardRouter />
                                </Spinner.Suspense>
                            </AuthenticatedRoute>
                            <Route path={'*'}>
                                <NotFound />
                            </Route>
                        </Switch>
                    </Router>
                </div>
            </StoreProvider>
        </>
    );
};

export default App;
