import { NovaStudioContext } from '@/state/novaStudio';
import { useStoreState } from 'easy-peasy';
import { PuzzlePieceIcon } from 'heroicons-v2/24/solid';
import React from 'react';

export const RouteIconRenderer = (props: {
    name: string;
    icon?: React.ComponentType;
    useStudioContext?: boolean; // THIS SHOULD NEVER CHANGE TO NOT VIOLATE THE RULES OF HOOKS
}) => {
    const routeOrder = props.useStudioContext
        ? NovaStudioContext.useStoreState((state) => state.editedData!.serverRouteOrder)
        : useStoreState((state) => state.themeData.data!.serverRouteOrder);

    const customIconPaths = routeOrder[props.name]?.customIconPaths;

    if (customIconPaths === undefined) {
        return props.icon ? <props.icon /> : <PuzzlePieceIcon />;
    }

    return (
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden>
            {customIconPaths.map((path) => (
                <path
                    key={path.d}
                    d={path.d}
                    fillRule={path.evenOdd ? 'evenodd' : undefined}
                    clipRule={path.evenOdd ? 'evenodd' : undefined}
                />
            ))}
        </svg>
    );
};
