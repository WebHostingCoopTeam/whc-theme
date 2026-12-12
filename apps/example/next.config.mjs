/** @type {import('next').NextConfig} */
const nextConfig = {
  // The theme is a workspace package (symlinked to the repo root);
  // transpile it so its ESM tokens entry works from source and
  // token edits hot-reload in dev.
  transpilePackages: ["@webhostingcoop/whc-theme"],
};

export default nextConfig;
