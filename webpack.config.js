const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const resolveApp = (relativePath) => path.resolve(__dirname, relativePath);

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "bundle.[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  mode: "development",
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.s[ac]ss$/i,
        use: ["style-loader", "css-loader", "sass-loader"],
      },
    ],
  },
   resolve: {
    extensions: ['.js', '.jsx', '.scss'],
    alias: {
      Pages: resolveApp('src/app/pages'),
      Components: resolveApp('src/app/components'),
      Stores: resolveApp('src/app/stores'),
      Routes: resolveApp('src/app/routes'),
      Assets: resolveApp('src/assets'),
      Static: resolveApp('src/static'),
      Model: resolveApp('src/model'),
      App: resolveApp('src/app'),
      Utils: resolveApp('src/app/utils'),
    },
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'public'),
    },
    hot: true,
    port: 3000,
    liveReload: true,
    historyApiFallback: true,
    client: {
      overlay: true,
    },
    watchFiles: ['src/**/*'],
  },
};
