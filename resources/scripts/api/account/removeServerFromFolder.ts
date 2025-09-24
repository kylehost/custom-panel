import http from '@/api/http';

export default async function removeServerFromFolder(folderId: number, serverId: string): Promise<any> {
    const { data: response } = await http.delete(`/api/client/account/server-folders/${folderId}/servers/${serverId}`);
    return response;
}
