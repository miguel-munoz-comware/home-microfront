import NextFederationPlugin from "@module-federation/nextjs-mf";

// this enables you to use import() and the webpack parser
// loading remotes on demand, not ideal for SSR
const remotes = isServer => {
  const location = isServer ? 'ssr' : 'chunks';
  return {
    next2: `next2@http://localhost:3001/_next/static/${location}/remoteEntry.js`,
  };
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config, options) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "next1",
        filename: "static/chunks/remoteEntry.js",
        dts: false,
        exposes: {
          "./Button": "./src/components/Button",
        },
        remotes: remotes(options.isServer),
        shared: {},
      }),
    );

    return config;
  },
};

export default nextConfig;