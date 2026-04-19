const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

const appDirectory = __dirname;

const babelLoaderConfiguration = {
  test: /\.(tsx|ts|js|jsx)$/,
  include: [
    path.resolve(appDirectory, 'index.web.js'),
    path.resolve(appDirectory, 'App.tsx'),
    path.resolve(appDirectory, 'src'),
    path.resolve(appDirectory, 'node_modules/react-native-reanimated'),
    path.resolve(appDirectory, 'node_modules/react-native-gesture-handler'),
    path.resolve(appDirectory, 'node_modules/@react-native-community/blur'),
  ],
  use: {
    loader: 'babel-loader',
    options: {
      cacheDirectory: true,
      presets: [
        'module:@react-native/babel-preset',
        ['@babel/preset-env', { targets: { browsers: ['last 2 versions'] } }],
        '@babel/preset-react',
        '@babel/preset-typescript',
      ],
      plugins: [
        'react-native-reanimated/plugin',
      ],
    },
  },
};

const esmFixConfiguration = {
  test: /\.m?js$/,
  resolve: {
    fullySpecified: false,
  },
};

const imageLoaderConfiguration = {
  test: /\.(gif|jpe?g|png|svg)$/,
  use: {
    loader: 'url-loader',
    options: {
      name: '[name].[ext]',
      esModule: false,
    },
  },
};

module.exports = {
  entry: [
    path.resolve(appDirectory, 'index.web.js'),
  ],
  output: {
    filename: 'bundle.web.js',
    path: path.resolve(appDirectory, 'dist'),
  },
  module: {
    rules: [
      babelLoaderConfiguration,
      imageLoaderConfiguration,
      esmFixConfiguration,
    ],
  },
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
      '@react-native-community/blur': 'react-native-web',
      'react-native-biometrics': 'react-native-web',
      '@react-native-camera-roll/camera-roll': 'react-native-web',
      'react-native-document-picker': 'react-native-web',
      'react-native-health': 'react-native-web',
      'react-native-callkeep': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.web.js', '.js'],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.join(__dirname, 'public/index.html'),
    }),
    new webpack.DefinePlugin({
      __DEV__: JSON.stringify(true),
      process: { env: {} },
      global: 'window',
    }),
  ],
  devServer: {
    port: 3000,
    historyApiFallback: true,
  },
};
