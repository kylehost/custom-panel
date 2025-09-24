import React from 'react';
import styles from './styles.module.css';
import Markdown from 'markdown-to-jsx';
import { useStoreState } from 'easy-peasy';
import classNames from 'classnames';

export default () => {
    const { poweredFooter, footerContent } = useStoreState((state) => state.themeData.data!);

    return (
        <>
            {poweredFooter && (
                <p className={classNames('mt-1 text-center text-neutral-500 text-xs', styles.footerContent)}>
                    <Markdown>{footerContent}</Markdown>
                </p>
            )}
        </>
    );
};
