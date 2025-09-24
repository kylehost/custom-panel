import React from 'react';
import { Dialog } from '@/components/elements/dialog';
import { useTranslation } from 'react-i18next';
import useDynamicModule from '@/components/novaStudio/routes/useDynamicModule';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import { NovaStudioContext } from '@/state/novaStudio';
import { Button } from '@/components/elements/button/index';
import { CustomPath } from '@/state/themeData';

type Props = {
    routeName: string;
    open: boolean;
    onClose: () => void;
};

const toHumanReadableName = (name: string) => {
    const regex = /[A-Z][a-z]*/g;
    let m;
    const stringParts: string[] = [];

    while ((m = regex.exec(name)) !== null) {
        // This is necessary to avoid infinite loops with zero-width matches
        if (m.index === regex.lastIndex) {
            regex.lastIndex++;
        }

        m.forEach((match) => {
            stringParts.push(match.toLowerCase());
        });
    }

    return stringParts.slice(0, -1).join(' ');
};

export default function IconPicker({ routeName, ...props }: Props) {
    const { t } = useTranslation('nova/studio/routesPage');
    const heroiconsSolid = useDynamicModule(() => import('heroicons-v2/24/solid'), props.open);
    const routeOrder = NovaStudioContext.useStoreState((state) => state.editedData!.serverRouteOrder);
    const updateEditedData = NovaStudioContext.useStoreActions((actions) => actions.updateEditedData);

    const handleIconSelect = (name: string) => {
        // the full icon is currently in the DOM, let's just grab it from there
        const paths = document.querySelectorAll(`#${name} > path`) as NodeListOf<SVGPathElement>;
        const pathDs: CustomPath[] = [];
        paths.forEach((elem) =>
            pathDs.push({
                d: elem.getAttribute('d')!,
                evenOdd: elem.getAttribute('fill-rule') === 'evenodd',
            })
        );

        // update the route in the route order with our new paths
        updateEditedData({
            serverRouteOrder: {
                ...routeOrder,
                [routeName]: {
                    position: routeOrder[routeName]?.position ?? 0,
                    customIconPaths: pathDs,
                },
            },
        });

        props.onClose();
    };

    const handleDefaults = () => {
        updateEditedData({
            serverRouteOrder: {
                ...routeOrder,
                [routeName]: {
                    position: routeOrder[routeName]?.position ?? 0,
                    customIconPaths: undefined,
                },
            },
        });

        props.onClose();
    };

    return (
        <Dialog {...props} title={t('picker.title')}>
            <SpinnerOverlay visible={heroiconsSolid === undefined} />
            <div className='grid grid-cols-4 gap-2'>
                {heroiconsSolid &&
                    Object.keys(heroiconsSolid).map((name) => (
                        <div
                            key={name}
                            className='flex flex-col items-center gap-2 p-4 rounded-lg bg-gray-700 justify-between cursor-pointer'
                            onClick={() => handleIconSelect(name)}
                        >
                            {/* HACK: manually create the component */}
                            {/* @ts-expect-error we're doing very cursed stuff here */}
                            {React.createElement(heroiconsSolid[name], { className: 'size-8', id: name })}
                            <p className='text-xs text-center'>{toHumanReadableName(name)}</p>
                        </div>
                    ))}
            </div>

            <Dialog.Footer>
                <Button.Text onClick={props.onClose}>{t('nova/core:cancel')}</Button.Text>
                <Button onClick={handleDefaults}>{t('defaults')}</Button>
            </Dialog.Footer>
        </Dialog>
    );
}
