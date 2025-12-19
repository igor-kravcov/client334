const path=require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
module.exports = {
  entry:{
    build:'./src/index.js'
    
  },
  output: {
    filename: "./[name].js",
  //  clean: true,
    publicPath: '',
  },
  // devtool: 'source-map',
  //  devtool: 'cheap-module-source-map',
  devtool:'eval',
  devServer: {
    contentBase: './dist',
  },
  mode: 'development',
  devServer: {
    //hot: true, 
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 3035
  },
  watch:true,
  //devtool:'eval',
   plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
    }),
    
   ],
   optimization: {
    minimize: true,
    minimizer: [new TerserPlugin()],
  },
   resolve: {
    extensions: [ '.js' ],
    modules: ['src','src/modul','node_modules']
  },
  module: {
    rules: [
      {
        test: /\.(glsl|vs|fs)$/,
        loader: 'shader-loader',
      }
      , 
      {
        test: /\.svg$/,
        loader: 'svg-inline-loader'
      }
      ,
      {
        test: /\.txt$/i,
        use: 'raw-loader',
      }
    ],
    
  },
}
