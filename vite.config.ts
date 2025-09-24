import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    server: {
        hmr: {
            host: 'localhost',
        },
    },
    resolve: {
        alias: {
            '@': '/resources/scripts',
            '@definitions': '/resources/scripts/api/definitions',
            '@feature': '/resources/scripts/components/server/features',
        },
    },
    define: {
        // reaptcha was bundled with webpack which requires Node.js global for some reason
        // stupid
        global: 'globalThis',
    },
    plugins: [
        laravel({
            input: 'resources/scripts/index.tsx',
            refresh: true,
        }),
        react({
            jsxRuntime: 'classic',
            babel: {
                plugins: [
                    'babel-plugin-macros',
                    'styled-components',
                    '@babel/transform-runtime',
                    '@babel/transform-react-jsx',
                    '@babel/proposal-class-properties',
                    '@babel/proposal-object-rest-spread',
                    '@babel/proposal-optional-chaining',
                    '@babel/proposal-nullish-coalescing-operator',
                    '@babel/syntax-dynamic-import',
                ],
                presets: [
                    '@babel/typescript',
                    [
                        '@babel/env',
                        {
                            modules: false,
                            useBuiltIns: 'entry',
                            corejs: 3,
                        },
                    ],
                ],
            },
        }),
    ],
});
