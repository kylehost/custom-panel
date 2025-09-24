import http from '@/api/http';

export default (name: string, file: File): Promise<void> => {
    const form = new FormData();
    form.set('name', name);
    form.set('file', file);

    return new Promise((resolve, reject) => {
        http.post('/api/admin/nova/assets', form)
            .then(() => resolve())
            .catch(reject);
    });
};
