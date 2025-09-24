import http from '@/api/http';

export default async function addServerToFolder(folderId: number, serverUuid: string): Promise<any> {
    const { data: response } = await http.post(`/api/client/account/server-folders/${folderId}/servers/${serverUuid}`);
    return response;
}
