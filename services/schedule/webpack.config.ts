import path from 'path';
import webpack from 'webpack';
import { buildWebpack } from '@packages/build_config';

const config = buildWebpack({
  mode: 'development',
  port: 3001,
  platform: 'desktop',
  paths: {
    entry: path.resolve(__dirname, 'src', 'index.tsx'),
    output: path.resolve(__dirname, 'dist'),
    html: path.resolve(__dirname, 'public', 'index.html'),
    src: path.resolve(__dirname, 'src'),
    public: path.resolve(__dirname, 'public'),
  },
});

config.plugins = [
  ...(config.plugins || []),
  new webpack.container.ModuleFederationPlugin({
    name: 'schedule',
    filename: 'remoteEntry.js',
    exposes: {
      './ScheduleApp': './src/App.tsx',
    },
    shared: {
      react: { singleton: true, requiredVersion: false, eager: true },
      'react-dom': { singleton: true, requiredVersion: false, eager: true },
    },
  }),
];
config.devServer = {
  ...(config.devServer || {}),
  allowedOrigins: 'all',
};
export default config;