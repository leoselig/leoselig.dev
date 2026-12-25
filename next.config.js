/* eslint-env commonjs */

module.exports = {
  compiler: {},
  productionBrowserSourceMaps: false,
  async redirects() {
    return [
      // The old homepage. The new one is at / (English) and /de (German)
      { source: "/me", destination: "/", permanent: true },
    ];
  },
  webpack: function (config) {
    config.module.rules.push({
      test: /\.ya?ml$/,
      use: "yaml-loader",
    });
    return config;
  },
};
