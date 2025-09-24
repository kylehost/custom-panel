import http from '@/api/http';

type LanguageDict = { [code: string]: string };

export default (): Promise<LanguageDict> => {
    return new Promise((resolve, reject) => {
        http.get('/api/client/languages')
            .then(({ data }) => resolve(data))
            .catch(reject);
    });
};
