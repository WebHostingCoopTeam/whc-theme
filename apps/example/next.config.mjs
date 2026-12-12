/** @type {import('next').NextConfig} */
const nextConfig = {
  // No transpilePackages: the theme ships compiled JS (tokens,
  // presets, React components, chrome), so consumers — including
  // this workspace example — import it as-is. CSS token edits still
  // hot-reload through the tailwind-v4.css import in globals.css.
};

export default nextConfig;
