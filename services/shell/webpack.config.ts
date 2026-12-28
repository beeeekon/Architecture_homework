import path from 'path';
import webpack from 'webpack';
import { buildWebpack } from '@packages/build_config';

const config = buildWebpack({
  mode: 'development',
  port: 3000,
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
    name: 'shell',
    remotes: {
      schedule: 'schedule@http://localhost:3001/remoteEntry.js',
      grades: 'grades@http://localhost:3002/remoteEntry.js',
    },
    shared: {
      react: { singleton: true, requiredVersion: false, eager: true },
      'react-dom': { singleton: true, requiredVersion: false, eager: true },
    },
  }),
];

export default config;