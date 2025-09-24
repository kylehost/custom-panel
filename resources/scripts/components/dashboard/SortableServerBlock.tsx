import React, { CSSProperties } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ServerBlock from '@/components/dashboard/ServerBlock';
import type { Server } from '@/api/server/getServer';

export default function SortableServerBlock({
    server,
    i,
    owningFolder,
}: {
    server: Server;
    i: number;
    owningFolder?: number;
}) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: server.uuid,
        data: {
            kind: owningFolder ? 'server-in-folder' : 'server',
            owningFolder,
        },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 'auto',
    } as CSSProperties;

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <ServerBlock server={server} i={i} />
        </div>
    );
}
