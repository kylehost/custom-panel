import http from '@/api/http';

export interface UpdateServerFolderData {
    name?: string;
    color?: string;
}

export default async function updateServerFolder(folderId: number, data: UpdateServerFolderData): Promise<any> {
    const { data: response } = await http.patch(`/api/client/account/server-folders/${folderId}`, data);
    return response;
}
