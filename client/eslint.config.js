import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import hooks from 'eslint-plugin-react-hooks';
import refresh from 'eslint-plugin-react-refresh';
export default [{ ignores: ['dist'] }, { files: ['**/*.{js,jsx}'], languageOptions: { ecmaVersion: 2022, globals: globals.browser, parserOptions: { ecmaVersion: 'latest', ecmaFeatures: { jsx: true }, sourceType: 'module' } }, settings: { react: { version: 'detect' } }, plugins: { react, 'react-hooks': hooks, 'react-refresh': refresh }, rules: { ...js.configs.recommended.rules, ...hooks.configs.recommended.rules, ...refresh.configs.vite.rules, 'react/jsx-uses-vars': 'error', 'react-refresh/only-export-components': 'off', 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }] } }];
