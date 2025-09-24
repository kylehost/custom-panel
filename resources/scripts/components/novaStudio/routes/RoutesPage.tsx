import React from 'react';
import PageHeader from '@/components/elements/PageHeader';
import StudioPage from '@/components/novaStudio/StudioPage';
import { useTranslation } from 'react-i18next';
import { ServerRouteDefinition, serverRoutes } from '@/routers/routes';
import { closestCenter, DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableRoute from '@/components/novaStudio/routes/SortableRoute';
import bpRoutes from '@/blueprint/extends/routers/routes';
import { BPServerRouteDefinition } from '@/routers/bpRouteTypes';
import { RouteOrder } from '@/state/themeData';
import { NovaStudioContext } from '@/state/novaStudio';
import { Button } from '@/components/elements/button/index';

export const RoutesPage = () => {
    const { t } = useTranslation('nova/studio/routesPage');
    const routeOrder = NovaStudioContext.useStoreState((state) => state.editedData!.serverRouteOrder);
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        })
    );

    const routesByOrder = [...serverRoutes, ...bpRoutes.server]
        .filter((route) => 'name' in route && route.name)
        .sort((a, b) => {
            // TS is funny. we don't need these checks in theory, and yet...
            if (!('name' in a) || !('name' in b) || !a.name || !b.name) return 0;
            const aPos = routeOrder[a.name]?.position;
            const bPos = routeOrder[b.name]?.position;
            if (aPos === undefined || bPos === undefined) return 0; // one of these doens't have a defined position, leave as-is
            return aPos - bPos;
        }) as (ServerRouteDefinition | BPServerRouteDefinition)[];

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) return;

        const oldIndex = routesByOrder.findIndex((route) => route.name === active.id);
        const newIndex = routesByOrder.findIndex((route) => route.name === over.id);

        if (oldIndex === -1 || newIndex === -1) return;
        const newOrder = arrayMove(routesByOrder, oldIndex, newIndex);

        // build order object
        const newOrderObj: RouteOrder = {};
        newOrder.forEach(
            (route, i) =>
                (newOrderObj[route.name!] = {
                    position: i,
                    customIconPaths: routeOrder[route.name!]?.customIconPaths,
                })
        );
        updateEditedData({ serverRouteOrder: newOrderObj });
    };

    return (
        <StudioPage title={t('title')}>
            <PageHeader
                title={t('title')}
                className='mb-4'
                renderRight={
                    <Button onClick={() => updateEditedData({ serverRouteOrder: {} })}>{t('defaults')}</Button>
                }
            >
                <p className='mt-1'>{t('subtitle')}</p>
            </PageHeader>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext
                    items={routesByOrder.map((route) => ('name' in route ? route.name! : 0))}
                    strategy={verticalListSortingStrategy}
                >
                    <div className='flex flex-col overflow-x-hidden gap-2'>
                        {routesByOrder.map((route) => (
                            <SortableRoute key={route.name!} route={route} />
                        ))}
                    </div>
                </SortableContext>
            </DndContext>
        </StudioPage>
    );
};
