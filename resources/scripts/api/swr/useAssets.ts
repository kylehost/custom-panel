import http, { FractalResponseData } from '@/api/http';
import useSWR from 'swr';

export type Asset = {
    id: string;
    name: string;
    path: string;
    createdAt: Date;
    updatedAt: Date;
};

const rawDataToAsset = ({ attributes: data }: FractalResponseData): Asset => ({
    id: data.id,
    name: data.name,
    path: data.path,
    createdAt: new Date(data.created_at),
    updatedAt: new Date(data.updated_at),
});

export default () => {
    return useSWR<Asset[]>(
        ['nova:assets'],
        async () => {
            const { data } = await http.get('/api/admin/nova/assets');

            return (data.data || []).map(rawDataToAsset);
        },
        {
            revalidateOnFocus: false,
        }
    );
};
