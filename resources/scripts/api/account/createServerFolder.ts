import http from '@/api/http';

export interface CreateServerFolderData {
    name: string;
    color?: string;
}

export default async function createServerFolder(data: CreateServerFolderData): Promise<any> {
    const { data: response } = await http.post('/api/client/account/server-folders', data);
    return response;
}
