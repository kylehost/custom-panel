import http from '@/api/http';

export default async function deleteServerFolder(folderId: number): Promise<void> {
    await http.delete(`/api/client/account/server-folders/${folderId}`);
}
