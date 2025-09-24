import http from '@/api/http';

export default (order: string[]): Promise<void> => {
    return new Promise((resolve, reject) => {
        http.patch('/api/client/account/server-order', {
            server_order: order,
        })
            .then(() => resolve())
            .catch(reject);
    });
};
