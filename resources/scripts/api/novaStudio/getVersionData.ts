import http from '@/api/http';
import { useEffect, useState } from 'react';

let messagesCache: Record<number, string> | null = null;

const loadingMsg = 'Loading error messages...';
const unknownMsg = 'An unknown error has occurred while trying to fetch version information. Please contact support.';

export const useVersionErrorToHuman = () => {
    const [data, setData] = useState(messagesCache);

    useEffect(() => {
        if (data === null) {
            // fetch messages from Vanilla and save to cache
            http.get('/api/admin/nova/messages').then((resp) => {
                messagesCache = resp.data;
                setData(resp.data);
            });
        }
    }, [data]);

    return (code: number) => (data !== null ? data[code] : loadingMsg) || unknownMsg;
};

type VersionData = {
    current: string;
    latest: string;
    changelog: string;
};

type VersionError = {
    error: number;
};

export type VersionReturn = VersionData | VersionError;

export default (): Promise<VersionReturn> => {
    return new Promise((resolve, reject) =>
        http
            .get('/api/admin/nova/version')
            .then((resp) => resolve(resp.data))
            .catch(reject)
    );
};
