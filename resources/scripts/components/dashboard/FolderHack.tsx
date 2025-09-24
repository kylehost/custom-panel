import { useSortable } from '@dnd-kit/sortable';
import React from 'react';

// this component's only purpose is to give servers in folders space to exit that folder when there are no other servers.
// yes this is a hack but i am tired of this folder shit

export const FolderHack = () => {
    const { attributes, listeners, setNodeRef } = useSortable({
        id: 0,
        data: {
            kind: 'folder-hack',
        },
    });

    return <div ref={setNodeRef} {...attributes} {...listeners} />;
};
