// See the shakacode/shakapacker README and docs directory for advice on customizing your webpackConfig.
const { generateWebpackConfig } = require('shakapacker');
const isDevelopment = process.env.NODE_ENV !== 'production';
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { resolve } = require('node:path');

const webpackConfig = generateWebpackConfig();

// React 18+ の automatic runtime を有効にするための SWC 設定修正
const lastRule =
  webpackConfig.module.rules[webpackConfig.module.rules.length - 1];
if (lastRule.use && typeof lastRule.use === 'function') {
  const originalUse = lastRule.use;
  lastRule.use = (data) => {
    const config = originalUse(data);
    if (config.loader && config.loader.includes('swc-loader')) {
      config.options.jsc = {
        ...config.options.jsc,
        transform: {
          ...config.options.jsc.transform,
          react: {
            ...config.options.jsc.transform?.react,
            runtime: 'automatic',
            development: isDevelopment,
            refresh: isDevelopment && process.env.WEBPACK_SERVE === 'true',
          },
        },
      };
    }
    return config;
  };
}

if (isDevelopment && process.env.WEBPACK_SERVE === 'true') {
  webpackConfig.plugins.push(new ReactRefreshWebpackPlugin());
}

module.exports = {
  ...webpackConfig,
  watchOptions: {
    ignored: [
      '**/node_modules/**',
      '**/public/packs/**',
      '**/public/packs-dev/**',
    ],
  },
  resolve: {
    ...webpackConfig.resolve,
    alias: {
      ...webpackConfig.resolve.alias,
      '@': resolve(__dirname, '../../app/javascript'),
    },
    extensions: ['.js', '.ts', '.tsx', '.jsx', '.json'],
  },
};
