const path = require("path");
const webpack = require("webpack");
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: [],

  publicPath: process.env.NODE_ENV === "production" ? "/" : "/",

  chainWebpack: (config) => {
    config.module
      .rule("vue")
      .use("vue-svg-inline-loader")
      .loader("vue-svg-inline-loader")
      .options({/* ... */});
  },

  devServer: {
    allowedHosts: "all",
  },

  lintOnSave: false,

  configureWebpack: {
    resolve: {
      fallback: {
        url: require.resolve("url/"),
        buffer: require.resolve("buffer/"),
        process: require.resolve("process/browser"),
      },
    },
    plugins: [
      new webpack.ProvidePlugin({
        process: "process/browser",
        Buffer: ["buffer", "Buffer"],
      }),
    ],
  },
});
