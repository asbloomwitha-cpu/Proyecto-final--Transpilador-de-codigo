const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // Archivo inicial desde el que Webpack comienza a reunir el proyecto.
  entry: './src/index.js',
  output: {
    // Guarda la compilación en docs (compatible con GitHub Pages) y crea un nombre distinto para cada versión.
    path: path.resolve(__dirname, 'docs'),
    filename: 'bundle.[contenthash].js',
    publicPath: './',
    clean: true,
  },
  // Permite importar archivos sin escribir su extensión.
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  module: {
    // Define cómo convertir JavaScript/JSX y cómo cargar CSS.
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    // Crea el HTML final e inserta automáticamente el bundle generado.
    new HtmlWebpackPlugin({
      template: './public/index.html',
      title: 'Transpilador JS → PHP | React',
    }),
  ],
  // Ajustes del servidor usado durante el desarrollo local.
  devServer: {
    static: {
      directory: path.join(__dirname, 'docs'),
    },
    historyApiFallback: true,
    compress: true,
    port: 8080,
    hot: true,
  },
};
