import { rawDataToServerObject, Server } from '@/api/server/getServer';
import http, { getPaginationSet, PaginatedResult } from '@/api/http';

interface QueryParams {
    query?: string;
    page?: number;
    type?: string;
}

export interface ServerFolderResponse {
    id: number;
    name: string;
    color?: string;
    servers: Server[];
    order: string[];
}

export interface ServersWithFoldersResult extends PaginatedResult<Server> {
    folders: ServerFolderResponse[];
}

export default ({ query, ...params }: QueryParams): Promise<ServersWithFoldersResult> => {
    return new Promise((resolve, reject) => {
        http.get('/api/client', {
            params: {
                'filter[*]': query,
                ...params,
            },
        })
            .then(({ data }) => {
                const servers = {
                    items: (data.data || []).map((datum: any) => rawDataToServerObject(datum)),
                    pagination: getPaginationSet(data.meta.pagination),
                };

                const folders = (data.meta.folders?.data || []).map((folder: any) => {
                    const folderServers = (folder.attributes.relationships?.servers?.data || []).map(
                        (serverData: any) => rawDataToServerObject(serverData)
                    );

                    return {
                        id: folder.attributes.id,
                        name: folder.attributes.name,
                        color: folder.attributes.color,
                        servers: folderServers,
                        order: folderServers.map((s: Server) => s.uuid),
                    };
                });

                resolve({
                    ...servers,
                    folders,
                });
            })
            .catch(reject);
    });
};
