import { useEffect, useState } from 'react';

const useDynamicModule = <T = any>(dynamicImport: () => Promise<T>, shouldLoad: boolean): T | undefined => {
    const [module, setModule] = useState<T>();

    useEffect(() => {
        if (!shouldLoad || module !== undefined) return;

        (async () => {
            const module = await dynamicImport();
            setModule(module);
        })();
    }, [shouldLoad]);

    return module;
};

export default useDynamicModule;
