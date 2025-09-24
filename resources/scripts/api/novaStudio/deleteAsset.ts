import http from '@/api/http';

export default (assetId: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        http.delete(`/api/admin/nova/assets/${assetId}`)
            .then(() => resolve())
            .catch(reject);
    });
};
