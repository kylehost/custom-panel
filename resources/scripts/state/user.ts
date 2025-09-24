import { Action, action, Thunk, thunk } from 'easy-peasy';
import updateAccountEmail from '@/api/account/updateAccountEmail';
import updateAccountServerOrder from '@/api/account/updateAccountServerOrder';
import i18n from '@/i18n';
import updateAccountLanguage from '@/api/account/updateAccountLanguage';

export interface UserData {
    uuid: string;
    username: string;
    email: string;
    language: string;
    rootAdmin: boolean;
    useTotp: boolean;
    createdAt: Date;
    updatedAt: Date;
    firstName: string;
    lastName: string;
    avatarHash: string | null;
    serverOrder: string[];
}

export interface UserStore {
    data?: UserData;
    setUserData: Action<UserStore, UserData>;
    updateUserData: Action<UserStore, Partial<UserData>>;
    updateUserEmail: Thunk<
        UserStore,
        { firstName: string; lastName: string; username: string; email: string; password: string },
        any,
        UserStore,
        Promise<void>
    >;
    updateUserServerOrder: Thunk<UserStore, string[], any, UserStore, Promise<void>>;
    updateUserLanguage: Thunk<UserStore, { language: string }, any, UserStore, Promise<void>>;
}

const user: UserStore = {
    data: undefined,
    setUserData: action((state, payload) => {
        state.data = payload;
    }),

    updateUserData: action((state, payload) => {
        // @ts-expect-error limitation of Typescript, can't do much about that currently unfortunately.
        state.data = { ...state.data, ...payload };
    }),

    updateUserEmail: thunk(async (actions, payload) => {
        await updateAccountEmail(
            payload.firstName,
            payload.lastName,
            payload.username,
            payload.email,
            payload.password
        );

        actions.updateUserData({
            firstName: payload.firstName,
            lastName: payload.lastName,
            username: payload.username,
            email: payload.email,
        });
    }),

    updateUserServerOrder: thunk(async (actions, payload) => {
        actions.updateUserData({
            serverOrder: payload,
        });
        await updateAccountServerOrder(payload);
    }),

    updateUserLanguage: thunk(async (actions, payload) => {
        i18n.changeLanguage(payload.language);

        await updateAccountLanguage(payload.language);
        actions.updateUserData({
            language: payload.language,
        });
    }),
};

export default user;
