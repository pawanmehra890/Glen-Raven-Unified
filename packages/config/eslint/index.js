import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

/**
 * Base ESLint configuration for all packages
 */
export const baseConfig = tseslint.config(
    { ignores: ['dist', 'build', 'node_modules', '.turbo'] },
    {
        extends: [js.configs.recommended, ...tseslint.configs.recommended],
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'error',
                { argsIgnorePattern: '^_' },
            ],
            '@typescript-eslint/no-explicit-any': 'warn',
        },
    }
);

/**
 * React-specific ESLint configuration
 */
export const reactConfig = tseslint.config(
    ...baseConfig,
    {
        plugins: {
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
        },
    }
);

/**
 * React Native-specific ESLint configuration
 */
export const reactNativeConfig = tseslint.config(
    ...baseConfig,
    {
        plugins: {
            'react-hooks': reactHooks,
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
        },
    }
);

export default reactConfig;
