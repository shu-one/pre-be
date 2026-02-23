import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import react from 'eslint-plugin-react';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['config/webpack/*', 'babel.config.js']),
  js.configs.recommended,
  {
    extends: tseslint.configs.recommended,
    languageOptions: {
      // コンポーネント内の window や document などの変数を利用してもエラーとしない
      globals: globals.browser,
    },
  },
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
    plugins: {
      react,
    },
    rules: {
      // React 18 / JSX automatic runtime
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',

      // TypeScript を使うなら不要
      'react/prop-types': 'off',

      // その他
      semi: ['error', 'always'],
    },
  },
]);
