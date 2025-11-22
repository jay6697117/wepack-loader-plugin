const path = require('path');
const Plugin = require('./src/plugins/plugin.js');
module.exports = {
  mode: 'development',
  entry: path.resolve(__dirname, './src/index.js'),
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, './dist')
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: [
          { loader: path.resolve(__dirname, './src/loaders/loader2.js') },
          { loader: path.resolve(__dirname, './src/loaders/loader1.js') }
        ]
      }
    ]
  },
  plugins: [new Plugin()]
};
