import React, { CSSProperties, useState } from 'react';
import { ServerRouteDefinition } from '@/routers/routes';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTranslation } from 'react-i18next';
import { BPServerRouteDefinition } from '@/routers/bpRouteTypes';
import { Button } from '@/components/elements/button/index';
import { PencilIcon } from 'heroicons-v2/20/solid';
import IconPicker from '@/components/novaStudio/routes/IconPicker';
import { RouteIconRenderer } from '@/routers/RouteIconRenderer';

export default function SortableRoute({ route }: { route: ServerRouteDefinition | BPServerRouteDefinition }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: route.name!,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 'auto',
    } as CSSProperties;

    const { t } = useTranslation('nova/routes');
    const [open, setOpen] = useState(false);

    return (
        <>
            <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
                <p className='bg-gray-900 rounded-lg pl-4 pr-3 py-3 flex items-center gap-2 [&>svg]:size-6'>
                    <RouteIconRenderer
                        name={route.name!}
                        icon={'icon' in route ? route.icon : undefined}
                        useStudioContext
                    />
                    {t(`server.${route.name}`, route.name)}
                    <span className='flex-1'></span>
                    <Button.Text
                        shape={Button.Shapes.IconSquare}
                        size={Button.Sizes.Small}
                        onClick={() => setOpen(true)}
                    >
                        <PencilIcon className='size-5' />
                    </Button.Text>
                </p>
            </div>

            <IconPicker routeName={route.name!} open={open} onClose={() => setOpen(false)} />
        </>
    );
}
